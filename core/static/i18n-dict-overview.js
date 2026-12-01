/* 中文 → 英文词典（第 2 部分：概览页 + 节点管理 + PVE 服务/仲裁/集群操作）。
 *
 * 概览页除表头骨架外几乎全部由 js/overview.js 动态渲染，文案以「中文原文」
 * 作为 key；模板参数按源码里 ${x} 出现顺序改写成 {0} {1}……。
 */
window.I18N_DYN = window.I18N_DYN || {};

Object.assign(window.I18N_DYN, {
  // ---- 节点卡片 ----
  "已运行 {0}": "Up {0}",
  "已运行": "Uptime",
  "内存 {0}%": "Memory {0}%",
  "内核": "Kernel",
  "主板": "Motherboard",
  "芯片组": "Chipset",
  "CPU 频率　平均": "CPU frequency — avg",
  "{0} / {1} 线程": "{0} / {1} threads",
  "↓ {0} · ↑ {1}（整机吞吐）": "↓ {0} · ↑ {1} (host throughput)",
  "· 最新大版本": "· latest major",
  "· 无 IP": "· no IP",
  "· 隔离组含 {0} 个设备": "· IOMMU group has {0} devices",
  "· 隔离组含 {0} 个设备（整组直通会连带）":
    "· IOMMU group has {0} devices (group passthrough takes them along)",
  "，隔离组含 {0} 个设备": ", IOMMU group has {0} devices",
  "（VM {0} 在用 ⚠）": "(used by VM {0} ⚠)",
  "（已直通给 VM {0} ⚠）": "(passed through to VM {0} ⚠)",
  "（{0}，宿主占用 ⚠ 禁止直通）": "({0}, used by the host ⚠ passthrough blocked)",
  "（剩余 {0}）": "({0} remaining)",
  "（在 {0} 上）": "(on {0})",
  "（宿主驱动: {0}）": "(host driver: {0})",
  "，宿主驱动: {0}": ", host driver: {0}",
  "（桥接 {0}）": "(bridge {0})",
  "← 运行中": "← running",
  "已直通设备": "Passthrough devices",
  "未命名": "Unnamed",
  "未知型号": "Unknown model",
  "核显": "iGPU",
  "独显": "dGPU",
  "（元包）": "(meta package)",
  "（签名版，支持安全启动）": "(signed, Secure Boot capable)",
  "，模板": ", template",
  "，系统盘/已挂载 ⚠": ", system disk / mounted ⚠",
  "⚠ MSI-X 不兼容，直通会失败，建议改用块映射（RDM）":
    "⚠ MSI-X incompatible — passthrough will fail; use block-mapped RDM instead",
  "⚠ 承载系统盘，直通会掉盘，禁止": "⚠ holds the system disk — passthrough loses it, blocked",
  "⚠ 无线网卡，虚机通常无法当网口使用": "⚠ wireless NIC — usually unusable as a VM NIC",
  "⚠ 直通易报 Code 43，推荐配置见提示":
    "⚠ passthrough often triggers Code 43 — see the hints for recommended settings",
  "该设备没有被任何虚机直通，但驱动被 vfio 占用着，宿主机也用不了；":
    "No VM uses this device, but vfio holds its driver so the host cannot use it either;",
  "可到「直通 → 回收直通设备」把它要回来":
    "use 'Passthrough → Reclaim Passthrough Devices' to take it back",
  "该设备没有被任何虚机直通，宿主机也没有驱动在用；":
    "No VM uses this device and the host has no driver bound to it;",
  "可到「直通 → 回收直通设备」尝试装回原驱动":
    "use 'Passthrough → Reclaim Passthrough Devices' to restore the original driver",
  "点击筛选该节点的虚机/容器": "Click to filter VMs/containers on this node",
  "预期票数已被下调（{0} &lt; {1}）": "Expected votes reduced ({0} &lt; {1})",
  "加载失败:": "Load failed:",
  "更新于": "Updated",
  "（每 10 秒自动刷新）": "(auto-refresh every 10s)",

  // ---- 虚机/容器表格 ----
  "全部节点": "All nodes",
  "{0} - {1} 配置": "{0} - {1} configuration",
  "已重命名为「{0}」": "Renamed to '{0}'",
  "重命名失败:": "Rename failed:",
  "重命名": "Rename",
  "虚机": "VMs",

  // ---- 集群 / 仲裁 ----
  "临时取得仲裁": "Take quorum",

  // ---- 集群创建 / 加入 ----
  "创建集群": "Create cluster",

  // ---- 节点操作 ----
  "关机": "Shut down",
  "系统更新与禁止": "System Update & Block",
});
