from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes_co2 import router as co2_router
from app.api.routes_co2 import ws_router
from app.core.config import settings

app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(co2_router)
app.include_router(ws_router)


@app.get("/")
def root() -> dict[str, str]:
    return {"name": settings.app_name, "scope": "simulation-training"}


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}

