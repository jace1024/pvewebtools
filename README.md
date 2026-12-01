# PVE WebTools

**[简体中文](README.md) | [English](README.en.md)**

[![CI](https://github.com/jace1024/pvewebtools/actions/workflows/ci.yml/badge.svg)](https://github.com/jace1024/pvewebtools/actions/workflows/ci.yml)

`GPL-3.0` · `Python 3.9+` · `PVE 8.x / 9.x` · `x86_64 / ARM64` · 零第三方运行时依赖

**PVE 里那些「要翻教程、复制一长串命令」的活，这里点一下就行。** 50 个高频运维 / 救砖工具装在宿主机上，
不需要 Docker、不需要数据库、不装 Python 包——直接用 PVE 自带的系统 Python（Debian 12 / 13）跑；
CPU 调频、HWP/EPP 等平台专属功能按架构与驱动自动适配降级。

```bash
curl -fsSL https://raw.githubusercontent.com/jace1024/pvewebtools/main/install.sh | sudo bash
# 浏览器打开 http://<PVE_IP>:8899 ，默认账号 pvewebtools / 密码 pvewebtools（首次登录强制改密）
```

![概览 → 工具箱 → 一键切英文 → 传输中心](docs/screenshots/demo.gif)

| 平时的折腾 | 这里怎么做 |
|---|---|
| 换源、调 CPU 调频、清日志与旧内核、扩根分区，每次都要翻教程复制命令 | 工具箱里点一下；高危操作要求输入工具名，改配置前自动备份 |
| 显卡 / 网卡 / PCIe 直通要手改 IOMMU、vfio、驱动屏蔽、vBIOS ROM | 一键配齐也能一键还原，自动区分 GRUB 与 systemd-boot |
| 新机入集群、共享存储挂了要逐台重挂 | 一个按钮，免密 SSH 幂等执行，逐台回报结果 |
| 装完 PVE 系统盘就满、8→9 升级没底 | 内置优化与升级 / 救砖工具，写后校验 |

## 快速开始（PVE 主机）

**前置要求**：一台 PVE 8.x / 9.x 宿主机（root 权限，自带 Python 3.9+），无需安装任何依赖。

```bash
# 方式一：clone 后安装（推荐）
git clone https://github.com/jace1024/pvewebtools.git /opt/pvewebtools-src
cd /opt/pvewebtools-src
sudo ./install.sh                 # 默认装到 /etc/pvewebtools，端口 8899
sudo ./install.sh 9000 /opt/pwt   # 指定端口 + 安装目录（提示 Permission denied 时用 sudo bash install.sh）

# 方式二：离线 / 内网——把仓库拷过去再装
scp -r pvewebtools root@<PVE_IP>:/root/ && ssh root@<PVE_IP> 'cd /root/pvewebtools && sudo ./install.sh'
```

`install.sh` 依次完成：同步程序目录 → 注册 `pvewebtools.service`（开机自启 + 崩溃拉起）→ 创建登录账号
`pvewebtools@pve` → 探测证书（找到就启用 HTTPS）。

```bash
systemctl status pvewebtools        # 运行状态
journalctl -u pvewebtools -f        # 跟踪日志
systemctl restart pvewebtools       # 重启（改配置后）

# 临时前台运行（不注册服务）：仓库根目录 python3 -m core.web.server [端口]
# 升级：拉新版本后重跑 sudo ./install.sh（端口 / 账号 / 证书沿用，可能需重新登录）
# 卸载：systemctl disable --now pvewebtools && rm -rf /etc/pvewebtools /etc/systemd/system/pvewebtools.service
```

## 登录与安全

默认**开启登录门禁**：所有 Web 操作需先用 PVE 账号登录，默认专用账号 `pvewebtools`（只输 `pvewebtools`
等价 `pvewebtools@pve`；PVE 若启用 TFA 还需输入动态码）。

- 初始密码 `pvewebtools`，**首次登录强制修改**（改密成功前不签发会话）。
- 会话是 HMAC-SHA256 签名的 Cookie，有效期 **12 小时**；密钥持久化在 `/etc/pvewebtools/session.secret`，
  重启服务不掉登录——除非该文件被删或不可写（此时新密钥生效，旧会话全失效，刷新重登即可）。
- 登录失败按 IP 限流：默认 60 秒内失败 5 次锁 60 秒（进程内存级，重启即清零），阈值可用
  `PVE_WEBTOOLS_LOGIN_MAX_FAILS` / `PVE_WEBTOOLS_LOGIN_WINDOW` / `PVE_WEBTOOLS_LOGIN_LOCKOUT` 调整。
- 安装脚本写入 systemd 单元的变量：`PVE_WEBTOOLS_ALLOW_USERS=pvewebtools@pve`、
  `PVE_WEBTOOLS_DEFAULT_REALM=pve`（想保留 root 兜底就改成 `pvewebtools@pve,root@pam`）。
- ⚠️ 初始密码是公开默认值，**首次登录前不要把端口暴露到不可信网络**；裸 HTTP 下密码明文传输，
  对外暴露请前置 Nginx/Caddy + HTTPS，或直接用 `--tls`（见「进阶配置」）。

### 忘记密码 / 登录进不去

本工具不自己存密码——登录是实时拿你输入的账号密码去问 PVE（`/access/ticket`），所以「重置密码」=
改 PVE 账号的密码，root 在宿主机上执行，**不需要旧密码、也不需要重启服务**。

```bash
pveum user list | grep -i pvewebtools    # 1. 先确认有没有专用账号
pveum passwd pvewebtools@pve             # 2. 重置（交互输入两次；pveum 没有 --password 参数）
# 3. 直接刷新浏览器用新密码登录即可（每次登录实时校验）
```

| 情况 | 判定 | 处理 |
|---|---|---|
| 有专用账号 `pvewebtools@pve`（安装脚本创建） | `pveum user list` 能看到 | `pveum passwd pvewebtools@pve` |
| 没有专用账号（`pveum` 不可用 / 手工单元未设 `PVE_WEBTOOLS_ALLOW_USERS`） | 上面查不到 | 用任意 PVE 账号登录（`root@pam`、`admin@pve`），密码即 PVE 密码 |
| 专用账号被禁用 | 列表里带禁用标记 | `pveum user modify pvewebtools@pve --enable 1` 后重置密码 |
| 连 `root@pam` 密码也忘了 | — | 系统 root 重置：`echo 'root:新密码' \| chpasswd`，或工具箱「重置 PVE 密码」 |

两个常见坑：

- **提示必须改密但你已经改过**：只在 `/etc/pvewebtools/force_pw_change` 存在**且**密码仍是初始值时触发
  （见 `core/web/routers/auth.py`）；用新密码登录成功一次会自动清掉，也可手动 `rm -f`。
- **429「登录尝试次数过多」**：等一会儿，或 `systemctl restart pvewebtools` 立即清零。

彻底进不去时的破窗通道（临时绕过登录，处理完立刻恢复）：

```bash
systemctl stop pvewebtools
cd /etc/pvewebtools                          # 换成实际部署目录（见 systemctl cat 的 WorkingDirectory）
python3 -m core.web.server 8899 --no-auth    # 前台跑，浏览器直接进
# 处理完：Ctrl+C，然后 systemctl start pvewebtools
```

> ⚠️ `--no-auth` 等同以 root 权限暴露全部管理能力，只允许在受信网络短时使用。
> 也可以保留门禁、改为监听 `127.0.0.1` 走 SSH 隧道：`ssh -L 8899:127.0.0.1:8899 root@<PVE_IP>`。

## 界面与功能

### 概览

节点卡片（CPU / 内存 / 硬盘 / 网卡 / 显卡，硬件明细可展开）+ 虚拟机 / 容器统一列表；每 10 秒自动刷新，
内置深色主题（单一配色，无需切换）。

![概览](docs/screenshots/overview.jpg)

- 卡片展示各节点 CPU / 内存实时使用率、在线状态、运行时长；展开可见 CPU 型号/插槽/频率/温度、内存条
  （插槽·容量·品牌·频率）、物理盘（容量/介质/温度/直通占用）、网卡（链路/速率/直通占用）、显卡
- 慢采集（dmidecode/smartctl/sensors）在后台线程预热，前台请求命中缓存、秒开不阻塞；手动刷新强制拉最新
- 列表支持按名称/VMID 搜索、按类型（QEMU/LXC）与状态筛选、分页；展示状态、核数、内存、IP、运行时长、备注
- 单台操作：启动、关机（ACPI）、强制停止、重启（均有二次确认）、重命名（VM 用 `--name`、LXC 用 `--hostname`）、
  开机自启开关（点「开机自启」列直接切 `onboot`）、点名称看完整配置
- 批量操作：勾选多台后批量启动 / 关机 / 强制停止 / 重启

### 节点管理

![节点管理](docs/screenshots/nodes.jpg)

- 节点列表含 PVE 版本与 CPU / 内存 / 硬盘 / 网卡 / 显卡概览
- 「操作」下拉：重启节点（需输入确认词；控制机自身重启时页面自动探活恢复）、重启 PVE 服务（按依赖顺序，
  不重启整机）、一键诊断（服务状态 / 启动状态 / 错误日志 / 网络诊断四项只读检查，结果汇总在列表上方）、
  关机（需确认词；无远程开机能力，控制机自身关机后须现场开机）。离线 / 占位节点不给操作下拉
- 「+ 加入节点」把新 PVE 主机拉入集群（SSH 到目标执行 `pvecm add`），并自动完成共享存储挂载与 vBIOS 软链同步
- 「修复共享存储」跨全集群一键修复（免密 SSH，幂等）：先修 NFS 导出端，再按角色逐台修客户端，跳过离线/占位节点
- 偶数集群掉一半节点时可临时下调预期票数恢复写操作（corosync 重启后自动失效，恢复后点「恢复正常仲裁」还原）

### 工具箱

7 大分类 **50 个工具**，按分类浏览、可搜索。高危操作须原样输入工具名作确认词（服务端校验），写配置类操作
自动备份并做写后校验，工具间有依赖时弹窗会提示前置条件：

- ⚡ **日常优化**（11）— 一键优化、换源、系统更新、时间同步、CPU 调频、8→9 升级、根分区扩容
- 🧬 **启动与内核**（4）— 启动状态检查、GRUB 参数、内核安装与清理、EFI 引导维护
- 🎮 **硬件直通**（9）— IOMMU/vfio 一键配置、显卡（含 vBIOS）、网卡、PCIe/USB、磁盘 RDM
- 🖥 **虚机/容器运维**（12）— 模板/云镜像建机、快照、克隆、定时开关机、备份还原、迁移、Docker、K8S
- 🌐 **网络工具**（5）— 网络信息、诊断、连通性测试、配置备份恢复、网桥与 VLAN
- 💾 **存储与磁盘**（6）— 存储体检、分区格式化、磁盘格式转换、导入导出、增删磁盘
- 🚑 **诊断与救砖**（3）— PVE 服务诊断、日志速查、官方组件恢复

![工具箱](docs/screenshots/toolbox.jpg)

<details>
<summary>展开完整 50 个工具清单</summary>

**⚡ 日常优化（11）**

| 工具 | 说明 |
|---|---|
| 一键优化 | 常用优化项一次执行 |
| 系统更新与禁止 | 立即更新 / 禁止更新 / 解除禁止 |
| 更换软件源和 LXC 源 | USTC / 清华 / 阿里云 / 北外 / 南大 / 官方；自动清理 `sources.list` 与 `sources.list.d` 遗留并校验；自动识别 bookworm / trixie |
| 删除订阅弹窗 | 移除企业源未订阅提示 |
| 优化 SSH 连接速度 | 关闭登录反向解析等默认慢项 |
| 时间同步 | NTP 同步（可选国内源）/ 主板 RTC 校准 / 时区修改 |
| CPU 调频与节能设置 | 性能优先 / 均衡 / 省电，可选满载锁频；Intel / AMD / ARM 自适应并持久化 |
| 一键释放系统空间 | 清理缓存、日志与无用包 |
| 重置 PVE 密码 | 重置 `root` PAM 密码 |
| PVE 8→9 升级 | 原地升级到 PVE 9 |
| PVE 根分区扩容 | 删 swap 扩根 / 删 local-lvm 并入 local |

**🧬 启动与内核（4）**

| 工具 | 说明 |
|---|---|
| 启动状态检查 | 内核 / 启动参数 / 直通状态 / EFI 同步注册 / 现有备份，一次看全 |
| GRUB 配置管理 | 查看 / 备份 / 增删内核启动参数 / 从备份恢复 |
| 内核管理 | 显示当前内核 / 查看可用内核 / 安装 / 设默认启动 / 清理旧内核 / 重启应用 |
| EFI 引导维护 | `proxmox-boot-tool` 查看 / 同步 / 修复 ESP 注册；BIOS 引导自动跳过 |

**🎮 硬件直通（9）**

| 工具 | 说明 |
|---|---|
| 直通前置检查 | 检查 IOMMU、分组与内核参数是否就绪 |
| 直通设备总览 | 汇总可用于直通的 PCI / USB 设备 |
| 开启硬件直通 | IOMMU + vfio + 驱动屏蔽一次配齐 / 一键还原；自动区分 GRUB 与 systemd-boot |
| 网卡直通 | 网卡 PCI 直通配置 |
| 显卡直通 | Intel / AMD 独显与核显均可识别；核显可选「仅计算」纯直通或「显示输出」legacy-igd；独显可选 x-vga 主显卡与 vBIOS ROM 挂载 |
| PCIe / USB 设备直通 | 任意 PCIe 或 USB 设备直通 |
| 磁盘直通 | 块映射 RDM / PCIe 直通 |
| 移除 VM 全部直通 | 清理指定虚机的直通配置 |
| 回收直通设备 | 释放被直通占用、可回收的设备 |

**🖥 虚机 / 容器运维（12）**

| 工具 | 说明 |
|---|---|
| 模板快速建机 | 基于 PVE 模板快速创建虚机 |
| 云镜像建机 | Cloud-Init：主机名、登录用户与密码、静态 IP / DHCP、DNS；自动装 qemu-guest-agent |
| 创建 LXC 容器 | 基于已下载模板创建容器 |
| 快照 | 创建 / 回滚 / 删除 |
| 克隆 | 完整 / 链接克隆，支持多选 |
| 定时开关机 | 按 cron 定时启停 |
| 备份与还原 | 备份到指定存储 / 从备份还原 |
| 删除虚机 / 容器 / 模板 | 批量多选删除 |
| 调整虚机内核参数 | 修改虚机启动内核参数 |
| 迁移虚机 / 容器 | 含迁移前链路体检；直通与 host CPU 在线迁移自动拦截 |
| 虚机内装 Docker | 版本与镜像源可选 |
| 一键部署 K8S | kubeadm：单机 All-in-One / 三台高可用 / 节点扩容；经 Guest Agent 在虚机内执行，不影响 PVE 宿主 |

**🌐 网络工具（5）**

| 工具 | 说明 |
|---|---|
| 网络信息 | 接口、地址、路由与 DNS 一览 |
| 一键网络诊断 | 综合排查网络异常 |
| 连通性测试 | Ping + DNS 解析 / IPv6 就绪度 |
| 网络配置管理 | 查看 / 备份 / 从备份恢复 / 应用配置 |
| 网桥与 VLAN 管理 | 创建与管理网桥、VLAN |

**💾 存储与磁盘（6）**

| 工具 | 说明 |
|---|---|
| 存储状态总览 | 快速总览 / 深度体检：SMART 关键指标、通电时长、ZFS 池、RAID 卡后盘枚举、水位预警 |
| 磁盘分区与格式化 | 分区表与文件系统操作 |
| 虚机磁盘格式转换 | raw ↔ qcow2 ↔ vmdk |
| 虚机磁盘导出 | 导出虚机磁盘为镜像文件 |
| 虚机磁盘导入 | 导入镜像文件为虚机磁盘 |
| 虚机磁盘新增与移除 | 热插拔磁盘 |

**🚑 诊断与救砖（3）**

| 工具 | 说明 |
|---|---|
| PVE 服务诊断 | 检查核心服务与依赖状态 |
| 错误日志速查 | 汇总常见故障日志 |
| 官方组件恢复 | 恢复被误删 / 损坏的官方组件 |

</details>

### 传输中心

跨节点文件传输与共享存储内容管理，文件落在 NFS 共享存储，集群内任一节点建机均可直接取用。

![传输中心](docs/screenshots/transfer.jpg)

- **上传文件**：虚机模板（`.vma[.zst/.gz/.lzo]`）→ `dump/`；LXC 模板（`.tar.gz/.xz/.zst`）→ `template/cache/`；
  云镜像（含 cloud-init）→ `cloud-images/`；磁盘镜像（无 cloud-init，如 openEuler）→ `disk-images/`；
  vBIOS ROM（`.rom/.bin`）→ `vbios/`（各节点自动软链到 `/usr/share/kvm`）
- **获取云镜像**：内置常见版本可搜索下拉（默认国内镜像站：清华 / 中科大 / 阿里云），支持「校验源」与网页维护
  「管理预设源」；后台下载任务刷新页面后可恢复
- **获取 LXC 模板**：列表取自本机 `pveam`，可搜索（多词空格分隔，如 `debian 12`），按系统镜像 / TurnKey 分组并
  标注架构；下载源可「跟随本机」或直接选 USTC / 清华 / 浙大 / 山大 / 官方
- **存储内容**：浏览本机各存储内容，支持批量勾选删除

### 执行日志

![执行日志](docs/screenshots/logs.jpg)

工具箱任务历史：状态筛选 / 工具名搜索、按时间批量清理、执行节点与耗时、执行步骤时间线、完整日志回看。
日志落盘到 `logs/`（重启可查，默认保留最近 200 条），并会自动清理已删除虚机/容器遗留的定时任务。

### 关键机制

- **风险分级**：只读 / 普通（一次确认）/ 高危（须原样输入工具名作确认词，服务端校验）
- **防命令注入**：bash 脚本内容固定，用户参数仅通过 `PT_` 环境变量注入，服务端按白名单/正则校验
- **写前备份**：配置修改前自动备份到 `/etc/pvewebtools/backup`，块状配置用标记幂等管理
- **异步执行**：耗时操作后台线程执行，前端实时增量拉取日志；HTTP 连接队列调至 128，快速连刷不报 `Failed to fetch`
- **中英双语界面**：右上角一键切换（默认中文），文案以后端/前端词典为事实源

## 进阶配置

### 直接启用 HTTPS（不用反向代理）

程序内置 TLS，可不开 Nginx/Caddy：

```bash
python3 -m core.web.server 8899 --tls            # 自动查找证书
python3 -m core.web.server 8899 \
  --tls-cert /etc/pvewebtools/tls/fullchain.pem \
  --tls-key  /etc/pvewebtools/tls/privkey.pem    # 或显式指定
```

查找顺序：环境变量 `PVE_WEBTOOLS_TLS_CERT`/`PVE_WEBTOOLS_TLS_KEY` → 部署目录 `tls/` 或 `certs/` 里的
`fullchain.pem`+`privkey.pem`（或 `cert.pem`+`key.pem`）→ PVE 自带的 `/etc/pve/local/pve-ssl.pem|.key`。
启用后会话 Cookie 自动加 `Secure`；`install.sh` 已自动探测，找到证书就默认加 `--tls`。

### 手工注册 systemd（不使用脚本时）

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

> 手工单元里没有 `PVE_WEBTOOLS_ALLOW_USERS`，此时允许任意 PVE 账号登录；想限制成专用账号，在 `[Service]`
> 段补 `Environment=PVE_WEBTOOLS_ALLOW_USERS=pvewebtools@pve` 与 `Environment=PVE_WEBTOOLS_DEFAULT_REALM=pve`。

## 工作原理

后端 `core/web/server.py` 用标准库 `http.server` 提供 HTTP 与 JSON API；`core/pve/pve_api.py` 通过 `pvesh`
读写 PVE API（参数以列表传递，无 shell 注入风险）；在没有 `pvesh` 的机器上拒绝启动（仅限 PVE 宿主机部署）。
前端是原生 HTML/CSS/JS 单页应用，无框架、无构建步骤；工具箱脚本经 `core/web/jobs.py` 交给 bash 执行，
指定节点时自动经 `ssh root@<node>` 远程执行。

```
core/            # 产品源码包
├── web/         # HTTP 服务、异步任务与各功能路由域（routers/）
├── pve/         # PVE 平台交互（pvesh 封装 / 存储供给 / 密码 SSH）
├── tools/       # 工具箱：toolbox.py 注册表 + tools_*.py 分类 + scripts/ 的 bash 实现
├── static/      # 前端（index.html / style.css / app.js / js/ / zh.js / en.js / i18n-dict-*.js）
└── config/      # 可编辑配置（共享存储、云镜像预设源）
docs/            # 开发文档与界面截图    tests/  pytest 用例    logs/  任务日志（运行时生成）
```

## 常见问题

| 现象 | 原因 / 处理 |
|---|---|
| 打开页面就要求登录 | 门禁默认开启；账号 `pvewebtools`，初始密码 `pvewebtools`，首次登录必须改密 |
| 操作时提示「未登录或会话已过期」 | 会话超过 12 小时或 `session.secret` 变更；刷新页面重新登录即可 |
| 地址栏提示「不安全」/ 证书告警 | 当前用 HTTP，或用的是 PVE 自带证书（签名对象是节点名）；加 `--tls` 或把自己的证书放进 `tls/` |
| 端口被占用 / 想换端口 | 用 `install.sh` 重新指定端口，或改 systemd 单元 `ExecStart` 后 `systemctl daemon-reload` |
| 启动即退出，日志提示缺少 `pvesh` | 本工具只能部署在 PVE 宿主机上（启动时检查 `pvesh`） |
| 页面打不开 / 前端报 `Failed to fetch` | `journalctl -u pvewebtools -n 50` 看日志；浏览器侧多为会话失效，重登即可 |

界面内「设置 → 帮助手册」有按现象检索的完整清单，每个工具对应的入口都在里面。

## 开发

```bash
pip install -r requirements-dev.txt   # 仅开发期：pytest / ruff
python -m core.web.server             # 前台运行（非 PVE 环境会因缺少 pvesh 拒绝启动）

pytest                                # 全部用例
ruff check .                          # 静态检查
python scripts/lint_shell.py          # bash 脚本检查（需 shellcheck）
python scripts/lint_tool_sources.py   # 工具下拉数据源登记检查
```

架构、路由与新增工具的说明见 [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md)，贡献流程见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## 用着还行就点个 Star

> **如果它帮你省下了一个折腾的晚上，点个 ⭐ 能让更多 PVE 用户看到它。**
> 装了不能用 / 有工具报错，[提个 Issue](https://github.com/jace1024/pvewebtools/issues/new/choose)
> 比默默卸载有用得多——日志里那些边界情况，基本都是被 Issue 逼出来的。

## 许可证

[GNU GPL v3.0](./LICENSE)。Copyright (C) 2026 PVE WebTools contributors。

- 你可自由使用、修改、再分发，**商业使用同样允许**（含公司内部部署，不分发即无需公开源码）；
- 再分发衍生作品时须同样以 GPL-3.0（或与之兼容的条款）发布，并提供对应源码。

> 本仓库只包含程序代码，**不附带**任何第三方驱动、固件、解锁补丁等二进制物料；
> 此类文件需由使用者自行准备，并自行承担相应许可义务。

安全漏洞请按 [SECURITY.md](./SECURITY.md) 私下报告；参与贡献请先读 [CONTRIBUTING.md](./CONTRIBUTING.md)。
