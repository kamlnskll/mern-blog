#!/usr/bin/env bash
# One-time host setup. Read it, then run:  sudo bash scripts/setup-host.sh
set -euo pipefail
[ "$(id -u)" = 0 ] && [ -n "${SUDO_USER:-}" ] || { echo "Run with sudo from your own account." >&2; exit 1; }

# Native Docker Engine (Docker's apt repository is already configured on this machine).
apt-get update
apt-get install -y docker-ce
systemctl enable --now docker
# Note: members of the docker group effectively have root on this machine.
usermod -aG docker "$SUDO_USER"

# Kubernetes-in-Docker needs higher inotify limits than Ubuntu's defaults.
printf 'fs.inotify.max_user_watches=524288\nfs.inotify.max_user_instances=512\n' > /etc/sysctl.d/99-kind.conf
sysctl --system >/dev/null

echo "Done. Log out and back in, then run: docker context use default && docker run --rm hello-world"
