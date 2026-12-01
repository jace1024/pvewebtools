/* 中文 → 英文词典（第 3 部分：工具箱各工具弹窗 + 传输中心）。
 *
 * 这两个模块的文案量大且大多在 innerHTML 模板里，统一由 js/i18n-dom.js
 * 在渲染后替换；模板参数按源码 ${x} 顺序改写为 {0} {1}……。
 */
window.I18N_DYN = window.I18N_DYN || {};

Object.assign(window.I18N_DYN, {
  // ==== 工具箱 · 快照 / 备份 / 定时 / 迁移 ====
  "确定将虚机 {0} 回滚到快照「{1}」吗？当前状态将被丢弃，运行中的虚机会重启。":
    "Roll VM {0} back to snapshot '{1}'? Current state is discarded and a running VM will restart.",
  "确定删除虚机 {0} 的快照「{1}」吗？此操作不可恢复。":
    "Delete snapshot '{1}' of VM {0}? This cannot be undone.",
  "暂无快照（可在下方创建）": "No snapshots yet (create one below)",
  "迁移在源节点 {0} 上执行；迁移后 MAC 地址与配置保持不变":
    "Migration runs on source node {0}; MAC addresses and configuration stay unchanged",
  "该实例含{0}：只能选「离线迁移」，在线迁移无法同步内存状态":
    "This instance contains {0}: only offline migration works — online migration cannot sync memory state",
  "（执行节点 {0} 上没有虚机/容器，请在「执行节点」里切换）":
    "(No VMs/containers on execution node {0} — switch it in 'Execution node')",
  "确定{0} VMID {1} 的定时任务吗？": "Do you want to {0} the schedule for VMID {1}?",
  "确定删除 VMID {0} 的定时任务吗？": "Delete the schedule for VMID {0}?",
  "暂无定时任务（可在下方表单添加）": "No schedules yet (add one in the form below)",
  "⚠ 关机时间需晚于开机时间（同一天的开关机时间冲突）":
    "⚠ Shutdown time must be later than start time (same-day start/stop conflict)",
  "工作日": "Weekdays",
  "周末": "Weekends",
  "每天": "Daily",
  "· 关机": "· Shutdown",
  "暂停": "Pause",
  "未设": "Not set",

  // ==== 工具箱 · 建机 / 磁盘 / 直通 ====
  "系统镜像配置（默认 {0}）": "System image settings (default {0})",
  "系统镜像配置（默认）": "System image settings (default)",
  "默认配置（{0} 核）": "Default ({0} cores)",
  "默认配置（{0}）": "Default ({0})",
  "默认配置": "Default",
  "默认账号 {0}": "Default account {0}",
  "使用自动值（默认）": "Auto (default)",
  "DHCP 自动获取（默认，推荐）": "DHCP (default, recommended)",
  "自定义静态 IP": "Custom static IP",
  "IP地址": "IP address",
  "（自动挂载到下一个空闲槽位）": "(auto-mounted to the next free slot)",
  "（请选择要移除的磁盘）": "(select the disks to remove)",
  "（系统盘 {0}）": "(system disk {0})",
  "（全部磁盘）": "(all disks)",
  "（全部磁盘·多台各自导出）": "(all disks, exported per VM)",
  "磁盘（by-id）": "Disk (by-id)",
  "直通盘": "Pass-through disk",
  "⚠ PVE 存储盘，正在使用": "⚠ PVE storage disk, in use",
  "⚠ PVE 系统盘，禁止操作": "⚠ PVE system disk — do not modify",
  "⚠ 含其他系统（Windows/Linux），格式化会清除":
    "⚠ Contains other systems (Windows/Linux) — formatting erases them",
  "硬件直通与 vGPU": "Passthrough & vGPU",
  "直通与 vGPU": "Passthrough & vGPU",
  "硬件直通": "Passthrough",
  "PCIe 设备": "PCIe devices",
  "（该 VM 无 PCIe 直通设备）": "(this VM has no PCIe passthrough devices)",
  "（没有被 vfio 接管且无人使用的设备）": "(devices not bound to vfio and unused)",
  "（无 legacy-igd）": "(no legacy-igd)",
  "（legacy-igd 通常无效）": "(legacy-igd usually does not work)",
  "（容器不支持 vGPU）": "(containers do not support vGPU)",
  "，已被屏蔽": ", blocked",
  "，可装回 {0}": ", can restore {0}",
  "原驱动未知": "original driver unknown",
  "原驱动 {0}{1}": "Original driver {0}{1}",
  "无驱动{0}": "No driver{0}",

  // ==== 工具箱 · 模板 / 镜像 / 前置条件 ====
  "请先到「传输中心」获取 LXC 模板": "Get an LXC template in 'Transfer Center' first",
  "请先到「传输中心」上传虚机模板": "Upload a VM template in 'Transfer Center' first",
  "请先到「传输中心」获取云镜像": "Get a cloud image in 'Transfer Center' first",
  "最新稳定版（{0}，推荐）": "Latest stable ({0}, recommended)",
  "最新稳定版（版本清单获取失败，将装仓库最新）":
    "Latest stable (version list unavailable — installs the newest from the repo)",
  "{0}.x（最终稳定 {1}{2}）": "{0}.x (final stable {1}{2})",
  "{0}（模板文件）": "{0} (template file)",
  "（模板不可操作）": "(templates cannot be modified)",
  "（含{0}，不支持克隆）": "(contains {0}; cloning is not supported)",
  "（多台批量：自动按台处理）": "(batch: processed per VM)",
  "（仅 VM 支持，非 LXC）": "(VM only, not LXC)",
  "请先勾选虚机（VMID）": "Select a VM (VMID) first",
  "请先勾选虚机/容器（VMID）": "Select a VM/container (VMID) first",
  "（请先选择 VM）": "(select a VM first)",
  "（没有可用的虚机/容器）": "(no VMs/containers available)",
  "（无可用虚机/容器）": "(no VMs/containers available)",
  "（没有可用的目标节点）": "(no target node available)",
  "（跟随执行节点）": "(follows the execution node)",
  "请选择磁盘镜像": "Select a disk image",
  "（无可用选项）": "(no options available)",
  "（选项加载失败：{0}）": "(failed to load options: {0})",
  "选项拉取失败": "Failed to load options",
  "⚠ 建议先执行 {0}：{1}": "⚠ Run {0} first: {1}",
  "有任务正在执行，请等待结束": "A task is running — wait for it to finish",
  "与上方不一致（空格与大小写可忽略）": "Does not match the field above (spaces and case are ignored)",
  "请先完整输入「{0}」以解锁": "Type '{0}' in full to unlock",
  "✓ 已解锁，可执行": "✓ Unlocked, ready to run",
  "按住 Ctrl 多选": "Hold Ctrl to select multiple",
  "名称已复制，粘贴到输入框即可": "Name copied — paste it into the input",
  "复制失败，请手动输入": "Copy failed — type it manually",
  "（文件 {0}）": "(file {0})",
  "已选 {0} 台": "{0} selected",
  "全选": "Select all",
  "删除选中": "Delete selected",

  // ==== 工具箱 · 其它字段 ====
  "执行节点": "Execution node",
  "本机（当前节点）": "Local (current node)",
  "本机（默认）": "Local (default)",
  "存储服务端": "Storage server",
  "同步到集群": "Sync to cluster",
  "历史导出": "Export history",
  "展开全部": "Expand all",
  "可多选": "Multi-select",
  "普通": "Normal",
  "回滚": "Roll back",
  "开机": "Start",
  "离线": "Offline",
  "未知错误": "Unknown error",

  // ==== 传输中心 · 上传 ====
  "文件类型不匹配：{0} 是 LXC 容器模板，请把「类型」切换到「{1}」后再上传。":
    "Type mismatch: {0} is an LXC container template — switch Type to '{1}' and upload again.",
  "上传中": "Uploading",
  "上传失败:": "Upload failed:",
  "上传": "Upload",

  // ==== 传输中心 · 下载 / 模板 ====
  "LXC 模板下载中 {0} — {1}%": "Downloading LXC template {0} — {1}%",
  "✕ 下载失败:": "✕ Download failed:",
  "下载失败:": "Download failed:",
  "下载中": "Downloading",
  "已列出 {0} 个镜像": "Listed {0} images",
  "={0}， 另有 {1} 个节点源不同（建 CT 时各节点可能拉到不同版本）。":
    "= {0}; {1} other nodes differ (each node may pull a different template version).",
  "{0} {1} 一致节点 {2} 个。": "{0} {1} consistent nodes: {2}.",
  "⚠ 集群 CT 模板源不一致：本机": "⚠ Cluster CT template sources differ — this node",
  "; {0} delisted upstream templates hidden": "; {0} delisted upstream templates hidden",
  "模板列表加载失败:": "Failed to load the template list:",
  "LXC 容器模板": "LXC container template",

  // ==== 传输中心 · 镜像源 ====
  "一键批量换源": "Batch mirror switch",
  "; {0} failed: {1}": "; {0} failed: {1}",
  "重置失败:": "Reset failed:",

  // ==== 传输中心 · 缓存加速 ====
  "确定把该模板预热到 {0}？\n会在目标节点本机盘上拉取一份缓存（10G 级模板可能十几分钟），期间可在「执行日志」查看进度。":
    "Warm this template up onto {0}?\nA cache copy is pulled onto the target node's local disk (10 GB templates can take 10+ minutes); follow progress in Execution Logs.",
  "· 盘剩余 {0}": "· {0} free on disk",
  "· 超过 {0} 天未用自动清理": "· auto-clean entries unused for over {0} days",
  "清空失败：": "Clear failed: ",
  "清理失败：": "Cleanup failed: ",

  // ==== 传输中心 · 存储内容 / 移动 ====
  "该存储仅含只读内容（磁盘镜像 / 容器），此面板不提供操作":
    "This storage holds read-only content only (disk images / containers) — no actions here",
  "批量删除失败：": "Batch delete failed: ",
  "获取目标存储失败：": "Failed to get the target storage: ",
  "读取云镜像目标存储失败：": "Failed to read the cloud image target storage: ",
  "移动失败：": "Move failed: ",
  "删除失败：": "Delete failed: ",

  // ==== 传输中心 · vBIOS ====
  "确定删除 vBIOS ROM {0} 吗？删除后需重新上传。":
    "Delete vBIOS ROM {0}? You will need to upload it again.",
  "尚未上传 vBIOS ROM（点下方按钮上传）": "No vBIOS ROM uploaded yet (use the button below)",

  // ==== 传输中心 · 存储类型 / 字段 ====
  "磁盘镜像（普通磁盘，如 openEuler）": "Disk image (plain disk, e.g. openEuler)",
  "云镜像（含 cloud-init）": "Cloud image (with cloud-init)",
  "共享": "Share",
  "卷组": "Volume group",
  "目录 (dir)": "Directory (dir)",
  "路径": "Path",
  "提交失败：": "Submit failed: ",
  "校验失败:": "Verification failed:",
  "保存失败:": "Save failed: ",
  "同步失败:": "Sync failed: ",
  "删除失败:": "Delete failed:",
  "清空": "Clear",
});
