from fastapi import FastAPI

from app.database import Base, engine
from app import models
from fastapi.middleware.cors import CORSMiddleware

from app.routers.authentication import router as auth_router
from app.routers.users import router as users_router
from app.routers.projects import router as projects_router
from app.routers.project_members import router as members_router
from app.routers.tasks import router as tasks_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Project Management API",
    version="1.0.0",
    description="FastAPI Project Management System with RBAC"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(users_router)
app.include_router(projects_router)
app.include_router(members_router)
app.include_router(tasks_router)


@app.get("/")
def root():
    return {
        "message": "Welcome to Project Management API",
        "status": "Running"
    }


@app.get("/health")
def health():
    return {
        "status": "Healthy",
        "database": "Connected"
    }