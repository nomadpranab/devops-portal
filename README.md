# DevOps Deployment Portal

A self-hosted infrastructure dashboard that showcases real DevOps skills — not business logic.
Built on a single Ubuntu VM running in VMware, with Docker as the core, Nginx as the gateway,
and GitHub Actions wiring it all together.

---

## What this is

Most portfolio projects hide DevOps behind a todo app or e-commerce store.
This project *is* the DevOps. The dashboard displays live data from your own infrastructure:
running containers, server health, deployment history, logs, and environment status —
all served through a blue-green deployment pipeline with zero-downtime switching.

---

## Tech stack

| Layer | Technology | Level |
|---|---|---|
| Frontend | React / Vue | Intermediate |
| Backend | FastAPI (Python) | Entry |
| Containers | Docker + Docker Compose | Advanced |
| Reverse proxy | Nginx | Intermediate |
| CI/CD | GitHub Actions | Basic |
| Infra | VMware + Ubuntu Server | Intermediate |
| Security | UFW · Fail2ban · SSH keys · Nginx headers | Intermediate |

---

## Architecture

```
GitHub Actions
     │
     ├── Build image → push to GHCR
     └── SSH into VM → run switch-env.sh
                              │
                    ┌─────────▼──────────┐
                    │   Ubuntu VM         │
                    │   192.168.1.9       │
                    │                     │
                    │   Nginx :80         │
                    │   ┌───────────────┐ │
                    │   │ upstream:     │ │
                    │   │ blue  :3001   │ │
                    │   │ green :3002   │ │
                    │   └───────────────┘ │
                    │                     │
                    │  [Blue stack]        │
                    │  frontend + backend  │
                    │                     │
                    │  [Green stack]       │
                    │  frontend + backend  │
                    └─────────────────────┘
```

---

## Features

- **Container list** — live view of all running Docker containers via Docker socket
- **Server status** — CPU, RAM, disk usage from the VM
- **Service health** — per-container health check status
- **Deployment status** — which stack is active (blue or green), image versions
- **Build history** — flat-file log of past deployments with timestamps
- **Log viewer** — real-time container logs over WebSocket
- **Environment variables** — keys visible, values masked
- **Network topology** — container network layout

---

## Blue-green deployment

Two identical stacks run side by side on different ports.
`switch-env.sh` handles the cutover:

1. Pull new image on idle stack
2. Start idle stack
3. Wait for `/healthz` to return 200
4. Update Nginx upstream to point to new stack
5. Reload Nginx (zero downtime)
6. Stop old stack

---

## Project structure

```
devops-portal/
├── .github/
│   └── workflows/
│       └── deploy.yml          # CI/CD pipeline
├── backend/
│   ├── main.py                 # FastAPI app
│   ├── Dockerfile              # Non-root, Alpine
│   ├── requirements.txt
│   └── .dockerignore
├── frontend/
│   ├── src/
│   ├── Dockerfile              # Multi-stage build
│   └── .dockerignore
├── docker/
│   ├── docker-compose.blue.yml
│   ├── docker-compose.green.yml
│   └── nginx/
│       └── nginx.conf
├── scripts/
│   └── switch-env.sh           # Blue-green switch
└── README.md
```

---

## Security practices applied

- SSH key-only authentication (password auth disabled)
- UFW firewall — default deny, allow 80/443/22 only
- Fail2ban — auto-bans repeated SSH failures
- Nginx security headers — `X-Frame-Options`, `X-Content-Type-Options`, `server_tokens off`
- Docker socket mounted read-only
- Non-root user inside containers
- Environment variables never baked into images
- Sanitized env var display in dashboard (keys only, values masked)

---

## Local setup (VMware)

**Requirements**
- VMware Workstation / Player
- Ubuntu Server 22.04 LTS
- 2 vCPU, 2GB RAM minimum

**VM network**
- Adapter 1: NAT (internet access for pulls)
- Adapter 2: Host-only (static IP `192.168.1.9` — laptop access)

**Dependencies**
```bash
apt update && apt upgrade -y
curl -fsSL https://get.docker.com | sh
apt install -y docker-compose-plugin nginx git python3-pip python3-venv
```

---

## CI/CD flow

```
git push → GitHub Actions triggers
         → docker build
         → docker push (GHCR)
         → SSH into VM
         → ./scripts/switch-env.sh
         → zero-downtime deploy complete
```

GitHub secrets required: `VM_HOST`, `VM_USER`, `SSH_PRIVATE_KEY`, `GHCR_TOKEN`

---

## DevOps skills demonstrated

- Multi-stage Docker builds
- Docker Compose for multi-container orchestration
- Blue-green zero-downtime deployment
- Nginx reverse proxy with upstream switching
- GitHub Actions CI/CD pipeline
- SSH-based remote deployment
- Linux server hardening (UFW, Fail2ban, SSH keys)
- Docker socket API for live infrastructure data
- Health check endpoints
- Real-time log streaming over WebSocket
- VMware networking (NAT + Host-only adapters)

---

## Phases

- [x] Phase 1 — VM setup + dependencies
- [ ] Phase 2 — Backend API
- [ ] Phase 3 — Frontend dashboard
- [ ] Phase 4 — Docker (multi-stage, compose, health checks)
- [ ] Phase 5 — Nginx + blue-green switch
- [ ] Phase 6 — Security hardening
- [ ] Phase 7 — GitHub Actions CI/CD

---

*This project runs entirely on a laptop. No cloud required.*
