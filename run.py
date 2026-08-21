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
import subprocess
import webbrowser
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent
BACKEND_DIR = ROOT_DIR / "backend"
FRONTEND_DIR = ROOT_DIR / "frontend"


def find_executable(name, extra_paths=None):
    """Find executable in PATH or known fallback locations."""
    exe = shutil.which(name)
    if exe:
        return exe
    
    if extra_paths:
        for p in extra_paths:
            candidate = Path(p) / name
            if candidate.exists():
                return str(candidate)
            # Check with .cmd / .exe on Windows
            if sys.platform == "win32":
                for ext in [".exe", ".cmd", ".bat"]:
                    cand_ext = Path(p) / f"{name}{ext}"
                    if cand_ext.exists():
                        return str(cand_ext)
    return None


def get_environment():
    """Build environment with standard paths included."""
    env = os.environ.copy()
    if sys.platform == "win32":
        standard_paths = [
            r"C:\Program Files\nodejs",
            r"C:\Program Files (x86)\nodejs",
            r"C:\Program Files\Git\cmd",
            os.path.expandvars(r"%LOCALAPPDATA%\Programs\Python\Python314"),
            os.path.expandvars(r"%LOCALAPPDATA%\Programs\Python\Python313"),
            os.path.expandvars(r"%LOCALAPPDATA%\Programs\Python\Python312"),
            os.path.expandvars(r"%LOCALAPPDATA%\Programs\Python\Python311"),
        ]
        existing_path = env.get("PATH", "")
        new_path_parts = [p for p in standard_paths if os.path.exists(p)]
        env["PATH"] = ";".join(new_path_parts) + (";" + existing_path if existing_path else "")
    return env


def check_and_install_deps(python_exe, npm_exe, env):
    """Ensure essential dependencies are installed."""
    print("=" * 65)
    print(" ♿  Invisible Problems — AI-Powered Accessibility Auditor")
    print("=" * 65)
    print("🔍 [1/3] Verifying environment & dependencies...")

    # Check python packages
    req_file = BACKEND_DIR / "requirements.txt"
    if req_file.exists():
        print("📦 Checking backend requirements...")
        try:
            import fastapi  # noqa
            import uvicorn  # noqa
            import PIL      # noqa
            print("   ✅ Backend dependencies already installed.")
        except ImportError:
            print("   ⏳ Installing backend dependencies via pip...")
            subprocess.run([python_exe, "-m", "pip", "install", "-r", str(req_file)], check=True, env=env)
            print("   ✅ Backend dependencies installed.")

    # Check frontend node_modules
    frontend_nm = FRONTEND_DIR / "node_modules"
    if not frontend_nm.exists():
        print("📦 Installing frontend dependencies via npm...")
        subprocess.run([npm_exe, "install"], cwd=str(FRONTEND_DIR), check=True, env=env)
        print("   ✅ Frontend dependencies installed.")
    else:
        print("   ✅ Frontend node_modules detected.")


def main():
    env = get_environment()
    
    # Locate Python
    python_exe = sys.executable
    if not python_exe:
        python_exe = find_executable("py") or find_executable("python")
    if not python_exe:
        print("❌ Error: Python not found.")
        sys.exit(1)

    # Locate Node & NPM
    node_extra_paths = [r"C:\Program Files\nodejs", r"C:\Program Files (x86)\nodejs"]
    npm_exe = find_executable("npm", extra_paths=node_extra_paths)
    if not npm_exe:
        print("❌ Error: Node.js / npm not found. Please install Node.js.")
        sys.exit(1)

    # Verify and install dependencies if needed
    try:
        check_and_install_deps(python_exe, npm_exe, env)
    except Exception as e:
        print(f"⚠️  Warning during dependency check: {e}")

    processes = []

    def shutdown(signum=None, frame=None):
        print("\n\n🛑 Shutting down servers gracefully...")
        for p in processes:
            try:
                if sys.platform == "win32":
                    subprocess.run(["taskkill", "/F", "/T", "/PID", str(p.pid)], capture_output=True)
                else:
                    p.terminate()
            except Exception:
                pass
        print("👋 All services stopped.")
        sys.exit(0)

    signal.signal(signal.SIGINT, shutdown)
    if hasattr(signal, "SIGTERM"):
        signal.signal(signal.SIGTERM, shutdown)

    print("\n🚀 [2/3] Launching servers...")
    
    # Start Backend
    print("   🌐 Starting FastAPI Backend on http://localhost:8000 ...")
    backend_proc = subprocess.Popen(
        [python_exe, "-m", "uvicorn", "app.main:app", "--reload", "--host", "0.0.0.0", "--port", "8000"],
        cwd=str(BACKEND_DIR),
        env=env
    )
    processes.append(backend_proc)

    # Start Frontend
    print("   ⚡ Starting Vite React Frontend on http://localhost:5173 ...")
    frontend_proc = subprocess.Popen(
        [npm_exe, "run", "dev", "--", "--host"],
        cwd=str(FRONTEND_DIR),
        env=env
    )
    processes.append(frontend_proc)

    print("\n✨ [3/3] Ready!")
    print("=" * 65)
    print("   📍 Frontend Dashboard:   http://localhost:5173")
    print("   📍 Backend API:          http://localhost:8000")
    print("   📍 Interactive API Docs: http://localhost:8000/api/docs")
    print("   📍 Standalone Demo File: file://" + str(ROOT_DIR / "index.html").replace("\\", "/"))
    print("=" * 65)
    print("💡 Press Ctrl+C at any time to stop all servers.\n")

    # Give the dev servers a brief moment to bind then open browser
    time.sleep(1.8)
    try:
        webbrowser.open("http://localhost:5173")
    except Exception:
        pass

    try:
        while True:
            time.sleep(0.5)
            # Check if any process exited unexpectedly
            for p in processes:
                if p.poll() is not None:
                    print(f"⚠️ Process {p.pid} exited with code {p.returncode}.")
                    shutdown()
    except KeyboardInterrupt:
        shutdown()


if __name__ == "__main__":
    main()
