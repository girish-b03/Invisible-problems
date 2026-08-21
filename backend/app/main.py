"""
Invisible Problems — AI-Powered Accessibility Auditor
Main FastAPI Application Entry Point.
"""

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import time

from app.api.analysis import router as analysis_router
from app.api.demo_samples import router as demo_router
from app.api.verification import router as verification_router
from app.api.map_issues import router as map_router
from app.api.stats import router as stats_router

app = FastAPI(
    title="Invisible Problems API",
    description="AI-Powered Observable Accessibility Barrier Auditor API",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc"
)

# Configure CORS for local development and production frontends
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Custom security header middleware
@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["X-Process-Time-Sec"] = f"{process_time:.4f}"
    return response

# Include all API Routers
app.include_router(analysis_router)
app.include_router(demo_router)
app.include_router(verification_router)
app.include_router(map_router)
app.include_router(stats_router)


@app.get("/")
async def root():
    return {
        "service": "Invisible Problems — AI-Powered Accessibility Auditor",
        "version": "1.0.0",
        "status": "operational",
        "philosophy": "DETECT -> EXPLAIN -> VERIFY -> MAP -> IMPROVE",
        "disclaimer": "Identifies observable potential barriers only. Does not certify legal accessibility compliance."
    }


@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "time": time.time(),
        "privacy_shield": "active",
        "scoring_engine": "deterministic_v1"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
