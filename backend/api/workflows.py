from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from core.db import get_db
from models.workflow import Workflow

router = APIRouter(prefix="/workflows", tags=["workflows"])

@router.post("/")
async def create_workflow(name: str, definition: dict, db: Session = Depends(get_db)):
    workflow = Workflow(name=name, definition=definition)
    db.add(workflow)
    db.commit()
    db.refresh(workflow)
    return workflow

@router.get("/{workflow_id}")
async def get_workflow(workflow_id: int, db: Session = Depends(get_db)):
    return db.query(Workflow).filter(Workflow.id == workflow_id).first()
