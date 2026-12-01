# PVE WebTools

**[简体中文](README.md) | [English](README.en.md)**

[![CI](https://github.com/jace1024/pvewebtools/actions/workflows/ci.yml/badge.svg)](https://github.com/jace1024/pvewebtools/actions/workflows/ci.yml)

`GPL-3.0` · `Python 3.9+` · `PVE 8.x / 9.x` · `x86_64 / ARM64` · zero third-party runtime dependencies

**The chores that normally mean hunting down a tutorial and pasting a wall of commands — here they are
one click.** 50 day-to-day maintenance and rescue tools installed straight on the PVE host: no Docker,
no database, no pip packages — it runs on the system Python that ships with PVE (Debian 12 / 13).
Platform-specific features (CPU governor, HWP/EPP) adapt or degrade automatically per architecture and
driver.

```bash
curl -fsSL https://raw.githubusercontent.com/jace1024/pvewebtools/main/install.sh | sudo bash
# open http://<PVE_IP>:8899 — account pvewebtools / password pvewebtools (change forced on first login)
```

![Overview → Toolbox → switch to English → Transfer](docs/screenshots/demo.gif)

| The usual chore | What this does |
|---|---|
| Changing APT mirrors, CPU governor, cleaning logs and old kernels, growing the root FS — tutorial hunting every time | One click in the toolbox; high-risk tools require typing the tool name, and config is backed up before every write |
| GPU / NIC / PCIe passthrough means hand-editing IOMMU, vfio, driver blacklists and vBIOS ROMs | Configured in one step and revertible in one step, with GRUB and systemd-boot told apart automatically |
| Joining a new host to the cluster, or shared storage died and every node needs re-mounting | One button, passwordless SSH, idempotent, with per-node results |
| A fresh PVE install already fills the root disk; upgrading 8→9 feels risky | Built-in optimisation, upgrade and rescue tools with post-write verification |

## Quick start (on a PVE host)

**Prerequisites**: one PVE 8.x / 9.x host (root access, Python 3.9+ included) — nothing to install.

```bash
# Option 1: clone and install (recommended)
git clone https://github.com/jace1024/pvewebtools.git /opt/pvewebtools-src
cd /opt/pvewebtools-src
sudo ./install.sh                 # installs to /etc/pvewebtools on port 8899
sudo ./install.sh 9000 /opt/pwt   # custom port + directory (if "Permission denied", use sudo bash install.sh)

# Option 2: offline / intranet — copy the repo over and install in place
scp -r pvewebtools root@<PVE_IP>:/root/ && ssh root@<PVE_IP> 'cd /root/pvewebtools && sudo ./install.sh'
```

`install.sh` performs, in order: sync the program directory → register `pvewebtools.service` (start on
boot, restart on crash) → create the login account `pvewebtools@pve` → detect a certificate (enable
HTTPS when one is found).

```bash
systemctl status pvewebtools        # service status
journalctl -u pvewebtools -f        # follow logs
systemctl restart pvewebtools       # restart (after config changes)

# Foreground run (no service): python3 -m core.web.server [port] from the repo root
# Upgrade: pull the new version and re-run sudo ./install.sh (port / account / certificate kept; may need re-login)
# Uninstall: systemctl disable --now pvewebtools && rm -rf /etc/pvewebtools /etc/systemd/system/pvewebtools.service
```

## Login & security

Login is **enabled by default**: every web operation requires signing in with a PVE account (the
dedicated account `pvewebtools`; typing `pvewebtools` alone is equivalent to `pvewebtools@pve`; if PVE
has TFA enabled, the one-time code is required too).

- Initial password `pvewebtools`, **must be changed on first login** (no session is issued until then).
- The session is an HMAC-SHA256-signed cookie valid for **12 hours**. The key lives in
  `/etc/pvewebtools/session.secret`, so restarts do not log you out — unless that file is deleted or
  unwritable (a new key invalidates all old sessions; just refresh and log in again).
- Failed logins are throttled per IP: 5 failures within 60 seconds lock for 60 seconds by default
  (in-process memory, cleared on restart). Tune with `PVE_WEBTOOLS_LOGIN_MAX_FAILS` /
  `PVE_WEBTOOLS_LOGIN_WINDOW` / `PVE_WEBTOOLS_LOGIN_LOCKOUT`.
- The installer writes these into the systemd unit: `PVE_WEBTOOLS_ALLOW_USERS=pvewebtools@pve`,
  `PVE_WEBTOOLS_DEFAULT_REALM=pve` (use `pvewebtools@pve,root@pam` to keep root as a fallback).
- ⚠️ The initial password is a publicly known default. **Do not expose the port before the first
  login**; over plain HTTP the password travels in clear text — put Nginx/Caddy with HTTPS in front or
  use `--tls` (see "Advanced configuration").

### Forgot password / cannot log in

This tool stores no passwords of its own — it forwards the credentials you type to PVE in real time
(`/access/ticket`), so "resetting the password" means changing the PVE account's password. Run the
following as root on the host; **neither the old password nor a restart is needed**.

```bash
pveum user list | grep -i pvewebtools    # 1. check whether the dedicated account exists
pveum passwd pvewebtools@pve             # 2. reset it (prompts twice; pveum has no --password flag)
# 3. refresh the browser and log in with the new password
```

| Situation | How to tell | What to do |
|---|---|---|
| Dedicated account `pvewebtools@pve` exists (created by the installer) | Listed by `pveum user list` | `pveum passwd pvewebtools@pve` |
| No dedicated account (`pveum` unavailable / hand-written unit without `PVE_WEBTOOLS_ALLOW_USERS`) | Not listed above | Log in with any PVE account (`root@pam`, `admin@pve`) using its PVE password |
| The dedicated account is disabled | Listed with a disabled marker | `pveum user modify pvewebtools@pve --enable 1`, then reset the password |
| Even `root@pam`'s PVE password is forgotten | — | Reset as system root: `echo 'root:newpass' \| chpasswd`, or use the toolbox tool "Reset PVE Password" |

Two common pitfalls:

- **"Password change required" even though you already changed it**: only triggers when
  `/etc/pvewebtools/force_pw_change` exists **and** the password is still the initial one (see
  `core/web/routers/auth.py`). Logging in once with a different password clears it, or `rm -f` it.
- **429 "too many login attempts"**: wait it out, or `systemctl restart pvewebtools` to reset at once.

Break-glass path when you are completely locked out (bypasses login temporarily — restore right after):

```bash
systemctl stop pvewebtools
cd /etc/pvewebtools                          # use your real install dir (see WorkingDirectory in systemctl cat)
python3 -m core.web.server 8899 --no-auth    # foreground, browser goes straight in
# when done: Ctrl+C, then systemctl start pvewebtools
```

> ⚠️ `--no-auth` exposes every management capability with root privileges — trusted networks only,
> and only briefly. Alternatively keep the login gate and bind to `127.0.0.1`, reaching it through
> `ssh -L 8899:127.0.0.1:8899 root@<PVE_IP>`.

## UI and features

### Overview

Node cards (CPU / memory / disks / NICs / GPUs, with expandable hardware details) plus a unified VM /
container list; refreshes every 10 seconds and ships with a built-in dark theme.

![Overview](docs/screenshots/overview.jpg)

- Cards show live CPU / memory usage, online status and uptime per node; expanding reveals CPU model /
  sockets / frequency / temperature, memory modules (slot, size, brand, speed), physical disks (size /
  media / temperature / passthrough marker), NICs (link / speed / marker) and GPUs
- Slow collection (dmidecode/smartctl/sensors) is warmed up in background threads, so the UI hits the
  cache and opens instantly; a manual refresh forces a fresh pull
- The list supports search by name/VMID, filters by type (QEMU/LXC) and status, and paging; it shows
  status, cores, memory, IP addresses, uptime and notes
- Per-guest actions: start, shutdown (ACPI), force stop, reboot (all confirmed twice), rename (`--name`
  for VMs, `--hostname` for LXC), an autostart toggle that flips `onboot` directly, and a config viewer
- Batch actions: select several guests to start / shut down / force stop / reboot at once

### Nodes

![Nodes](docs/screenshots/nodes.jpg)

- Node list with the PVE version and CPU / memory / disks / NICs / GPUs overview
- Actions dropdown: reboot node (confirmation phrase required; the page probes and recovers when the
  controlling node itself reboots), restart PVE services (dependency order, not the whole machine),
  one-click diagnostics (four read-only checks summarised above the list), and shutdown (also requires
  the phrase; there is no remote power-on). Offline / placeholder nodes get no dropdown
- "+ Join Node" pulls a new PVE host into the cluster (SSH to the target, `pvecm add`) and completes
  shared-storage mounting and vBIOS symlink synchronisation automatically
- "Repair Shared Storage" fixes the whole cluster in one go (passwordless SSH, idempotent): the NFS
  export side first, then each client by role, skipping offline/placeholder nodes
- On an even-sized cluster that lost exactly half its nodes, the expected votes can be lowered
  temporarily to restore writes (it reverts after corosync restarts; click "Restore normal quorum")

### Toolbox

50 tools in 7 categories, browsable by category and searchable. High-risk operations must have the tool
name typed verbatim (validated server-side); write-type operations back up automatically and verify after
writing; dependencies between tools are pointed out in the dialog:

- ⚡ **Optimization** (11) — one-click setup, mirror changes, system updates, time sync, CPU governor,
  8→9 upgrade, root partition expansion
- 🧬 **Boot & Kernel** (4) — boot status check, GRUB parameters, kernel install/cleanup, EFI maintenance
- 🎮 **Passthrough** (9) — one-click IOMMU/vfio, GPU (incl. vBIOS), NIC, PCIe/USB, disk RDM
- 🖥 **VM & Container** (12) — create from template/cloud image, snapshots, clone, scheduled power,
  backup/restore, migration, Docker, K8S
- 🌐 **Network** (5) — network info, diagnostics, connectivity tests, config backup/restore, bridges/VLANs
- 💾 **Storage & Disk** (6) — storage health, partition/format, format conversion, import/export, disks
- 🚑 **Diagnostics & Rescue** (3) — PVE service diagnostics, log quick scan, official component restore

![Toolbox](docs/screenshots/toolbox.jpg)

<details>
<summary>Expand the full list of 50 tools</summary>

**⚡ Optimization (11)**

| Tool | Description |
|---|---|
| One-Click Setup | Runs the usual optimisations in one go |
| System Update & Block | Update now / block updates / unblock |
| Change APT & LXC Mirrors | USTC / Tsinghua / Aliyun / BFSU / NJU / official; cleans and validates leftovers in `sources.list` and `sources.list.d`; detects bookworm / trixie |
| Remove Subscription Popup | Removes the "no subscription" nag from the enterprise repo |
| Speed Up SSH Login | Disables slow defaults such as reverse DNS lookup |
| Time Sync | NTP sync (domestic sources optional) / RTC calibration / timezone |
| CPU Governor & Power | Performance / balanced / powersave, optional frequency locking; adapts to Intel / AMD / ARM and persists |
| Free System Space | Clears caches, logs and unused packages |
| Reset PVE Password | Resets the `root` PAM password |
| Upgrade PVE 8 to 9 | In-place upgrade to PVE 9 |
| Expand Root Partition | Remove swap to grow the root FS / merge local-lvm into local |

**🧬 Boot & Kernel (4)**

| Tool | Description |
|---|---|
| Boot Status Check | Kernel / boot parameters / passthrough state / EFI registration / existing backups at a glance |
| GRUB Config | View / back up / add or remove kernel boot parameters / restore from backup |
| Kernel Management | Current kernel / available kernels / install / set default / clean old kernels / reboot to apply |
| EFI Boot Maintenance | `proxmox-boot-tool` view / sync / repair ESP registrations; BIOS boot systems are skipped |

**🎮 Passthrough (9)**

| Tool | Description |
|---|---|
| Passthrough Pre-check | Checks whether IOMMU, groups and kernel parameters are ready |
| Passthrough Overview | PCI / USB devices available for passthrough |
| Enable Hardware Passthrough | IOMMU + vfio + driver blacklisting in one step, or revert; tells GRUB and systemd-boot apart |
| NIC Passthrough | PCI passthrough for network cards |
| GPU Passthrough | Intel / AMD discrete and integrated GPUs; iGPU can use "compute only" or "display output" legacy-igd; dGPU can be the primary x-vga device with a vBIOS ROM |
| PCIe/USB Passthrough | Passthrough for any PCIe or USB device |
| Disk Passthrough | Block-mapped RDM / PCIe passthrough |
| Remove All Passthrough | Clears the passthrough config of a given guest |
| Reclaim Passthrough Devices | Releases devices held by passthrough that can be reclaimed |

**🖥 VM / Container Operations (12)**

| Tool | Description |
|---|---|
| Create VM from Template | Create a VM from a PVE template |
| Create VM from Cloud Image | Cloud-Init: hostname, user and password, static IP / DHCP, DNS; installs qemu-guest-agent |
| Create LXC Container | Create a container from a downloaded template |
| Snapshots | Create / roll back / delete |
| Clone VM/CT/Template | Full or linked clones, multi-select |
| Scheduled Power | Start/stop on a cron schedule |
| Backup & Restore | Back up to a storage / restore from a backup |
| Delete VM/CT/Template | Multi-select batch delete |
| Guest Kernel Parameters | Change a guest's boot kernel parameters |
| Migrate VM/CT | Includes a pre-migration link check; blocks online migration of passthrough and host-CPU guests |
| Install Docker | Version and registry mirror selectable |
| Deploy Kubernetes | kubeadm: single-node All-in-One / three-node HA / node expansion; runs inside the guest via the Guest Agent |

**🌐 Network (5)**

| Tool | Description |
|---|---|
| Network Info | Interfaces, addresses, routes and DNS at a glance |
| Network Diagnostics | Comprehensive network troubleshooting |
| Connectivity Test | Ping + DNS resolution / IPv6 readiness |
| Network Config Manager | View / back up / restore / apply configuration |
| Bridge & VLAN | Create and manage bridges and VLANs |

**💾 Storage & Disk (6)**

| Tool | Description |
|---|---|
| Storage Status | Quick overview / deep inspection: key SMART attributes, power-on hours, ZFS pools, disks behind RAID controllers, capacity warnings |
| Disk Partition & Format | Partition table and filesystem operations |
| Convert Disk Format | raw ↔ qcow2 ↔ vmdk |
| Export Disk | Export a guest disk to an image file |
| Import Disk | Import an image file as a guest disk |
| Add/Remove VM Disk | Hot-plug disks |

**🚑 Diagnostics & Rescue (3)**

| Tool | Description |
|---|---|
| PVE Service Diagnostics | Checks core services and their dependencies |
| Error Log Check | Collects logs for common failures |
| Restore Official Components | Restores official components deleted or corrupted by mistake |

</details>

### Transfer

Cross-node file transfer and shared-storage content management. Files land on the NFS shared storage, so
any node can use them when creating guests.

![Transfer](docs/screenshots/transfer.jpg)

- **Upload files**: VM templates (`.vma[.zst/.gz/.lzo]`) → `dump/`; LXC templates (`.tar.gz/.xz/.zst`) →
  `template/cache/`; cloud images (with cloud-init) → `cloud-images/`; disk images (no cloud-init, e.g.
  openEuler) → `disk-images/`; vBIOS ROMs (`.rom/.bin`) → `vbios/` (symlinked into `/usr/share/kvm`)
- **Get cloud image**: searchable dropdown of common versions (domestic mirrors by default: Tsinghua /
  USTC / Aliyun), with "Verify source" and web-based "Manage presets"; background downloads survive a
  page refresh
- **Get LXC template**: list from the local `pveam`, searchable (space-separated keywords such as
  `debian 12`), grouped by distribution image / TurnKey and labelled with architecture; source can follow
  the host or be USTC / Tsinghua / ZJU / SDU / official
- **Storage content**: browse every storage on this host, with batch selection for deletion

### Logs

![Logs](docs/screenshots/logs.jpg)

Toolbox task history: status filter / tool-name search, purge by age, execution node and duration,
per-step timelines and full log replay. Logs persist in `logs/` (latest 200 by default) and the task list
automatically cleans up scheduled tasks left behind by deleted guests.

### Key mechanisms

- **Risk levels**: read-only / normal (one confirmation) / high-risk (tool name typed verbatim, validated server-side)
- **Command-injection protection**: fixed bash bodies; user input only through `PT_` env vars, validated against allow-lists
- **Back up before writing**: configs are backed up to `/etc/pvewebtools/backup` first; block-style config managed idempotently
- **Async execution**: long operations run in background threads with incremental log polling; the HTTP backlog is raised to 128
- **Bilingual UI**: one click in the top bar (Chinese by default), driven by dictionaries shared with the backend

## Advanced configuration

### Enable HTTPS directly (no reverse proxy)

TLS is built in, so Nginx/Caddy is optional:

```bash
python3 -m core.web.server 8899 --tls            # automatic certificate discovery
python3 -m core.web.server 8899 \
  --tls-cert /etc/pvewebtools/tls/fullchain.pem \
  --tls-key  /etc/pvewebtools/tls/privkey.pem    # or specify explicitly
```

Lookup order: `PVE_WEBTOOLS_TLS_CERT`/`PVE_WEBTOOLS_TLS_KEY` → `fullchain.pem` + `privkey.pem` (or
`cert.pem` + `key.pem`) in `tls/` or `certs/` of the install directory → PVE's own
`/etc/pve/local/pve-ssl.pem|.key`. Once enabled the session cookie is marked `Secure`; `install.sh` adds
`--tls` automatically when it finds a certificate.

### Register systemd manually (without the script)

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

> A hand-written unit has no `PVE_WEBTOOLS_ALLOW_USERS`, so any PVE account can log in. To restrict it to
> the dedicated account, add `Environment=PVE_WEBTOOLS_ALLOW_USERS=pvewebtools@pve` and
> `Environment=PVE_WEBTOOLS_DEFAULT_REALM=pve` to `[Service]`.

## How it works

The backend `core/web/server.py` serves HTTP and a JSON API with the standard-library `http.server`;
`core/pve/pve_api.py` reads and writes the PVE API through `pvesh` (arguments passed as a list, so no
shell-injection risk); it refuses to start without `pvesh` (PVE hosts only). The front end is a plain
HTML/CSS/JS single-page app with no framework and no build step; toolbox scripts are handed to bash by
`core/web/jobs.py`, and run remotely via `ssh root@<node>` when a node is specified.

```
core/            # product source package
├── web/         # HTTP server, async jobs and feature routers (routers/)
├── pve/         # PVE platform interaction (pvesh wrapper / storage provisioning / password SSH)
├── tools/       # toolbox: toolbox.py registry + tools_*.py categories + scripts/ bash implementations
├── static/      # front end (index.html / style.css / app.js / js/ / zh.js / en.js / i18n-dict-*.js)
└── config/      # editable configuration (shared storage, cloud image presets)
docs/            # development docs and screenshots    tests/  pytest suites    logs/  task logs (runtime)
```

## FAQ

| Symptom | Cause / fix |
|---|---|
| The page asks for a login right away | The gate is on by default; account `pvewebtools`, initial password `pvewebtools`, change required on first login |
| "Not logged in or session expired" | Session older than 12 hours, or `session.secret` changed; refresh and log in again |
| "Not secure" / certificate warning | You are on HTTP, or PVE's own certificate (issued for the node name) is in use; add `--tls` or drop your cert into `tls/` |
| Port in use / want another port | Re-run `install.sh` with a port, or edit `ExecStart` and `systemctl daemon-reload` |
| Exits immediately, log says `pvesh` is missing | This tool only runs on a PVE host (checked at startup) |
| Page does not load / `Failed to fetch` | `journalctl -u pvewebtools -n 50`; in the browser it is usually an expired session |

The in-app **Settings → Help Manual** contains a complete, symptom-indexed list with an entry point for
every tool.

## Development

```bash
pip install -r requirements-dev.txt   # development only: pytest / ruff
python -m core.web.server             # foreground run (refuses to start without pvesh)

pytest                                # full test suite
ruff check .                          # static checks
python scripts/lint_shell.py          # bash script checks (requires shellcheck)
python scripts/lint_tool_sources.py   # tool dropdown data-source registration check
```

Architecture, routing and adding tools: [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md). Contribution
workflow: [CONTRIBUTING.md](./CONTRIBUTING.md).

## If it saved you an evening, star it

> **A ⭐ helps more PVE users find this project.**
> If something does not work or a tool errors out,
> [open an issue](https://github.com/jace1024/pvewebtools/issues/new/choose) — it is far more useful
> than silently uninstalling. Most edge cases handled here came from issues filed by users.

## License

[GNU GPL v3.0](./LICENSE). Copyright (C) 2026 PVE WebTools contributors.

- You may use, modify and redistribute it freely — **commercial use is allowed too** (including internal
  company deployments; if you do not distribute it, you do not have to publish the source);
- When redistributing derivative works you must release them under GPL-3.0 (or a compatible license) and
  provide the corresponding source.

> This repository contains program code only; it does **not** bundle any third-party drivers, firmware,
> unlock patches or other binary material. You must obtain such files yourself and comply with their
> respective licenses.

Please report security issues privately as described in [SECURITY.md](./SECURITY.md); read
[CONTRIBUTING.md](./CONTRIBUTING.md) before contributing.
