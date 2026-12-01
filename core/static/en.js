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
};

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
}
