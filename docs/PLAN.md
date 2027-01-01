# Project plan

DevSecOps Secure Software Delivery Platform. Security is enforced before and during deployment, not checked afterwards.

## Requirements and evidence

| # | Requirement | Evidence to capture | Milestone | Done |
|---|---|---|---|---|
| 1 | Deploy HashiCorp Vault | Vault configuration, policies, auth roles | M4 | [ ] |
| 2 | Integrate Vault with the deployment pipeline | Workflow run authenticating through GitHub OIDC | M4 | [ ] |
| 3 | SAST with Semgrep | Workflow, report, a blocked insecure change | M3 | [ ] |
| 4 | DAST with OWASP ZAP | Workflow, baseline and authenticated reports | M3 | [ ] |
| 5 | Scan images with Trivy | Vulnerability reports | M3 | [ ] |
| 6 | Block deployment of non-compliant images | Failed gate; unsigned image rejected by the cluster | M3, M6 | [ ] |
| 7 | Admission policies (Kyverno) | Policy manifests and their tests | M6 | [ ] |
| 8 | Enforce privilege, registry and resource rules | Rejected test deployments | M6 | [ ] |

## Milestones

| Milestone | Work | Finished when |
|---|---|---|
| M0 Setup | Host tools, repository, decisions below | `docker run hello-world` works and the repository exists |
| M1 Application (done locally 2027-01-01) | Bring in the forked app, remove committed secrets and `node_modules`, fix what stops it running, add tests | Register, log in and CRUD work locally |
| M2 Containers | Dockerfiles, Compose, health endpoint, non-root | The app works through Compose with no secrets in images |
| M3 CI and security gates | Build and test, secret scan, Semgrep, dependency scan, Trivy, ZAP, SBOM, signing | Each gate has been seen to fail and then pass |
| M4 Vault | KV secrets, policies, GitHub OIDC and Kubernetes auth | The pipeline and the backend read secrets with no stored tokens |
| M5 Kubernetes | kind cluster, manifests, RBAC, network policies, Gateway or Traefik | The app runs with restricted security contexts |
| M6 Admission | Kyverno policies and image signature verification | Insecure deployments are rejected |
| M7 Demonstration | Attack and block scripts, reports, screenshots, README | All eight requirements have evidence |
| Stretch | Argo CD, then Falco, then Prometheus and Grafana | Only after M7 |

## Decisions (proposed, awaiting confirmation)

| Topic | Proposal | Reason |
|---|---|---|
| Scope | The eight requirements first; guide extras are stretch goals | Argo CD, Falco, Prometheus and Grafana are not in the brief, and memory is limited |
| Repository | One public fork of the upstream app | The app has no licence, so forking with attribution is the safe route. The fork keeps upstream history, including the already-public `.env`; split out a GitOps repository only if Argo CD is added |
| Reaching local Vault and cluster | Self-hosted runner, used only by the deploy job on `main` after manual approval | GitHub-hosted runners cannot reach this machine. Risk: on a public repository a self-hosted runner can be abused by pull requests, so PR jobs stay on GitHub-hosted runners and outside contributors need approval |
| Database | MongoDB in a container | No external account; credentials still come from Vault |
| Policy engine | Kyverno with the CEL policy types | Kyverno 1.20 no longer runs `ClusterPolicy` |
| Hosting | Local kind cluster, no cloud | No cost |

## Corrections to the original guide

| Guide says | Actual |
|---|---|
| Entry point `app.js` | `api/index.js` |
| Backend port 5000 | 8080, hard-coded |
| Variable `MONGO_URI` | `MONGO`, plus `JWT_SECRET` |
| `npm test` in both apps | The API has no test script; neither app has test files |
| Node 22 | Use Node 24 LTS |
| Ingress (ingress-nginx is the common choice) | ingress-nginx was retired in March 2026; use Traefik or Gateway API |
| Kyverno `ClusterPolicy` style | Use `ValidatingPolicy` and `ImageValidatingPolicy` (supports Kubernetes 1.34 to 1.37) |
| `actions/...@v4` tags | Pin every action to a full commit SHA. `trivy-action` tags were hijacked in March 2026 ([CVE-2026-33634](https://nvd.nist.gov/vuln/detail/CVE-2026-33634)) |
