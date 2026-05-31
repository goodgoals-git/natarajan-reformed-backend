from fastapi import FastAPI
from app.routers import processing

app = FastAPI(
    title="NatarajanAI Computational Engine",
    description="Isolated processing layer for semantic cross-chat resolution.",
    version="1.0.0"
)

# Attach your endpoint maps
app.include_router(processing.router)

@app.get("/")
async def root_check():
    return {
        "status": "Operational",
        "engine": "Python Computational Worker Core"
    }