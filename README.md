# PVE WebTools

**[简体中文](README.md) | [English](README.en.md)**

[![CI](https://github.com/jace1024/pvewebtools/actions/workflows/ci.yml/badge.svg)](https://github.com/jace1024/pvewebtools/actions/workflows/ci.yml)

`GPL-3.0` · `Python 3.9+` · `Proxmox VE 8.x / 9.x` · `x86_64 / ARM64` · 零第三方运行时依赖

基于 Python 标准库的 **Proxmox VE（PVE）图形化 Web 运维工具箱**：50 个高频运维 / 救砖工具装在宿主机上，网页点选即可，不用 Docker / 数据库 / pip 包。高危操作须输入工具名确认，改配置前自动备份。

## 快速开始（PVE 主机，root）

> **装完去哪访问**：浏览器打开 `https://<PVE_IP>:8899`，账号 `pvewebtools` / 密码 `pvewebtools`（首次登录强制改密）。安装脚本会自动启用 HTTPS（用 PVE 自带证书）；证书签名对象是节点名，用 IP 访问会有告警，点继续即可。

**方式一：一键安装**（在线，脚本自动拉源码，需能访问 GitHub 且有 `git`）：

```bash
curl -fsSL https://raw.githubusercontent.com/jace1024/pvewebtools/main/install.sh | bash
# 可选：改端口 / 安装目录（默认 8899 与 /etc/pvewebtools）
curl -fsSL https://raw.githubusercontent.com/jace1024/pvewebtools/main/install.sh | bash -s -- 8899 /opt/pvewebtools
```

> 已以 root 登录（提示符为 `root@...`）时，方式一、方式二的命令都去掉 `sudo` 直接执行；部分精简系统未装 `sudo`，加了会报 `sudo: command not found`。非 root 登录才需要 `sudo`（或先 `su -` 切到 root）。

**方式二：clone / 离线拷贝**（先备好源码再装，服务效果相同、安装目录不同，适合内网或 GitHub 访问不畅）：

```bash
git clone https://github.com/jace1024/pvewebtools.git /opt/pvewebtools

# A. 带上安装目录：就地安装，程序就在 /opt/pvewebtools 运行（推荐；拉新代码后重跑 install.sh 即生效）
/opt/pvewebtools/install.sh 8899 /opt/pvewebtools

# B. 不带安装目录：程序同步到默认的 /etc/pvewebtools 运行，/opt/pvewebtools 仅作源码仓库
#    每次 git pull 拉新代码后要重跑 install.sh 才会同步并重启服务
/opt/pvewebtools/install.sh 8899

# 换端口只改第一个参数（如 9000）；离线：把仓库拷到目标机后，在仓库目录执行 ./install.sh 8899 [安装目录]
```

A、B 二选一，注册的都是同一个 `pvewebtools.service`（后装的覆盖前者，旧安装目录不会自动删除）。区别在于**服务实际运行哪个目录**：A 直接跑 `/opt/pvewebtools`，B 跑 `/etc/pvewebtools`；日志 `logs/`、备份 `backup/`、会话密钥 `/etc/pvewebtools/session.secret` 等运行期数据不受影响。

安装脚本注册 `pvewebtools.service`（开机自启 + 崩溃拉起）、创建登录账号、探测证书启用 HTTPS。安装目录：方式一与方式二 B 是 `/etc/pvewebtools`，方式二 A 是 `/opt/pvewebtools`；下文的 `cd`、卸载与 systemd `WorkingDirectory` 按你的实际安装目录替换。

```bash
systemctl status pvewebtools            # 状态
journalctl -u pvewebtools -f            # 日志
systemctl restart pvewebtools           # 重启
# 升级：拉新代码后重跑 install.sh；卸载：systemctl disable --now pvewebtools && rm -rf /etc/pvewebtools /etc/systemd/system/pvewebtools.service
```

## 登录与安全

默认开启登录门禁，用 PVE 账号登录：

| 项 | 说明 |
|---|---|
| 账号 | 专用账号 `pvewebtools`（等价于 `pvewebtools@pve`）；PVE 启用 TFA 时需动态码 |
| 初始密码 | `pvewebtools`，**首次登录强制修改** |
| 会话 | HMAC-SHA256 Cookie，12 小时；密钥固定在 `/etc/pvewebtools/session.secret`（与安装目录无关），删掉即全部失效 |
| 限流 | 按 IP，60 秒内 5 次失败锁 60 秒；`PVE_WEBTOOLS_LOGIN_MAX_FAILS` / `_WINDOW` / `_LOCKOUT` 可调 |
| 忘记密码 | `pveum passwd pvewebtools@pve`（无需旧密码、无需重启）；没有专用账号时用任意 PVE 账号。强制改密提示不消 → 删 `/etc/pvewebtools/force_pw_change`（固定路径）；429 → 重启服务 |

彻底进不去时临时破窗（仅限受信网络，用完立即恢复）：

```bash
systemctl stop pvewebtools && cd /etc/pvewebtools
python3 -m core.web.server 8899 --no-auth    # 前台免登录；Ctrl+C 后 systemctl start pvewebtools
```

⚠️ 初始密码公开，首次登录前勿暴露端口到公网；裸 HTTP 明文传密码，对外请加 HTTPS 或 `--tls`。

## 功能

- **概览** —— 节点卡片（CPU / 内存 / 硬盘 / 网卡 / 显卡，可展开硬件明细）+ 虚机 / 容器统一列表，10 秒自动刷新；搜索筛选、批量启停、开机自启切换。![概览](docs/screenshots/overview.jpg)
- **节点管理** —— 加入节点、重启 / 关机、重启 PVE 服务、一键诊断、修复共享存储、偶数集群掉一半节点时临时降票恢复仲裁。![节点管理](docs/screenshots/nodes.jpg)
- **工具箱** —— 7 类 50 个工具，可搜索；高危操作须输入工具名确认，写配置自动备份并写后校验。分类见下，完整清单见应用内「设置 → 帮助手册」。![工具箱](docs/screenshots/toolbox.jpg)
- **传输中心** —— 跨节点传文件到 NFS 共享存储（虚机 / LXC 模板、云镜像、磁盘镜像、vBIOS 自动归类），内置云镜像与 LXC 模板下载。![传输中心](docs/screenshots/transfer.jpg)
- **执行日志** —— 任务历史、状态筛选、步骤时间线与日志回看，落盘保留最近 200 条。![执行日志](docs/screenshots/logs.jpg)

工具箱分类：⚡ 日常优化（11）· 🧬 启动与内核（4）· 🎮 硬件直通（9）· 🖥 虚机 / 容器（12）· 🌐 网络（5）· 💾 存储与磁盘（6）· 🚑 诊断与救砖（3）

其他机制：风险分级 / 参数白名单校验后经 `PT_` 环境变量注入固定脚本 / 写前备份 / 异步执行 / 中英双语切换。

### 显卡直通效果

> ⚠️ **提醒**：`NVIDIA GRID P4-1Q` 是 NVIDIA **vGPU 虚拟化**设备（需官方 vGPU 驱动与许可证授权，并非整卡 PCIe 直通）；开源版已裁剪 vGPU 相关能力，此处截图仅作效果展示。

Tesla P4 通过 vGPU 虚拟化分配给 Windows 虚机（任务管理器识别为 NVIDIA GRID P4-1Q，vGPU 许可已激活）：

![Windows 虚机中的 GPU 直通](docs/screenshots/gpu-passthrough-windows.jpg)

同一张 P4 直通给 fnOS 虚机（系统设置 → 硬件信息可见 `NVIDIA GP104GL [Tesla P4]`）：

![fnOS 虚机中的 GPU 直通](docs/screenshots/gpu-passthrough-fnos.jpg)

## 进阶配置

**HTTPS（内置 TLS，无需反向代理）**

```bash
python3 -m core.web.server 8899 --tls
# 或：python3 -m core.web.server 8899 --tls-cert /path/fullchain.pem --tls-key /path/privkey.pem
```

查找顺序：`PVE_WEBTOOLS_TLS_CERT` / `PVE_WEBTOOLS_TLS_KEY` → 部署目录 `tls/` 或 `certs/` → PVE 自带 `/etc/pve/local/pve-ssl.pem|.key`。`install.sh` 找到证书会自动加 `--tls`。

**手工注册 systemd**

```bash
cat > /etc/systemd/system/pvewebtools.service <<'EOF'
[Unit]
Description=PVE WebTools
After=network.target pve-cluster.service
[Service]
WorkingDirectory=/etc/pvewebtools
ExecStart=/usr/bin/python3 -m core.web.server 8899
Restart=on-failure
[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload && systemctl enable --now pvewebtools
```

手工单元没有 `PVE_WEBTOOLS_ALLOW_USERS`，允许任意 PVE 账号登录；限制专用账号需在 `[Service]` 加 `Environment=PVE_WEBTOOLS_ALLOW_USERS=pvewebtools@pve` 与 `Environment=PVE_WEBTOOLS_DEFAULT_REALM=pve`。

## 工作原理

`core/web/server.py` 用标准库 `http.server` 提供 HTTP + JSON API；`core/pve/pve_api.py` 经 `pvesh` 读写 PVE API（列表传参，无注入风险，缺 `pvesh` 拒绝启动）；前端零构建单页 HTML/CSS/JS；工具脚本由 `core/web/jobs.py` 交给 bash，指定节点时经 SSH 远程执行。目录：`core/web`（服务 / 任务 / 路由）、`core/pve`（PVE API / SSH）、`core/tools`（工具注册与脚本）、`core/static`（前端）、`core/config`（配置），另有 `docs/` 文档、`tests/` 测试、`logs/` 任务日志。

## 常见问题

| 现象 | 原因 / 处理 |
|---|---|
| 打开页面就要求登录 | 门禁默认开启；账号 `pvewebtools`，初始密码 `pvewebtools`，首次必须改密 |
| 提示「未登录或会话已过期」 | 会话超 12 小时或 `session.secret` 变更；刷新重登 |
| 证书告警 / 提示不安全 | 当前 HTTP 或用 PVE 自带证书（签名对象是节点名）；加 `--tls` 或放自己的证书到 `tls/` |
| 端口被占用 | 重跑 `install.sh` 指定端口，或改单元 `ExecStart` 后 `systemctl daemon-reload` |
| 启动即退出，日志提示缺 `pvesh` | 只能部署在 PVE 宿主机 |
| `Failed to fetch` | `journalctl -u pvewebtools -n 50`；浏览器侧多为会话失效，重登 |

## 开发

```bash
pip install -r requirements-dev.txt   # pytest / ruff（仅开发期）
python -m core.web.server             # 前台运行
pytest && ruff check .
python scripts/lint_shell.py && python scripts/lint_tool_sources.py
```

详见 [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md)、[CONTRIBUTING.md](./CONTRIBUTING.md)。

## 许可证

[GNU GPL v3.0](./LICENSE)，可商用、可修改、可再分发；再分发衍生作品须保持 GPL-3.0 并提供源码。仓库不含第三方驱动 / 固件 / 补丁，需自行准备并遵守其许可。安全漏洞按 [SECURITY.md](./SECURITY.md) 私下报告。
