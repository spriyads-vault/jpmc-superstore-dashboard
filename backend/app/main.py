import logging
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import router
from app.services.data_processor import _load

logging.basicConfig(level=logging.INFO)

CORS_ORIGIN = os.getenv("CORS_ORIGIN", "http://localhost:5173")

app = FastAPI(title="Superstore Analytics API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[CORS_ORIGIN],
    allow_methods=["GET"],
    allow_headers=["*"],
)

app.include_router(router)


@app.on_event("startup")
def startup():
    _load()


@app.get("/")
def root():
    return {"message": "Superstore Analytics API", "docs": "/docs"}


@app.get("/health")
def health():
    return {"status": "ok"}
