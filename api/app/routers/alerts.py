from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/alerts", tags=["alerts"])

@router.get("/{scenario_id}", response_model=List[schemas.AlertOut])
def list_alerts(scenario_id: int, db: Session = Depends(get_db), user: models.User = Depends(auth.get_current_user)):
    scenario = db.query(models.Scenario).filter(models.Scenario.id == scenario_id, models.Scenario.owner_id == user.id).first()
    if not scenario:
        raise HTTPException(status_code=404, detail="Scenario not found")
    return db.query(models.Alert).filter(models.Alert.scenario_id == scenario_id).order_by(models.Alert.created_at.desc()).all()
