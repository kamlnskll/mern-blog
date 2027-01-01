# Project log

One entry per action: what was done, why, and the result. This is the raw material for the final documentation.

## 2027-01-01 - M0 Setup

| Action | Result |
|---|---|
| Checked the host | Ubuntu 24.04, 4 CPUs, 15 GiB RAM, 75 GB free. Present: git, Docker CLI, kubectl, kind, minikube, helm, Node 24. No Docker Engine running |
| Investigated Docker Desktop | Its service failed with `oom-kill`: the machine ran out of memory |
| Reviewed the upstream application | See [assessment](01-application-assessment.md) |
| Built a code graph with graphify | Saved in `docs/evidence/graph-upstream/` |
| Ran `npm audit` | API 24 findings, client 93 |
| Checked current tool status | Noted the Trivy compromise, Kyverno 1.20 changes and ingress-nginx retirement in [PLAN](PLAN.md) |
| Installed tools to `~/.local/bin`, checking published checksums | gh 2.108.0, Trivy 0.77.0, gitleaks 8.30.1, cosign 3.1.7, Vault 2.2.3; Semgrep 1.190.0 through `uv` |
| Wrote `scripts/setup-host.sh` | Syntax checked; not run yet |
| Wrote the plan | [PLAN](PLAN.md) |

## 2027-01-01 - M1 Application

| Action | Result |
|---|---|
| Checked for unused Docker processes to stop | None running. `containerd` left in place because Docker Engine needs it |
| Brought upstream into the project folder on branch `dev` (remote `upstream`), keeping history | Changes are not committed yet |
| Removed `api/.env`, `api/node_modules`, `.DS_Store` | Done |
| Rewrote the API: secrets from `NAME_FILE` or environment, health and readiness endpoints, validation, roles, rate limit, admin seed script | Express 5, Mongoose 9 |
| Added API tests with an in-memory MongoDB | 8 of 8 pass |
| Moved the client to Vite, relative `/api` paths, removed admin checkbox, dead files and console logging | Build succeeds |
| Ran `npm audit` | API 0, client 0 |
| End-to-end check: seeded admin, API, built client with proxy | Admin login 200; registration with `isAdmin` gives a normal user; that user gets 403 on create; admin creates a post |
| Ran gitleaks | 2 findings in history (`api/.env`, upstream); none in current files |
| Refreshed the graphify code graph | 182 nodes, 359 edges; 4 JSX files only partly parsed |

Not checked: the pages have not been clicked through in a browser.
