from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app import models, schemas, oauth2

router = APIRouter(
    prefix="/tasks",
    tags=["Tasks"]
)

@router.post("/", response_model=schemas.TaskResponse)
def create_task(
    task: schemas.TaskCreate,
    db: Session = Depends(get_db),
    current_user=Depends(oauth2.get_current_user)
):

    project = db.query(models.Project).filter(
        models.Project.id == task.project_id
    ).first()

    if not project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    member = db.query(models.ProjectMember).filter(
        models.ProjectMember.project_id == task.project_id,
        models.ProjectMember.user_id == current_user.id
    ).first()

    if not member and project.created_by != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Not a project member"
        )

    new_task = models.Task(
    title=task.title,
    description=task.description,
    status="Pending",
    project_id=task.project_id,
    assigned_to=task.assigned_to,
    created_by=current_user.id
    )

    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    return new_task


@router.get("/")
def get_tasks(
    db: Session = Depends(get_db),
    current_user=Depends(oauth2.get_current_user)
):

    tasks = db.query(models.Task).all()

    return tasks


@router.get("/{task_id}")
def get_task(
    task_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(oauth2.get_current_user)
):

    task = db.query(models.Task).filter(
        models.Task.id == task_id
    ).first()

    if not task:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    return task


@router.put("/{task_id}")
def update_task(
    task_id: int,
    updated: schemas.TaskUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(oauth2.get_current_user)
):

    task = db.query(models.Task).filter(
        models.Task.id == task_id
    ).first()

    if not task:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    if task.created_by != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Only creator can update task"
        )

    task.title = updated.title
    task.description = updated.description
    task.status = updated.status
    task.assigned_to = updated.assigned_to

    db.commit()
    db.refresh(task)
    return task


@router.delete("/{task_id}")
def delete_task(
    task_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(oauth2.get_current_user)
):

    task = db.query(models.Task).filter(
        models.Task.id == task_id
    ).first()

    if not task:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    if task.created_by != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Only creator can delete task"
        )

    db.delete(task)
    db.commit()

    return {
        "message": "Task Deleted"
    }