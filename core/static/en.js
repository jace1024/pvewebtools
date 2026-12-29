// 英文界面文案（前端骨架）。key 与 index.html 的 data-i18n 属性对应。
// 中文为 HTML 内默认文案（fallback）；英文时由 applyI18n() 用本字典替换。
window.I18N_EN = {
  // 页签
  "nav.overview": "Overview",
  "nav.node": "Nodes",
  "nav.toolbox": "Toolbox",
  "nav.transfer": "Transfer",
  "nav.logs": "Logs",
  // 顶栏
  "btn.refresh": "Refresh",
  "btn.help": "Help",
  "btn.settings": "Settings",
  "btn.logout": "Logout",
  "btn.lang": "中文",
  // 登录
  "login.title": "Login PVE WebTools",
  "login.sub": "Default account: pvewebtools (built-in PVE user)",
  "login.username": "Username",
  "login.password": "Password",
  "login.otp": "Two-factor code",
  "login.newpw": "New password (min 8 chars)",
  "login.newpw2": "Confirm new password",
  "login.submit": "Login",
  // 设置 · 账户（修改登录密码 / 退出登录）
  "account.current": "Current account: ",
  "account.tip": "Changes the password of the PVE account you are logged in with; takes effect immediately — use the new password next time you sign in.",
  "account.noAuth": "Login gate is disabled (--no-auth); no password to change.",
  "account.changeBtn": "Change password",
  "account.oldPwd": "Current password",
  "account.newPwd": "New password (min 8 chars)",
  "account.newPwd2": "Confirm new password",
  "account.otp": "Two-factor code",
  "account.otpPh": "6-digit code",
  "account.cancel": "Cancel",
  "account.submit": "Update password",
  // 概览
  "overview.nodes": "Nodes",
  "overview.guests": "VMs & Containers",
  "overview.search": "Search name or VMID...",
  // 表格表头
  "th.status": "Status",
  "th.vmid": "VMID",
  "th.name": "Name",
  "th.type": "Type",
  "th.node": "Node",
  "th.cpu": "CPU",
  "th.mem": "Memory",
  "th.ip": "IP",
  "th.uptime": "Uptime",
  "th.actions": "Actions",
  "th.onboot": "Autostart",
  "th.notes": "Notes",
  // 节点管理
  "node.title": "Nodes",
  "node.refresh": "Refresh",
  "node.fixStorage": "Fix Shared Storage",
  "node.join": "+ Join Node",
  // 传输中心导航
  "tc.upload": "Upload Files",
  "tc.download": "Get Cloud Image",
  "tc.lxc": "Get LXC Template",
  "tc.storage": "Storage Content",
  "tc.cache": "Cache Acceleration",
  "tc.uploadBtn": "Upload",
  "tc.downloadBtn": "Download",
  "tc.refresh": "Refresh",
  // 执行日志
  "logs.title": "Execution Logs",
  "logs.search": "Search tool name...",
  "logs.clear": "Clear Logs",
  "logs.refresh": "Refresh",
  "logs.all": "All Status",
  "logs.running": "Running",
  "logs.success": "Success",
  "logs.failed": "Failed",
  "jh.status": "Status",
  "jh.tool": "Tool",
  "jh.node": "Node",
  "jh.time": "Start Time",
  "jh.duration": "Duration",
  "jh.actions": "Actions",
  // 传输中心内部 label
  "label.type": "Type",
  "label.file": "File",
  "label.image": "Image",
  "label.storage": "Storage",
  "label.targetStorage": "Target Storage",
  "label.source": "Source",
  "label.downloadUrl": "Download URL",
  "label.category": "Category",
  "label.template": "Template",
  "label.node": "Node",
  // 上传类型选项
  "opt.vmTemplate": "VM template (VM backup .vma)",
  "opt.lxcTemplate": "LXC template (.tar.gz/.tar.xz/.tar.zst)",
  "opt.cloudImage": "Cloud image (with cloud-init)",
  "opt.diskImage": "Disk image (no cloud-init)",
  "opt.vbios": "vBIOS ROM (GPU passthrough)",
  // 按钮
  "btn.pickFile": "Choose File",
  "btn.notSelected": "Not selected",
  "btn.upload": "Upload",
  "btn.download": "Download",
  "btn.verifySource": "Verify Source",
  "btn.managePresets": "Manage Presets",
  "btn.refreshTemplates": "Refresh Templates",
  "btn.cancelSelect": "Cancel Selection",
  "btn.batchDelete": "Batch Delete",
  "btn.startWarmup": "Start Warmup",
  "btn.copyLog": "Copy Log",
  "btn.collapse": "Collapse",
  "btn.clearFinished": "Clear Finished",
  // 其他
  "opt.allCategories": "All Categories",
  "opt.pleaseSelect": "Please select...",
  "opt.selectTemplate": "Select VM template...",
  "title.warmup": "Warm up to node",
  "title.warmupLog": "Warmup Log",
  "ph.downloadUrl": "Auto-filled from selected version (read-only)",
  "ph.lxcUrl": "Auto-filled from selected template (read-only)",
  "active.transfers": "Active Transfers",
  "btn.selectAll": "Select All",
  // 概览筛选 / 批量操作
  "opt.allTypes": "All Types",
  "opt.qemu": "Virtual Machine (QEMU)",
  "opt.lxc": "Container (LXC)",
  "opt.allStatus": "All Status",
  "opt.running": "Running",
  "opt.stopped": "Stopped",
  "batch.start": "Start",
  "batch.shutdown": "Shutdown",
  "batch.stop": "Force Stop",
  "batch.reboot": "Reboot",
  "overview.empty": "No matching VMs / containers",
  "node.empty": "No node data",
  "logs.empty": "No execution records",
  "btn.collapseToggle": "Collapse / Expand",
  "settings.title": "Settings",
  "help.title": "Help",
};

// ---------------------------------------------------------------------------
// JS 动态文案：以「中文原文」为 key。英文时 tr() 查表替换，查不到回退原文。
// 模板类文案用 {0} {1} 占位，配合 trf() 做参数替换（参数会依次替换）。
// ---------------------------------------------------------------------------
window.I18N_DYN = {
  // 通用 / 状态
  "运行中": "Running",
  "已停止": "Stopped",
  "执行中": "Running",
  "成功": "Success",
  "失败": "Failed",
  "本机": "Local",
  "未知": "Unknown",
  "是": "Yes",
  "否": "No",
  "启用": "Enable",
  "禁用": "Disable",
  "已禁用": "Disabled",
  "已启用": "Enabled",
  "编辑": "Edit",
  "移除": "Remove",
  "刷新": "Refresh",
  "新增": "Add",
  "保存": "Save",
  "创建": "Create",
  "删除": "Delete",
  "高危": "High risk",
  "确定": "OK",
  "取消": "Cancel",
  "确认操作": "Confirm",
  "已确认": "Confirmed",
  "确认词不正确": "Incorrect confirmation text",
  "请原样输入：{0}": "Type exactly: {0}",
  "加载中…": "Loading...",
  "加载中...": "Loading...",
  "暂无输出": "No output",
  "请求失败": "Request failed",
  "请选择…": "Please select...",
  "折叠/展开": "Collapse / Expand",
  // 时间单位
  "天": "d",
  "小时": "h",
  "分": "m",
  "分钟": "m",
  " 秒": "s",
  " 分 ": "m ",
  "日志加载失败: {0}": "Failed to load logs: {0}",
  "「{0}」为必填项": "'{0}' is required",
  // 存储管理面板
  "存储管理": "Storage Management",
  "存储名": "Name",
  "类型": "Type",
  "内容": "Content",
  "位置 / 标识": "Location / ID",
  "状态": "Status",
  "操作": "Actions",
  "工具": "Tool",
  "执行节点": "Node",
  "开始时间": "Start Time",
  "耗时": "Duration",
  "折叠/展开": "Collapse/Expand",
  "暂无存储": "No storage",
  "加载失败: {0}": "Load failed: {0}",
  "加载配置失败: {0}": "Failed to load config: {0}",
  "已保存": "Saved",
  "已创建": "Created",
  "已移除": "Removed",
  "提交失败: {0}": "Submit failed: {0}",
  "移除失败: {0}": "Remove failed: {0}",
  "请填写存储名": "Please enter a storage name",
  "请选择存储类型": "Please select a storage type",
  "存储名仅允许字母、数字、下划线、短横线": "Only letters, digits, underscore and hyphen are allowed",
  "字母数字下划线短横线": "Letters, digits, underscore, hyphen",
  "编辑存储：{0}": "Edit storage: {0}",
  "新增存储": "Add storage",
  "确定{0}存储「{1}」？": "Confirm to {0} storage '{1}'?",
  "已{0}": "{0} completed",
  "{0}失败: {1}": "{0} failed: {1}",
  "确定移除存储「{0}」？\n\n此操作仅删除存储配置，不会清除实际数据。\n\n若该存储仍被 VM/备份/ISO 引用，请先解除引用再移除，否则相关功能会失效。":
    "Remove storage '{0}'?\n\nThis only deletes the storage config, not the actual data.\n\nIf it is still referenced by VMs/backups/ISO, detach those references first.",
  "、": ", ",
  // 执行日志页
  "查看日志": "View Log",
  "强制结束": "Force Stop",
  "强制结束任务": "Force stop task",
  "确定强制结束这个任务吗？脚本及其拉起的子进程（如 apt）会被立即杀死，已执行的部分可能已生效且不会回滚。":
    "Force stop this task? The script and its children (e.g. apt) will be killed immediately; completed steps may take effect and cannot be rolled back.",
  "强杀信号已发送": "Kill signal sent",
  "强杀失败: {0}": "Kill failed: {0}",
  "确定删除这条执行日志吗？": "Delete this log entry?",
  "日志已删除": "Log deleted",
  "删除失败: {0}": "Delete failed: {0}",
  "全部已结束日志": "all finished logs",
  "{0} 天前的日志": "logs older than {0} days",
  "确定删除{0}吗？执行中的任务不受影响。": "Delete {0}? Running tasks are not affected.",
  "已清理 {0} 条日志": "Cleared {0} logs",
  "清理失败: {0}": "Clear failed: {0}",
  "暂无可复制的日志": "No logs to copy",
  "已复制 {0} 行日志": "Copied {0} log lines",
  "复制失败，请手动选择日志后复制": "Copy failed, please select and copy manually",
  "执行日志": "Execution Logs",
  "复制日志": "Copy Log",
  "复制该任务的完整日志（纯文本），便于贴给他人排障": "Copy the full log (plain text) for troubleshooting",
  "共 {0} 条": "{0} total",
  "状态：": "Status: ",
  "节点：": "Node: ",
  "开始：": "Start: ",
  "结束：": "End: ",
  "耗时：": "Duration: ",
  // 登录 / 初始化
  "设置新密码并登录": "Set password & sign in",
  "登录": "Sign In",
  "登录失败": "Sign-in failed",
  "请输入用户名和密码": "Enter username and password",
  "新密码至少 8 位": "New password must be at least 8 characters",
  "两次输入的新密码不一致": "Passwords do not match",
  "处理中…": "Processing...",
  "请输入二次验证动态码": "Enter the 2FA code",
  "首次登录，请先设置新密码": "First login: please set a new password",
  "暂无可用工具": "No tools available",
  "工具箱数据为空": "Toolbox data is empty",
  "工具箱加载失败: {0}": "Failed to load toolbox: {0}",
  "即将开放": "Coming soon",
  "该模块即将开放，敬请期待": "This module is coming soon",
  "开源版": "Community Edition",
  " · 会话至 ": " · Session until ",
  // 设置 · 账户 / 修改登录密码
  "账户": "Account",
  "当前登录账号：": "Current account: ",
  "修改的是当前登录 PVE 账号的密码，改完立即生效，下次登录请使用新密码。":
    "Changes the password of the PVE account you are logged in with; takes effect immediately — use the new password next time you sign in.",
  "未启用登录门禁（--no-auth），无需修改密码。":
    "Login gate is disabled (--no-auth); no password to change.",
  "修改登录密码": "Change password",
  "当前密码": "Current password",
  "确认修改": "Update password",
  "请输入当前密码": "Enter your current password",
  "新密码不能与当前密码相同": "The new password must differ from the current password",
  "密码修改成功": "Password updated",
  "修改密码失败": "Failed to change password",
  // 工具执行 / 直通收尾
  "重启节点": "Reboot Node",
  "确认重启": "Confirm Reboot",
  "使直通生效": "Apply Passthrough",
  "关机并开机": "Shutdown & Start",
  "执行确认": "Confirm Execution",
  "任务": "Task",
  "格式不正确": "Invalid format",
  "执行中...": "Executing...",
  "▶ 执行": "▶ Execute",
  "复制": "Copy",
  "复制命令": "Copy command",
  "已复制到剪贴板": "Copied to clipboard",
  "复制失败，请手动选择后复制": "Copy failed, please select and copy manually",
  "请先选择虚机/容器（VMID）": "Please select a VM/container (VMID) first",
  "节点扩容需勾选至少 1 台虚机": "Expand requires at least 1 VM",
  "已选择「自定义静态 IP」，请填写「IP地址」（CIDR 格式，如 192.168.1.10/24）":
    "Custom static IP selected: fill in 'IP Address' (CIDR, e.g. 192.168.1.10/24)",
  "关机超时，VM 未在预期时间内停止，请手动确认状态后重试":
    "Shutdown timed out: the VM did not stop in time. Verify its state and retry.",
  "✓ 执行成功": "✓ Success",
  "{0} 将在 {1} 秒后重启": "{0} will reboot in {1} s",
  "{0} 正在重启，启动后将自动刷新页面": "{0} is rebooting; the page will refresh automatically",
  "{0} 已重启，稍后请手动刷新页面": "{0} has rebooted; please refresh the page later",
  "即将重启节点 {0}，该节点上所有运行中的虚拟机/容器将被中断！（约 10 秒后重启）":
    "Node {0} is about to reboot; all running VMs/containers on it will be interrupted! (in ~10s)",
  "{0} 将于约 10 秒后重启，重启完成后刷新页面即可":
    "{0} will reboot in ~10s; refresh the page when it is back",
  "重启指令下发失败: {0}": "Failed to send reboot command: {0}",
  "将对该 VM 执行「使直通生效」（依次：关机 → 开机）。\n\n目标：{0} 节点 VM {1}\n\n确定继续吗？":
    "Apply passthrough (shutdown → start) to this VM.\n\nTarget: node {0}, VM {1}\n\nContinue?",
  "正在处理 VM {0} ...": "Processing VM {0} ...",
  "正在关机 VM {0} ...": "Shutting down VM {0} ...",
  "正在开机 VM {0} ...": "Starting VM {0} ...",
  "✓ VM {0} 直通已生效": "✓ Passthrough active on VM {0}",
  "VM {0} 直通已生效": "Passthrough is now active on VM {0}",
  "使直通生效失败: {0}": "Failed to apply passthrough: {0}",
  "高可用集群需恰好勾选 3 台虚机（当前已选 {0} 台）":
    "HA cluster requires exactly 3 VMs (currently {0})",
  "单机 All-in-One 仅支持勾选 1 台虚机（当前已选 {0} 台）":
    "All-in-One requires exactly 1 VM (currently {0})",
  "已选「{0}」，请填写「{1}」": "'{0}' selected: fill in '{1}'",
  "{0}：{1}": "{0}: {1}",
  "请完整输入「{0}」以确认（空格与大小写可忽略）":
    "Type '{0}' exactly to confirm (spaces and case are ignored)",
  "确定执行「{0}」吗？": "Execute '{0}'?",
  "确定强制结束当前任务吗？脚本及其拉起的子进程（如 apt）会被立即杀死，已执行的部分不会回滚。":
    "Force stop the current task? The script and its children (e.g. apt) will be killed immediately; completed steps cannot be rolled back.",
  "（{0} 行）": "({0} lines)",
  "✗ 执行失败 (code {0})": "✗ Failed (code {0})",
  "✓ 执行成功（{0} 约 8 秒后自动重启）": "✓ Success ({0} reboots in ~8s)",
  "已勾选自动重启：{0} 约 8 秒后重启，本页短暂失联后自动刷新":
    "Auto-reboot checked: {0} reboots in ~8s; the page reconnects automatically",
  "已勾选自动重启：{0} 约 8 秒后重启，稍后刷新即可":
    "Auto-reboot checked: {0} reboots in ~8s; refresh later",
  "「{0}」执行成功": "'{0}' succeeded",
  "「{0}」执行失败": "'{0}' failed",
  // 节点管理 / 集群仲裁
  "临时取得仲裁": "Temporary Quorum",
  "恢复正常仲裁": "Restore Quorum",
  "创建集群": "Create Cluster",
  "关机": "Shutdown",
  "确认执行": "Confirm",
  "确认关机": "Confirm Shutdown",
  "不可达节点": "unreachable nodes",
  "全部节点": "all nodes",
  "已临时取得仲裁": "Temporary quorum applied",
  "临时取得仲裁失败: {0}": "Failed to apply temporary quorum: {0}",
  "已恢复正常仲裁": "Quorum restored",
  "恢复正常仲裁失败: {0}": "Failed to restore quorum: {0}",
  "请填写集群名": "Please enter a cluster name",
  "集群名不合法：须字母开头，只能包含字母、数字、. - _，最长 64 个字符":
    "Invalid cluster name: must start with a letter and contain only letters, digits, . - _ (max 64 chars)",
  "确认词不正确，请输入：{0}": "Incorrect confirmation text, please type: {0}",
  "临时把离线节点「{0}」排除出仲裁，票数降为在线节点数，本机恢复可写。\n仅改运行时票数（不改配置、不删节点、不影响虚机），服务重启后失效；节点恢复后点「恢复正常仲裁」。\n前提：节点真实宕机，非网络分区（否则可能两侧双写）。":
    "Exclude offline node(s) '{0}' from quorum so the expected vote count drops to online nodes and this host becomes writable again.\nRuntime vote count only (no config change, no node removal, no VM impact); expires on service restart. Use 'Restore Quorum' after recovery.\nPrerequisite: the node is truly down, not a network partition (otherwise both sides may write).",
  "将把预期票数还原为集群节点总数（{0}），恢复按全量计票的正常仲裁规则。\n\n请确认所有集群节点均已在线——否则还原后本机会立刻重新失去仲裁（写操作又会报 no quorum）。":
    "Restore the expected vote count to the total cluster node count ({0}), returning to normal full-quorum rules.\n\nMake sure ALL cluster nodes are online — otherwise this host immediately loses quorum again (writes fail with no quorum).",
  "⚠ 这是控制机：关机后本工具箱与 WebUI 全部不可用，且没有远程开机（WoL）能力，必须到机器现场开机。":
    "⚠ This is the control node: after shutdown the toolbox and WebUI are unreachable, and there is no Wake-on-LAN, so you must power it on physically.",
  "⚠ 项目没有远程开机（WoL）能力，关机后需到该机器现场开机。":
    "⚠ There is no Wake-on-LAN support; after shutdown you must power the machine on physically.",
  // 加入集群 / 修复共享存储
  "加入集群节点": "Join Cluster Node",
  "加入集群节点（第 1/2 步：创建集群）": "Join Cluster Node (Step 1/2: Create Cluster)",
  "本机还没有集群，请先创建。": "No cluster on this host yet; create one first. ",
  "集群名创建后不可更改。": "The cluster name cannot be changed later.",
  "集群名": "Cluster Name",
  "默认 webtools，可修改": "Default webtools, editable",
  "确认词": "Confirmation",
  "请原样输入：创建集群": "Type exactly: Create Cluster",
  "创建集群并继续": "Create Cluster & Continue",
  "创建中…": "Creating...",
  "集群 {0} 已创建，但状态尚未就绪；加入若失败请稍等片刻重试":
    "Cluster {0} created but not ready yet; if joining fails, wait a moment and retry",
  "集群 {0} 已创建，继续填写要加入的新节点":
    "Cluster {0} created; now fill in the new node to join",
  "创建集群失败: {0}": "Failed to create cluster: {0}",
  "将加入集群：{0}": "Will join cluster: {0}",
  "新节点 IP 地址": "New Node IP",
  "如 192.168.1.20（必须 IP，不支持主机名）": "e.g. 192.168.1.20 (IP only, no hostname)",
  "新节点 root 密码": "New Node root Password",
  "新机器 root 密码": "root password of the new machine",
  "加入集群": "Join Cluster",
  "请填写：新节点 IP、新节点 root 密码": "Please fill in: new node IP and root password",
  "新节点地址请填写 IP（不支持主机名）": "New node address must be an IP (hostnames unsupported)",
  "加入中…": "Joining...",
  "已将 {0} 加入集群": "{0} joined the cluster",
  "；共享存储接入未完成：{0}": "; shared storage setup incomplete: {0}",
  "加入失败: {0}": "Join failed: {0}",
  "一键修复共享存储": "Fix All Shared Storage",
  "开始修复": "Start Repair",
  "修复中…": "Repairing...",
  "共享存储修复完成": "Shared storage repair completed",
  "一键修复失败: {0}": "Repair failed: {0}",
  "将一键修复集群内所有节点的共享存储：先修 NFS 导出端，再逐台重挂客户端并铺 vBIOS 软链；离线 / 状态未知的节点自动跳过。\n\n这会重挂各节点的共享存储，过程可能持续数分钟，期间请保持页面打开。":
    "Repair shared storage on all cluster nodes: fix the NFS export side first, then remount each client and link vBIOS; offline/unknown nodes are skipped.\n\nShared storage is remounted on each node, which may take several minutes — keep this page open.",
  // 节点级动作
  "导出端": "export side",
  "客户端": "client",
  "修复完成": "Repaired",
  "修复失败": "Repair failed",
  "已跳过离线 / 状态未知节点：{0}": "Skipped offline/unknown nodes: {0}",
  "重启 PVE 服务": "Restart PVE Services",
  "已提交 {0} 的 PVE 服务重启任务，正在等待结果…": "Submitted a PVE service restart job for {0}; waiting for the result...",
  "PVE 服务重启 · {0}": "PVE service restart · {0}",
  "任务执行中，完成后在此显示输出…": "Task running; output will appear here when done...",
  "重启 PVE 服务失败: {0}": "Failed to restart PVE services: {0}",
  "一键诊断": "One-click Diagnostics",
  "开始诊断": "Start Diagnostics",
  "将对节点 {0} 执行一组只读诊断（服务状态 / 启动状态 / 错误日志 / 网络诊断）。\n\n不会修改任何配置；结果汇总在列表上方，完整输出也可到「执行日志」查看。":
    "Run a set of read-only diagnostics on node {0} (service status / boot status / error logs / network diagnostics).\n\nNo configuration is changed; results are shown above the list and full output is available under Logs.",
  "正在对 {0} 执行诊断…": "Running diagnostics on {0}...",
  "一键诊断 · {0}（{1}/{2}）": "Diagnostics · {0} ({1}/{2})",
  "诊断进行中…": "Diagnostics in progress...",
  "提交/执行失败：{0}": "Submit/run failed: {0}",
  "一键诊断完成：{0}": "Diagnostics finished: {0}",
  "即将关闭节点 {0} 的电源，该节点上所有运行中的虚拟机/容器将被中断！（约 10 秒后关机）\n\n":
    "Power off node {0}; all running VMs/containers on it will be interrupted! (in ~10s)\n\n",
  "{0} 将于约 10 秒后关机，页面将失联，请到现场开机": "{0} will power off in ~10s; this page will disconnect — power it on physically",
  "{0} 将于约 10 秒后关机，需现场开机恢复": "{0} will power off in ~10s; power it on physically to recover",
  "关机指令下发失败: {0}": "Failed to send shutdown command: {0}",
  "{0} 将于约 10 秒后重启，本页会短暂失联，恢复后自动刷新":
    "{0} will reboot in ~10s; this page disconnects briefly and reloads automatically",
  "{0} 将于约 10 秒后重启，稍后刷新即可查看状态":
    "{0} will reboot in ~10s; refresh later to check the status",
  "PVE 服务状态": "PVE Service Status",
  "启动状态检查": "Boot Status Check",
  "错误日志速查": "Error Log Digest",
  "网络诊断": "Network Diagnostics",
  // 概览表格 / 虚机操作
  "启动": "Start",
  "强制停止": "Force Stop",
  "重启": "Reboot",
  "迁移": "Migrate",
  "模板": "Template",
  "选择": "Select",
  "名称": "Name",
  "内存": "Memory",
  "IP 地址": "IP Address",
  "运行时长": "Uptime",
  "开机自启": "Autostart",
  "备注": "Notes",
  "模板无法开机/关机": "Templates cannot be started/stopped",
  "当前集群只有本机一个节点，无处可迁": "Only one node in the cluster; nothing to migrate to",
  "迁移到集群内其它节点": "Migrate to another cluster node",
  "已开启开机自启（点击关闭）": "Autostart enabled (click to disable)",
  "未开启开机自启（点击开启）": "Autostart disabled (click to enable)",
  "已开启 {0} 的开机自启": "Autostart enabled for {0}",
  "已关闭 {0} 的开机自启": "Autostart disabled for {0}",
  "设置开机自启失败: {0}": "Failed to set autostart: {0}",
  "点击添加": "Click to add",
  "点击编辑备注": "Click to edit note",
  "备注已保存": "Note saved",
  "保存备注失败: {0}": "Failed to save note: {0}",
  "节点: {0}": "Node: {0}",
  "共 {0} 条 · 第 {1}/{2} 页": "{0} total · Page {1}/{2}",
  "上一页": "Prev",
  "下一页": "Next",
  "{0} 条/页": "{0} / page",
  "已选 {0} 个虚机/容器": "{0} selected",
  "请先勾选虚机/容器": "Please select VMs/containers first",
  "选中的虚机/容器均与「{0}」状态不匹配": "Selected VMs/containers do not match the '{0}' state",
  "{0} {1} 个虚机": "{0} {1} VM(s)",
  "（另有 {0} 个状态不匹配将跳过）": " ({0} skipped due to state mismatch)",
  "确定要批量{0}吗？": "Bulk {0}?",
  "批量{0}：成功 {1}，失败 {2}（{3}）": "Bulk {0}: {1} succeeded, {2} failed ({3})",
  "批量{0}指令已下发（{1} 个）": "Bulk {0} issued ({1})",
  "节点": "Node",
  "一键诊断 · {0}": "Diagnostics · {0}",
  "将重启节点 {0} 的 PVE 核心服务（pve-cluster / pvedaemon / pvestatd / pve-firewall / pveproxy）。\n\n":
    "Restart the PVE core services on node {0} (pve-cluster / pvedaemon / pvestatd / pve-firewall / pveproxy).\n\n",
  "⚠ 这是控制机：WebUI 与工具箱会短暂中断数秒，期间页面可能失联；不会重启整机，虚拟机不受影响。":
    "⚠ This is the control node: the WebUI and toolbox pause for a few seconds and this page may disconnect; the host is not rebooted and VMs are unaffected.",
  "不会重启整机，虚拟机不受影响；该节点 WebUI 可能短暂中断。":
    "The host is not rebooted and VMs are unaffected; this node's WebUI may pause briefly.",
  // 节点卡片硬件明细
  "目录": "Directory",
  "空闲": "Idle",
  "该介质的安全线：{0}℃": "Safe threshold for this media: {0}℃",
  "掉盘告警：/dev/{0} 已消失，请检查磁盘链路/供电":
    "Disk warning: /dev/{0} disappeared; check the link/power",
  "掉盘告警：{0} 已消失，请检查磁盘链路/供电":
    "Disk warning: {0} disappeared; check the link/power",
  "收起磁盘": "Collapse disks",
  "还有 {0} 块磁盘": "{0} more disks",
  "内核 {0}": "Kernel {0}",
  "主板 {0}": "Board {0}",
  "芯片组 {0}": "Chipset {0}",
  "CPU 插槽　已用 {0}/共 {1}": "CPU sockets — {0}/{1} used",
  "空": "Empty",
  "{0} 核": "{0} cores",
  "{0} 线程": "{0} threads",
  "CPU 频率　平均 {0}": "CPU frequency — avg {0}",
  "CPU 温度": "CPU temperature",
  "系统负载": "System load",
  "(1/5/15分钟)": "(1/5/15 min)",
  "收起 CPU 信息": "Collapse CPU info",
  "还有 {0} 条 CPU 信息": "{0} more CPU rows",
  "内存插槽　已用 {0}/共 {1}": "Memory slots — {0}/{1} used",
  "内存插槽 已用 {0}/共 {1}": "Memory slots — {0}/{1} used",
  "收起内存明细": "Collapse memory details",
  "还有 {0} 根内存条": "{0} more memory modules",
  "未探测到物理网卡": "No physical NIC detected",
  "无线": "Wireless",
  "有线": "Wired",
  "聚合": "Bonded",
  "桥接": "Bridge",
  "管理口": "Mgmt",
  "（整机吞吐）": " (total throughput)",
  "收起网卡": "Collapse NICs",
  "还有 {0} 个网卡": "{0} more NICs",
  "未探测到显卡": "No GPU detected",
  "vGPU 占用": "vGPU in use",
  "宿主使用": "Host in use",
  "未使用（可释放）": "Unused (reclaimable)",
  "未使用（无驱动）": "Unused (no driver)",
  "该设备没有被任何虚机直通，但驱动被 vfio 占用着，宿主机也用不了；可到「直通 → 回收直通设备」把它要回来":
    "No VM is using this device, but the driver is held by vfio and the host cannot use it either. Use 'Passthrough → Reclaim Devices' to take it back.",
  "该设备没有被任何虚机直通，宿主机也没有驱动在用；可到「直通 → 回收直通设备」尝试装回原驱动":
    "No VM is using this device and the host has no driver bound. Use 'Passthrough → Reclaim Devices' to rebind the original driver.",
  "收起硬件明细": "Collapse hardware details",
  "展开硬件明细": "Expand hardware details",
  "已运行 ": "Uptime ",
  "虚机 {0}/{1}": "{0}/{1} VMs",
  "（离线）": " (offline)",
  "全部": "All",
  "全部节点": "all nodes",
  "节点 {0}": "node {0}",
  "点击筛选{0}的虚机/容器；数字为该范围虚机/容器的 运行中/总数（不含模板）":
    "Click to filter VMs/containers {0}; numbers are running/total (templates excluded)",
  "{0} 块": "{0} disks",
  "{0} 个": "{0} NICs",
  "磁盘": "Disk",
  "网卡": "NIC",
  "显卡": "GPU",
  "硬盘": "Disk",
  "集群无仲裁": "Cluster has no quorum",
  "在线 {0} 台{1}": "Online {0}{1}",
  "、不可达 {0} 台（{1}）": ", unreachable {0} ({1})",
  "PVE 已把 /etc/pve 置为只读：建机、改配置等写操作都会报 no quorum":
    "PVE has made /etc/pve read-only: create/modify operations fail with no quorum",
  "集群仲裁正常": "Cluster quorum OK",
  "在线 {0}/{1} 台 · 预期票数 {2}": "Online {0}/{1} · expected votes {2}",
  "预期票数已被下调（{0} < {1}）": "Expected votes lowered ({0} < {1})",
  "集群降级：未取到该节点信息": "Cluster degraded: node info unavailable",
  "操作 ▾": "Actions ▾",
  "临时取得仲裁（等价 pvecm expected）：把该离线节点的票数排除出仲裁计算，使本机重新可写（只改运行时票数，不改集群配置、不删节点、不影响虚机）":
    "Temporary quorum (same as pvecm expected): exclude this offline node's vote so this host becomes writable again (runtime votes only).",
  "节点数据加载失败：{0}": "Failed to load node data: {0}",
  "直通占用": "Passthrough",
  ",": ", ",
  "，": ", ",
  "更新于 {0}（每 10 秒自动刷新）": "Updated at {0} (auto-refresh every 10s)",
  "确定要{0} {1} 吗？": "{0} {1}?",
  "正在启动 {0} ...": "Starting {0} ...",
  "{0}指令已发送 ({1})": "{0} command sent ({1})",
  "操作失败: {0}": "Action failed: {0}",
  "{0} 已成功启动": "{0} started successfully",
  "{0} 启动失败（10 秒内未进入运行状态，请查看执行日志排查，常见原因：磁盘权限/镜像损坏）":
    "{0} failed to start (not running within 10s; check the logs — common causes: disk permissions / corrupted image)",
  "（无输出）": "(no output)",
  "等待执行结果超时，请到「执行日志」查看完整输出":
    "Timed out waiting for the result; see the full output under Logs",
  "关闭": "Close",
  "名称不能为空": "Name cannot be empty",
  "名称长度不能超过 63 个字符": "Name must be at most 63 characters",
  "只能包含小写字母、数字和连字符，且不能使用下划线":
    "Only lowercase letters, digits and hyphens are allowed (no underscore)",
  "不能以连字符开头或结尾": "Cannot start or end with a hyphen",
  "重命名 {0}（当前：{1}）\n已按标准主机名预填（系统-{2}），可修改":
    "Rename {0} (current: {1})\nPre-filled with the standard hostname (system-{2}), editable",
  // 传输中心：文件操作
  "清除已结束（{0}）": "Clear finished ({0})",
  "读取存储列表失败：{0}": "Failed to read storage list: {0}",
  "请选择一个存储": "Please select a storage",
  "请先选择存储": "Please select a storage first",
  "加载失败：{0}": "Load failed: {0}",
  "确定删除 {0} ？此操作不可恢复": "Delete {0}? This cannot be undone",
  "删除失败：{0}": "Delete failed: {0}",
  "该类型（{0}）不支持移动": "Type ({0}) cannot be moved",
  "获取目标存储失败：{0}": "Failed to get target storages: {0}",
  "没有其他可用于 {0} 的目标存储": "No other target storage available for {0}",
  "移动文件：{0}": "Move file: {0}",
  "已移动到 {0}": "Moved to {0}",
  "移动失败：{0}": "Move failed: {0}",
  "确定删除导入目录中的 {0} ？此操作不可恢复": "Delete {0} from the import directory? This cannot be undone",
  "确定删除 vBIOS ROM {0} ？删除后需重新上传": "Delete vBIOS ROM {0}? You will need to upload it again",
  "已删除 {0}": "Deleted {0}",
  "请先勾选要删除的文件": "Please select the files to delete first",
  "确定批量删除选中的 {0} 个文件？此操作不可恢复":
    "Delete the {0} selected files? This cannot be undone",
  "已删除 {0} 个，失败 {1} 个（{2}）": "Deleted {0}, failed {1} ({2})",
  "已批量删除 {0} 个文件": "Bulk deleted {0} files",
  "批量删除失败：{0}": "Bulk delete failed: {0}",
  "请先选择文件": "Please select a file first",
  "文件类型不匹配：{0} 是 LXC 容器模板，请把「类型」切换到「{1}」后再上传。":
    "Type mismatch: {0} is an LXC container template; switch Type to '{1}' and retry.",
  "文件类型不匹配：你选了「{0}」，但 {1} 不属于此类型。{2}":
    "Type mismatch: you chose '{0}' but {1} is not of that type. {2}",
  "文件过大：{0} 单文件上限 {1}，当前 {2}": "File too large: {0} limit is {1}, current {2}",
  "请选择目标存储（需支持容器模板 vztmpl 内容）":
    "Select a target storage (must support vztmpl content)",
  "秒传完成 ✓": "Instant upload done ✓",
  "{0} 秒传完成（目标已存在相同文件，未重复传输）":
    "{0} instant-uploaded (an identical file already exists)",
  "上传中 0%": "Uploading 0%",
  "上传中 {0}%": "Uploading {0}%",
  "已取消": "Cancelled",
  "{0} 上传已取消（已传分片保留，重选同一文件可续传）":
    "{0} upload cancelled (chunks kept; reselect the same file to resume)",
  "合并中…": "Merging...",
  "{0} 已停止等待（分片已收齐、服务端合并已开始，文件仍会生成）":
    "{0} stopped waiting (chunks received; server-side merge continues)",
  "上传失败": "Upload failed",
  "下载": "Download",
  "删除失败": "Delete failed",
  "请先选择要预热的虚机模板": "Select a VM template to warm up first",
  "已复制预热日志": "Warmup log copied",
  "暂无": "None",
  "展开": "Expand",
  "收起": "Collapse",
  "：": ": ",
  "；": "; ",
  "请把「类型」切换到「{0}」后再上传。": "Switch Type to '{0}' and retry.",
  "该文件格式暂不支持上传。": "This file format is not supported.",
  "服务端合并失败": "Server-side merge failed",
  "合并仍在后台进行，稍后可到列表确认": "Merge still running in the background; check the list later",
  "上传完成 ✓": "Upload complete ✓",
  "{0} 上传完成": "{0} upload complete",
  "已清理 {0} 个文件，释放 {1}": "Cleared {0} files, freed {1}",
  "清空失败：{0}": "Clear failed: {0}",
  "确定清理 {0} 上「超过保留天数」的过期缓存？\n只删除很久未用（超期）的条目，不影响近期在用缓存。":
    "Clean expired cache on {0} (older than the retention period)?\nOnly long-unused entries are removed; recent cache is untouched.",
  "已清理 {0} 个过期条目，释放 {1}{2}": "Cleared {0} expired entries, freed {1}{2}",
  "清理失败：{0}": "Cleanup failed: {0}",
  "虚机模板列表加载失败": "Failed to load the VM template list",
  "{0}是共享存储服务端，模板本机直读，无需预热":
    "{0} is the shared storage server; templates are read locally, no warm-up needed",
  "确定把该模板预热到 {0}？\n会在目标节点本机盘上拉取一份缓存（10G 级模板可能十几分钟），期间可在「执行日志」查看进度。":
    "Warm this template up to {0}?\nA cache copy is pulled to the target node's local disk (a 10G template may take ~10 minutes); progress is visible under Logs.",
  "[任务已提交] {0}": "[Job submitted] {0}",
  "提交失败：{0}": "Submit failed: {0}",
  "[结束] 状态：{0}": "[Done] status: {0}",
  "[进度查询中断] {0}": "[Progress polling interrupted] {0}",
  "上次上传「{0}」被中断，请重新选择文件":
    "The previous upload of '{0}' was interrupted; please select the file again",
  "（选择「导出到存储」后显示该存储已导出的磁盘镜像）":
    "(Exported disk images appear here after choosing 'Export to storage')",
  "该存储暂无已导出文件": "No exported files in this storage",
  "确认删除导出文件 {0}？此操作不可恢复": "Delete exported file {0}? This cannot be undone",
  "删除失败: {0}": "Delete failed: {0}",
  "请先在 vBIOS ROM 下拉中选择要删除的文件": "Select a vBIOS ROM file to delete first",
  "确定删除 vBIOS ROM {0} 吗？删除后需重新上传。":
    "Delete vBIOS ROM {0}? You will need to upload it again.",
  "没有可同步的 vBIOS（先上传 ROM）": "No vBIOS to sync (upload a ROM first)",
  "已同步到 {0} 个节点": "Synced to {0} nodes",
  "成功 {0} 个，失败 {1} 个：{2}": "{0} succeeded, {1} failed: {2}",
  "同步失败: {0}": "Sync failed: {0}",
  "确定删除缓存「{0}」？\n删除后该节点下次建机 / 还原需重新从共享存储拉取（首次较慢）。":
    "Delete cache '{0}'?\nThe next VM create/restore on this node will pull from shared storage again (slower).",
  "节点「{0}」": "node '{0}'",
  "确定清空 {0} 上的全部缓存？\n请勿在拉取 / 建机任务执行中操作；清空后该节点下次建机需重新拉取。":
    "Clear all cache on {0}?\nDo not run this while a pull/create task is active; the next create will pull again.",
  "（{0}）": " ({0})",
  "预热模板缓存": "Warm Up Template Cache",
  "准备中…": "Preparing...",
  "提交失败": "Submit failed",
  "拉取中 {0}%": "Pulling {0}%",
  "已完成": "Completed",
  "已结束": "Finished",
  "未选择": "Not selected",
  "已删除": "Deleted",
  "开始预热": "Start Warmup",
  "清除已结束": "Clear finished",
  "选择虚机模板…": "Select VM template...",
  "暂无进行中的传输": "No active transfers",
  "完成": "Done",
  "取消上传（已传分片保留，重选同一文件可续传）":
    "Cancel upload (chunks kept; reselect the same file to resume)",
  "强制取消下载": "Force cancel download",
  "该存储暂无内容": "No content in this storage",
  "虚机模板": "VM template",
  "ISO 镜像": "ISO image",
  "容器模板": "CT template",
  "配置片段": "Snippets",
  "磁盘镜像": "Disk image",
  "该存储仅含只读内容（磁盘镜像 / 容器），此面板不提供操作":
    "This storage only has read-only content (disk images / containers); no actions here",
  "全选本组": "Select group",
  "只读": "Read-only",
  "容器": "Container",
  "导入": "Import",
  "移动": "Move",
  "源：": "Source: ",
  "。同盘瞬时改名，跨盘复制后删除（大文件较慢，勿关页）":
    ". Same-disk moves are instant renames; cross-disk moves copy then delete (slow for large files — keep the page open).",
  "目标存储": "Target Storage",
  "目标目录": "Target Directory",
  "目标子目录": "Target Subdirectory",
  "已被 VM/CT 引用时（挂载的 ISO、选定的备份等），移动后引用失效，请先解除引用":
    "If referenced by a VM/CT (mounted ISO, selected backup, etc.), the reference breaks after the move — detach it first.",
  "云镜像（cloud-images，含 cloud-init，供云镜像建机）":
    "Cloud image (cloud-images, with cloud-init, for cloud-image VM creation)",
  "磁盘镜像（disk-images / import，普通磁盘，供虚机磁盘导入）":
    "Disk image (disk-images / import, plain disk, for VM disk import)",
  "默认导入目录": "Default import directory",
  "存储：": "Storage: ",
  "，当前位置：": ", current location: ",
  "。选择目标子目录后，文件（含元数据侧车）将移动到该目录。":
    ". After choosing a target subdirectory, the file (with metadata sidecars) is moved there.",
  "（可用 {0}）": " ({0} free)",
  "（无支持容器模板的共享存储）": " (no shared storage supports CT templates)",
  "网络中断或连接被重置": "Network interrupted or connection reset",
  "上传已取消": "Upload cancelled",
  "已按扩展名匹配「{0}」；该扩展名也可能属于其它类型，请确认":
    "Matched '{0}' by extension; that extension may belong to other types — please confirm",
  "已按文件扩展名自动选择「{0}」": "Auto-selected '{0}' by file extension",
  "上传失败: {0}": "Upload failed: {0}",
  "该节点未启用缓存加速（未找到可用的本机存储落点）":
    "Cache acceleration is not enabled on this node (no usable local storage target found)",
  "不限（仅按保留天数）": "Unlimited (retention days only)",
  "已用 {0} / {1}": "Used {0} / {1}",
  " · 盘剩余 {0}": " · {0} free",
  "策略：缓存不超过本机盘 {0}%": "Policy: cache at most {0}% of the local disk",
  " · 超过 {0} 天未用自动清理": " · auto-clean after {0} days unused",
  "该节点即共享存储服务端：数据源就在本机盘上，建机 / 还原直接本地读取，无需缓存":
    "This node is the shared storage server: data sources are local, create/restore reads locally — no cache needed",
  "该节点经共享存储网络读取数据源：缓存可显著加速本节点的建机与还原":
    "This node reads data sources over shared storage; caching significantly speeds up create/restore here",
  "该节点无需缓存，此处保持为空。": "This node needs no cache; the list stays empty.",
  "该节点暂无缓存（首次建机、还原或预热时会自动拉取）":
    "No cache on this node yet (pulled automatically on first create/restore or warm-up)",
  "残留（缺元数据）": "Orphan (missing metadata)",
  "拉取中或残留": "Pulling or orphan",
  "来源：{0}": "Source: {0}",
  "缓存条目（{0}）": "Cached items ({0})",
  "清理过期": "Clean expired",
  "清空缓存": "Clear cache",
  "请选择或填写有效的镜像 URL": "Please select or enter a valid image URL",
  "云镜像": "Cloud image",
  "下载失败: {0}": "Download failed: {0}",
  "下载失败": "Download failed",
  "云镜像下载中 {0}…": "Downloading cloud image {0}…",
  "已取消：{0}": "Cancelled: {0}",
  "✓ 云镜像 {0} 下载完成": "✓ Cloud image {0} downloaded",
  "✕ 下载失败: {0}": "✕ Download failed: {0}",
  "✕ 下载任务丢失，请重试": "✕ Download task lost, please retry",
  "任务丢失": "Task lost",
  "云镜像下载中 {0} — {1}%": "Downloading cloud image {0} — {1}%",
  "输入关键字搜索…": "Type to search...",
  "（无匹配项）": "(no match)",
  "预设源读取失败，已回退内置列表": "Failed to read presets; fell back to the built-in list",
  "已列出 {0} 个镜像{1}": "Listed {0} images{1}",
  "列表为空：{0}": "List is empty: {0}",
  "暂无可用镜像预设": "No image presets available",
  "中科大 USTC": "USTC Mirror",
  "默认": "Default",
  "pvewebtools（存储信息暂不可用，仍按共享存储落盘）":
    "pvewebtools (storage info unavailable; still written to shared storage)",
  "下载中 {0}%": "Downloading {0}%",
  "下载完成 ✓": "Download complete ✓",
  "校验中…": "Verifying...",
  "✓ {0}/{1} 可用": "✓ {0}/{1} available",
  "，不可用：{0}": ", unavailable: {0}",
  "以下源不可用：{0}": "These sources are unavailable: {0}",
  "所有预设源均可访问": "All preset sources are reachable",
  "校验失败": "Verification failed",
  "校验失败: {0}": "Verification failed: {0}",
  "名称": "Name",
  "删除": "Delete",
  "已保存 ✓": "Saved ✓",
  "预设源已保存": "Presets saved",
  "保存失败: {0}": "Save failed: {0}",
  "重置中…": "Resetting...",
  "请求中…": "Requesting...",
  "未知源": "unknown source",
  "已恢复默认 ✓": "Defaults restored ✓",
  "预设源已重置为默认": "Presets reset to default",
  "重置失败: {0}": "Reset failed: {0}",
  "读取中…": "Reading...",
  "读取失败：{0}": "Read failed: {0}",
  "读取各节点缓存信息失败（节点可能离线）。":
    "Failed to read cache info from nodes (nodes may be offline).",
  "本机无需缓存，集群内其他节点缓存模板后，有助于加速建机。":
    "This host needs no cache; caching templates on other cluster nodes speeds up VM creation.",
  "这些节点的模板目录都在各自本机盘上，建机 / 还原直接本地读取，无需缓存：{0}。":
    "These nodes keep template directories on their local disks, so create/restore reads locally — no cache needed: {0}.",
  "没有需要缓存的节点。": "No node needs caching.",
  "（未能读取：{0}，可能离线）": " (could not read: {0}, possibly offline)",
  // 存储管理表单字段
  "内容": "Content",
  "NFS 服务器": "NFS Server",
  "导出路径": "Export Path",
  "挂载选项 (vers=3,nolock,...)": "Mount options (vers=3,nolock,...)",
  "服务器": "Server",
  "共享名": "Share Name",
  "用户名": "Username",
  "密码": "Password",
  "CephFS 名": "CephFS Name",
  "Monitors (逗号分隔)": "Monitors (comma-separated)",
  "Pool 名": "Pool Name",
  "PBS 服务器": "PBS Server",
  "用户名 (user@realm)": "Username (user@realm)",
  "ESXi 服务器": "ESXi Server",
  "容器": "Container",
  "配置": "Snippets",
  "备份": "Backup",
  // LXC 模板 / 集群换源
  "系统镜像": "System images",
  "TurnKey 应用": "TurnKey apps",
  "邮件服务器": "Mail server",
  "其他": "Other",
  "不可达": "unreachable",
  "⚠ 集群 CT 模板源不一致：本机 {0}={1}，另有 {2} 个节点源不同（建 CT 时各节点可能拉到不同版本）。":
    "⚠ Cluster CT template sources differ: this host {0}={1}, with {2} other node(s) using different sources (CT creation may pull different versions).",
  "不同源节点：{0}。": "Nodes with different sources: {0}.",
  "不可达节点：{0}。": "Unreachable nodes: {0}.",
  "一致节点 {0} 个。": "{0} node(s) consistent.",
  "批量换成": "Batch switch to",
  "安全源": "Security source",
  "清华 TUNA": "TUNA Mirror (Tsinghua)",
  "浙江大学 ZJU": "ZJU Mirror",
  "山东大学 SDU": "SDU Mirror",
  "官方源": "Official",
  "镜像站源": "Mirror",
  "一键批量换源": "Batch Switch Sources",
  "忽略": "Dismiss",
  "提交中…": "Submitting...",
  "提交失败：{0}": "Submit failed: {0}",
  "已对 {0}/{1} 个节点提交换源任务，执行中…": "Submitted source switch for {0}/{1} nodes, running...",
  "换源进度：{0}/{1} 完成": "Switch progress: {0}/{1} done",
  "（{0} 个节点提交失败）": " ({0} node(s) failed to submit)",
  "✓ 批量换源完成：{0}/{1} 成功": "✓ Batch switch done: {0}/{1} succeeded",
  "；失败 {0} 个：{1}": "; {0} failed: {1}",
  "。建议稍后点「刷新模板列表」加载新源模板。":
    ". Click 'Refresh Templates' later to load templates from the new source.",
  "（暂无分类）": "(no categories)",
  "全部分类（{0}）": "All categories ({0})",
  "（该分类暂无模板）": "(no templates in this category)",
  "刷新索引中…": "Refreshing index...",
  "列表加载失败": "Failed to load the list",
  "模板列表加载失败: {0}": "Failed to load template list: {0}",
  "（暂无可用模板）": "(no templates available)",
  "暂无可用模板": "No templates available",
  "，已隐藏 {0} 个上游已下架的模板": ", hid {0} templates removed upstream",
  "已列出 {0} 个模板{1}": "Listed {0} templates{1}",
  "已列出 {0} 个模板{1}（{2}）": "Listed {0} templates{1} ({2})",
  "请选择要下载的模板": "Please select a template to download",
  "LXC 模板下载中 {0}…": "Downloading LXC template {0}…",
  "✓ LXC 模板 {0} 下载完成": "✓ LXC template {0} downloaded",
  "LXC 模板下载中 {0} — {1}%": "Downloading LXC template {0} — {1}%",
  "ISO 镜像": "ISO image",
  "配置片段": "Snippets",
};

// 动态文案翻译：英文时查表，未命中回退中文原文
function tr(s) {
  if (typeof currentLang !== "function" || currentLang() !== "en") return s;
  const v = window.I18N_DYN[s];
  return v !== undefined ? v : s;
}

// 带参数的动态文案：trf("确定{0}存储「{1}」？", action, name)
function trf(tpl, ...args) {
  let out = tr(tpl);
  args.forEach((a, i) => { out = out.split("{" + i + "}").join(String(a)); });
  return out;
}

// ---------------------------------------------------------------------------
// 帮助手册英文版：英文时整块替换 #viewHelp 的 innerHTML。
// 结构与中文版保持一致；超长说明做了必要压缩，保留全部操作路径。
// ---------------------------------------------------------------------------
window.I18N_HELP_EN = `
<div class="section-head">
  <h2>Help</h2>
  <span class="muted u-text13" >PVE WebTools Guide</span>
</div>

<details class="help-sec" open>
  <summary>Quick Start</summary>
  <ul>
    <li>Open <span class="mono">&lt;http or https&gt;://&lt;PVE_IP&gt;:8899</span> (default port 8899; https when TLS is enabled). Login is required; the default account is <span class="mono">pvewebtools</span> (entering pvewebtools alone equals pvewebtools@pve).</li>
    <li>Five tabs: <b>Overview / Nodes / Toolbox / Transfer / Logs</b>.</li>
    <li>Overview refreshes every 10 seconds; use <b>Refresh</b> (top right) to pull data manually.</li>
    <li><b>Help</b> (top right, next to Refresh) opens this guide; <b>Settings</b> lets you change the login password or log out.</li>
    <li>Every config change is backed up automatically and each tool offers <b>Restore from backup</b>, so a bad change can be reverted.</li>
  </ul>
</details>

<details class="help-sec">
  <summary>Login &amp; Access (HTTP / HTTPS)</summary>
  <p style="font-size:13px;font-weight:600;margin:0 0 6px">Login</p>
  <ul>
    <li>Default account <span class="mono">pvewebtools</span>, initial password <span class="mono">pvewebtools</span>; <b>changing it is mandatory on first login</b>. If PVE has TFA enabled, the one-time code is required too.</li>
    <li>The session is an HMAC-signed cookie (<span class="mono">pwt_session</span>) valid for <b>12 hours</b>; re-login is needed after expiry, a service restart or a port change.</li>
    <li>Forgot password: <span class="mono">pveum passwd pvewebtools@pve</span>. To disable the login gate entirely (trusted LAN only), start with <span class="mono">--no-auth</span>.</li>
  </ul>
  <p class="u-subhead">HTTP or HTTPS</p>
  <ul>
    <li>Without arguments the server uses <b>HTTP</b> (plaintext, including credentials); add <span class="mono">--tls</span> to encrypt, and certificates are located automatically.</li>
    <li>Certificate lookup order: env <span class="mono">PVE_WEBTOOLS_TLS_CERT/KEY</span> → <span class="mono">tls/</span> or <span class="mono">certs/</span> in the program directory (<span class="mono">fullchain.pem</span>+<span class="mono">privkey.pem</span>, or <span class="mono">cert.pem</span>+<span class="mono">key.pem</span>) → PVE's own certificate <span class="mono">/etc/pve/local/pve-ssl.pem|key</span>.</li>
    <li>PVE's own certificate triggers a browser warning (it is issued for port 8006); the link is still encrypted. Put your own certificate in <span class="mono">tls/</span> for a trusted lock.</li>
    <li><span class="mono">install.sh</span> auto-detects these certificates and writes <span class="mono">--tls</span> into the systemd unit, so production deployments are usually HTTPS; manual <span class="mono">python3 -m core.web.server 8899</span> defaults to HTTP.</li>
  </ul>
</details>

<details class="help-sec">
  <summary>What Each Tab Does</summary>
  <ul>
    <li><b>Overview</b>: live node CPU / memory / disk / NIC / GPU summary; a unified VM and container list with search, filtering, paging, bulk start/stop, autostart toggle, rename and full config view.</li>
    <li><b>Nodes</b>: cluster node list; <b>+ Join Node</b> adds a new PVE host to the cluster and automatically mounts shared storage and syncs vBIOS. Each card has an <b>Actions</b> dropdown (reboot node, restart PVE services, one-click diagnosis, shutdown). The toolbar's <b>Fix Shared Storage</b> button repairs all nodes at once: it fixes the NFS export side first, then remounts clients and links vBIOS; offline nodes are skipped.</li>
    <li><b>Nodes · Temporary Quorum</b>: in a two-node cluster, losing one node removes quorum and makes <span class="mono">/etc/pve</span> read-only, so <b>all write operations fail</b>. Use <b>Temporary Quorum</b> (equivalent to <span class="mono">pvecm expected</span>) to lower the expected vote count and restore writes. It only changes the runtime vote count and expires after a corosync restart; use <b>Restore Quorum</b> afterwards. The button only appears when online and unreachable node counts are equal (an even cluster losing exactly half).</li>
    <li><b>Toolbox</b>: 50 operations tools grouped by category, searchable; high-risk actions require typing the tool name. <b>VM / Container Ops</b> includes create, snapshot, clone, backup, scheduled power, migration, plus <b>in-guest Docker install</b> and <b>one-click K8S deploy</b> (executed via Guest Agent, without touching the PVE host).</li>
    <li><b>Transfer</b>: upload VM templates / cloud images / disk images / vBIOS ROM to shared storage; download official cloud images and LXC templates; browse and bulk-delete storage content.</li>
    <li><b>Logs</b>: tool task history with step timeline and full log review; filter by status and bulk-clear by time.</li>
  </ul>
</details>

<details class="help-sec">
  <summary>Using the Toolbox</summary>
  <ul>
    <li>Open <b>Toolbox</b>: tools are listed by category on the left and can be filtered by name. Categories are <b>Daily Optimization / Boot &amp; Kernel / Hardware Passthrough / VM &amp; Container Ops / Network / Storage &amp; Disk / Diagnostics &amp; Rescue</b>; most categories start with a one-click tool that covers common optimizations.</li>
    <li>Steps: pick a tool → fill parameters → click <b>Execute</b>. Confirmation depends on risk: <span class="risk info">read-only</span> runs directly; <span class="risk low">normal</span> asks once; <span class="risk high">high-risk</span> requires typing the tool name exactly (validated server-side).</li>
    <li>Some tools show <b>prerequisite hints</b> (for example, changing software sources before updating packages); follow the order to avoid failures.</li>
    <li>The <b>Execution Node</b> at the top of the dialog decides where the task runs (default is the local control node). VM/container operations use that node's local <span class="mono">qm/pct</span> and <b>only affect VMs on the executor node</b>; switch the executor first to reach VMs on other nodes, otherwise the server rejects the request and tells you which node owns the VM.</li>
    <li>Long-running tasks continue in the background with live logs; closing the dialog does not stop them — check results under <b>Logs</b>.</li>
  </ul>
</details>

<details class="help-sec">
  <summary>Creating a Virtual Machine</summary>
  <p style="font-size:13px;font-weight:600;margin-bottom:6px">① From a VM template (built on a .vma file)</p>
  <ol>
    <li>In <b>Transfer → Upload Files</b>, choose <b>VM template</b> and upload a <span class="mono">.vma / .vma.zst</span> to shared storage.</li>
    <li>In <b>Toolbox → VM &amp; Container Ops → Create from Template</b>, pick the template you just uploaded.</li>
    <li>Set CPU / memory / name and, if needed, BIOS, machine type and data disk, then create.</li>
  </ol>
  <p class="u-subhead">② From a cloud image (Cloud-Init auto init)</p>
  <ol>
    <li>In <b>Transfer → Get Cloud Image</b>, download a version, or upload an existing cloud image.</li>
    <li>In <b>Toolbox → VM &amp; Container Ops → Create from Cloud Image</b>, pick the image and set CPU / memory / name.</li>
    <li>Enable Cloud-Init and fill in hostname, login user and password, IP (DHCP or static) and DNS.</li>
    <li>On first boot initialization runs automatically and qemu-guest-agent is installed and enabled.</li>
  </ol>
  <p class="u-subhead">③ Create an LXC container (from a downloaded template)</p>
  <ol>
    <li>In <b>Transfer → Get LXC Template</b>, download a version to storage (shared storage pvewebtools is recommended).</li>
    <li>In <b>Toolbox → VM &amp; Container Ops → Create LXC Container</b>, pick the template and set CPU / memory / hostname.</li>
    <li>Set bridge / static IP (DHCP or static) / root password and whether it is unprivileged; check <b>Start after deploy</b> if desired.</li>
  </ol>
  <p class="muted u-text125-mt10" >Templates and images live on shared storage, so any node in the cluster can use them.</p>
</details>

<details class="help-sec">
  <summary>Hardware Passthrough (GPU / NIC / PCIe / USB / Disk)</summary>
  <ol>
    <li>Run <b>Passthrough Pre-check</b> to confirm CPU virtualization, IOMMU, group isolation and driver usage.</li>
    <li>On first use run <b>Enable Hardware Passthrough</b> (IOMMU + vfio + driver masking), then <b>reboot the host</b>.</li>
    <li>After reboot choose the passthrough tool by device type: NIC / GPU / PCIe / USB / Disk. For integrated GPUs you can pick compute-only passthrough or (Intel) display output with legacy-igd; discrete GPUs support x-vga primary and a vBIOS ROM.</li>
    <li>For vBIOS, first upload it via <b>Transfer → Upload Files</b> (type vBIOS); the tool syncs it to all nodes automatically.</li>
    <li>Devices in the same IOMMU group are <b>passed through as a whole group</b>. A <b>safety gate</b> rejects the operation if the group would take away the storage controller hosting the host's active disks, or if safety cannot be confirmed — nothing is changed and no shutdown occurs.</li>
  </ol>
  <p class="muted u-text125-mt10" >To undo: use <b>Remove All Passthrough</b> on the VM first, then <b>Reclaim Passthrough Devices</b> to unbind vfio and rebind the original driver (driver masking is also removed, so it reloads after reboot).</p>
</details>

<details class="help-sec">
  <summary>Joining a Cluster / Scaling Out</summary>
  <ol>
    <li>In <b>Nodes → + Join Node</b>, enter the new host's address and root password.</li>
    <li>After joining, shared storage mounting and vBIOS symlink sync are done automatically.</li>
  </ol>
</details>

<details class="help-sec">
  <summary>FAQ (Find a Tool by Symptom)</summary>
  <p style="font-size:13px;font-weight:600;margin:0 0 6px">Services &amp; System</p>
  <ul>
    <li><b>Web UI unreachable / port 8006 down</b> → <b>Diagnostics &amp; Rescue → PVE Service Diagnostics</b>, then restart services in dependency order.</li>
    <li><b>Something is wrong but you cannot tell where</b> → <b>Diagnostics &amp; Rescue → Error Log Digest</b> aggregates journal + dmesg + failed units.</li>
    <li><b>Web UI rendering issues / VM start reports a component error</b> → <b>Diagnostics &amp; Rescue → Restore Official Components</b> reinstalls the Web UI or pve-qemu-kvm.</li>
    <li><b>Forgot the PVE login password</b> → <b>Daily Optimization → Reset PVE Password</b>.</li>
    <li><b>System disk almost full</b> → <b>Daily Optimization → Free System Space</b>.</li>
    <li><b>Root partition too small</b> → <b>Daily Optimization → PVE Root Resize</b> (remove swap or merge local-lvm into local).</li>
    <li><b>Package updates fail / slow downloads</b> → <b>Daily Optimization → Change Software &amp; LXC Sources</b>.</li>
    <li><b>Do not want automatic updates</b> → <b>Daily Optimization → System Update &amp; Lock</b>, choose <b>Block Updates</b>.</li>
    <li><b>Want to patch immediately</b> → the same tool, choose <b>Update Now</b>.</li>
    <li><b>Subscription popup on every login</b> → <b>Daily Optimization → Remove Subscription Popup</b>.</li>
    <li><b>Loud fans / high power draw</b> → <b>Daily Optimization → CPU Governor &amp; Power</b> (performance / balanced / power-save, persistent, Intel/AMD/ARM aware).</li>
    <li><b>Slow SSH login / typing lag</b> → <b>Daily Optimization → Optimize SSH Speed</b>.</li>
    <li><b>Wrong time / timezone</b> → <b>Daily Optimization → Time Sync</b> (NTP sync, RTC calibration, timezone change).</li>
    <li><b>Do all common optimizations at once</b> → <b>Daily Optimization → One-click Optimize</b>.</li>
    <li><b>Upgrade PVE 8 to 9</b> → <b>Daily Optimization → Upgrade PVE 8.x to 9.x</b>.</li>
          </ul>
  <p class="u-subhead">Boot &amp; Bootloader</p>
  <ul>
    <li><b>Cannot boot / boot entry lost</b> → start with <b>Boot &amp; Kernel → Boot Status</b> (kernel, boot args, passthrough state, EFI registration, existing backups).</li>
    <li><b>Add / remove kernel boot args</b> (iommu, nomodeset…) → <b>Boot &amp; Kernel → GRUB Config</b>.</li>
    <li><b>GRUB broken, want to revert</b> → <b>GRUB Config → Restore from backup</b>.</li>
    <li><b>New kernel should be the default</b> → <b>Boot &amp; Kernel → Kernel Manager</b> (install / set default / reboot).</li>
    <li><b>Too many old kernels filling the disk</b> → <b>Kernel Manager → Clean Old Kernels</b>.</li>
    <li><b>EFI entries out of sync / ESP not registered</b> → <b>Boot &amp; Kernel → EFI Boot Maintenance</b> (BIOS boot is skipped automatically).</li>
  </ul>
  <p class="u-subhead">Network</p>
  <ul>
    <li><b>No connectivity / DNS failure / IPv6 issues</b> → <b>Network → One-click Diagnostics</b> shows interfaces, connectivity, DNS and IPv6 at once.</li>
    <li><b>Check a specific address</b> → <b>Network → Connectivity Test</b> (Ping + DNS / IPv6 readiness).</li>
    <li><b>Just look at current state</b> → <b>Network → Network Info</b> (read-only).</li>
    <li><b>Afraid of losing access after NIC/bridge changes</b> → <b>Network → Network Config</b>: auto backup before changes, restore if needed.</li>
    <li><b>Create a bridge / VLAN</b> → <b>Network → Bridge &amp; VLAN</b> (deletion has double protection).</li>
  </ul>
  <p class="u-subhead">Storage &amp; Disks</p>
  <ul>
    <li><b>Check disk health</b> (SMART / power-on hours / temperature) → <b>Storage &amp; Disk → Storage Overview</b>, deep check.</li>
    <li><b>Quick view of usage</b> → the same tool, <b>Quick Overview</b>.</li>
    <li><b>Wipe an old disk for reuse</b> → <b>Storage &amp; Disk → Disk Partition &amp; Format</b> (wipe signatures / full overwrite / SSD secure erase; in-use disks are blocked).</li>
    <li><b>Wrong image format</b> (raw / qcow2 / vmdk) → <b>Storage &amp; Disk → Disk Format Convert</b>.</li>
    <li><b>Migrate a VM to VMware / Hyper-V / public cloud</b> → <b>Storage &amp; Disk → Disk Export</b>.</li>
    <li><b>Turn an existing image into a VM disk</b> → <b>Storage &amp; Disk → Disk Import</b>.</li>
    <li><b>Add / remove a VM disk</b> → <b>Storage &amp; Disk → VM Disk Add/Remove</b> (next free slot is auto-filled; removal can delete or just detach).</li>
  </ul>
  <p class="u-subhead">Transfer</p>
  <ul>
    <li><b>Upload VM template / cloud image / disk image / vBIOS ROM</b> → <b>Transfer → Upload Files</b>; choose the type for the target directory, then all nodes can use it.</li>
    <li><b>Download official cloud images</b> (Ubuntu / Debian / Alma / Rocky…) → <b>Transfer → Get Cloud Image</b>; picking a version fills the URL.</li>
    <li><b>Download LXC templates</b> (Debian / Ubuntu / Alpine…) → <b>Transfer → Get LXC Template</b>; the list comes from local pveam, and <b>Refresh Templates</b> pulls the latest upstream list.</li>
    <li><b>Too many old files on shared storage</b> → <b>Transfer → Storage Content</b>, browse and bulk delete.</li>
    <li><b>Creating VMs / restoring from shared storage is slow</b> → check the <b>[diagnose]</b> line at the start of the task log: it compares link speed with measured throughput (a 100M NIC is ~12MB/s, which is the physical limit). Tools enable <span class="mono">nconnect=8</span> on new mounts / repairs (with automatic fallback); existing mounts need a remount in a maintenance window.</li>
  </ul>
  <p class="u-subhead">Hardware Passthrough</p>
  <ul>
    <li><b>Can this device be passed through?</b> → run <b>Hardware Passthrough → Pre-check</b> (CPU virtualization / IOMMU / group isolation / driver usage).</li>
    <li><b>Which VM owns a device?</b> → <b>Passthrough Overview</b> lists PCIe / USB / RDM assignments for all VMs.</li>
    <li><b>First-time passthrough</b> → <b>Enable Hardware Passthrough</b> (IOMMU + vfio + driver masking at once, <b>effective after reboot</b>).</li>
    <li><b>Device not recognized in the VM / GPU Code 43</b> → <b>GPU Passthrough</b>; GPUs prone to Code 43 get recommended args automatically.</li>
    <li><b>Worried about losing host access when passing a NIC</b> → <b>NIC Passthrough</b> blocks the management NIC automatically.</li>
    <li><b>USB devices / capture card / sound card for a VM</b> → <b>PCIe/USB Passthrough</b> (USB supports hotplug).</li>
    <li><b>Pass a whole disk to a VM</b> → <b>Disk Passthrough</b>: RDM block mapping is most compatible; PCIe mode exposes native SMART.</li>
    <li><b>Remove all passthrough from a VM</b> → <b>Remove All Passthrough</b> (a running VM is stopped first and started again afterwards; PCIe devices return to the host without reboot).</li>
    <li><b>Device unused but the host cannot use it</b> (Overview shows "unused (reclaimable)") → <b>Reclaim Passthrough Devices</b>, effective immediately.</li>
    <li><b>Host driver missing after passthrough</b> (Overview shows "no driver") → <b>Reclaim Passthrough Devices</b> with <b>driver unmask only</b>; the driver loads <b>after reboot</b>.</li>
    <li><b>Remove all passthrough setup</b> → <b>Enable Hardware Passthrough → Disable and restore all</b> (including driver masking; effective after reboot).</li>
    <li><b>Host will not boot / management port lost after passthrough</b> → check <b>Passthrough Overview</b>; the management NIC is blocked automatically — do not bypass it.</li>
    <li><b>"Would involve storage controller … rejected"</b> → the IOMMU group contains the controller hosting the host's active disks (common on AMD APU iGPU + FCH SATA). Move host disks (e.g. /var/lib/vz) to another controller first; if devices are still in vfio, reclaim them first.</li>
    <li><b>Host disks disappear / VM reports qcow2 Input/output error</b> → same cause. Remove the passthrough first: <span class="mono">qm set &lt;VMID&gt; -delete hostpci0</span>, confirm the controller is back to ahci in <span class="mono">lspci -k</span> before starting the VM again.</li>
    <li><b>Reclaim stuck at "unbound from vfio-pci"</b> → usually normal: the kernel resets ports and re-detects disks, which can take 1–2 minutes. A 180s timeout and progress hints are built in; on real timeout check <span class="mono">dmesg</span> ata lines and reboot the host if needed.</li>
  </ul>
  <p class="u-subhead">VMs &amp; Containers</p>
  <ul>
    <li><b>Slow or repeated VM creation</b> → <b>VM &amp; Container Ops → Create from Template</b>; batch mode pre-pulls the template/image to the local disk so later VMs read locally.</li>
    <li><b>Auto-initialize on boot</b> (hostname / user password / IP / DNS) → <b>Create from Cloud Image</b> with Cloud-Init enabled.</li>
    <li><b>Create a lightweight LXC container</b> → <b>Create LXC Container</b> (from a template downloaded via <b>Get LXC Template</b>; unprivileged option, root password and network supported).</li>
    <li><b>Snapshot before changes / roll back</b> → <b>Snapshot</b> (create / roll back / delete).</li>
    <li><b>Scheduled power for a VM/container</b> → <b>Scheduled Power</b>.</li>
    <li><b>Full backup / restore</b> → <b>Backup &amp; Restore</b> (online backup, compression, target storage).</li>
    <li><b>Duplicate a VM/container</b> → <b>Clone</b> (full or linked clone).</li>
    <li><b>Delete a VM/container</b> (including disks / backups) → <b>Delete</b>.</li>
    <li><b>VM will not boot, need temporary kernel args</b> (e.g. nomodeset for GPU passthrough) → <b>Edit VM Kernel Args</b>.</li>
    <li><b>Full VM/container config</b> (cores / disks / NICs) → click the name on the Overview page.</li>
    <li><b>Write a note for a VM</b> → edit the <b>Notes</b> column on the Overview list.</li>
  </ul>
  <p class="u-subhead">Overview &amp; VM/Container Actions</p>
  <ul>
    <li><b>Bulk start/stop many VMs</b> → select several on the Overview page, then bulk start / shutdown / force stop / reboot.</li>
    <li><b>Autostart a VM/container</b> → toggle the <b>Autostart</b> column.</li>
    <li><b>Rename a VM/container</b> → the pencil icon next to the name.</li>
    <li><b>Show only one node's VMs</b> → click a node card (or the node tag on top); clear with the ✕ on the tag.</li>
    <li><b>Data looks stale</b> → click <b>Refresh</b> (the Overview auto-refreshes every 10 seconds; slow metrics use a background cache).</li>
  </ul>
  <p class="u-subhead">Joining Nodes &amp; Clusters</p>
  <ul>
    <li><b>Join failed</b> → verify the new node's root password, that port 22 is reachable, and that ssh and setsid are installed locally.</li>
    <li><b>"Target node has no cluster yet"</b> → create a cluster on the control node first, then use <b>+ Join Node</b> (the cluster name cannot be changed later).</li>
    <li><b>Two-node cluster lost one node, writes report no quorum</b> → use <b>Temporary Quorum</b> on the Nodes page, then <b>Restore Quorum</b> when the node returns.</li>
  </ul>
  <p class="u-subhead">Access &amp; Login</p>
  <ul>
    <li><b>Every action says "not logged in or session expired"</b> → sessions older than 12 hours, service restarts and port changes invalidate cookies: <b>refresh and log in again</b>; data is not lost.</li>
    <li><b>Browser warns "not secure" / certificate warning</b> → you are on HTTP or using PVE's own certificate. Add <span class="mono">--tls</span> or put your certificate in <span class="mono">tls/</span> and restart.</li>
    <li><b>Change the port</b> → start the service with another port; cookies are bound to the port, so re-login is required.</li>
    <li><b>Login page asks to change the password</b> → the default password must be changed on first login; no session is issued before that.</li>
    <li><b>Change the password after login</b> → <b>Settings</b>, then click <b>Change password</b>; to end the session → <b>Settings</b>, then click <b>Logout</b>.</li>
  </ul>
  <p class="u-subhead">General</p>
  <ul>
    <li><b>Page shows Failed to fetch</b> → usually too many concurrent requests or the service is not running; retry shortly or restart the service and refresh.</li>
    <li><b>Config change did not take effect</b> → kernel args, passthrough and network changes need a node reboot; use <b>Nodes → Reboot Node</b> (requires typing the confirmation words).</li>
    <li><b>Recover a broken config</b> → backups are made before every write; each tool offers <b>Restore from backup</b>.</li>
    <li><b>Cancel a long-running task</b> → <b>Force Stop</b> in the execution dialog, then check <b>Logs</b>.</li>
    <li><b>Will execution records be lost</b> → they survive restarts; the latest 200 are kept by default and can be bulk-cleared by time under <b>Logs</b>.</li>
  </ul>
</details>
`;

// 初始化时应用语言：中文用 HTML 默认文案，英文用 I18N_EN 替换 [data-i18n] 元素。
function applyI18n() {
  if (currentLang() !== "en") return;
  document.documentElement.lang = "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = window.I18N_EN[key];
    if (val !== undefined) el.textContent = val;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const key = el.getAttribute("data-i18n-ph");
    const val = window.I18N_EN[key];
    if (val !== undefined) el.setAttribute("placeholder", val);
  });
  const langBtn = document.getElementById("btnLang");
  if (langBtn) langBtn.textContent = window.I18N_EN["btn.lang"] || "中文";
  // 帮助手册：整块替换为英文版（含内嵌标签，故不走 data-i18n 的 textContent 替换）
  const vh = document.getElementById("viewHelp");
  if (vh && window.I18N_HELP_EN) vh.innerHTML = window.I18N_HELP_EN;
}
