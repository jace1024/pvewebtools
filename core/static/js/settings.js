// 系统设置：设置弹窗分区切换（帮助手册 / 账户）+ 登录密码修改。
//
// 依赖方向：调用 js/ui.js（$、转义、Toast）、js/api.js（api）与 js/state.js（currentUser/authEnabled）；
// 由 index.html 的内联 onclick（openSettings / switchSettingsPane …）与 app.js 的初始化流程调用。
// classic script 加载，函数仍在全局作用域。

// ---- 系统设置弹窗（帮助手册 / 账户分区）----

function openSettings(pane = "help") {
  const mask = $("settingsModal");
  if (!mask) return;
  mask.classList.remove("hidden");
  switchSettingsPane(pane);
}

function closeSettings() {
  const mask = $("settingsModal");
  if (mask) mask.classList.add("hidden");
}

// 分区切换：按钮与内容都按 data-pane 匹配，新增分区只需再加一个 .settings-pane 节点
function switchSettingsPane(name) {
  document.querySelectorAll("#settingsModal .stab").forEach((b) =>
    b.classList.toggle("active", b.dataset.pane === name));
  document.querySelectorAll("#settingsModal .settings-pane").forEach((p) =>
    p.classList.toggle("hidden", p.dataset.pane !== name));
  if (name === "account") syncAccountPane();
}

// ---- 设置 → 账户：修改登录密码 ----
// 复用登录门禁的 /api/auth/change-password（先校验旧密码换 ticket，再调 PVE 改密），
// 改的是当前登录的 PVE 账号密码；PVE 开了 TFA 时按挑战令牌补填动态码重提。
let _pwdTfaToken = null;
let _pwdBound = false;

function initAccountPane() {
  if (_pwdBound) return;
  _pwdBound = true;
  const btn = $("btnChangePwd");
  if (btn) btn.addEventListener("click", openChangePwdForm);
  const cancel = $("pwdCancel");
  if (cancel) cancel.addEventListener("click", closeChangePwdForm);
  const submit = $("pwdSubmit");
  if (submit) submit.addEventListener("click", submitPwdChange);
  ["pwdOld", "pwdNew", "pwdNew2", "pwdOtp"].forEach((id) => {
    const el = $(id);
    if (el) el.addEventListener("keydown", (e) => { if (e.key === "Enter") submitPwdChange(); });
  });
}

// 账户分区渲染：显示当前账号；--no-auth 下没有登录门禁，隐藏改密入口
function syncAccountPane() {
  const userEl = $("accountUser");
  if (userEl) userEl.textContent = currentUser || "—";
  const usable = authEnabled && !!currentUser;
  const noAuth = $("accountNoAuth");
  const btn = $("btnChangePwd");
  if (noAuth) noAuth.classList.toggle("hidden", usable);
  if (btn) btn.classList.toggle("hidden", !usable);
  if (!usable) closeChangePwdForm();
}

function setPwdErr(msg) {
  const el = $("pwdErr");
  if (el) el.textContent = msg || "";
}

function openChangePwdForm() {
  const form = $("pwdForm");
  if (!form) return;
  _pwdTfaToken = null;
  ["pwdOld", "pwdNew", "pwdNew2", "pwdOtp"].forEach((id) => {
    const el = $(id);
    if (el) el.value = "";
  });
  const otpRow = $("pwdOtpRow");
  if (otpRow) otpRow.classList.add("hidden");
  setPwdErr("");
  form.classList.remove("hidden");
  const old = $("pwdOld");
  if (old) old.focus();
}

function closeChangePwdForm() {
  const form = $("pwdForm");
  if (form) form.classList.add("hidden");
  const otpRow = $("pwdOtpRow");
  if (otpRow) otpRow.classList.add("hidden");
  _pwdTfaToken = null;
  setPwdErr("");
}

async function submitPwdChange() {
  const oldEl = $("pwdOld");
  const newEl = $("pwdNew");
  const new2El = $("pwdNew2");
  if (!oldEl || !newEl || !new2El) return;
  const oldPw = oldEl.value;
  const newPw = newEl.value;
  if (!oldPw) { setPwdErr(tr("请输入当前密码")); return; }
  if (newPw.length < 8) { setPwdErr(tr("新密码至少 8 位")); return; }
  if (newPw !== new2El.value) { setPwdErr(tr("两次输入的新密码不一致")); return; }
  if (newPw === oldPw) { setPwdErr(tr("新密码不能与当前密码相同")); return; }
  const payload = { username: currentUser, oldPassword: oldPw, newPassword: newPw };
  if (_pwdTfaToken) {
    const otpEl = $("pwdOtp");
    payload.otp = (otpEl && otpEl.value.trim()) || "";
    payload.tfaToken = _pwdTfaToken;
  }
  const btn = $("pwdSubmit");
  if (btn) { btn.disabled = true; btn.textContent = tr("处理中…"); }
  try {
    const data = await api("/auth/change-password", "POST", payload);
    if (data && data.tfa) {
      _pwdTfaToken = data.tfaToken;
      const otpRow = $("pwdOtpRow");
      if (otpRow) otpRow.classList.remove("hidden");
      setPwdErr(tr("请输入二次验证动态码"));
      const otpEl = $("pwdOtp");
      if (otpEl) otpEl.focus();
      return;
    }
    const nameEl = $("pwdOld");
    if (nameEl) nameEl.value = "";
    ["pwdNew", "pwdNew2", "pwdOtp"].forEach((id) => {
      const el = $(id);
      if (el) el.value = "";
    });
    closeChangePwdForm();
    toast(tr("密码修改成功"));
  } catch (e) {
    setPwdErr(e.message || tr("修改密码失败"));
    _pwdTfaToken = null;
    const otpRow = $("pwdOtpRow");
    if (otpRow) otpRow.classList.add("hidden");
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = tr("确认修改"); }
  }
}
