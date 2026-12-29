/* 中文 → 英文词典（第 4 部分：index.html 里的静态文案 —— 面板说明、提示条、
 * 帮助手册、下拉选项的 title 等）。
 *
 * 这些文案不走 data-i18n（数量多、多为长句），统一由 js/i18n-dom.js
 * 在页面加载后按「中文原文」整串替换（文本节点与 title/placeholder 属性）。
 */
window.I18N_DYN = window.I18N_DYN || {};

Object.assign(window.I18N_DYN, {
  // ---- 帮助手册 / 面板说明 ----
  "（显卡 / 网卡整组直通被拦下）→ 该隔离组里混着承载宿主在用盘的存储控制器（AMD APU 核显常与 FCH SATA 同组），整组直通会把宿主盘交给虚机、宿主机随即掉盘。先把 /var/lib/vz 等宿主在用盘迁到别的控制器（如 NVMe 上的存储）再试；设备若还在 vfio 里，先「回收直通设备」还给宿主驱动。":
    "(GPU / NIC group passthrough blocked) → this IOMMU group also contains the storage controller behind host disks in use (on AMD APU the iGPU often shares a group with FCH SATA); passing the whole group through hands host disks to the VM and the host loses them. Move the host disks (e.g. /var/lib/vz) to another controller (an NVMe drive) and retry; if the device is still bound to vfio, run 'Reclaim Passthrough Devices' first.",
  "（Debian / Ubuntu / Alpine 等）→ 「传输中心 → 获取 LXC 模板」，选模板与存储后下载，落盘即可在 PVE 建 CT 时选用；列表来自本机 pveam，点「刷新模板列表」拉取上游最新模板。":
    "(Debian / Ubuntu / Alpine, etc.) → 'Transfer Center → Get LXC Template': pick a template and storage, download it, and it becomes selectable when creating CTs in PVE; the list comes from local pveam — click 'Refresh templates' to pull the newest upstream ones.",
  "重启后按设备类型选择直通工具：网卡 / 显卡 / PCIe / USB / 磁盘；核显可选「仅计算」纯直通或（Intel）「显示输出 legacy-igd」，独显可选 x-vga 主显卡与 vBIOS ROM。":
    "After reboot, pick the tool by device type: NIC / GPU / PCIe / USB / disk. For integrated GPUs choose compute-only passthrough or (Intel) legacy-igd display output; for discrete GPUs choose x-vga primary GPU and a vBIOS ROM.",
  "不再需要直通时：先用「移除 VM 全部直通」清掉 VM 上的挂载，再用「回收直通设备」解绑 vfio 并装回原驱动；默认也会移除该驱动的屏蔽配置，重启后能自动加载，无需再单独处理。":
    "When passthrough is no longer needed: clear the VM's attachments with 'Remove All VM Passthrough', then unbind vfio and restore the original driver with 'Reclaim Passthrough Devices'; the driver blacklist is removed too, so it loads automatically after reboot.",
  "接受 .qcow2 / .raw / .img 等；普通磁盘镜像（无 cloud-init，如 openEuler），落 disk-images，供虚机磁盘导入/制作云镜像原料":
    "Accepts .qcow2 / .raw / .img; plain disk image (no cloud-init, e.g. openEuler) stored in disk-images, used for VM disk import or as a cloud-image source",
  "→ 看任务日志开头的「[诊断]」：它会比对链路速率与实测吞吐并直接给出结论（100M 网口≈12MB/s 就是物理极限，也可能是服务端导出盘慢或 NFS 单连接）。工具在":
    "→ Check the '[diagnosis]' block at the top of the task log: it compares link speed with measured throughput and gives a conclusion (a 100M port tops out near 12 MB/s; a slow export disk or a single NFS connection can also be the limit). The tool is at",
  "→ 多数是正常等待：装回 ahci / nvme 时内核要逐端口复位并重新识别磁盘，慢时 1~2 分钟。工具已加 180 秒超时与进度提示；真超时多为盘/链路异常，可看":
    "→ Usually it is just waiting: rebinding ahci / nvme makes the kernel reset each port and rescan disks, which can take 1-2 minutes. A 180s timeout and progress hints are built in; a real timeout usually means a disk/link problem — see",
  "用 PVE 自带证书时浏览器会提示「证书不受信任 / 主机名不匹配」——它是给 PVE 自己的 8006 签发的，链路仍然加密。想要绿锁，把自己的证书放到":
    "With PVE's built-in certificate the browser warns about an untrusted certificate / hostname mismatch — it is issued for PVE's own 8006 port and traffic is still encrypted. For a green lock, place your own certificate in",
  "：节点 CPU / 内存 / 硬盘 / 网卡 / 显卡实时概览；虚拟机与容器统一列表，支持搜索筛选、分页、批量启停、开机自启开关、重命名、查看完整配置。":
    ": live CPU / memory / disk / NIC / GPU overview per node, plus one list for VMs and containers with search, paging, batch start/stop, autostart toggles, rename and full config view.",
  "接受 .tar.gz / .tar.xz / .tar.zst；LXC(CT) 容器模板，落所选存储的 template/cache，供创建容器使用":
    "Accepts .tar.gz / .tar.xz / .tar.zst; LXC (CT) container template stored in the selected storage's template/cache for creating containers",
  "」决定任务在哪台机器上跑（默认本机＝控制机，也可选其它集群节点）。虚机/容器类操作（快照、克隆、备份、删除、直通、调内核参数等）用的是节点本地的":
    "' decides where the task runs (default: this node = control node; other cluster nodes can be chosen). VM/container operations (snapshot, clone, backup, delete, passthrough, kernel params...) use that node's local",
  "：按分类排列的 50 个运维工具，可搜索；高危操作需输入工具名确认。其中「虚机/容器运维」含建机、快照、克隆、备份、定时开关机、迁移，以及":
    ": 50 operation tools grouped by category, searchable; risky actions require typing the tool name. 'VM & Container' covers VM creation, snapshots, cloning, backup, scheduled power, migration and",
  "：要操作别的节点上的虚机，请先切换执行节点。选错会被服务端直接拦下（给出该虚机属于哪个节点），不会再出现「界面显示成功、其实什么都没做」。":
    ": to work on another node's VMs, switch the execution node first. A wrong pick is rejected by the server (it reports which node owns the VM) instead of silently doing nothing.",
  "：向共享存储上传虚机模板 / 云镜像 / 磁盘镜像 / vBIOS ROM；下载官方云镜像与 LXC 容器模板；浏览并批量删除存储内容。":
    ": upload VM templates / cloud images / disk images / vBIOS ROM to shared storage; download official cloud images and LXC templates; browse and batch-delete storage content.",
  "仅列出支持容器模板(vztmpl)内容的存储，模板落 <存储>/template/cache；默认为共享存储 pvewebtools":
    "Only storages with vztmpl content are listed; templates go to <storage>/template/cache. Default: shared storage pvewebtools",
  "（偶数集群恰好掉一半）时出现——此时对面票数不足达标门槛、不会双写；奇数集群（3 台及以上）不提供该入口，掉 1 台本来就仍有仲裁。":
    "appears when an even-sized cluster loses exactly half — the other side cannot reach quorum, so there is no split-brain write. Odd clusters (3+) do not get this entry: losing one node still leaves quorum.",
  "→ 「虚机/容器运维 → 创建 LXC 容器」（基于「获取 LXC 模板」下载的模板，可选非特权容器、设 root 密码与网络）。":
    "→ 'VM & Container → Create LXC Container' (uses templates from 'Get LXC Template'; unprivileged mode, root password and network can be set).",
  "接受 .qcow2 / .raw / .img 等；含 cloud-init 的云镜像，落 cloud-images，供云镜像建机":
    "Accepts .qcow2 / .raw / .img; cloud image with cloud-init stored in cloud-images for cloud-image VM creation",
  "→ 「硬件直通 → 移除 VM 全部直通」（运行中的虚机会先自动关机，清完自动开回，PCIe 设备自动归还宿主机、无需重启）。":
    "→ 'Passthrough → Remove All VM Passthrough' (a running VM is shut down first and started again afterwards; PCIe devices return to the host automatically, no reboot needed).",
  "（Ubuntu / Debian / Alma / Rocky 等）→ 「传输中心 → 获取云镜像」，选版本即带出下载地址。":
    "(Ubuntu / Debian / Alma / Rocky...) → 'Transfer Center → Get Cloud Image'; picking a version fills in the download URL.",
  "→ 「日常优化 → CPU 调频与节能设置」（性能 / 均衡 / 省电，可持久化，Intel/AMD/ARM 自适应）。":
    "→ 'Optimization → CPU Governor & Power' (performance / balanced / powersave, persistent, works on Intel/AMD/ARM).",
  "（AMD APU 平台的核显与 FCH SATA 常同组），或目标存储控制器正被 vfio 占用、无法确认安全，工具会":
    "(on AMD APU the iGPU usually shares an IOMMU group with FCH SATA), or the storage controller is bound to vfio and safety cannot be confirmed, the tool will",
  "多连接（内核或服务端不支持会自动回退，不影响挂载）；已挂载的共享存储要生效，需按诊断给出的方式在维护窗口重挂一次。":
    "use multiple connections (falls back automatically if the kernel or server does not support it — mounting is unaffected); for an already mounted share to benefit, remount it in a maintenance window as the diagnosis suggests.",
  "（主机名 / 用户密码 / IP / DNS）→ 「虚机/容器运维 → 云镜像建机」勾选 Cloud-Init。":
    "(hostname / user password / IP / DNS) → enable Cloud-Init in 'VM & Container → Create VM from Cloud Image'.",
  "→ 「日常优化 → PVE 根分区扩容」（删 swap 扩容根，或删 local-lvm 并入 local）。":
    "→ 'Optimization → Expand Root Partition' (drop swap to grow root, or delete local-lvm and merge it into local).",
  "→ 「虚机/容器运维 → 模板快速建机」（以 .vma 虚机模板建机，自动识别系统）；批量模式会先把模板/镜像":
    "→ 'VM & Container → Create VM from Template' (creates a VM from a .vma template and detects the OS); batch mode first copies the template/image",
  "→ 「存储与磁盘 → 磁盘分区与格式化」（擦签名 / 全盘覆写 / SSD 安全擦除，自动拦截在用磁盘）。":
    "→ 'Storage & Disk → Partition & Format' (wipe signatures / full overwrite / SSD secure erase; disks in use are blocked).",
  "按需设置网桥 / 静态 IP（DHCP 或静态）/ root 密码、是否非特权容器，勾选「部署后启动」。":
    "Set the bridge / IP (DHCP or static) / root password and unprivileged mode as needed, then tick 'Start after deploy'.",
  "日常优化 / 启动与内核 / 硬件直通 / 虚机/容器运维 / 网络工具 / 存储与磁盘 / 诊断与救砖":
    "Optimization / Boot & Kernel / Passthrough / VM & Container / Network / Storage & Disk / Diagnostics & Rescue",
  "→ 先跑「硬件直通 → 直通前置检查」（CPU 虚拟化 / IOMMU / 分组隔离 / 驱动占用）。":
    "→ Run 'Passthrough → Passthrough Pre-check' first (CPU virtualization / IOMMU / group isolation / driver usage).",
  "「工具箱 → 虚机/容器运维 → 创建 LXC 容器」，选中模板并填写 CPU / 内存 / 主机名。":
    "'Toolbox → VM & Container → Create LXC Container': pick the template and fill in CPU / memory / hostname.",
  "需要 vBIOS 时，先在「传输中心 → 上传文件」选 vBIOS 类型上传，工具会自动同步到各节点。":
    "If you need a vBIOS, upload it first in 'Transfer Center → Upload Files' with type vBIOS; the tool syncs it to all nodes.",
  "默认「跟随本机」，即 APLInfo.pm 中配置的 CT 源（可用「更换软件源和 LXC 源」切换）":
    "Defaults to 'follow this node', i.e. the CT source configured in APLInfo.pm (change it with 'Change APT & LXC Mirrors')",
  "→ 先用「启动与内核 → 启动状态检查」看全局（内核、启动参数、直通状态、EFI 注册、现有备份）。":
    "→ Start with 'Boot & Kernel → Boot State Check' for the big picture (kernel, boot args, passthrough state, EFI entries, existing backups).",
  "按所选镜像站改写预设地址的域名（保留路径）；默认中科大 USTC，可切换清华 TUNA / 阿里云":
    "Rewrites the domain of preset URLs to the chosen mirror (paths kept); default USTC, switchable to Tsinghua TUNA / Aliyun",
  "→ 「日常优化 → 时间同步」（NTP 同步可选国内源 / 主板 RTC 校准 / 时区修改）。":
    "→ 'Optimization → Time Sync' (NTP with domestic sources / RTC calibration / timezone).",
  "→ 「硬件直通 → 磁盘直通」：块映射 RDM 兼容性最好，PCIe 方式可读原生 SMART。":
    "→ 'Passthrough → Disk Passthrough': block-mapped RDM has the best compatibility; the PCIe mode gives native SMART.",
  "→ 在「节点管理」顶部提示条点「临时取得仲裁」恢复写操作；失联节点回来后点「恢复正常仲裁」还原。":
    "→ Click 'Take quorum' in the banner on the Nodes page to restore writes; click 'Restore quorum' once the lost node is back.",
  "：不改集群配置、不删节点、不影响任何虚机，corosync 重启后自动失效；失联节点恢复后请点「":
    ": no cluster config change, no node removal, no VM impact; reverts when corosync restarts. After the lost node returns, click '",
  "→ 「存储与磁盘 → 虚机磁盘新增与移除」（自动填空闲槽位；移除可彻底删除或仅卸载保留文件）。":
    "→ 'Storage & Disk → Add / Remove VM Disks' (fills the next free slot; removal can delete or just detach).",
  "→ 「硬件直通 → 直通设备总览」列出所有 VM 的 PCIe / USB / RDM 归属。":
    "→ 'Passthrough → Passthrough Overview' lists PCIe / USB / RDM ownership for every VM.",
  "「传输中心 → 获取 LXC 模板」选版本下载到存储（建议共享存储 pvewebtools）。":
    "'Transfer Center → Get LXC Template': pick a version and download it to storage (shared storage pvewebtools recommended).",
  "耗时操作在后台执行，弹窗内实时增量显示日志；关闭弹窗任务照常继续，之后到「执行日志」查看结果。":
    "Long tasks run in the background with live streaming logs; closing the dialog does not stop the task — check results in Execution Logs.",
  "→ 「硬件直通 → 开启硬件直通」选「一键关闭并还原全部直通配置」（含驱动屏蔽，重启生效）。":
    "→ 'Passthrough → Enable Hardware Passthrough' → 'One-click disable and restore all passthrough config' (includes the driver blacklist; takes effect after reboot).",
  "「工具箱 → 虚机/容器运维 → 云镜像建机」，选中镜像并填写 CPU / 内存 / 名称。":
    "'Toolbox → VM & Container → Create VM from Cloud Image': select the image and fill in CPU / memory / name.",
  "仅列出支持容器模板(vztmpl)内容的存储，模板落 <存储>/template/cache":
    "Only storages with vztmpl content are listed; templates go to <storage>/template/cache",
  "→ 确认新节点 root 密码正确、22 端口可达，且本机已装 ssh 与 setsid。":
    "→ Make sure the new node's root password is correct, port 22 is reachable, and ssh plus setsid exist on this node.",
  "勾选 Cloud-Init，填写主机名、登录用户与密码、IP（DHCP 或静态）、DNS。":
    "Enable Cloud-Init and fill in hostname, login user and password, IP (DHCP or static) and DNS.",
  "→ 「诊断与救砖 → 错误日志速查」聚合 journal + dmesg + 失败单元。":
    "→ 'Diagnostics & Rescue → Error Log Lookup' aggregates journal + dmesg + failed units.",
  "（raw / qcow2 / vmdk 互转）→ 「存储与磁盘 → 虚机磁盘格式转换」。":
    "(raw / qcow2 / vmdk conversion) → 'Storage & Disk → Convert VM Disk Format'.",
  "（概览显示「未使用（可释放）」）→ 「硬件直通 → 回收直通设备」，立即生效、无需重启。":
    "(shown as 'Unused (reclaimable)' in the overview) → 'Passthrough → Reclaim Passthrough Devices'; effective immediately, no reboot.",
  "→ 「网络工具 → 连通性测试」（Ping + DNS 解析 / IPv6 就绪度）。":
    "→ 'Network → Connectivity Test' (Ping + DNS resolution / IPv6 readiness).",
  "直通后宿主机磁盘消失 / 虚机开机报 qcow2 Input/output error":
    "Host disks vanish after passthrough / VM fails to start with qcow2 Input/output error",
  "里该控制器已回到 ahci、磁盘重新出现后再开机（每次开机都会重复掉盘，别反复尝试）。":
    "once the controller is back on ahci and the disks reappear, start the VM again (every start repeats the disk loss — do not keep retrying).",
  "镜像落 <存储根>/cloud-images/；默认为共享存储 pvewebtools":
    "Images go to <storage root>/cloud-images/; default: shared storage pvewebtools",
  "首次使用先执行「开启硬件直通」（配置 IOMMU + vfio + 驱动屏蔽），完成后":
    "On first use run 'Enable Hardware Passthrough' (IOMMU + vfio + driver blacklist); when done",
  "（SMART / 通电时长 / 温度）→ 「存储与磁盘 → 存储状态总览」的深度体检。":
    "(SMART / power-on hours / temperature) → the deep health check in 'Storage & Disk → Storage Status Overview'.",
  "→ 「硬件直通 → 开启硬件直通」（IOMMU + vfio + 驱动屏蔽一次配齐，":
    "→ 'Passthrough → Enable Hardware Passthrough' (IOMMU + vfio + driver blacklist in one go,",
  "→ 「诊断与救砖 → 官方组件恢复」重装 WebUI 或 pve-qemu-kvm。":
    "→ 'Diagnostics & Rescue → Restore Official Components' reinstalls the WebUI or pve-qemu-kvm.",
  "→ 检查「直通设备总览」确认设备归属；管理网口直通会被工具自动拦截，不要改配置绕过。":
    "→ Check 'Passthrough Overview' to confirm ownership; the management NIC is blocked automatically — do not bypass it by editing config.",
  "所有写配置的操作执行前都会自动备份，对应工具内提供「从备份恢复」，改坏了可随时还原。":
    "Every config change is backed up first, and each tool offers 'Restore from backup' — revert any time.",
  "（如显卡直通用的 nomodeset）→ 「虚机/容器运维 → 调整虚机内核参数」。":
    "(e.g. nomodeset for GPU passthrough) → 'VM & Container → Guest Kernel Parameters'.",
  "（默认端口 8899；启用 TLS 时是 https）；未登录会先要求登录，默认账号":
    "(default port 8899; https when TLS is enabled); you must sign in first, default account",
  "→ 右上角「刷新」手动拉最新（概览本身每 10 秒自动刷新，慢采集项走后台缓存）。":
    "→ Use 'Refresh' in the top-right to pull fresh data (the overview auto-refreshes every 10s; slow metrics come from a background cache).",
  "→ 启动参数改成别的端口后重启服务；Cookie 与端口绑定，换端口需要重新登录。":
    "→ Change the port in the start arguments and restart the service; cookies are bound to the port, so sign in again after switching.",
  "→ 多为瞬时并发请求过多或服务未运行，稍后重试即可； 重启服务后刷新页面也能恢复。":
    "→ Usually too many concurrent requests or the service is not running — retry later; refreshing after a service restart also clears it.",
  "→ 「硬件直通 → 显卡直通」，易报 Code 43 的显卡会自动附加推荐参数。":
    "→ 'Passthrough → GPU Passthrough'; cards prone to Code 43 get the recommended parameters automatically.",
  "→ 「诊断与救砖 → PVE 服务诊断」查看核心服务状态，并按依赖顺序一键重启。":
    "→ 'Diagnostics & Rescue → PVE Service Diagnostics' shows core service state and restarts them in dependency order.",
  "→ 会话超过 12 小时、服务重启或访问端口变化后，旧 Cookie 全部失效：":
    "→ Sessions expire after 12 hours; all old cookies become invalid after a service restart or port change:",
  "执行「直通前置检查」，确认 CPU 虚拟化、IOMMU、分组隔离与驱动占用情况。":
    "run 'Passthrough Pre-check' to verify CPU virtualization, IOMMU, group isolation and driver usage.",
  "→ 「硬件直通 → 网卡直通」会自动拦截管理网口，不会让你把管理链路直通出去。":
    "→ 'Passthrough → NIC Passthrough' blocks the management port, so you cannot pass the management link through.",
  "→ 重启后仍可查，默认保留最近 200 条，可在「执行日志」页按时间批量清理。":
    "→ Still queryable after a restart; the last 200 entries are kept and can be batch-cleaned by age in Execution Logs.",
  "接受 .vma / .vma.zst / .vma.gz / .vma.lzo": "Accepts .vma / .vma.zst / .vma.gz / .vma.lzo",
  "（iommu、nomodeset 等）→ 「启动与内核 → GRUB 配置」。":
    "(iommu, nomodeset, etc.) → 'Boot & Kernel → GRUB Config'.",
  "（概览显示「无驱动」）→ 「硬件直通 → 回收直通设备」选「仅解除驱动屏蔽」，":
    "(shown as 'no driver' in the overview) → 'Passthrough → Reclaim Passthrough Devices' → 'remove driver blacklist only',",
  "→ 「传输中心 → 上传文件」，按类型选对应目录，上传后集群内各节点都能用。":
    "→ 'Transfer Center → Upload Files'; pick the matching type and directory, then every cluster node can use it.",
  "→ 「虚机/容器运维 → 克隆虚机/容器/模板」（完整克隆 / 链接克隆）。":
    "→ 'VM & Container → Clone VM/CT/Template' (full or linked clone).",
  "创建后首次启动自动完成初始化，并安装启用 qemu-guest-agent。":
    "Initialization runs automatically on the first boot, and qemu-guest-agent is installed and enabled.",
  "→ 「网络工具 → 一键网络诊断」一次看全接口、连通性、DNS、IPv6。":
    "→ 'Network → Network Diagnostics' shows interfaces, connectivity, DNS and IPv6 at once.",
  "→ 先在控制节点上创建集群，再用「+ 加入节点」（集群名创建后不可更改）。":
    "→ Create the cluster on the control node first, then use '+ Join Node' (the cluster name cannot be changed later).",
  "→ 同一成因：整组直通连带走了宿主盘所在的存储控制器。先把直通删掉再排查：":
    "→ Same root cause: whole-group passthrough took the storage controller with the host disks. Remove the passthrough first:",
  "→ 概览页勾选多个虚机/容器后批量启动 / 关机 / 强制停止 / 重启。":
    "→ On the overview page, select several VMs/containers and batch start / shutdown / force stop / reboot them.",
  "填写 CPU / 内存 / 名称，按需调整 BIOS、机型与数据盘后创建。":
    "Fill in CPU / memory / name, adjust BIOS, machine type and data disks as needed, then create.",
  "：工具箱任务历史、步骤时间线与完整日志回看，可按状态筛选、按时间批量清理。":
    ": tool task history, step timelines and full logs; filter by status and batch-clean by age.",
  "→ 「启动与内核 → 内核配置」（安装 / 设默认启动 / 重启应用）。":
    "→ 'Boot & Kernel → Kernel Management' (install / set default / reboot to apply).",
  "→ 「虚机/容器运维 → 备份与还原」（在线备份、可压缩、可指定存储）。":
    "→ 'VM & Container → Backup & Restore' (online backup, compression, target storage).",
  "→ 当前是 HTTP，或用的是 PVE 自带证书（签名对象是节点名）。加":
    "→ You are on HTTP, or using PVE's built-in certificate (issued for the node name). Add",
  "使用步骤：点选工具 → 弹窗内填写参数 → 点「执行」。按风险分级确认：":
    "How to use: pick a tool → fill in the parameters → click 'Run'. Confirmation depends on the risk level:",
  "进入「工具箱」，左侧按分类列出全部工具，顶部搜索框可按工具名过滤。分类为":
    "Open 'Toolbox': all tools are listed by category on the left and the search box filters by name. Categories:",
  "（只输 pvewebtools 等价 pvewebtools@pve）。":
    "(typing pvewebtools alone is the same as pvewebtools@pve).",
  "（报 no quorum）。此时可在节点列表页顶部提示条或离线节点行点「":
    "(fails with no quorum). Use 'Take quorum' in the banner at the top of the Nodes page or on the offline node row:",
  "（集群节点概览；可加入集群、逐节点操作、一键修复共享存储、临时取得仲裁）":
    "(cluster node overview; join the cluster, per-node actions, one-click shared-storage repair, temporary quorum)",
  "→ 「启动与内核 → EFI 引导维护」（BIOS 引导会自动跳过）。":
    "→ 'Boot & Kernel → EFI Boot Maintenance' (BIOS boot skips this automatically).",
  "→ 「网络工具 → 网络配置管理」：改前自动备份，出问题可从备份恢复。":
    "→ 'Network → Network Configuration': backed up automatically before changes; restore from backup if needed.",
  "LXC 容器模板（.tar.gz/.tar.xz/.tar.zst）": "LXC container template (.tar.gz/.tar.xz/.tar.zst)",
  "「工具箱 → 虚机/容器运维 → 模板快速建机」，选中刚上传的模板。":
    "'Toolbox → VM & Container → Create VM from Template': select the template you just uploaded.",
  "→ 「硬件直通 → PCIe/USB 直通」（USB 支持热插）。":
    "→ 'Passthrough → PCIe/USB Passthrough' (USB supports hot-plug).",
  "→ 内核启动参数、硬件直通、网络配置等改动需要重启节点才生效；到「":
    "→ Kernel boot args, passthrough and network changes need a node reboot; go to '",
  "「节点管理 → + 加入节点」，填写新机器地址与 root 密码。":
    "'Nodes → + Join Node': enter the new machine's address and root password.",
  "按模板分类筛选（pveam 的 section），默认「全部分类」":
    "Filter by template category (pveam section); defaults to 'All categories'",
  "（经 Guest Agent 在虚机内执行，不动 PVE 宿主）。":
    "(runs inside the VM via the guest agent; the PVE host is untouched).",
  "；多数分类顶部有一个「一键」组合工具，可一次完成该分类的常用优化。":
    "; most categories start with a one-click combo tool that does the common work in one run.",
  "写进 systemd 单元，所以正式部署通常是 HTTPS；手动":
    "is written into a systemd unit, so production setups usually use HTTPS; to start manually",
  "要上传虚机模板 / 云镜像 / 磁盘镜像 / vBIOS ROM":
    "to upload VM templates / cloud images / disk images / vBIOS ROM",
  "（例如更新软件包前建议先更换软件源），按提示顺序执行可避免失败。":
    "(e.g. change mirrors before updating packages); follow the suggested order to avoid failures.",
  "（组内共享 IOMMU 上下文，无法只挑其中一个）。执行前有一道":
    "(devices in a group share the IOMMU context, so you cannot pick just one). Before running there is a",
  "→ 「日常优化 → 更换软件源和 LXC 源」换国内源后重试。":
    "→ 'Optimization → Change APT & LXC Mirrors' to switch to domestic mirrors, then retry.",
  "→ 「网络工具 → 网桥与 VLAN」（删除有双重拦截保护）。":
    "→ 'Network → Bridges & VLANs' (deletion has a double guard).",
  "→ 「虚机/容器运维 → 快照」（创建 / 回滚 / 删除）。":
    "→ 'VM & Container → Snapshots' (create / roll back / delete).",
  "→ 点节点卡片筛选（或顶部节点标签），再点标签上的 ✕ 清除。":
    "→ Click a node card to filter (or use the node tabs on top), then click ✕ on the tag to clear it.",
  "模板与镜像文件存放在共享存储，集群内任一节点建机都能直接取用。":
    "Templates and images live on shared storage, so any cluster node can use them directly.",
  "硬件直通（显卡 / 网卡 / PCIe / USB / 磁盘）": "Passthrough (GPU / NIC / PCIe / USB / disk)",
  "USB 设备（键鼠 / U 盘）/ 采集卡 / 声卡要给虚机":
    "USB devices (keyboard, mouse, flash drive) / capture card / sound card for a VM",
  "→ 执行弹窗里的「强制结束」，之后可在「执行日志」查看轨迹。":
    "→ Use 'Force stop' in the task dialog, then review the trail in Execution Logs.",
  "「传输中心 → 获取云镜像」选择版本下载，或上传已有云镜像。":
    "'Transfer Center → Get Cloud Image': pick a version to download, or upload an existing cloud image.",
  "概览每 10 秒自动刷新；右上角「刷新」可手动拉取最新数据。":
    "The overview auto-refreshes every 10s; use 'Refresh' in the top-right to pull fresh data.",
  "维护「获取云镜像」的下载源；保存后立即生效，旧配置自动备份。":
    "Maintains the download sources used by 'Get Cloud Image'; changes apply immediately and the old config is backed up.",

  // ---- 帮助手册 · 长段落（整句兜底，命中后整段替换为纯文本） ----
  "节点管理 · 临时取得仲裁：两台集群里一台宕机时，另一台会失去仲裁，PVE 把 /etc/pve 置为只读，于是建机、改配置等写操作全部失败（报 no quorum）。此时可在节点列表页顶部提示条或离线节点行点「临时取得仲裁」（等价的 pvecm expected），把预期票数下调到在线节点数，立刻恢复写操作。它只改运行时票数：不改集群配置、不删节点、不影响任何虚机，corosync 重启后自动失效；失联节点恢复后请点「恢复正常仲裁」还原。出于安全，该按钮仅在在线与不可达节点数相等（偶数集群恰好掉一半）时出现——此时对面票数不足达标门槛、不会双写；奇数集群（3 台及以上）不提供该入口，掉 1 台本来就仍有仲裁。":
    "Nodes · Take quorum temporarily: in a two-node cluster, when one node dies the other loses quorum, PVE mounts /etc/pve read-only and every write (creating VMs, changing config) fails with no quorum. Click 'Take quorum' in the banner at the top of the node list or on the offline node's row (same as pvecm expected) to lower expected votes to the online node count and restore writes immediately. It only changes the runtime vote count: no config change, no node removal, no VM impact, and it disappears when corosync restarts; click 'Restore quorum' after the lost node returns. For safety the button only appears when online nodes equal unreachable nodes (an even cluster losing exactly half) — the other side then cannot reach quorum and cannot write; odd clusters (3+) never see it, since losing one node still keeps quorum.",
  "节点管理：集群节点列表；「+ 加入节点」把新 PVE 主机拉入当前集群，并自动完成共享存储挂载与 vBIOS 同步；卡片行尾一个「操作」下拉（重启节点、重启 PVE 服务、一键诊断、关机；后两项结果汇总在列表上方，关机需输入确认词且无远程开机能力），以及工具栏全局的「修复共享存储」按钮——一键修复所有节点：后端先修 NFS 导出端（装/起服务、写 /etc/exports 后重新导出），再逐台重挂客户端 NFS 并铺 vBIOS 软链；离线/占位节点自动跳过，结果在列表上方逐台展示。":
    "Nodes: the cluster node list; '+ Join Node' pulls a new PVE host into the cluster and automatically mounts shared storage and syncs vBIOS; each card ends with an 'Actions' dropdown (reboot node, restart PVE services, diagnostics, shutdown — the last two report above the list, and shutdown requires a confirmation word and has no remote power-on), plus a global 'Fix shared storage' button that repairs every node: the backend fixes the NFS export side first (installs/starts the service, writes /etc/exports and re-exports), then remounts NFS on each client and recreates the vBIOS symlinks; offline/placeholder nodes are skipped and results are listed per node.",
  "弹窗顶部的「执行节点」决定任务在哪台机器上跑（默认本机＝控制机，也可选其它集群节点）。虚机/容器类操作（快照、克隆、备份、删除、直通、调内核参数等）用的是节点本地的 qm/pct，只能作用于执行节点上的虚机，所以「虚机/容器（VMID）」下拉只列执行节点上的对象：要操作别的节点上的虚机，请先切换执行节点。选错会被服务端直接拦下（给出该虚机属于哪个节点），不会再出现「界面显示成功、其实什么都没做」。":
    "The 'Execution node' at the top of the dialog decides where the task runs (default: this node = control node; other cluster nodes can be chosen). VM/container operations (snapshot, clone, backup, delete, passthrough, kernel params...) use that node's local qm/pct and only affect VMs on the execution node, so the 'VM/Container (VMID)' dropdown only lists objects on that node: switch the execution node first to work on another node's VMs. A wrong pick is rejected by the server (it reports which node owns the VM) instead of silently doing nothing.",
  "从共享存储建机 / 还原很慢 → 看任务日志开头的「[诊断]」：它会比对链路速率与实测吞吐并直接给出结论（100M 网口≈12MB/s 就是物理极限，也可能是服务端导出盘慢或 NFS 单连接）。工具在新挂载 / 修复共享存储时会自动启用 nconnect=8 多连接（内核或服务端不支持会自动回退，不影响挂载）；已挂载的共享存储要生效，需按诊断给出的方式在维护窗口重挂一次。":
    "Creating VMs / restoring from shared storage is slow → check the '[diagnosis]' block at the top of the task log: it compares link speed with measured throughput and gives a conclusion (a 100M port tops out near 12 MB/s; a slow export disk or a single NFS connection can also be the limit). The tool enables nconnect=8 multi-connection when mounting / repairing shared storage (falls back automatically if the kernel or server does not support it — mounting is unaffected); for an already mounted share to benefit, remount it in a maintenance window as the diagnosis suggests.",
  "提示「会涉及存储控制器 …已拒绝执行」（显卡 / 网卡整组直通被拦下）→ 该隔离组里混着承载宿主在用盘的存储控制器（AMD APU 核显常与 FCH SATA 同组），整组直通会把宿主盘交给虚机、宿主机随即掉盘。先把 /var/lib/vz 等宿主在用盘迁到别的控制器（如 NVMe 上的存储）再试；设备若还在 vfio 里，先「回收直通设备」还给宿主驱动。":
    "Message 'this involves a storage controller ... refused' (GPU / NIC whole-group passthrough blocked) → the IOMMU group also contains the storage controller behind host disks in use (on AMD APU the iGPU often shares a group with FCH SATA); passing the whole group hands host disks to the VM and the host loses them. Move the host disks (e.g. /var/lib/vz) to another controller (an NVMe drive) and retry; if the device is still bound to vfio, run 'Reclaim Passthrough Devices' first.",
  "直通后宿主机磁盘消失 / 虚机开机报 qcow2 Input/output error → 同一成因：整组直通连带走了宿主盘所在的存储控制器。先把直通删掉再排查：qm set <VMID> -delete hostpci0，确认 lspci -k 里该控制器已回到 ahci、磁盘重新出现后再开机（每次开机都会重复掉盘，别反复尝试）。":
    "Host disks vanish after passthrough / VM fails to start with qcow2 Input/output error → same root cause: whole-group passthrough took the storage controller with the host disks. Remove the passthrough first: qm set <VMID> -delete hostpci0, confirm with lspci -k that the controller is back on ahci and the disks reappeared, then start the VM (every start repeats the loss — do not keep retrying).",
  "同隔离组内的设备会自动整组直通（组内共享 IOMMU 上下文，无法只挑其中一个）。执行前有一道安全闸门：若整组会连带承载宿主在用盘的存储控制器（AMD APU 平台的核显与 FCH SATA 常同组），或目标存储控制器正被 vfio 占用、无法确认安全，工具会直接拒绝执行并说明原因，不会关机、也不会改配置。":
    "Devices in the same IOMMU group are always passed through as a group (they share the IOMMU context, so you cannot pick just one). A safety gate runs first: if the group would also take the storage controller behind host disks in use (on AMD APU the iGPU usually shares a group with FCH SATA), or the storage controller is bound to vfio and safety cannot be confirmed, the tool refuses and explains why — it will not shut down the machine or change config.",
  "证书查找顺序：环境变量 PVE_WEBTOOLS_TLS_CERT/KEY → 程序目录下 tls/ 或 certs/（fullchain.pem+privkey.pem，或 cert.pem+key.pem）→ PVE 自带证书 /etc/pve/local/pve-ssl.pem|key。":
    "Certificate lookup order: environment variables PVE_WEBTOOLS_TLS_CERT/KEY → tls/ or certs/ in the program directory (fullchain.pem+privkey.pem, or cert.pem+key.pem) → PVE's built-in certificate /etc/pve/local/pve-ssl.pem|key.",
  "「回收直通设备」停在「已从 vfio-pci 解绑」不动 → 多数是正常等待：装回 ahci / nvme 时内核要逐端口复位并重新识别磁盘，慢时 1~2 分钟。工具已加 180 秒超时与进度提示；真超时多为盘/链路异常，可看 dmesg 里的 ata 日志，必要时重启宿主机。":
    "'Reclaim Passthrough Devices' stops at 'unbound from vfio-pci' → usually it is just waiting: rebinding ahci / nvme makes the kernel reset each port and rescan disks, which can take 1-2 minutes. A 180s timeout and progress hints are built in; a real timeout usually means a disk/link problem — check the ata entries in dmesg and reboot the host if needed.",
  "浏览器访问 <http 或 https>://<PVE_IP>:8899（默认端口 8899；启用 TLS 时是 https）；未登录会先要求登录，默认账号 pvewebtools（只输 pvewebtools 等价 pvewebtools@pve）。":
    "Open <http or https>://<PVE_IP>:8899 in a browser (default port 8899; https when TLS is enabled); you must sign in first, default account pvewebtools (typing pvewebtools alone is the same as pvewebtools@pve).",
  "工具箱：按分类排列的 50 个运维工具，可搜索；高危操作需输入工具名确认。其中「虚机/容器运维」含建机、快照、克隆、备份、定时开关机、迁移，以及虚机内装 Docker、一键部署 K8S（经 Guest Agent 在虚机内执行，不动 PVE 宿主）。":
    "Toolbox: 50 operation tools grouped by category, searchable; risky actions require typing the tool name. 'VM & Container' covers VM creation, snapshots, cloning, backup, scheduled power, migration, plus installing Docker inside a VM and one-click Kubernetes deployment (runs inside the VM via the guest agent; the PVE host is untouched).",
  "进入「工具箱」，左侧按分类列出全部工具，顶部搜索框可按工具名过滤。分类为 日常优化 / 启动与内核 / 硬件直通 / 虚机/容器运维 / 网络工具 / 存储与磁盘 / 诊断与救砖；多数分类顶部有一个「一键」组合工具，可一次完成该分类的常用优化。":
    "Open 'Toolbox': all tools are listed by category on the left and the search box filters by name. Categories: Optimization / Boot & Kernel / Passthrough / VM & Container / Network / Storage & Disk / Diagnostics & Rescue; most categories start with a one-click combo tool that does the common work in one run.",
  "用 install.sh 部署时会自动探测上述证书，找到就带 --tls 写进 systemd 单元，所以正式部署通常是 HTTPS；手动 python3 -m core.web.server 8899 前台跑则默认 HTTP。":
    "install.sh detects those certificates during deployment and, when found, writes --tls into the systemd unit, so production setups usually run HTTPS; running python3 -m core.web.server 8899 in the foreground defaults to HTTP.",
  "登录态是 HMAC 签名的会话 Cookie（pwt_session），有效期 12 小时；到期、服务重启或访问端口变化后都需要重新登录。":
    "The session is an HMAC-signed cookie (pwt_session) valid for 12 hours; it expires after that, after a service restart or after a port change.",
  "忘记密码：pveum passwd pvewebtools@pve。彻底关掉登录门禁（仅限可信内网）：启动加 --no-auth。":
    "Forgot the password: pveum passwd pvewebtools@pve. To disable the login gate entirely (trusted LAN only): start with --no-auth.",
  "默认账号 pvewebtools，初始密码 pvewebtools，首次登录强制改密；PVE 若启用了 TFA，还需填动态码。":
    "Default account pvewebtools with initial password pvewebtools; a password change is forced on first login. If PVE has TFA enabled, the 2FA code is required too.",
  "启动时不加参数就是 HTTP（明文传输，账号密码也是明文）；需要加密时加 --tls，由程序自动查找证书。":
    "Without arguments the service runs HTTP (plaintext, credentials included); add --tls to encrypt and let the program find a certificate.",
  "首次使用先执行「开启硬件直通」（配置 IOMMU + vfio + 驱动屏蔽），完成后重启宿主机。":
    "Run 'Enable Hardware Passthrough' on first use (IOMMU + vfio + driver blacklist), then reboot the host.",
  "加入成功后自动完成共享存储挂载与 vBIOS 软链同步。":
    "Shared-storage mount and vBIOS symlink sync complete automatically after a successful join.",
  "顶部五个页签：概览 / 节点管理 / 工具箱 / 传输中心 / 执行日志。":
    "Top five tabs: Overview / Nodes / Toolbox / Transfer / Logs.",
  "右上角「帮助手册」按钮打开本手册；「设置」里可修改登录密码与退出登录。":
    "Use the 'Help' button at the top right to open this guide; 'Settings' lets you change the login password or log out.",
  "部分工具会给出前置依赖提示（例如更新软件包前建议先更换软件源），按提示顺序执行可避免失败。":
    "Some tools show prerequisite hints (e.g. change mirrors before updating packages); follow the suggested order to avoid failures.",
  "使用步骤：点选工具 → 弹窗内填写参数 → 点「执行」。按风险分级确认：只读 直接执行；普通 弹窗内确认一次；高危 须原样输入工具名（服务端校验）。":
    "How to use: pick a tool → fill in the parameters → click 'Run'. Confirmation depends on the risk level: read-only runs directly; normal asks once in the dialog; high risk requires typing the tool name exactly (validated server-side).",
  "节点列表 （集群节点概览；可加入集群、逐节点操作、一键修复共享存储、临时取得仲裁）":
    "Nodes (cluster node overview; join the cluster, per-node actions, one-click shared-storage repair, temporary quorum)",
  "概览：节点 CPU / 内存 / 硬盘 / 网卡 / 显卡实时概览；虚拟机与容器统一列表，支持搜索筛选、分页、批量启停、开机自启开关、重命名、查看完整配置。":
    "Overview: live CPU / memory / disk / NIC / GPU overview per node, plus one list for VMs and containers with search, paging, batch start/stop, autostart toggles, rename and full config view.",
  "传输中心：向共享存储上传虚机模板 / 云镜像 / 磁盘镜像 / vBIOS ROM；下载官方云镜像与 LXC 容器模板；浏览并批量删除存储内容。":
    "Transfer Center: upload VM templates / cloud images / disk images / vBIOS ROM to shared storage; download official cloud images and LXC templates; browse and batch-delete storage content.",
  "执行日志：工具箱任务历史、步骤时间线与完整日志回看，可按状态筛选、按时间批量清理。":
    "Execution Logs: tool task history, step timelines and full logs; filter by status and batch-clean by age.",
  "「传输中心 → 上传文件」选「虚机模板」，把 .vma / .vma.zst 上传到共享存储。":
    "In 'Transfer Center → Upload Files' choose 'VM template' and upload .vma / .vma.zst to shared storage.",
  "⚠ 集群 CT 模板源不一致：本机 {0}={1}， 另有 {2} 个节点源不同（建 CT 时各节点可能拉到不同版本）。":
    "⚠ Cluster CT template sources differ: this node {0}={1}; {2} other nodes differ (each node may pull a different template version).",
  "{0} {1} 开机 {2} · 关机 {3} {4} {5} 删除":
    "{0} {1} Start {2} · Shutdown {3} {4} {5} Delete",
  "管理预设源（共 {0} 个）": "Manage presets ({0} total)",
  "预热日志 复制日志 收起": "Warmup log Copy log Collapse",

  // ---- 常见问题（现象 → 工具） ----
  "想下载 LXC 容器模板（Debian / Ubuntu / Alpine 等）→ 「传输中心 → 获取 LXC 模板」，选模板与存储后下载，落盘即可在 PVE 建 CT 时选用；列表来自本机 pveam，点「刷新模板列表」拉取上游最新模板。":
    "Need an LXC template (Debian / Ubuntu / Alpine...) → 'Transfer Center → Get LXC Template': pick a template and storage, download it, and it becomes selectable when creating CTs in PVE; the list comes from local pveam — click 'Refresh templates' to pull the newest upstream ones.",
  "建机慢、要重复建多台 → 「虚机/容器运维 → 模板快速建机」（以 .vma 虚机模板建机，自动识别系统）；批量模式会先把模板/镜像预拉取到本机再逐台建机，后续几台直接读本地盘，不受网络存储拖累。":
    "Slow VM creation / many VMs to create → 'VM & Container → Create VM from Template' (creates a VM from a .vma template and detects the OS); batch mode pre-pulls the template/image to the node and then creates VMs one by one, so later ones read the local disk instead of the network share.",
  "地址栏提示「不安全」/ 证书告警 → 当前是 HTTP，或用的是 PVE 自带证书（签名对象是节点名）。加 --tls，或把自己的证书放进程序目录的 tls/ 后重启。":
    "Browser shows 'not secure' / certificate warning → you are on HTTP, or using PVE's built-in certificate (issued for the node name). Add --tls, or drop your own certificate into tls/ in the program directory and restart.",
  "建 LXC 容器（轻量、共享内核） → 「虚机/容器运维 → 创建 LXC 容器」（基于「获取 LXC 模板」下载的模板，可选非特权容器、设 root 密码与网络）。":
    "Create an LXC container (lightweight, shares the kernel) → 'VM & Container → Create LXC Container' (uses templates from 'Get LXC Template'; unprivileged mode, root password and network can be set).",
  "点任何操作都提示「未登录或会话已过期」 → 会话超过 12 小时、服务重启或访问端口变化后，旧 Cookie 全部失效：刷新页面重新登录即可，数据不会丢。":
    "'Not signed in or session expired' on every action → sessions expire after 12 hours; all old cookies become invalid after a service restart or port change: refresh the page and sign in again — no data is lost.",
  "虚机上的直通设备要全部清掉 → 「硬件直通 → 移除 VM 全部直通」（运行中的虚机会先自动关机，清完自动开回，PCIe 设备自动归还宿主机、无需重启）。":
    "Remove all passthrough devices from a VM → 'Passthrough → Remove All VM Passthrough' (a running VM is shut down first and started again afterwards; PCIe devices return to the host automatically, no reboot needed).",
  "改完配置没生效 → 内核启动参数、硬件直通、网络配置等改动需要重启节点才生效；到「节点管理」对应节点行尾点「重启节点」（需输入确认词「重启节点」）。":
    "Changes do not take effect → kernel boot args, passthrough and network changes need a node reboot; go to 'Nodes' and click 'Reboot node' at the end of that node's row (requires the confirmation word 'reboot node').",
  "两台集群掉了一台、写操作报 no quorum → 在「节点管理」顶部提示条点「临时取得仲裁」恢复写操作；失联节点回来后点「恢复正常仲裁」还原。":
    "A two-node cluster lost one node and writes fail with no quorum → click 'Take quorum' in the banner at the top of 'Nodes' to restore writes; click 'Restore quorum' once the lost node is back.",
  "要上传虚机模板 / 云镜像 / 磁盘镜像 / vBIOS ROM → 「传输中心 → 上传文件」，按类型选对应目录，上传后集群内各节点都能用。":
    "Upload VM templates / cloud images / disk images / vBIOS ROM → 'Transfer Center → Upload Files'; pick the matching type and directory, then every cluster node can use it.",
  "想下载官方云镜像（Ubuntu / Debian / Alma / Rocky 等）→ 「传输中心 → 获取云镜像」，选版本即带出下载地址。":
    "Need an official cloud image (Ubuntu / Debian / Alma / Rocky...) → 'Transfer Center → Get Cloud Image'; picking a version fills in the download URL.",
  "根分区不够用（/ 快满） → 「日常优化 → PVE 根分区扩容」（删 swap 扩容根，或删 local-lvm 并入 local）。":
    "Root partition too small (/ almost full) → 'Optimization → Expand Root Partition' (drop swap to grow root, or delete local-lvm and merge it into local).",
  "风扇吵、功耗高 → 「日常优化 → CPU 调频与节能设置」（性能 / 均衡 / 省电，可持久化，Intel/AMD/ARM 自适应）。":
    "Loud fans / high power draw → 'Optimization → CPU Governor & Power' (performance / balanced / powersave, persistent, works on Intel/AMD/ARM).",
  "直通后 VM 里不认设备 / 显卡报 Code 43 → 「硬件直通 → 显卡直通」，易报 Code 43 的显卡会自动附加推荐参数。":
    "Device not visible in the VM / GPU reports Code 43 → 'Passthrough → GPU Passthrough'; cards prone to Code 43 get the recommended parameters automatically.",
  "开机进不了系统 / 引导项丢失 → 先用「启动与内核 → 启动状态检查」看全局（内核、启动参数、直通状态、EFI 注册、现有备份）。":
    "Cannot boot / boot entry missing → start with 'Boot & Kernel → Boot State Check' for the big picture (kernel, boot args, passthrough state, EFI entries, existing backups).",
  "想让它开机自动初始化（主机名 / 用户密码 / IP / DNS）→ 「虚机/容器运维 → 云镜像建机」勾选 Cloud-Init。":
    "Want it initialized on first boot (hostname / user password / IP / DNS) → enable Cloud-Init in 'VM & Container → Create VM from Cloud Image'.",
  "WebUI 界面异常 / 虚拟机启动报组件错 → 「诊断与救砖 → 官方组件恢复」重装 WebUI 或 pve-qemu-kvm。":
    "WebUI broken / VM fails to start with a component error → 'Diagnostics & Rescue → Restore Official Components' reinstalls the WebUI or pve-qemu-kvm.",
  "USB 设备（键鼠 / U 盘）/ 采集卡 / 声卡要给虚机 → 「硬件直通 → PCIe/USB 直通」（USB 支持热插）。":
    "Pass a USB device (keyboard, mouse, flash drive) / capture card / sound card to a VM → 'Passthrough → PCIe/USB Passthrough' (USB supports hot-plug).",
  "网络不通 / DNS 解析失败 / IPv6 异常 → 「网络工具 → 一键网络诊断」一次看全接口、连通性、DNS、IPv6。":
    "No network / DNS resolution fails / IPv6 broken → 'Network → Network Diagnostics' shows interfaces, connectivity, DNS and IPv6 at once.",
  "直通后宿主机装不上驱动（概览显示「无驱动」）→ 「硬件直通 → 回收直通设备」选「仅解除驱动屏蔽」，重启后驱动才会自动加载。":
    "Host cannot load a driver after passthrough (shown as 'no driver' in the overview) → 'Passthrough → Reclaim Passthrough Devices' → 'remove driver blacklist only'; the driver loads automatically after reboot.",
  "系统时间不准 / 时区不对 → 「日常优化 → 时间同步」（NTP 同步可选国内源 / 主板 RTC 校准 / 时区修改）。":
    "Wrong system time / timezone → 'Optimization → Time Sync' (NTP with domestic sources / RTC calibration / timezone).",
  "页面提示 Failed to fetch → 多为瞬时并发请求过多或服务未运行，稍后重试即可； 重启服务后刷新页面也能恢复。":
    "'Failed to fetch' → usually too many concurrent requests or the service is not running — retry later; refreshing after a service restart also clears it.",
  "旧盘要清空重用 → 「存储与磁盘 → 磁盘分区与格式化」（擦签名 / 全盘覆写 / SSD 安全擦除，自动拦截在用磁盘）。":
    "Reusing an old disk → 'Storage & Disk → Partition & Format' (wipe signatures / full overwrite / SSD secure erase; disks in use are blocked).",
  "想知道设备被哪个虚机占用 → 「硬件直通 → 直通设备总览」列出所有 VM 的 PCIe / USB / RDM 归属。":
    "Which VM uses a device → 'Passthrough → Passthrough Overview' lists PCIe / USB / RDM ownership for every VM.",
  "想确认能不能直通 → 先跑「硬件直通 → 直通前置检查」（CPU 虚拟化 / IOMMU / 分组隔离 / 驱动占用）。":
    "Can this machine do passthrough → run 'Passthrough → Passthrough Pre-check' first (CPU virtualization / IOMMU / group isolation / driver usage).",
  "直通后宿主机起不来 / 管理口失联 → 检查「直通设备总览」确认设备归属；管理网口直通会被工具自动拦截，不要改配置绕过。":
    "Host will not boot after passthrough / management port lost → check 'Passthrough Overview' to confirm ownership; the management NIC is blocked automatically — do not bypass it by editing config.",
  "系统不对劲但不知道哪里出错 → 「诊断与救砖 → 错误日志速查」聚合 journal + dmesg + 失败单元。":
    "Something is wrong but you do not know where → 'Diagnostics & Rescue → Error Log Lookup' aggregates journal + dmesg + failed units.",
  "给虚机加 / 减硬盘 → 「存储与磁盘 → 虚机磁盘新增与移除」（自动填空闲槽位；移除可彻底删除或仅卸载保留文件）。":
    "Add / remove disks for a VM → 'Storage & Disk → Add / Remove VM Disks' (fills the next free slot; removal can delete or just detach).",
  "网页打不开 / 8006 端口不通 → 「诊断与救砖 → PVE 服务诊断」查看核心服务状态，并按依赖顺序一键重启。":
    "Web page unreachable / port 8006 down → 'Diagnostics & Rescue → PVE Service Diagnostics' shows core service state and restarts them in dependency order.",
  "整块硬盘要给虚机 → 「硬件直通 → 磁盘直通」：块映射 RDM 兼容性最好，PCIe 方式可读原生 SMART。":
    "Pass a whole disk to a VM → 'Passthrough → Disk Passthrough': block-mapped RDM has the best compatibility; the PCIe mode gives native SMART.",
  "设备没人用、宿主机也用不了（概览显示「未使用（可释放）」）→ 「硬件直通 → 回收直通设备」，立即生效、无需重启。":
    "Device unused by VMs and unusable by the host (shown as 'Unused (reclaimable)') → 'Passthrough → Reclaim Passthrough Devices'; effective immediately, no reboot.",
  "EFI 引导项不同步 / ESP 未注册 → 「启动与内核 → EFI 引导维护」（BIOS 引导会自动跳过）。":
    "EFI entries out of sync / ESP not registered → 'Boot & Kernel → EFI Boot Maintenance' (BIOS boot skips this automatically).",
  "整套直通都不想要了 → 「硬件直通 → 开启硬件直通」选「一键关闭并还原全部直通配置」（含驱动屏蔽，重启生效）。":
    "No passthrough at all any more → 'Passthrough → Enable Hardware Passthrough' → 'One-click disable and restore all passthrough config' (includes the driver blacklist; takes effect after reboot).",
  "虚机起不来、要临时加内核参数（如显卡直通用的 nomodeset）→ 「虚机/容器运维 → 调整虚机内核参数」。":
    "VM will not start and needs extra kernel parameters (e.g. nomodeset for GPU passthrough) → 'VM & Container → Guest Kernel Parameters'.",
  "要把虚机迁到 VMware / Hyper-V / 公有云 → 「存储与磁盘 → 虚机磁盘导出」，导出后再传走。":
    "Migrate a VM to VMware / Hyper-V / a public cloud → 'Storage & Disk → Export VM Disk', then transfer the file.",
  "首次开启直通 → 「硬件直通 → 开启硬件直通」（IOMMU + vfio + 驱动屏蔽一次配齐，重启后生效）。":
    "First passthrough setup → 'Passthrough → Enable Hardware Passthrough' (IOMMU + vfio + driver blacklist in one go; takes effect after reboot).",
  "加节点失败怎么排查 → 确认新节点 root 密码正确、22 端口可达，且本机已装 ssh 与 setsid。":
    "How to debug a failed join → make sure the new node's root password is correct, port 22 is reachable, and ssh plus setsid exist on this node.",
  "想细查某个地址通不通 → 「网络工具 → 连通性测试」（Ping + DNS 解析 / IPv6 就绪度）。":
    "Check whether a host is reachable → 'Network → Connectivity Test' (Ping + DNS resolution / IPv6 readiness).",
  "加节点时提示目标节点还没有集群 → 先在控制节点上创建集群，再用「+ 加入节点」（集群名创建后不可更改）。":
    "Joining a node says the target has no cluster yet → create the cluster on the control node first, then use '+ Join Node' (the cluster name cannot be changed later).",
  "虚机/容器很多、要批量启停 → 概览页勾选多个虚机/容器后批量启动 / 关机 / 强制停止 / 重启。":
    "Many VMs/containers to start or stop → on the overview page select several VMs/containers and batch start / shutdown / force stop / reboot them.",
  "要加 / 删内核启动参数（iommu、nomodeset 等）→ 「启动与内核 → GRUB 配置」。":
    "Add / remove kernel boot parameters (iommu, nomodeset, etc.) → 'Boot & Kernel → GRUB Config'.",
  "想知道硬盘健康（SMART / 通电时长 / 温度）→ 「存储与磁盘 → 存储状态总览」的深度体检。":
    "Disk health (SMART / power-on hours / temperature) → the deep health check in 'Storage & Disk → Storage Status Overview'.",
  "网卡直通怕宿主机失联 → 「硬件直通 → 网卡直通」会自动拦截管理网口，不会让你把管理链路直通出去。":
    "Worried NIC passthrough cuts off the host → 'Passthrough → NIC Passthrough' blocks the management port, so you cannot pass the management link through.",
  "镜像格式不对（raw / qcow2 / vmdk 互转）→ 「存储与磁盘 → 虚机磁盘格式转换」。":
    "Wrong image format (raw / qcow2 / vmdk conversion) → 'Storage & Disk → Convert VM Disk Format'.",
  "想复制一台虚机/容器 → 「虚机/容器运维 → 克隆虚机/容器/模板」（完整克隆 / 链接克隆）。":
    "Copy a VM/container → 'VM & Container → Clone VM/CT/Template' (full or linked clone).",
  "改配置前想留退路 / 改坏了要回滚 → 「虚机/容器运维 → 快照」（创建 / 回滚 / 删除）。":
    "Want a safety net before config changes / need to roll back → 'VM & Container → Snapshots' (create / roll back / delete).",
  "装了新内核想设为默认启动 → 「启动与内核 → 内核配置」（安装 / 设默认启动 / 重启应用）。":
    "New kernel installed and want it as default → 'Boot & Kernel → Kernel Management' (install / set default / reboot to apply).",
  "改了网卡或网桥配置怕失联 → 「网络工具 → 网络配置管理」：改前自动备份，出问题可从备份恢复。":
    "Worried about losing access after NIC/bridge changes → 'Network → Network Configuration': backed up automatically before changes; restore from backup if needed.",
  "数据看着不新 → 右上角「刷新」手动拉最新（概览本身每 10 秒自动刷新，慢采集项走后台缓存）。":
    "Data looks stale → use 'Refresh' in the top-right to pull fresh data (the overview auto-refreshes every 10s; slow metrics come from a background cache).",
  "执行记录会丢吗 → 重启后仍可查，默认保留最近 200 条，可在「执行日志」页按时间批量清理。":
    "Are execution records lost → still queryable after a restart; the last 200 entries are kept and can be batch-cleaned by age in Execution Logs.",
  "要整机备份 / 还原 → 「虚机/容器运维 → 备份与还原」（在线备份、可压缩、可指定存储）。":
    "Whole-VM backup / restore → 'VM & Container → Backup & Restore' (online backup, compression, target storage).",
  "想换端口 → 启动参数改成别的端口后重启服务；Cookie 与端口绑定，换端口需要重新登录。":
    "Change the port → set another port in the start arguments and restart the service; cookies are bound to the port, so sign in again after switching.",
  "更新软件包失败 / 下载太慢 → 「日常优化 → 更换软件源和 LXC 源」换国内源后重试。":
    "Package update fails / downloads are slow → 'Optimization → Change APT & LXC Mirrors' to switch to domestic mirrors, then retry.",
  "要新建网桥 / 划 VLAN → 「网络工具 → 网桥与 VLAN」（删除有双重拦截保护）。":
    "Create a bridge / VLAN → 'Network → Bridges & VLANs' (deletion has a double guard).",
  "只想看某个节点的虚机/容器 → 点节点卡片筛选（或顶部节点标签），再点标签上的 ✕ 清除。":
    "Only want one node's VMs/containers → click a node card to filter (or use the node tabs on top), then click ✕ on the tag to clear it.",
  "要删虚机/容器（连带磁盘 / 备份） → 「虚机/容器运维 → 删除虚机/容器/模板」。":
    "Delete a VM/container (with disks / backups) → 'VM & Container → Delete VM/CT/Template'.",
  "看不清虚机/容器的完整配置（核数 / 磁盘 / 网卡）→ 概览页点名称查看配置详情。":
    "Cannot see the full VM/container config (cores / disks / NICs) → click the name on the overview page for config details.",
  "GRUB 改坏了想还原 → 「启动与内核 → GRUB 配置」里的「从备份恢复」。":
    "Broke GRUB and want it back → 'Boot & Kernel → GRUB Config' → 'Restore from backup'.",
  "要把 PVE 8 升到 9 → 「日常优化 → PVE 8.x 升级到 9.x」。":
    "Upgrade PVE 8 to 9 → 'Optimization → Upgrade PVE 8 to 9'.",
  "任务跑太久想中止 → 执行弹窗里的「强制结束」，之后可在「执行日志」查看轨迹。":
    "Task runs too long and you want to stop it → use 'Force stop' in the task dialog, then review the trail in Execution Logs.",
  "不想让系统自动更新 → 「日常优化 → 系统更新与禁止」选「禁止系统更新」。":
    "Stop automatic updates → 'Optimization → System Update & Block' → 'Block system updates'.",
  "想找回改坏前的配置 → 写配置前均有自动备份，对应工具内提供「从备份恢复」。":
    "Get back a broken config → every config change is backed up first, and each tool offers 'Restore from backup'.",
  "旧内核太多、占系统盘 → 「启动与内核 → 内核配置」里的「清理旧内核」。":
    "Too many old kernels filling the system disk → 'Boot & Kernel → Kernel Management' → 'Clean old kernels'.",
  "SSH 登录慢、输入卡顿 → 「日常优化 → 优化 SSH 连接速度」。":
    "Slow SSH login / laggy typing → 'Optimization → Speed Up SSH Login'.",
  "共享存储里旧文件太多 → 「传输中心 → 存储内容」浏览并批量勾选删除。":
    "Too many old files in shared storage → 'Transfer Center → Storage Content'; browse and batch-delete.",
  "想先看看当前网络状态 → 「网络工具 → 网络信息」（只读，不改配置）。":
    "Check the current network state → 'Network → Network Information' (read-only, no config change).",
  "登录页要求改密 → 首次登录必须修改默认密码，改密成功前不会签发会话。":
    "The login page asks for a password change → the default password must be changed on first login; no session is issued before that.",
  "忘记 PVE 登录密码 → 「日常优化 → 重置 PVE 密码」。":
    "Forgot the PVE login password → 'Optimization → Reset PVE Password'.",
  "手上已有镜像要变成虚机磁盘 → 「存储与磁盘 → 虚机磁盘导入」。":
    "Turn an image you already have into a VM disk → 'Storage & Disk → Import VM Disk'.",
  "想一次做完常用优化 → 「日常优化 → 一键优化」（组合工具）。":
    "Do the common optimizations in one run → 'Optimization → One-Click Setup' (combo tool).",
  "想立刻打补丁 / 更新软件包 → 同一个工具选「立即更新系统」。":
    "Patch right away / update packages → choose 'Update system now' in the same tool.",
  "想让某台虚机/容器开机自启 → 概览列表「开机自启」列点击切换。":
    "Make a VM/container start on boot → toggle the 'Autostart' column in the overview list.",
  "虚机/容器要定时开关机 → 「虚机/容器运维 → 定时开关机」。":
    "Scheduled start/stop for VMs/containers → 'VM & Container → Scheduled Power'.",
  "系统盘快满、空间告急 → 「日常优化 → 一键释放系统空间」。":
    "System disk almost full → 'Optimization → Free System Space'.",
  "每次登录都弹订阅提示 → 「日常优化 → 删除订阅弹窗」。":
    "Subscription popup on every login → 'Optimization → Remove Subscription Popup'.",
  "要给虚机写备注 → 概览列表最右侧「备注」列直接编辑。":
    "Add a note to a VM → edit the 'Notes' column at the far right of the overview list.",
  "只想快速看各存储用量 → 同一个工具的「快速总览」。":
    "Quick storage usage → the 'quick overview' inside the same tool.",
  "登录后想改密码 → 「设置」里点「修改登录密码」；想结束会话 → 「设置」里点「退出登录」。":
    "Change your password after login → open 'Settings' and click 'Change password'; to end the session → open 'Settings' and click 'Logout'.",
  "虚机/容器名字要改 → 名称旁的铅笔图标。":
    "Rename a VM/container → the pencil icon next to the name.",

  // ---- 帮助手册 · 标题 / 小节名 ----
  "PVE WebTools 使用指引": "PVE WebTools guide",
  "登录与访问（HTTP / HTTPS）": "Login & access (HTTP / HTTPS)",
  "各页签能做什么": "What each tab does",
  "工具箱怎么用": "How to use the toolbox",
  "建一台虚拟机": "Create a VM",
  "加入集群 / 扩容": "Join a cluster / scale out",
  "常见问题（按现象找工具）": "FAQ (find a tool by symptom)",
  "概览与虚机/容器操作": "Overview & VM/container actions",
  "服务与系统": "Services & system",
  "启动与引导": "Boot & bootloader",
  "存储与磁盘": "Storage & Disk",
  "虚机与容器": "VMs & containers",
  "加入节点与集群": "Join node & cluster",
  "访问与登录": "Access & login",
  "快速上手": "Quick start",
  "帮助手册": "Help manual",
  "系统设置（账号与退出登录）": "Settings (account & logout)",

  // ---- 表单 / 按钮 / 状态 ----
  "HTTP 还是 HTTPS": "HTTP or HTTPS",
  "首次登录必须修改初始密码后才能进入": "You must change the initial password before entering",
  "首次登录强制改密": "Password change forced on first login",
  "② 云镜像建机（Cloud-Init 自动初始化）": "② Create VM from cloud image (Cloud-Init initialization)",
  "① 模板快速建机（以 .vma 虚机模板为原料）": "① Create VM from template (.vma template)",
  "③ 创建 LXC 容器（基于已下载模板）": "③ Create LXC container (from a downloaded template)",
  "切换语言 / Switch language": "Switch language",
  "⚠ 此操作风险较高，需输入下方名称确认": "⚠ This action is risky — type the name below to confirm",
  "确认新密码": "Confirm new password",
  "新密码（至少 8 位）": "New password (min 8 chars)",
  "二次验证动态码": "Two-factor code",
  "6 位动态码": "6-digit code",
  "当前登录用户与会话到期时间": "Current user and session expiry",
  "搜索名称或 VMID...": "Search name or VMID...",
  "搜索工具名...": "Search tool name...",
  "配置详情": "Config details",
  "接受 .rom / .bin": "Accepts .rom / .bin",
  "磁盘镜像（无 cloud-init）": "Disk image (no cloud-init)",
  "虚机模板（VM 备份 .vma）": "VM template (VM backup .vma)",
  "vBIOS ROM（显卡直通）": "vBIOS ROM (GPU passthrough)",
  "选择模板自动带出（只读，不可自定义）": "Auto-filled from the selected template (read-only)",
  "选择版本自动带出（只读，不可自定义）": "Auto-filled from the selected version (read-only)",
  "复制本次执行的全部日志（纯文本）": "Copy the full log of this run (plain text)",
  "预热日志": "Warmup log",
  "预热到节点": "Warm up to node",
  "当前定时任务": "Current schedules",
  "快照列表": "Snapshot list",
  "管理预设源": "Manage presets",
  "重置默认": "Reset to default",
  "下载源": "Download source",
  "校验源": "Verify source",
  "缓存加速": "Cache acceleration",
  "存储内容": "Storage Content",
  "获取云镜像": "Get Cloud Image",
  "获取 LXC 模板": "Get LXC Template",
  "上传文件": "Upload Files",
  "刷新模板列表": "Refresh templates",
  "修复共享存储": "Fix shared storage",
  "活动传输": "Active transfers",
  "清理日志": "Clean logs",
  "批量启动": "Start selected",
  "批量关机": "Shutdown selected",
  "批量重启": "Reboot selected",
  "批量强制停止": "Force stop selected",
  "批量删除": "Delete selected",
  "取消选择": "Cancel selection",
  "全选当前页": "Select current page",
  "全选（可删项）": "Select all (deletable)",
  "已选 0 项": "0 selected",
  "单击可整段选中": "Click to select the whole value",
  "复制名称": "Copy name",
  "暂无执行记录": "No runs yet",
  "暂无节点数据": "No node data",
  "没有匹配的虚机/容器": "No matching VMs/containers",
  "请输入确认词": "Enter confirmation text",
  "输入上方名称": "Type the name above",
  "重启生效": "Takes effect after reboot",
  "重启后生效": "Takes effect after reboot",
  "虚拟机 (QEMU)": "Virtual machine (QEMU)",
  "虚拟机 / 容器": "Virtual machines / containers",
  "默认账号 pvewebtools（PVE 内置用户）": "Default account pvewebtools (built-in PVE user)",
  "系统设置": "Settings",
  "退出登录": "Logout",
  "通用": "General",
  "分类": "Categories",
  "全部状态": "All statuses",
  "全部类型": "All types",
  "全部分类": "All categories",
  "+ 新增": "+ Add",
  "+ 加入节点": "+ Join Node",
  "选择文件": "Choose file",
  "工具箱": "Toolbox",
  "传输中心": "Transfer Center",
  "节点管理": "Nodes",
  "概览": "Overview",
  "镜像": "Images",
  "文件": "Files",
  "存储": "Storage",
  "网络": "Network",
  "设置": "Settings",
  "退出": "Exit",
  "下载地址": "Download URL",
});
