"""工具注册表国际化：中文为默认语言，英文为覆盖字典。

采用「中文原文 → 英文译文」的扁平覆盖字典：注册表数据仍以中文为事实源，
``list_tools(lang=...)`` 在 lang="en" 时用本字典逐项替换；查不到则回退中文原文
（不会因漏翻而显示空串或 key）。

覆盖范围（按优先级）：分类名、工具名、工具描述、参数 label。
参数 hint/tooltip/placeholder 与下拉选项文案暂不覆盖（量大，后续按需补）。
"""

# 分类名
_CATEGORY = {
    "日常优化": "Optimization",
    "启动与内核": "Boot & Kernel",
    "硬件直通": "Passthrough",
    "虚机/容器运维": "VM & Container",
    "网络工具": "Network",
    "存储与磁盘": "Storage & Disk",
    "诊断与救砖": "Diagnostics & Rescue",
}

# 工具名
_NAME = {
    "一键优化": "One-Click Setup",
    "系统更新与禁止": "System Update & Block",
    "删除订阅弹窗": "Remove Subscription Popup",
    "优化 SSH 连接速度": "Speed Up SSH Login",
    "更换软件源和 LXC 源": "Change APT & LXC Mirrors",
    "一键释放系统空间": "Free System Space",
    "CPU 调频与节能设置": "CPU Governor & Power",
    "时间同步": "Time Sync",
    "重置 PVE 密码": "Reset PVE Password",
    "PVE 8.x 升级到 9.x": "Upgrade PVE 8 to 9",
    "PVE 根分区扩容": "Expand Root Partition",
    "启动状态检查": "Boot Status Check",
    "GRUB 配置": "GRUB Config",
    "内核配置": "Kernel Management",
    "EFI 引导维护": "EFI Boot Maintenance",
    "直通前置检查": "Passthrough Pre-check",
    "直通设备总览": "Passthrough Overview",
    "开启硬件直通": "Enable Hardware Passthrough",
    "磁盘直通": "Disk Passthrough",
    "网卡直通": "NIC Passthrough",
    "显卡直通": "GPU Passthrough",
    "PCIe/USB 直通": "PCIe/USB Passthrough",
    "移除 VM 全部直通": "Remove All Passthrough",
    "回收直通设备": "Reclaim Passthrough Devices",
    "模板快速建机": "Create VM from Template",
    "云镜像建机": "Create VM from Cloud Image",
    "创建 LXC 容器": "Create LXC Container",
    "快照": "Snapshots",
    "定时开关机": "Scheduled Power",
    "备份与还原": "Backup & Restore",
    "克隆虚机/容器/模板": "Clone VM/CT/Template",
    "删除虚机/容器/模板": "Delete VM/CT/Template",
    "调整虚机内核参数": "Guest Kernel Parameters",
    "迁移虚机/容器": "Migrate VM/CT",
    "一键安装Docker": "Install Docker",
    "一键部署K8S": "Deploy Kubernetes",
    "一键网络诊断": "Network Diagnostics",
    "网络信息": "Network Info",
    "连通性测试": "Connectivity Test",
    "网络配置管理": "Network Config Manager",
    "网桥与 VLAN": "Bridge & VLAN",
    "存储状态总览": "Storage Status",
    "磁盘分区与格式化": "Disk Partition & Format",
    "虚机磁盘格式转换": "Convert Disk Format",
    "虚机磁盘导出": "Export Disk",
    "虚机磁盘导入": "Import Disk",
    "虚机磁盘新增与移除": "Add/Remove VM Disk",
    "PVE 服务诊断": "PVE Service Diagnostics",
    "错误日志速查": "Error Log Check",
    "官方组件恢复": "Restore Official Components",
}

# 工具描述
_DESC = {
    "一键完成换源、系统更新、删订阅弹窗与时间同步。":
        "Change mirrors, update system, remove popup and sync time in one go.",
    "立即更新系统，或禁止/解除自动更新。":
        "Update system now, or block/unblock automatic updates.",
    "移除 WebUI 订阅弹窗。": "Remove the WebUI subscription popup.",
    "加快 SSH 登录与响应速度。": "Speed up SSH login and response.",
    "切换 Debian、PVE、Ceph 与 LXC 源。":
        "Switch Debian, PVE, Ceph and LXC mirrors.",
    "清理系统缓存、日志与冗余包。":
        "Clean system caches, logs and redundant packages.",
    "切换 CPU 调频策略，或查看实时频率。":
        "Switch CPU governor, or view real-time frequency.",
    "NTP 校时、RTC 校准与修改时区。":
        "Sync NTP time, calibrate RTC and change timezone.",
    "重置 PVE 的 root 登录密码。": "Reset the PVE root login password.",
    "将 PVE 从 8.x 升级到 9.x。": "Upgrade PVE from 8.x to 9.x.",
    "删除 swap 或 local-lvm 来扩容根分区。":
        "Expand root by removing swap or local-lvm.",
    "查看内核、引导参数、EFI 与直通状态。":
        "View kernel, boot args, EFI and passthrough status.",
    "查看、备份、恢复 GRUB 配置与内核启动参数。":
        "View, backup and restore GRUB config and kernel args.",
    "显示、安装、切换与清理内核。": "Show, install, switch and clean kernels.",
    "查看、同步与修复 EFI 引导项。": "View, sync and repair EFI boot entries.",
    "检查直通前提：虚拟化、IOMMU 与设备占用。":
        "Check passthrough prerequisites: virtualization, IOMMU and device usage.",
    "列出各虚拟机的直通设备。": "List passthrough devices of all VMs.",
    "配置 IOMMU/vfio 开启硬件直通，或一键还原。":
        "Configure IOMMU/vfio to enable passthrough, or restore.",
    "将整块磁盘直通给虚机（RDM 或 PCIe）。":
        "Pass a whole disk to a VM (RDM or PCIe).",
    "将 PCIe 网卡直通给虚机。": "Pass a PCIe NIC to a VM.",
    "将显卡直通给虚机（独显或核显）。":
        "Pass a GPU to a VM (discrete or integrated).",
    "为虚拟机添加或移除 PCIe 设备与 USB 直通。":
        "Add or remove PCIe device and USB passthrough.",
    "清空虚拟机的全部直通设备。": "Remove all passthrough devices from a VM.",
    "解绑并归还被占用的直通设备。": "Unbind and reclaim occupied passthrough devices.",
    "基于虚机模板快速建机。": "Create VMs from templates.",
    "基于云镜像 + Cloud-Init 建机。": "Create VMs from cloud images with Cloud-Init.",
    "基于 LXC 模板创建容器。": "Create containers from LXC templates.",
    "创建、回滚与删除快照。": "Create, rollback and delete snapshots.",
    "为虚机或容器设置定时开关机。": "Schedule power on/off for VMs or containers.",
    "备份与还原虚机、容器或模板。": "Backup and restore VMs, containers or templates.",
    "克隆虚机、容器或模板（完整或链接）。":
        "Clone VMs, containers or templates (full or linked).",
    "删除虚机、容器或模板，可连带磁盘。":
        "Delete VMs, containers or templates, optionally with disks.",
    "读写虚机内核启动参数。": "Read and write guest kernel boot parameters.",
    "在线或离线迁移虚机、容器。": "Migrate VMs or containers online or offline.",
    "在虚机内一键安装 Docker 引擎。": "Install Docker engine inside a VM in one click.",
    "在虚机内用 kubeadm 一键部署 K8S。": "Deploy Kubernetes inside a VM with kubeadm.",
    "汇总接口、连通性、DNS 与 IPv6 状态。":
        "Summarize interfaces, connectivity, DNS and IPv6 status.",
    "查看网络运行状态或配置文件。": "View network runtime status or config files.",
    "测试 Ping、DNS 解析或 IPv6 就绪度。":
        "Test ping, DNS resolution or IPv6 readiness.",
    "查看、备份、恢复或应用网络配置。":
        "View, backup, restore or apply network config.",
    "创建或删除网桥与 VLAN。": "Create or delete bridges and VLANs.",
    "总览或深度体检存储与磁盘健康。": "Overview or deep-check storage and disk health.",
    "清除旧盘或分区格式化。": "Wipe old disks or partition and format.",
    "在 raw/qcow2/vmdk 间转换磁盘格式。":
        "Convert disk format between raw/qcow2/vmdk.",
    "将虚机磁盘导出为指定格式。": "Export VM disks to a chosen format.",
    "将磁盘镜像导入为虚机磁盘。": "Import disk images as VM disks.",
    "为虚机新增或移除磁盘（自动分配槽位）。":
        "Add or remove VM disks (auto slot).",
    "查看或重启 PVE 核心服务。": "View or restart PVE core services.",
    "聚合查看系统与内核错误日志。": "Aggregate system and kernel error logs.",
    "重装官方 WebUI 或 pve-qemu-kvm。": "Reinstall official WebUI or pve-qemu-kvm.",
}

# 参数 label
_LABEL = {
    "BIOS 类型": "BIOS Type",
    "CNI 版本": "CNI Version",
    "CNI 镜像源": "CNI Mirror",
    "CPU 核数": "CPU Cores",
    "CPU 类型": "CPU Type",
    "Calico Pod 网段": "Calico Pod CIDR",
    "Calico 封装方式": "Calico Encapsulation",
    "Calico 节点 IP 探测": "Calico Node IP Detection",
    "Cilium Pod 网段": "Cilium Pod CIDR",
    "Cilium 网卡": "Cilium Interface",
    "Cilium 路由模式": "Cilium Routing",
    "DNS": "DNS",
    "Docker 源镜像": "Docker Repo Mirror",
    "Docker 版本": "Docker Version",
    "Flannel Pod 网段": "Flannel Pod CIDR",
    "Flannel 后端": "Flannel Backend",
    "Flannel 网卡": "Flannel Interface",
    "IP 配置": "IP Config",
    "K8s 软件源(包源)": "K8s Package Repo",
    "K8s 镜像仓库": "K8s Image Registry",
    "Kubernetes 版本": "Kubernetes Version",
    "NTP 服务器": "NTP Server",
    "PCIe 显卡": "PCIe GPU",
    "PCIe 网卡": "PCIe NIC",
    "PCIe 设备": "PCIe Device",
    "Registry 镜像（拉取加速）": "Registry Mirror",
    "USB 3.0 模式": "USB 3.0 Mode",
    "USB 设备（vid:pid）": "USB Device (vid:pid)",
    "VLAN 接口": "VLAN Interface",
    "VLAN 接口 IP": "VLAN Interface IP",
    "VLAN 标签": "VLAN Tag",
    "cgroup v2 前置修正": "cgroup v2 Fix",
    "root 密码": "Root Password",
    "vBIOS ROM 文件": "vBIOS ROM File",
    "为虚机适配内核参数": "Guest Kernel Args",
    "主机名": "Hostname",
    "仅卸载保留磁盘": "Keep Disk on Remove",
    "保留原盘": "Keep Source Disk",
    "克隆方式": "Clone Mode",
    "关机·星期": "Shutdown Days",
    "关机时先自动开机": "Auto-start Before Shutdown",
    "关机时间": "Shutdown Time",
    "关闭 SELinux": "Disable SELinux",
    "关闭防火墙": "Disable Firewall",
    "内存大小": "Memory",
    "内存气球（最小内存）": "Memory Balloon (Min)",
    "分区数": "Partitions",
    "创建数量": "Count",
    "删除磁盘": "Delete Disk",
    "加入 Token": "Join Token",
    "压缩方式": "Compression",
    "同步防火墙连接状态": "Sync Conntrack",
    "启动参数": "Kernel Param",
    "启用 QEMU 代理": "Enable QEMU Agent",
    "唯一标识": "Unique Identity",
    "备份备注": "Backup Note",
    "备份存储": "Backup Storage",
    "备份文件": "Backup File",
    "备份文件名": "Backup Filename",
    "备份模式": "Backup Mode",
    "备份部署清单到家目录": "Backup Manifest",
    "安全更新源": "Security Repo",
    "容器编号（CTID）": "CTID",
    "导入到存储": "Import To Storage",
    "导出到存储": "Export To Storage",
    "导出磁盘": "Export Disk",
    "屏蔽核显/声卡驱动": "Blacklist iGPU Driver",
    "屏蔽独显驱动": "Blacklist dGPU Driver",
    "嵌套容器 (nesting)": "Nesting",
    "常用参数（快捷）": "Common Args",
    "常用命令": "Common Command",
    "开机·星期": "Startup Days",
    "开机时间": "Startup Time",
    "强制密码登录": "Password SSH Login",
    "快照名": "Snapshot Name",
    "总线类型": "Bus Type",
    "批量创建": "Batch Create",
    "挂载总线": "Attach Bus",
    "控制面证书密钥": "Control-plane Cert Key",
    "操作": "Action",
    "擦除方式": "Wipe Mode",
    "改完立即生效": "Apply Immediately",
    "改完重启虚机": "Reboot Guest After",
    "放行防火墙端口(多节点)": "Open Firewall Ports",
    "数据盘大小": "Data Disk Size",
    "数据盘存储": "Data Disk Storage",
    "文件系统": "Filesystem",
    "新主机编号（VMID）": "New VMID",
    "新名称": "New Name",
    "新密码": "New Password",
    "日志保留上限": "Journal Limit",
    "时区": "Timezone",
    "显卡类型": "GPU Type",
    "本地磁盘": "Local Disks",
    "机型": "Machine Type",
    "核显用途": "iGPU Use",
    "清掉 driver_override": "Clear driver_override",
    "清理未引用磁盘": "Clean Unreferenced",
    "满载锁频": "Lock Max Freq",
    "物理网口": "Physical NIC",
    "独显用途": "dGPU Use",
    "登录密码": "Login Password",
    "登录用户名": "Login User",
    "监控秒数": "Monitor Seconds",
    "目标地址": "Target Address",
    "目标存储": "Target Storage",
    "目标格式": "Target Format",
    "目标磁盘": "Target Disk",
    "目标节点": "Target Node",
    "直通方式": "Passthrough Mode",
    "磁盘容量": "Disk Size",
    "磁盘总线": "Disk Bus",
    "磁盘镜像": "Disk Image",
    "磁盘（by-id）": "Disk (by-id)",
    "类型": "Type",
    "系统盘大小": "System Disk Size",
    "系统盘存储": "System Disk Storage",
    "网关": "Gateway",
    "网桥": "Bridge",
    "网桥 IP": "Bridge IP",
    "网络组件(CNI)": "CNI",
    "自定义 CNI 镜像源": "Custom CNI Mirror",
    "自定义 Registry 镜像地址": "Custom Registry",
    "自定义参数（可选）": "Custom Args",
    "自定义最小内存（MB）": "Custom Min Memory (MB)",
    "自定义镜像仓库": "Custom Registry",
    "节点规划": "Node Plan",
    "虚机/容器（VMID）": "VM/CT (VMID)",
    "虚机/容器（VMID，可多选）": "VM/CT (VMID, multi)",
    "虚机（VMID）": "VM (VMID)",
    "虚机（VMID，可多选）": "VM (VMID, multi)",
    "要安装的内核": "Kernel To Install",
    "要移除的磁盘": "Disk To Remove",
    "要释放的设备": "Devices To Release",
    "设为默认启动的内核": "Default Kernel",
    "调频模式": "Governor",
    "软件源（国内镜像）": "Package Mirror",
    "迁移完成后开机": "Start After Migrate",
    "迁移方式": "Migrate Mode",
    "还原后启动": "Start After Restore",
    "还原目标存储": "Restore Storage",
    "选择 LXC 模板": "LXC Template",
    "选择云镜像": "Cloud Image",
    "选择模板": "Template",
    "部署前重置已有集群": "Reset Existing Cluster",
    "部署后启动": "Start After Deploy",
    "镜像源": "Mirror",
    "集群入口地址": "Cluster Endpoint",
    "非特权容器": "Unprivileged Container",
    "首次启动固定为静态IP": "Fix Static IP on First Boot",
}

# 工具卡片 tag 标签
_TAG = {
    "前置检查": "Pre-check",
    "状态总览": "Overview",
    "必做": "Required",
    "直通清理": "Cleanup",
}

# 前置工具建议（recommend.reason）
_RECOMMEND = {
    "删除 VM 后设备仍被 vfio 占用的残留，请用「回收直通设备」处理":
        "Devices still held by vfio after VM deletion: use 'Reclaim Passthrough Devices'.",
    "停用某台 VM 的直通（而非回收残留设备），请用「移除 VM 全部直通」":
        "To disable passthrough on a VM (not reclaim leftovers), use 'Remove All Passthrough'.",
    "重大版本升级风险高，建议先备份 GRUB 配置；升级前请自行确认关键数据已备份":
        "Major upgrade is risky: back up GRUB config first and confirm your data is backed up.",
    "网桥变更可能导致断网，建议先备份网络配置以便出问题时快速恢复":
        "Bridge changes may drop connectivity: back up network config first for quick recovery.",
    "内核变更有风险，建议先备份或查看 GRUB 配置以便出问题时恢复":
        "Kernel changes are risky: back up or review GRUB config first for recovery.",
}

from core.tools.i18n_extra import EXTRA_EN

# 合并为单一覆盖字典
EN = {}
EN.update(_CATEGORY)
EN.update(_NAME)
EN.update(_DESC)
EN.update(_LABEL)
EN.update(_TAG)
EN.update(_RECOMMEND)
EN.update(EXTRA_EN)


def tr(text, lang):
    """按语言翻译；lang="en" 时查覆盖字典，查不到回退中文原文。"""
    if lang == "en":
        return EN.get(text, text)
    return text


def normalize_lang(lang):
    """把外部传入的语言值规范化到支持的集合，非法值回退中文。"""
    if lang == "en":
        return "en"
    return "zh"


__all__ = ["EN", "tr", "normalize_lang"]
