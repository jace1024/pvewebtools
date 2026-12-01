"""后端 i18n 字典导出的前端词典必须与后端保持同步。

`core/static/i18n-dict-backend.js` 由 `scripts/gen_i18n_dict_backend.py` 生成，
是「后端返回的中文」在英文模式下的兜底翻译（工具名/描述/参数 hint/选项等）。
后端加了词条却忘了重新生成，英文界面就会残留中文，所以这里卡住。
"""

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def test_backend_dict_is_up_to_date():
    proc = subprocess.run(
        [sys.executable, "-X", "utf8", str(ROOT / "scripts" / "gen_i18n_dict_backend.py"), "--check"],
        capture_output=True, text=True, encoding="utf-8", errors="replace", cwd=ROOT,
    )
    assert proc.returncode == 0, (
        "core/static/i18n-dict-backend.js 与后端 i18n 字典不一致，"
        "请运行 python scripts/gen_i18n_dict_backend.py\n" + (proc.stderr or proc.stdout)
    )


def test_backend_dict_is_wired_and_nonempty():
    js = (ROOT / "core" / "static" / "i18n-dict-backend.js").read_text(encoding="utf-8")
    assert js.count('": "') > 400, "生成的词典条目太少，生成器可能坏了"
    html = (ROOT / "core" / "static" / "index.html").read_text(encoding="utf-8")
    assert "i18n-dict-backend.js" in html, "index.html 未加载 i18n-dict-backend.js"
    assert html.index("en.js") < html.index("i18n-dict-backend.js") < html.index("js/i18n-core.js")
