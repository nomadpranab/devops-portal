from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import docker
import psutil
import json
import os
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="DevOps Portal API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

client = docker.from_env()
HISTORY_FILE = "deployment_history.json"

# ── Containers ──────────────────────────────────────────
@app.get("/api/containers")
def get_containers():
    containers = client.containers.list(all=True)
    return [
        {
            "id": c.short_id,
            "name": c.name,
            "image": c.image.tags[0] if c.image.tags else "none",
            "status": c.status,
            "ports": c.ports,
        }
        for c in containers
    ]

# ── Server stats ─────────────────────────────────────────
@app.get("/api/server")
def get_server():
    disk = psutil.disk_usage("/")
    return {
        "cpu_percent": psutil.cpu_percent(interval=1),
        "ram_total_gb": round(psutil.virtual_memory().total / 1e9, 1),
        "ram_used_gb": round(psutil.virtual_memory().used / 1e9, 1),
        "ram_percent": psutil.virtual_memory().percent,
        "disk_total_gb": round(disk.total / 1e9, 1),
        "disk_used_gb": round(disk.used / 1e9, 1),
        "disk_percent": disk.percent,
    }

# ── Service health ───────────────────────────────────────
@app.get("/api/health")
def get_health():
    containers = client.containers.list(all=True)
    return [
        {
            "name": c.name,
            "status": c.status,
            "health": c.attrs.get("State", {}).get("Health", {}).get("Status", "none"),
        }
        for c in containers
    ]

# ── Deployment history ───────────────────────────────────
@app.get("/api/deployments")
def get_deployments():
    if not os.path.exists(HISTORY_FILE):
        return []
    with open(HISTORY_FILE) as f:
        return json.load(f)

@app.post("/api/deployments/log")
def log_deployment(env: str = "blue", version: str = "latest"):
    history = []
    if os.path.exists(HISTORY_FILE):
        with open(HISTORY_FILE) as f:
            history = json.load(f)
    history.insert(0, {
        "env": env,
        "version": version,
        "timestamp": datetime.utcnow().isoformat(),
        "status": "success",
    })
    with open(HISTORY_FILE, "w") as f:
        json.dump(history[:20], f, indent=2)
    return {"logged": True}

# ── Env vars (sanitized) ─────────────────────────────────
@app.get("/api/env")
def get_env():
    safe_keys = ["APP_ENV", "APP_PORT", "ACTIVE_STACK", "IMAGE_TAG"]
    return {k: os.getenv(k, "not set") for k in safe_keys}

# ── Active stack ─────────────────────────────────────────
@app.get("/api/stack")
def get_stack():
    return {
        "active": os.getenv("ACTIVE_STACK", "blue"),
        "image_tag": os.getenv("IMAGE_TAG", "latest"),
    }

# ── Health endpoint ──────────────────────────────────────
@app.get("/healthz")
def healthz():
    return {"status": "ok"}
