from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/scenarios", tags=["scenarios"])

@router.post("/", response_model=schemas.ScenarioOut)
def create_scenario(payload: schemas.ScenarioCreate, db: Session = Depends(get_db), user: models.User = Depends(auth.get_current_user)):
    scenario = models.Scenario(owner_id=user.id, **payload.dict())
    db.add(scenario)
    db.commit()
    db.refresh(scenario)
    return scenario

@router.get("/", response_model=List[schemas.ScenarioOut])
def list_scenarios(db: Session = Depends(get_db), user: models.User = Depends(auth.get_current_user)):
    return db.query(models.Scenario).filter(models.Scenario.owner_id == user.id).order_by(models.Scenario.created_at.desc()).all()

@router.get("/{scenario_id}", response_model=schemas.ScenarioOut)
def get_scenario(scenario_id: int, db: Session = Depends(get_db), user: models.User = Depends(auth.get_current_user)):
    scenario = db.query(models.Scenario).filter(models.Scenario.id == scenario_id, models.Scenario.owner_id == user.id).first()
    if not scenario:
        raise HTTPException(status_code=404, detail="Scenario not found")
    return scenario
