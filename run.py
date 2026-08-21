"""
Invisible Problems — AI Accessibility Auditor
One-Command Unified Launcher (run.py)

Starts both FastAPI Backend (Port 8000) and React Vite Frontend (Port 5173),
and automatically opens the application in your default web browser.

Usage:
    py run.py
    or
    python run.py
"""

import os
import sys
import time
import shutil
import signal
import socket
import subprocess
import webbrowser
from pathlib import Path

# Fix Windows console UTF-8 encoding and ANSI colors
if sys.platform == "win32":
    os.system("")  # Enable VT100 ANSI sequences
    if hasattr(sys.stdout, "reconfigure"):
        try:
            sys.stdout.reconfigure(encoding="utf-8", errors="replace")
            sys.stderr.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass

ROOT_DIR = Path(__file__).resolve().parent
BACKEND_DIR = ROOT_DIR / "backend"
FRONTEND_DIR = ROOT_DIR / "frontend"


def enrich_system_path():
    """Add standard Node.js, Git, and Python directories to PATH."""
    standard_paths = [
        r"C:\Program Files\nodejs",
        r"C:\Program Files (x86)\nodejs",
        r"C:\Program Files\Git\cmd",
        r"C:\Program Files\Git\bin",
        os.path.expandvars(r"%LOCALAPPDATA%\Programs\Python\Python314"),
        os.path.expandvars(r"%LOCALAPPDATA%\Programs\Python\Python314\Scripts"),
        os.path.expandvars(r"%LOCALAPPDATA%\Programs\Python\Python313"),
        os.path.expandvars(r"%LOCALAPPDATA%\Programs\Python\Python313\Scripts"),
        os.path.expandvars(r"%LOCALAPPDATA%\Programs\Python\Python312"),
        os.path.expandvars(r"%LOCALAPPDATA%\Programs\Python\Python311"),
    ]
    existing = os.environ.get("PATH", "")
    valid_paths = [p for p in standard_paths if os.path.exists(p)]
    
    new_path = ";".join(valid_paths) + (";" + existing if existing else "")
    os.environ["PATH"] = new_path
    return os.environ.copy()


def find_executable(name, extra_paths=None):
    """Find executable with proper Windows extension precedence (.cmd/.exe before extensionless scripts)."""
    if sys.platform == "win32":
        for ext in [".cmd", ".exe", ".bat"]:
            exe = shutil.which(name + ext)
            if exe:
                return exe

    exe = shutil.which(name)
    if exe and not (sys.platform == "win32" and not Path(exe).suffix):
        return exe

    if extra_paths:
        for p in extra_paths:
            if sys.platform == "win32":
                for ext in [".cmd", ".exe", ".bat"]:
                    cand = Path(p) / f"{name}{ext}"
                    if cand.exists():
                        return str(cand)
            cand = Path(p) / name
            if cand.exists():
                return str(cand)
    return None


def check_and_install_deps(python_exe, npm_exe, env):
    """Ensure essential dependencies are installed."""
    print("=" * 65)
    print(" [Accessibility Auditor] Invisible Problems -- AI Platform")
    print("=" * 65)
    print("[1/3] Verifying environment & dependencies...")

    # Check python packages
    req_file = BACKEND_DIR / "requirements.txt"
    if req_file.exists():
        try:
            import fastapi  # noqa
            import uvicorn  # noqa
            import PIL      # noqa
            print("  -> Backend dependencies ready.")
        except ImportError:
            print("  -> Installing backend dependencies via pip...")
            subprocess.run([python_exe, "-m", "pip", "install", "-r", str(req_file)], check=True, env=env)
            print("  -> Backend dependencies installed.")

    # Check frontend node_modules
    frontend_nm = FRONTEND_DIR / "node_modules"
    if not frontend_nm.exists():
        print("  -> Installing frontend dependencies via npm...")
        subprocess.run([npm_exe, "install"], cwd=str(FRONTEND_DIR), check=True, env=env, shell=(sys.platform == "win32"))
        print("  -> Frontend dependencies installed.")
    else:
        print("  -> Frontend dependencies ready.")


def main():
    env = enrich_system_path()

    # Locate Python
    python_exe = sys.executable
    if not python_exe:
        python_exe = find_executable("py") or find_executable("python")
    if not python_exe:
        print("[ERROR] Python was not found on your system.")
        sys.exit(1)

    # Locate Node & NPM
    node_extra_paths = [r"C:\Program Files\nodejs", r"C:\Program Files (x86)\nodejs"]
    npm_exe = find_executable("npm", extra_paths=node_extra_paths)
    if not npm_exe:
        print("[ERROR] Node.js / npm was not found. Please install Node.js.")
        sys.exit(1)

    # Verify and install dependencies if needed
    try:
        check_and_install_deps(python_exe, npm_exe, env)
    except Exception as e:
        print(f"[WARN] Dependency check notice: {e}")

    processes = []

    def shutdown(signum=None, frame=None):
        print("\n\n[INFO] Shutting down servers gracefully...")
        for p in processes:
            try:
                if sys.platform == "win32":
                    subprocess.run(["taskkill", "/F", "/T", "/PID", str(p.pid)], capture_output=True)
                else:
                    p.terminate()
            except Exception:
                pass
        print("[INFO] All services stopped cleanly.")
        sys.exit(0)

    signal.signal(signal.SIGINT, shutdown)
    if hasattr(signal, "SIGTERM"):
        signal.signal(signal.SIGTERM, shutdown)

    print("\n[2/3] Launching servers...")

    # Start Backend
    print("   -> Starting FastAPI Backend on http://localhost:8000 ...")
    backend_cmd = [python_exe, "-m", "uvicorn", "app.main:app", "--reload", "--host", "0.0.0.0", "--port", "8000"]
    backend_proc = subprocess.Popen(
        backend_cmd,
        cwd=str(BACKEND_DIR),
        env=env
    )
    processes.append(backend_proc)

    # Start Frontend
    print("   -> Starting Vite React Frontend on http://localhost:3000 ...")
    frontend_cmd = [npm_exe, "run", "dev", "--", "--host"]
    frontend_proc = subprocess.Popen(
        frontend_cmd,
        cwd=str(FRONTEND_DIR),
        env=env,
        shell=(sys.platform == "win32")
    )
    processes.append(frontend_proc)

    print("\n[3/3] Application is running!")
    print("=" * 65)
    print("   Frontend Dashboard:   http://localhost:3000")
    print("   Backend API:          http://localhost:8000")
    print("   Interactive API Docs: http://localhost:8000/api/docs")
    print("   Offline Demo File:    file://" + str(ROOT_DIR / "index.html").replace("\\", "/"))
    print("=" * 65)
    print("Press Ctrl+C at any time to stop all servers.\n")

    # Wait for server readiness then open browser
    time.sleep(2.0)
    try:
        webbrowser.open("http://localhost:3000")
    except Exception:
        pass

    try:
        while True:
            time.sleep(0.5)
            for p in processes:
                if p.poll() is not None:
                    print(f"[WARN] Process {p.pid} exited with code {p.returncode}.")
                    shutdown()
    except KeyboardInterrupt:
        shutdown()


if __name__ == "__main__":
    main()
