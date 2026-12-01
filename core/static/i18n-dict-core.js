/* 中文 → 英文词典（第 1 部分：通用文案 + 登录/存储面板/执行日志/直通执行弹窗）。
 *
 * 约定：
 *   - key 是界面上的中文原文，模板参数用 {0} {1} 占位（与源码里的 ${x} 顺序一致）；
 *   - 匹配前两侧都会做空白归一，key 可以直接照抄带缩进/换行的原文；
 *   - 只收录「界面可见」文案，注释与脚本输出不收录；
 *   - 查不到就回退中文原文，不会显示 key。
 * 新增键请同步 core/static/i18n-dict-*.js 与后端 core/tools/i18n*.py 的口径。
 */
window.I18N_DYN = window.I18N_DYN || {};

/* 数字 + 时间单位的拼接串（如 "1小时 40分"、"8 秒后重启"）走正则规则。
   只挂数字，避免误伤 VM 名 / 存储名等用户数据。 */
window.I18N_RE = window.I18N_RE || [
  ["(\\d+)\\s*天前", "$1 days ago"],
  ["(\\d+)\\s*小时前", "$1h ago"],
  ["(\\d+)\\s*分钟前", "$1m ago"],
  ["(\\d+)\\s*秒前", "$1s ago"],
  ["(\\d+)\\s*秒后自动重启", "auto-reboot in $1s"],
  ["(\\d+)\\s*秒后重启", "reboot in $1s"],
  ["(\\d+)\\s*秒后关机", "shutdown in $1s"],
  ["(\\d+)\\s*秒后", "in $1s"],
  ["(\\d+)\\s*天\\s*(\\d+)\\s*小时", "$1d $2h"],
  ["(\\d+)\\s*小时\\s*(\\d+)\\s*分", "$1h $2m"],
  ["(\\d+)\\s*小时", "$1h"],
  ["(\\d+)\\s*分钟", "$1m"],
  ["(\\d+)\\s*分", "$1m"],
  ["(\\d+)\\s*秒", "$1s"],
  ["(\\d+)\\s*天", "$1d"],
];

Object.assign(window.I18N_DYN, {
  // ---- 通用 ----
  "全部": "All",
  "提示": "Notice",
  "信息": "Info",
  "警告": "Warning",
  "错误": "Error",
  "重要": "Important",
  "必须": "Required",
  "开始": "Start",
  "通过": "Pass",
  "自定义": "Custom",
  // 列表分隔符（拼「备份、容器模板」这类多值单元格时用）
  "、": ", ",
  "，": ", ",
  "；": "; ",
  "：": ": ",
  "（": " (",
  "）": ")",

  // ---- 登录 / 顶栏 ----
  "设置新密码并登录": "Set password & sign in",

  // ---- 存储管理面板 ----
  "存储管理": "Storage Management",

  // ---- 执行日志 ----
  "日志加载失败: {0}": "Failed to load logs: {0}",

  // ---- 直通执行弹窗 ----
  "将对该 VM 执行「使直通生效」（依次：关机 → 开机）。\n\n目标：{0} 节点 VM {1}\n\n确定继续吗？":
    "Apply passthrough to this VM (shutdown, then start).\n\nTarget: node {0}, VM {1}\n\nContinue?",
  "未检测到节点重启完成，请手动刷新页面确认状态":
    "Node reboot was not detected — refresh the page to confirm its status",
  "已勾选自动重启": "Auto-reboot enabled",
});
