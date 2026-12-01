# PVE WebTools

**[简体中文](README.md) | [English](README.en.md)**

[![CI](https://github.com/jace1024/pvewebtools/actions/workflows/ci.yml/badge.svg)](https://github.com/jace1024/pvewebtools/actions/workflows/ci.yml)
`GPL-3.0` · `Python 3.9+` · `PVE 8.x / 9.x` · `x86_64 / ARM64` · zero third-party runtime dependencies

**The chores that normally mean hunting down a tutorial and pasting a wall of commands — here they
are one click.** 50 day-to-day maintenance and rescue tools, installed straight on the PVE host: no
Docker, no database, no pip packages.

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

Built **only on the Python standard library** — no third-party runtime dependencies. It runs on the
system Python that ships with PVE (Debian 12 bookworm / Debian 13 trixie).

> Released as open source under GPL-3.0, bundling **50** maintenance tools in 7 categories.

## Supported platforms

- **PVE versions**: 8.x and 9.x (Debian 12 / Debian 13)
- **CPU architectures**: x86_64 (Intel / AMD) and ARM64 (aarch64, supported by PVE 9)
- Platform-specific features (CPU governor, frequency locking, HWP/EPP, intel_pstate) adapt or
  gracefully degrade based on architecture and available drivers

## Screenshots

Five tabs across the top: **Overview / Nodes / Toolbox / Transfer / Logs**. The **Settings** dialog
(top right) contains the **help manual** and the current version number; the UI itself can be
switched between Chinese and English from the top bar.

**Overview** — node cards (CPU / memory / disks / NICs / GPUs, with expandable hardware details) and
a unified VM / container list; supports search, paging, batch power operations, an autostart toggle
and note editing, refreshing automatically every 10 seconds.

![Overview](docs/screenshots/overview.jpg)

**Nodes** — the cluster node list; **+ Join Node** pulls a new host into the cluster, and the
Actions dropdown offers reboot node / restart PVE services / one-click diagnostics / shutdown. The
toolbar can repair shared storage across the whole cluster and temporarily lower the expected votes
when quorum is lost.

![Nodes](docs/screenshots/nodes.jpg)

**Toolbox** — 50 tools in 7 categories, browsable by category and searchable; high-risk operations
require typing the tool name as a confirmation phrase.

![Toolbox](docs/screenshots/toolbox.jpg)

**Transfer** — upload VM templates / cloud images / disk images / vBIOS, download cloud images and
LXC templates from domestic mirrors, and browse or batch-delete shared storage content.

![Transfer](docs/screenshots/transfer.jpg)

**Logs** — toolbox task history, execution timelines and full log replay; filter by status and purge
by age.

![Logs](docs/screenshots/logs.jpg)

## Quick start (on a PVE host)

**Prerequisites**: one PVE 8.x / 9.x host (root access, Python 3.9+ included) — nothing to install.

### Option 1: clone and install (recommended)

```bash
git clone https://github.com/jace1024/pvewebtools.git /opt/pvewebtools-src
cd /opt/pvewebtools-src

sudo ./install.sh                 # installs to /etc/pvewebtools on port 8899 by default
sudo ./install.sh 9000            # custom port
sudo ./install.sh 9000 /opt/pwt   # custom port + install directory
# If you get "Permission denied", run "sudo bash install.sh" instead
```

### Option 2: one command (the script fetches the source itself)

Skip cloning and run the installer directly:

```bash
curl -fsSL https://raw.githubusercontent.com/jace1024/pvewebtools/main/install.sh | sudo bash
```

> `raw.githubusercontent.com` is often unreachable from mainland China — use a mirror instead
> (identical content):
> ```bash
> curl -fsSL https://ghproxy.net/https://raw.githubusercontent.com/jace1024/pvewebtools/main/install.sh | sudo bash
> ```

### Option 3: copy the repo over, then install (offline / intranet)

```bash
scp -r pvewebtools root@<PVE_IP>:/root/
ssh root@<PVE_IP>
cd /root/pvewebtools && sudo ./install.sh
```

### After installation

```bash
# Open in a browser (login is required on first visit, see below)
#   no certificate detected: http://<PVE_IP>:8899
#   certificate detected:    https://<PVE_IP>:8899
```

`install.sh` performs, in order: sync the program directory → register `pvewebtools.service`
(start on boot, restart on crash) → create the login account `pvewebtools@pve` → detect a
certificate (enable HTTPS when one is found).

Common commands after installation:

```bash
systemctl status pvewebtools        # service status
journalctl -u pvewebtools -f        # follow logs
systemctl restart pvewebtools       # restart (after config changes)
```

> **Upgrade**: pull the new version and re-run `sudo ./install.sh` (port / account / certificate are
> preserved). You may have to log in again (see the `session.secret` notes under "Login & auth").

> **Uninstall**:
> `systemctl disable --now pvewebtools && rm -rf /etc/pvewebtools /etc/systemd/system/pvewebtools.service`

> **Run temporarily / debug** (no service registration, foreground): from the repository root run
> `python3 -m core.web.server [port]` (defaults to 8899) and press `Ctrl+C` to stop.

### Login & auth

- Login is enabled by default. The default account is `pvewebtools` (entering `pvewebtools` alone is
  equivalent to `pvewebtools@pve`); if PVE has TFA enabled, the one-time code is required as well.
- The initial password is `pvewebtools`, and it **must be changed on first login** (no session is
  issued until the change succeeds).
- The session is an HMAC-signed cookie valid for **12 hours**. The signing key is persisted in
  `/etc/pvewebtools/session.secret`, so restarting the service does not log you out — unless that
  file is deleted or becomes unwritable (a new key is generated, all old sessions become invalid, and
  you simply refresh and log in again).
- Temporarily disable login (break-glass): append `--no-auth` to the start command
  (e.g. `python3 -m core.web.server --no-auth`).
- The installer writes the login-related environment variables into the systemd unit:
  `PVE_WEBTOOLS_ALLOW_USERS=pvewebtools@pve`, `PVE_WEBTOOLS_DEFAULT_REALM=pve`.

Day-to-day administration:
```bash
pveum user list | grep pvewebtools        # inspect
pveum passwd pvewebtools@pve              # reset password (interactive; pveum has no --password flag)
pveum user modify pvewebtools@pve --enable 0   # disable (then use --no-auth as break-glass)
# Forgot the password / locked out by 429 / still asked to change it: see "Forgot password" below
```

> ⚠️ The initial password is a publicly known default. **Do not expose the port to untrusted
> networks before the first login.** To keep root as a fallback, set `PVE_WEBTOOLS_ALLOW_USERS` to
> `pvewebtools@pve,root@pam`.

### Forgot password / cannot log in

This tool stores no passwords of its own — it forwards the credentials you type to PVE in real time
(`/access/ticket`), so "resetting the password" means changing the PVE account's password. Run the
following as root on the host; **neither the old password nor a service restart is needed**.

```bash
# 1. Confirm which account shape you have (dedicated account or not)
pveum user list | grep -i pvewebtools

# 2. Reset the dedicated account's password (prompts twice; pveum has no --password flag)
pveum passwd pvewebtools@pve

# 3. Just refresh the browser and log in with the new password (validated live on every login)
```

Account shapes and what to do:

| Situation | How to tell | What to do |
|---|---|---|
| Dedicated account `pvewebtools@pve` exists (created by the installer) | Listed by `pveum user list` | `pveum passwd pvewebtools@pve` |
| No dedicated account (`pveum` unavailable / hand-written unit without `PVE_WEBTOOLS_ALLOW_USERS`) | Not listed above | Log in with any PVE account (`root@pam`, `admin@pve`) using its PVE password |
| The dedicated account is disabled | Listed with a disabled marker | `pveum user modify pvewebtools@pve --enable 1`, then reset the password |
| Even `root@pam`'s PVE password is forgotten | — | Reset it as system root: `echo 'root:newpass' \| chpasswd`, or use the toolbox tool "Reset PVE Password" (`core/tools/scripts/reset_password.sh`) |

Two common pitfalls:

- **"Password change required" even though you already changed it**: the forced change only triggers
  when `/etc/pvewebtools/force_pw_change` exists **and** the password is still the initial
  `pvewebtools` (see `core/web/routers/auth.py`). Logging in successfully once with a different
  password clears the flag; you can also `rm -f /etc/pvewebtools/force_pw_change`.
- **429 "too many login attempts"**: throttling is in-process memory (5 failures within 60 seconds
  lock the IP for 60 seconds by default). Wait a bit or `systemctl restart pvewebtools` to reset
  immediately; tune the thresholds with `PVE_WEBTOOLS_LOGIN_MAX_FAILS` /
  `PVE_WEBTOOLS_LOGIN_WINDOW` / `PVE_WEBTOOLS_LOGIN_LOCKOUT`.

Break-glass path when you are completely locked out (bypasses login temporarily — restore it
immediately afterwards):

```bash
systemctl stop pvewebtools
cd /etc/pvewebtools                       # use your real install dir (see WorkingDirectory in systemctl cat)
python3 -m core.web.server 8899 --no-auth  # foreground, browser goes straight in, no login
# When done: Ctrl+C, then bring the service back
systemctl start pvewebtools
```

> ⚠️ `--no-auth` exposes every management capability with root privileges — use it only briefly on a
> trusted network.

## UI and features

### Overview

- **Node cards**: live CPU / memory usage, online status and uptime per node, with a two-row layout
  showing CPU / memory / disks / NICs / GPUs
  - Hardware details: CPU model / sockets / frequency / temperature; memory modules (slot, size,
    brand, speed); physical disks (size / media / temperature / passthrough marker); NICs (link /
    speed / passthrough marker); GPUs (model / host usage or passthrough marker)
  - **Background warm-up**: slow collection (dmidecode/smartctl/sensors) is warmed up in background
    threads, so foreground requests always hit the cache and open instantly without blocking; a
    manual refresh still forces a fresh pull
- **VM / container list**: one unified table with search by name/VMID, filters by type (QEMU/LXC) and
  status, and paging; shows status, cores, memory, IP addresses, uptime and notes
  - **Batch operations**: select several guests to start / shut down / force stop / reboot at once
  - **Autostart toggle**: the "Autostart" column next to Actions flips `onboot` (VM/CT) directly
  - **One-click rename**: the pencil icon next to a guest name — `--name` for VMs, `--hostname` for LXC
  - **Power operations**: start, shutdown (ACPI), force stop, reboot (destructive actions ask twice)
  - **Config viewer**: click a guest name to see its full configuration (cores, memory, disks, NICs…)
- **Auto refresh**: status updates every 10 seconds; the UI uses a built-in dark theme (a single
  palette, no switching needed)

### Nodes

- **Node list**: cards for every cluster node, with the PVE version and CPU / memory / disks / NICs /
  GPUs overview
- **Node actions**: one Actions dropdown at the end of each card — "Reboot node" (requires typing the
  action label as the confirmation phrase; when the controlling node itself reboots, the page probes
  and recovers automatically), "Restart PVE services" (restarts core services in dependency order, not
  the whole machine), "One-click diagnostics" (four read-only checks: service status / boot status /
  error log / network diagnostics, summarized above the list) and "Shutdown" (also requires the
  confirmation phrase; there is no remote power-on, so if the controlling node is shut down it must be
  powered on physically). Offline / placeholder nodes get no Actions dropdown
- **Join node**: "+ Join Node" pulls a new PVE host into the current cluster (the current node SSHes
  into the target and runs `pvecm add`) and automatically completes shared-storage mounting and
  vBIOS symlink synchronisation. No limit on the number of machines
- **Temporary quorum**: when an even-sized cluster loses exactly half of its nodes, the expected
  votes can be lowered temporarily to restore write operations (it reverts after corosync restarts;
  once the lost nodes return, click "Restore normal quorum")
- **Repair shared storage**: a single global "Repair Shared Storage" button in the node-list toolbar
  fixes every node in the cluster (passwordless SSH, idempotent and retryable): the backend first
  repairs the NFS export side, then each client by role (re-mount NFS + lay down vBIOS symlinks),
  skipping offline/placeholder nodes and reporting each result above the list

### Toolbox

50 tools in 7 categories, browsable by category and searchable. High-risk operations must have the
tool name typed verbatim as a confirmation phrase (validated server-side); write-type operations back
up automatically and verify after writing; when tools depend on each other, the dialog points out the
prerequisites:

- ⚡ **Optimization** (11) — one-click setup, mirror changes, system updates, time sync, CPU governor,
  8→9 upgrade, root partition expansion
- 🧬 **Boot & Kernel** (4) — boot status check, GRUB parameters, kernel install/cleanup, EFI boot
  maintenance
- 🎮 **Passthrough** (9) — one-click IOMMU/vfio, GPU (incl. vBIOS), NIC, PCIe/USB, disk RDM
- 🖥 **VM & Container** (12) — create from template/cloud image, snapshots, clone, scheduled power,
  backup/restore, migration, Docker, K8S
- 🌐 **Network** (5) — network info, diagnostics, connectivity tests, config backup/restore,
  bridges and VLANs
- 💾 **Storage & Disk** (6) — storage health, partition/format, disk format conversion, import/export,
  add/remove disks
- 🚑 **Diagnostics & Rescue** (3) — PVE service diagnostics, log quick scan, official component
  restore

<details>
<summary>Expand the full list of 50 tools</summary>

**⚡ Optimization (11)**

| Tool | Description |
|---|---|
| One-Click Setup | Runs the usual optimisations in one go |
| System Update & Block | Update now / block updates / unblock |
| Change APT & LXC Mirrors | USTC / Tsinghua / Aliyun / BFSU / NJU / official; cleans up leftovers in `sources.list` and `sources.list.d` and validates; detects bookworm / trixie automatically |
| Remove Subscription Popup | Removes the "no subscription" nag from the enterprise repo |
| Speed Up SSH Login | Disables slow defaults such as reverse DNS lookup on login |
| Time Sync | NTP sync (domestic sources optional) / RTC calibration / timezone change |
| CPU Governor & Power | Performance / balanced / powersave, optional frequency locking under full load; adapts to Intel / AMD / ARM and persists |
| Free System Space | Clears caches, logs and unused packages |
| Reset PVE Password | Resets the `root` PAM password |
| Upgrade PVE 8 to 9 | In-place upgrade to PVE 9 |
| Expand Root Partition | Remove swap to grow the root FS / merge local-lvm into local |

**🧬 Boot & Kernel (4)**

| Tool | Description |
|---|---|
| Boot Status Check | Kernel / boot parameters / passthrough state / EFI registration / existing backups at a glance |
| GRUB Config | View / back up / add or remove kernel boot parameters / restore from backup |
| Kernel Management | Show current kernel / list available kernels / install / set the default / clean old kernels / reboot to apply |
| EFI Boot Maintenance | `proxmox-boot-tool` view / sync / repair ESP registrations; BIOS boot systems are skipped automatically |

**🎮 Passthrough (9)**

| Tool | Description |
|---|---|
| Passthrough Pre-check | Checks whether IOMMU, groups and kernel parameters are ready |
| Passthrough Overview | Summarises PCI / USB devices available for passthrough |
| Enable Hardware Passthrough | IOMMU + vfio + driver blacklisting in one step, or one-click revert; tells GRUB and systemd-boot apart |
| NIC Passthrough | PCI passthrough configuration for network cards |
| GPU Passthrough | Intel / AMD discrete and integrated GPUs are detected; integrated GPUs can use "compute only" pure passthrough or "display output" legacy-igd; discrete GPUs can be the primary x-vga device with a vBIOS ROM attached |
| PCIe/USB Passthrough | Passthrough for any PCIe or USB device |
| Disk Passthrough | Block-mapped RDM / PCIe passthrough |
| Remove All Passthrough | Clears the passthrough configuration of a given guest |
| Reclaim Passthrough Devices | Releases devices held by passthrough that can be reclaimed |

**🖥 VM / Container Operations (12)**

| Tool | Description |
|---|---|
| Create VM from Template | Quickly create a VM from a PVE template |
| Create VM from Cloud Image | Cloud-Init: hostname, login user and password, static IP / DHCP, DNS; installs qemu-guest-agent automatically |
| Create LXC Container | Create a container from a downloaded template |
| Snapshots | Create / roll back / delete |
| Clone VM/CT/Template | Full or linked clones, multi-select supported |
| Scheduled Power | Start/stop on a cron schedule |
| Backup & Restore | Back up to a chosen storage / restore from a backup |
| Delete VM/CT/Template | Multi-select batch delete |
| Guest Kernel Parameters | Change a guest's boot kernel parameters |
| Migrate VM/CT | Includes a pre-migration link check; blocks online migration of passthrough and host-CPU guests |
| Install Docker | Version and registry mirror selectable |
| Deploy Kubernetes | kubeadm: single-node All-in-One / three-node HA / node expansion; runs inside the guest via the Guest Agent, so the PVE host is untouched |

**🌐 Network (5)**

| Tool | Description |
|---|---|
| Network Info | Interfaces, addresses, routes and DNS at a glance |
| Network Diagnostics | Comprehensive network troubleshooting |
| Connectivity Test | Ping + DNS resolution / IPv6 readiness |
| Network Config Manager | View / back up / restore from backup / apply configuration |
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
| Restore Official Components | Restores official components that were deleted or corrupted by mistake |

</details>

### Transfer

Cross-node file transfer and shared-storage content management. Files land on the NFS shared
storage, so any node in the cluster can use them when creating guests:

- **Upload files**: upload to the matching directory on the shared storage by type
  - VM templates (`.vma` / `.vma.zst` / `.vma.gz` / `.vma.lzo`) → `dump/`
  - LXC container templates (`.tar.gz` / `.tar.xz` / `.tar.zst`) → `template/cache/` of the target storage
  - Cloud images (cloud-init enabled `.qcow2` / `.raw` / `.img`) → `cloud-images/`, used by "Create VM from Cloud Image"
  - Disk images (no cloud-init, e.g. openEuler) → `disk-images/`, used by "Import Disk"
  - vBIOS ROMs (`.rom` / `.bin`) → `vbios/`, attached for GPU passthrough (each node symlinks it into `/usr/share/kvm`)
- **Get cloud image**: a searchable dropdown of common cloud image versions (domestic mirrors by
  default: Tsinghua / USTC / Aliyun); typing a keyword filters live; "Verify source" and a web UI for
  "Manage presets" are provided; background download tasks survive a page refresh
- **Get LXC template**: the list comes from the local `pveam`, in a searchable dropdown (space-separated
  keywords such as `debian 12`), grouped by distribution image / TurnKey appliance and labelled with
  the architecture; the download source defaults to "follow this host" = the CT source configured in
  APLInfo.pm, and USTC / Tsinghua / ZJU / SDU / official can be selected directly
- **Storage content**: browse the contents of every storage on this host, with batch selection for deletion

### Logs

- Toolbox task history: status filter / tool-name search, purge by age, execution node and duration,
  per-step timelines and full log replay
- Logs are persisted in the `logs/` directory, survive restarts, and keep the latest 200 entries by default
- The task list automatically cleans up scheduled tasks left behind by deleted guests (ghost tasks)

### Key optimisations and safety mechanisms

- **Risk levels**: read-only / normal (one confirmation) / high-risk (must type the tool name as a
  confirmation phrase, validated server-side)
- **Command-injection protection**: bash script bodies are fixed; user input reaches them only through
  `PT_` environment variables and is validated server-side against allow-lists / regexes
- **Back up before writing**: every configuration change is backed up to `/etc/pvewebtools/backup`
  first, and block-style config is managed idempotently with markers
- **Asynchronous execution**: long operations run in background threads while the front end polls the
  execution log incrementally
- **Connection stability**: the HTTP listen backlog is raised to 128, so rapid consecutive refreshes
  no longer produce `Failed to fetch`
- **Login gate**: enabled by default (PVE accounts + HMAC-SHA256 session cookie + CSRF protection +
  per-IP throttling of failed logins)

## Advanced configuration

### Enable HTTPS directly (no reverse proxy)

TLS is built in, so Nginx/Caddy is optional — HTTPS can be enabled on the listening socket directly:

```bash
# Automatic certificate discovery: look in tls/ (or certs/) of the project first, then fall back to
# the certificate shipped with PVE
python3 -m core.web.server 8899 --tls

# Or specify explicitly
python3 -m core.web.server 8899 \
  --tls-cert /etc/pvewebtools/tls/fullchain.pem \
  --tls-key  /etc/pvewebtools/tls/privkey.pem
```

- Lookup order: environment variables `PVE_WEBTOOLS_TLS_CERT`/`PVE_WEBTOOLS_TLS_KEY` → `fullchain.pem`
  + `privkey.pem` (or `cert.pem` + `key.pem`) inside `tls/` or `certs/` of the install directory →
  PVE's own `/etc/pve/local/pve-ssl.pem|.key`.
- Once enabled, the session cookie is automatically marked `Secure`; no need to set
  `PVE_WEBTOOLS_SECURE_COOKIE`.
- `install.sh` detects certificates automatically: it adds `--tls` when one is found and only falls
  back to HTTP otherwise.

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

systemctl daemon-reload
systemctl enable --now pvewebtools
```

> A hand-written unit has **no** `PVE_WEBTOOLS_ALLOW_USERS`, so any PVE account can log in. To
> restrict it to the dedicated account, add two lines to `[Service]`:
> `Environment=PVE_WEBTOOLS_ALLOW_USERS=pvewebtools@pve` and
> `Environment=PVE_WEBTOOLS_DEFAULT_REALM=pve`.

## How it works

- The backend `core/web/server.py` serves HTTP and a JSON API using the standard-library `http.server`
- `core/pve/pve_api.py` reads and writes the PVE API through the `pvesh` command (arguments are passed
  as a list, so there is no shell-injection risk)
- It refuses to start on machines without `pvesh` (PVE hosts only)
- The front end is a plain HTML/CSS/JS single-page app — no framework, no build step
- Toolbox scripts are handed to bash by `core/web/jobs.py`; when a node is specified they run remotely
  via `ssh root@<node>`

## Security notes

The tool listens on `0.0.0.0:8899` by default and **has the login gate enabled by default**: every web
operation requires logging in with a PVE account (the dedicated account `pvewebtools@pve` by default),
with the session kept in an HMAC-SHA256-signed cookie.

- **Nevertheless**, use it only on trusted internal networks: login blocks unauthenticated access, but
  over plain HTTP the password travels in clear text. If you must expose it, put Nginx/Caddy with
  HTTPS in front, or use `--tls`.
- **Temporarily disabling login (break-glass)**: start with `--no-auth` for extreme recovery
  scenarios. That mode exposes management capabilities with root privileges — only briefly and only
  on trusted networks.
- You can also bind to `127.0.0.1` and reach it through an SSH tunnel:

```bash
ssh -L 8899:127.0.0.1:8899 root@<PVE_IP>
```

## FAQ

| Symptom | Cause / fix |
|---|---|
| The page asks for a login right away | The login gate is on by default; the account is `pvewebtools`, the initial password is `pvewebtools`, and it must be changed on first login |
| "Not logged in or session expired" while operating | The session is older than 12 hours, or `session.secret` changed and invalidated the old cookie; refresh the page and log in again |
| The address bar warns "Not secure" / a certificate warning | You are on HTTP, or PVE's own certificate is in use (issued for the node name). Add `--tls`, or drop your own certificate into `tls/` |
| Port already in use / want another port | Re-run `install.sh` with a different port, or edit `ExecStart` in the systemd unit and run `systemctl daemon-reload` |
| It exits immediately and the log says `pvesh` is missing | This tool can only run on a PVE host (it checks for `pvesh` at startup) |
| The page does not load / the front end reports `Failed to fetch` | Check `journalctl -u pvewebtools -n 50`; in the browser it is usually an expired session — log in again |

The in-app **Settings → Help Manual** contains a complete, symptom-indexed list with an entry point
for every tool.

## Development

```bash
pip install -r requirements-dev.txt   # development only: pytest / ruff
python -m core.web.server             # run in the foreground (refuses to start without pvesh)

pytest                                # full test suite
ruff check .                          # static checks
python scripts/lint_shell.py          # bash script checks (requires shellcheck)
python scripts/lint_tool_sources.py   # tool dropdown data-source registration check
```

Architecture, routing and how to add tools are documented in [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md);
the contribution workflow is in [CONTRIBUTING.md](./CONTRIBUTING.md).

## Repository layout

```
pvewebtools/          # repo root (directory name = product name; started as python3 -m core.web.server)
├── install.sh        # one-shot installer (sync dir + register systemd + create account + detect cert)
├── scripts/
│   ├── deploy_source.sh    # registers the systemd service in place (called by install.sh)
│   ├── lint_shell.py       # bash script static checks
│   └── lint_tool_sources.py# tool dropdown data-source registration check
├── core/             # product source package
│   ├── web/                 # HTTP server, async jobs and feature routers (routers/)
│   ├── pve/                 # PVE platform interaction (pvesh wrapper / storage provisioning / password SSH)
│   ├── tools/               # toolbox
│   │   ├── toolbox.py       # tool registry (categories / param validation / script assembly / risk level)
│   │   ├── toolbox_common.py# bash helpers and mirror tables shared by tool scripts
│   │   ├── tools_*.py       # per-category tool sets (optimize/kernel/passthrough/vmops/network/storage/rescue)
│   │   └── scripts/         # bash implementation of each tool
│   ├── version.py           # version lookup (for the version pill and /api/edition)
│   ├── paths.py             # unified resolution of resource and data directories
│   ├── VERSION              # product version
│   ├── static/              # front end (index.html / style.css / app.js / js/ / zh.js / en.js / i18n-dict-*.js)
│   └── config/              # editable configuration (shared storage, cloud image presets)
├── docs/                   # development docs and UI screenshots (screenshots/)
├── tests/                  # pytest suites
└── logs/                   # persisted task logs (created at runtime)
```

## If it saved you an evening, star it

> **A ⭐ helps more PVE users find this project.**
> If something does not work or a tool errors out,
> [open an issue](https://github.com/jace1024/pvewebtools/issues/new/choose) — it is far more useful
> than silently uninstalling. Most of the edge cases handled here came from issues filed by users.

## License

[GNU GPL v3.0](./LICENSE). Copyright (C) 2026 PVE WebTools contributors.

- You may use, modify and redistribute it freely — **commercial use is allowed too** (including
  internal company deployments; if you do not distribute it, you do not have to publish the source);
- When redistributing derivative works you must release them under GPL-3.0 (or a compatible license)
  and provide the corresponding source.

> This repository contains program code only; it does **not** bundle any third-party drivers,
> firmware, unlock patches or other binary material. You must obtain such files yourself and comply
> with their respective licenses.

Please report security issues privately as described in [SECURITY.md](./SECURITY.md); read
[CONTRIBUTING.md](./CONTRIBUTING.md) before contributing.
