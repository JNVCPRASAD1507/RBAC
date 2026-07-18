from sqlalchemy.orm import Session

from . import models
from .utils import hash_password

def create_user(db: Session, user):

    db_user = models.User(
        full_name=user.full_name,
        email=user.email,
        password=hash_password(user.password),
        role=user.role
    )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    return db_user


def get_user_by_email(
    db: Session,
    email: str
):
    return db.query(models.User).filter(
        models.User.email == email
    ).first()

def create_project(
    db: Session,
    project,
    user_id: int
):

    db_project = models.Project(
        name=project.name,
        description=project.description,
        created_by=user_id
    )

    db.add(db_project)

    db.commit()

    db.refresh(db_project)

    return db_project


def get_projects(db: Session):

    return db.query(models.Project).all()

def create_task(
    db: Session,
    task,
    project_id: int,
    user_id: int
):

    db_task = models.Task(
    title=task.title,
    description=task.description,
    assigned_to=task.assigned_to,
    project_id=project_id,
    created_by=user_id
    )

    db.add(db_task)

    db.commit()

    db.refresh(db_task)

    return db_task


def get_tasks(
    db: Session,
    project_id: int
):

    return db.query(models.Task).filter(
        models.Task.project_id == project_id
    ).all()