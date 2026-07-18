from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Text
from sqlalchemy.orm import relationship
from datetime import datetime

from .database import Base


class User(Base):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, nullable=False)
    email = Column(String, unique=True,index=True,nullable=False)
    password = Column(String, nullable=False)
    role = Column(String, default="member")
    created_at = Column(DateTime, default=datetime.utcnow)
    projects = relationship("Project", back_populates="owner")
    tasks = relationship("Task",foreign_keys="Task.assigned_to",back_populates="assigned_user")
    created_tasks = relationship("Task",foreign_keys="Task.created_by",back_populates="creator")

class Project(Base):

    __tablename__ = "projects"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    description = Column(Text)
    created_by = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime, default=datetime.utcnow)
    owner = relationship("User", back_populates="projects")
    tasks = relationship("Task",back_populates="project",cascade="all, delete")

class ProjectMember(Base):

    __tablename__ = "project_members"
    id = Column(Integer, primary_key=True)
    project_id = Column(Integer,ForeignKey("projects.id"))
    user_id = Column(Integer,ForeignKey("users.id"))
    role = Column(String,default="member")
    project = relationship("Project")
    user = relationship("User")

class Task(Base):

    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    description = Column(Text)
    status = Column(String, default="Pending",nullable=False)
    project_id = Column(Integer, ForeignKey("projects.id"))
    assigned_to = Column(Integer, ForeignKey("users.id"))
    created_by = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime, default=datetime.utcnow)
    project = relationship("Project",back_populates="tasks")
    assigned_user = relationship("User",foreign_keys=[assigned_to],back_populates="tasks")
    creator = relationship("User",foreign_keys=[created_by],back_populates="created_tasks")