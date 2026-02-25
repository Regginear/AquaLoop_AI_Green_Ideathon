from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from .. import models, auth, schemas
from ..database import get_db

router = APIRouter(prefix="/admin", tags=["admin"])

@router.get("/users", response_model=List[schemas.UserOut])
def list_users(db: Session = Depends(get_db), user: models.User = Depends(auth.require_role(models.UserRole.admin))):
    return db.query(models.User).order_by(models.User.created_at.desc()).all()

@router.get("/simulations")
def monitor_simulations(db: Session = Depends(get_db), user: models.User = Depends(auth.require_role(models.UserRole.admin))):
    sims = db.query(models.Simulation).order_by(models.Simulation.created_at.desc()).limit(100).all()
    return sims
