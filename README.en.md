# PVE WebTools

**[简体中文](README.md) | [English](README.en.md)**

[![CI](https://github.com/jace1024/pvewebtools/actions/workflows/ci.yml/badge.svg)](https://github.com/jace1024/pvewebtools/actions/workflows/ci.yml)

`GPL-3.0` · `Python 3.9+` · `Proxmox VE 8.x / 9.x` · `x86_64 / ARM64` · zero third-party runtime dependencies

A **graphical web management toolbox for Proxmox VE (PVE)**, built on the Python standard library: 50 day-to-day maintenance and rescue tools installed on the host and driven from a web page — no Docker, no database, no pip packages. High-risk tools require typing the tool name, and configs are backed up before every write.

## Quick start (on a PVE host, root)

> **After install**: open `https://<PVE_IP>:8899` — account `pvewebtools` / password `pvewebtools` (change forced on first login). HTTPS is auto-enabled with PVE's own certificate; since it is issued for the node name, visiting by IP shows a browser warning — accept it to continue.

**Option 1: one-line install** (online; the script pulls the source itself, requires `git` and GitHub access):

```bash
curl -fsSL https://raw.githubusercontent.com/jace1024/pvewebtools/main/install.sh | bash
# optional: custom port / install dir (defaults: 8899 and /etc/pvewebtools)
curl -fsSL https://raw.githubusercontent.com/jace1024/pvewebtools/main/install.sh | bash -s -- 8899 /opt/pvewebtools
```

> If you are already logged in as root (prompt `root@...`), drop `sudo` from the commands in both options and run them directly. Some minimal systems lack `sudo`, so keeping it fails with `sudo: command not found`. `sudo` (or `su -` first) is only needed for a non-root login.

**Option 2: clone / offline copy** (prepare the source first, same service but a different install directory; for intranets or blocked GitHub):

```bash
git clone https://github.com/jace1024/pvewebtools.git /opt/pvewebtools

# A. With the install dir: in-place install, the service runs from /opt/pvewebtools (recommended; just re-run install.sh after pulling)
/opt/pvewebtools/install.sh 8899 /opt/pvewebtools

# B. Without the install dir: files are synced to the default /etc/pvewebtools, /opt/pvewebtools is only the source repo
#    after every git pull you must re-run install.sh to sync and restart
/opt/pvewebtools/install.sh 8899

# change only the first argument for a different port (e.g. 9000); offline: copy the repo to the target host and run ./install.sh 8899 [install-dir]
```

Pick either A or B — both register the same `pvewebtools.service` (the later one overwrites the former; the old install dir is not removed). The difference is **which directory the service actually runs from**: A runs `/opt/pvewebtools`, B runs `/etc/pvewebtools`. Runtime data such as `logs/`, `backup/` and the session key `/etc/pvewebtools/session.secret` is unaffected.

The installer registers `pvewebtools.service` (start on boot, restart on crash), creates the login account and detects a certificate to enable HTTPS. Install directory: `/etc/pvewebtools` for option 1 and option 2 B, `/opt/pvewebtools` for option 2 A — replace the path in `cd`, uninstall and systemd `WorkingDirectory` below with your actual install directory.

```bash
systemctl status pvewebtools            # status
journalctl -u pvewebtools -f            # follow logs
systemctl restart pvewebtools           # restart
# upgrade: pull the new version and re-run install.sh; uninstall: systemctl disable --now pvewebtools && rm -rf /etc/pvewebtools /etc/systemd/system/pvewebtools.service
```

## Login & security

Login is **enabled by default** with a PVE account:

| Item | Detail |
|---|---|
| Account | Dedicated `pvewebtools` (equivalent to `pvewebtools@pve`); TFA code required if PVE enables it |
| Initial password | `pvewebtools`, **must be changed on first login** |
| Session | HMAC-SHA256 cookie, 12 hours; key fixed at `/etc/pvewebtools/session.secret` (independent of install directory), deleting it invalidates all sessions |
| Throttling | Per IP, 5 failures in 60 seconds lock for 60 seconds; `PVE_WEBTOOLS_LOGIN_MAX_FAILS` / `_WINDOW` / `_LOCKOUT` tune it |
| Forgot password | `pveum passwd pvewebtools@pve` (no old password, no restart); without a dedicated account, use any PVE account. Password-change nag won't clear → remove `/etc/pvewebtools/force_pw_change` (fixed path); 429 → restart the service |

Break-glass path when completely locked out (trusted networks only, restore right after):

```bash
systemctl stop pvewebtools && cd /etc/pvewebtools
python3 -m core.web.server 8899 --no-auth    # foreground, no login; Ctrl+C then systemctl start pvewebtools
```

⚠️ The initial password is public — do not expose the port before the first login. HTTP sends passwords in clear text; put HTTPS in front or use `--tls`.

## Features

- **Overview** — node cards (CPU / memory / disks / NICs / GPUs, with expandable hardware details) plus a unified VM / container list, refreshed every 10 seconds; search, filters, batch power actions and an autostart toggle. ![Overview](docs/screenshots/overview.jpg)
- **Nodes** — join a node, reboot / shut down, restart PVE services, one-click diagnostics, repair shared storage, and temporarily lower expected votes when an even-sized cluster loses half its nodes. ![Nodes](docs/screenshots/nodes.jpg)
- **Toolbox** — 50 tools in 7 categories, searchable. High-risk tools require typing the tool name; write-type operations back up automatically and verify afterwards. Full list in the app's **Settings → Help Manual**. ![Toolbox](docs/screenshots/toolbox.jpg)
- **Transfer** — cross-node file transfer onto NFS shared storage (VM / LXC templates, cloud images, disk images and vBIOS ROMs are filed automatically), with built-in cloud image and LXC template downloads. ![Transfer](docs/screenshots/transfer.jpg)
- **Logs** — task history, status filters, per-step timelines and full log replay, persisted in `logs/` (latest 200 by default). ![Logs](docs/screenshots/logs.jpg)

Toolbox categories: ⚡ Optimization (11) · 🧬 Boot & Kernel (4) · 🎮 Passthrough (9) · 🖥 VM & Container (12) · 🌐 Network (5) · 💾 Storage & Disk (6) · 🚑 Diagnostics & Rescue (3)

Other mechanisms: risk levels / arguments validated against allow-lists then injected via `PT_` env vars into fixed bash scripts / backup before writing / async execution / switchable Chinese-English UI.

### GPU passthrough examples

> ⚠️ **Note**: `NVIDIA GRID P4-1Q` is an NVIDIA **vGPU** device (it requires the official vGPU driver and license, and is not whole-card PCIe passthrough). The open-source edition has vGPU support trimmed; the screenshot is for illustration only.

A Tesla P4 assigned to a Windows VM via vGPU virtualization (Task Manager shows an NVIDIA GRID P4-1Q with the vGPU license activated):

![GPU passthrough in Windows](docs/screenshots/gpu-passthrough-windows.jpg)

The same P4 passed through to an fnOS VM (Settings → Hardware Info shows `NVIDIA GP104GL [Tesla P4]`):

![GPU passthrough in fnOS](docs/screenshots/gpu-passthrough-fnos.jpg)

## Advanced configuration

**HTTPS (built-in TLS, no reverse proxy)**

```bash
python3 -m core.web.server 8899 --tls
# or: python3 -m core.web.server 8899 --tls-cert /path/fullchain.pem --tls-key /path/privkey.pem
```

Lookup order: `PVE_WEBTOOLS_TLS_CERT` / `PVE_WEBTOOLS_TLS_KEY` → `tls/` or `certs/` of the install directory → PVE's own `/etc/pve/local/pve-ssl.pem|.key`. `install.sh` adds `--tls` automatically when it finds a certificate.

**Register systemd manually**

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

A hand-written unit has no `PVE_WEBTOOLS_ALLOW_USERS`, so any PVE account can log in. To restrict it to the dedicated account, add `Environment=PVE_WEBTOOLS_ALLOW_USERS=pvewebtools@pve` and `Environment=PVE_WEBTOOLS_DEFAULT_REALM=pve` to `[Service]`.

## How it works

`core/web/server.py` serves HTTP and a JSON API with the standard-library `http.server`; `core/pve/pve_api.py` reads and writes the PVE API through `pvesh` (arguments passed as a list, so no injection risk; it refuses to start without `pvesh`). The front end is a plain HTML/CSS/JS single-page app with no build step. Toolbox scripts are handed to bash by `core/web/jobs.py`, and run remotely via SSH when a node is specified. Directories: `core/web` (server / jobs / routers), `core/pve` (PVE API / SSH), `core/tools` (registry and scripts), `core/static` (front end), `core/config` (editable config), plus `docs/`, `tests/` and `logs/`.

## FAQ

| Symptom | Cause / fix |
|---|---|
| The page asks for a login right away | The gate is on by default; account `pvewebtools`, initial password `pvewebtools`, change required on first login |
| "Not logged in or session expired" | Session older than 12 hours, or `session.secret` changed; refresh and log in again |
| Certificate warning / "Not secure" | You are on HTTP, or using PVE's own certificate (issued for the node name); add `--tls` or drop your cert into `tls/` |
| Port in use | Re-run `install.sh` with a port, or edit `ExecStart` and `systemctl daemon-reload` |
| Exits immediately, log says `pvesh` is missing | This tool only runs on a PVE host |
| `Failed to fetch` | `journalctl -u pvewebtools -n 50`; in the browser it is usually an expired session |

## Development

```bash
pip install -r requirements-dev.txt   # pytest / ruff (development only)
python -m core.web.server             # foreground run
pytest && ruff check .
python scripts/lint_shell.py && python scripts/lint_tool_sources.py
```

See [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md) and [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[GNU GPL v3.0](./LICENSE) — use, modify and redistribute freely, including commercially; derivative works must stay under GPL-3.0 with source provided. This repository contains program code only, with no third-party drivers, firmware or unlock patches. Report security issues privately as described in [SECURITY.md](./SECURITY.md).
