"""虚机 IP 探测的「后台采集 + 前台只读」语义。

回归要点（性能改造）：``/api/guests`` 请求路径**不允许**同步探测 IP——
探测会 fork pvesh、必要时 ping 整个子网，前端 10 秒轮询会把宿主机压垮。
这里用 monkeypatch 替换全部外部依赖，只验证：
- 缓存命中：直接返回缓存 IP，不排后台任务；
- 缓存过期：立即返回（旧值为空），把探测排进后台；
- 后台刷新：探不到的虚机沿用旧值、已关机的条目被清掉。
"""

import time

from core.pve.api import vm


def _guests():
    return [
        {"vmid": 100, "node": "pve01", "type": "qemu", "status": "running", "name": "vm1"},
        {"vmid": 101, "node": "pve01", "type": "lxc", "status": "stopped", "name": "ct1"},
    ]


def _patch_common(monkeypatch):
    monkeypatch.setattr(vm, "list_guests", lambda force=False: _guests())
    monkeypatch.setattr(vm, "_onboot_map", lambda: {})
    monkeypatch.setattr(vm, "_passthrough_map", lambda: {})
    monkeypatch.setattr(vm, "_passthrough_kind", lambda: {})
    monkeypatch.setattr(vm, "_description_map", lambda: {})


def test_cache_hit_returns_ip_without_background_probe(monkeypatch):
    _patch_common(monkeypatch)
    calls = []
    monkeypatch.setattr(vm, "_trigger_ip_refresh", lambda force=False: calls.append(force))
    monkeypatch.setattr(vm, "_ip_cache", {100: ["192.168.0.50"]})
    monkeypatch.setattr(vm, "_ip_cache_time", time.time())

    out = vm.list_guests_with_ips()
    assert out[0]["ip"] == ["192.168.0.50"]
    assert out[1]["ip"] == []          # 停机的容器没有 IP
    assert calls == []                 # 缓存新鲜：不排后台任务


def test_stale_cache_returns_immediately_and_schedules_refresh(monkeypatch):
    _patch_common(monkeypatch)
    calls = []
    monkeypatch.setattr(vm, "_trigger_ip_refresh", lambda force=False: calls.append(force))
    monkeypatch.setattr(vm, "_ip_cache", {})
    monkeypatch.setattr(vm, "_ip_cache_time", 0.0)

    out = vm.list_guests_with_ips()
    assert out[0]["ip"] == []          # 首屏宁可空，也不让请求等探测
    assert calls == [False]            # 探测被排进后台


def test_manual_refresh_schedules_forced_probe(monkeypatch):
    _patch_common(monkeypatch)
    calls = []
    monkeypatch.setattr(vm, "_trigger_ip_refresh", lambda force=False: calls.append(force))
    monkeypatch.setattr(vm, "_ip_cache", {100: ["192.168.0.50"]})
    monkeypatch.setattr(vm, "_ip_cache_time", time.time())

    vm.list_guests_with_ips(force=True)
    assert calls == [True]             # 手动刷新即便缓存新鲜也要重探（force 透传）


def test_refresh_merges_keeps_old_ip_and_drops_stopped(monkeypatch):
    _patch_common(monkeypatch)
    # 100 本轮探测失败（返回空）：沿用旧值；101 已关机：从缓存移除
    monkeypatch.setattr(vm, "_probe_guest_ips", lambda guests: {100: []})
    monkeypatch.setattr(vm, "_ip_cache", {100: ["192.168.0.50"], 101: ["192.168.0.60"]})
    monkeypatch.setattr(vm, "_ip_cache_time", 0.0)
    monkeypatch.setattr(vm, "_ip_probe_loading", False)

    assert vm.refresh_guest_ips(force=True) is True
    assert vm._ip_cache == {100: ["192.168.0.50"]}
    assert vm._ip_cache_time > 0
    assert vm._ip_probe_loading is False


def test_refresh_skips_when_cache_fresh(monkeypatch):
    _patch_common(monkeypatch)
    monkeypatch.setattr(vm, "_probe_guest_ips", lambda guests: {100: ["10.0.0.9"]})
    monkeypatch.setattr(vm, "_ip_cache", {100: ["192.168.0.50"]})
    monkeypatch.setattr(vm, "_ip_cache_time", time.time())
    monkeypatch.setattr(vm, "_ip_probe_loading", False)

    assert vm.refresh_guest_ips() is False      # TTL 内不重探
    assert vm._ip_cache == {100: ["192.168.0.50"]}
