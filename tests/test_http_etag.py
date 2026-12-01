"""动态 JSON 的条件缓存（ETag / 304）与 gzip 级别。

10 秒轮询的列表接口数据多数轮次不变，服务端按内容生成弱 ETag，浏览器带
If-None-Match 回源时直接 304（无响应体），省掉压缩与传输。

这里用最小桩对象驱动 ``HttpUtilMixin``，不依赖 pvesh，任意开发机可跑。
"""

import json

import pytest

from core.web.http_util import GZIP_LEVEL_DYNAMIC, HttpUtilMixin, _weak_etag


class _Stub(HttpUtilMixin):
    """只实现 HTTP 发送所需的最小接口，把响应头与响应体收集起来供断言。"""

    def __init__(self, headers=None):
        self.headers = headers or {}
        self._capture = None
        self._cache_control = "no-store"
        self.status = None
        self.sent_headers = []
        self.body = b""

    def accepts_gzip(self, flag):
        self._accepts_gzip = lambda: flag

    def send_response(self, status):
        self.status = status

    def send_header(self, key, value):
        self.sent_headers.append((key, value))

    def end_headers(self):
        # HttpUtilMixin.end_headers 会补 Cache-Control 后调 super()，桩对象没有基类，这里自行补
        self.sent_headers.append(("Cache-Control", self._cache_control))

    def header(self, key):
        for k, v in self.sent_headers:
            if k.lower() == key.lower():
                return v
        return None


def _handler(headers=None, gzip_ok=False):
    h = _Stub(headers=headers)
    h.accepts_gzip(gzip_ok)
    h.wfile = type("W", (), {"write": lambda _self, b: setattr(h, "body", b)})()
    return h


def test_json_cacheable_sets_etag_and_revalidate_headers():
    h = _handler()
    h._json({"a": 1}, cacheable=True)
    assert h.status == 200
    assert h.header("ETag") == _weak_etag(b'{"data": {"a": 1}}')
    # 必须允许缓存但要求回源校验；no-store 会让浏览器根本不发 If-None-Match
    assert h.header("Cache-Control") == "private, no-cache"
    assert json.loads(h.body)["data"] == {"a": 1}


def test_json_cacheable_returns_304_on_matching_etag():
    body = json.dumps({"data": {"a": 1}}, ensure_ascii=False).encode("utf-8")
    etag = _weak_etag(body)
    h = _handler(headers={"If-None-Match": etag})
    h._json({"a": 1}, cacheable=True)
    assert h.status == 304
    assert h.header("ETag") == etag
    assert h.body == b""          # 304 不带响应体


def test_json_cacheable_ignores_stale_etag():
    h = _handler(headers={"If-None-Match": 'W/"deadbeefdeadbeef"'})
    h._json({"a": 1}, cacheable=True)
    assert h.status == 200
    assert h.body


def test_json_not_cacheable_keeps_no_store():
    h = _handler()
    h._json({"a": 1})
    assert h.status == 200
    assert h.header("ETag") is None
    assert h.header("Cache-Control") == "no-store"


def test_json_capture_mode_skips_etag():
    """批量端点（_capture）要把完整 body 汇总转发，不能走 304 分支。"""
    h = _handler(headers={"If-None-Match": "*"})
    h._capture = []
    h._json({"a": 1}, cacheable=True)
    assert h.status is None       # 未真正发送
    assert h._capture and h._capture[0][1]


def test_dynamic_gzip_level_is_gentle():
    # 9 级在每 10 秒的列表响应上纯烧宿主 CPU，级别必须低于默认值
    assert 1 <= GZIP_LEVEL_DYNAMIC < 9


@pytest.mark.parametrize("inm,hit", [("*", True), ('W/"x", W/"y"', True),
                                     ('W/"z"', False), ("", False)])
def test_etag_hit_parsing(inm, hit):
    h = _handler(headers={"If-None-Match": inm} if inm else {})
    assert h._etag_hit('W/"y"') is hit
