from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app import models, schemas, oauth2

router = APIRouter(
    prefix="/project-members",
    tags=["Project Members"]
)


@router.post("/", response_model=schemas.ProjectMemberResponse)
def add_member(
    member: schemas.ProjectMemberCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(oauth2.get_current_user)
):

    project = db.query(models.Project).filter(
        models.Project.id == member.project_id
    ).first()

    if not project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    if project.created_by != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Only Project Owner can add members"
        )

    user = db.query(models.User).filter(
        models.User.id == member.user_id
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    existing = db.query(models.ProjectMember).filter(
        models.ProjectMember.project_id == member.project_id,
        models.ProjectMember.user_id == member.user_id
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="User already added"
        )

    new_member = models.ProjectMember(
        project_id=member.project_id,
        user_id=member.user_id,
        role=member.role
    )

    db.add(new_member)
    db.commit()
    db.refresh(new_member)

    return new_member


@router.get("/{project_id}")
def get_project_members(
    project_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(oauth2.get_current_user)
):

    members = db.query(models.ProjectMember).filter(
        models.ProjectMember.project_id == project_id
    ).all()

    return members


@router.put("/{member_id}")
def update_member_role(
    member_id: int,
    role: schemas.UpdateMemberRole,
    db: Session = Depends(get_db),
    current_user=Depends(oauth2.get_current_user)
):

    member = db.query(models.ProjectMember).filter(
        models.ProjectMember.id == member_id
    ).first()

    if not member:
        raise HTTPException(
            status_code=404,
            detail="Member not found"
        )

    project = db.query(models.Project).filter(
        models.Project.id == member.project_id
    ).first()

    if project.created_by != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Only Owner can change role"
        )

    member.role = role.role

    db.commit()

    return {
        "message": "Role Updated Successfully"
    }


@router.delete("/{member_id}")
def remove_member(
    member_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(oauth2.get_current_user)
):

    member = db.query(models.ProjectMember).filter(
        models.ProjectMember.id == member_id
    ).first()

    if not member:
        raise HTTPException(
            status_code=404,
            detail="Member not found"
        )

    project = db.query(models.Project).filter(
        models.Project.id == member.project_id
    ).first()

    if project.created_by != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Only Owner can remove members"
        )

    db.delete(member)
    db.commit()

    return {
        "message": "Member Removed"
    }