from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from .. import models, schemas, auth
from ..database import get_db
from ..ai_engine import run_simulation

router = APIRouter(prefix="/simulation", tags=["simulation"])

@router.post("/{scenario_id}", response_model=schemas.SimulationOut)
def simulate(scenario_id: int, payload: schemas.SimulationRun, db: Session = Depends(get_db), user: models.User = Depends(auth.get_current_user)):
    scenario = db.query(models.Scenario).filter(models.Scenario.id == scenario_id, models.Scenario.owner_id == user.id).first()
    if not scenario:
        raise HTTPException(status_code=404, detail="Scenario not found")

    parameters = {
        "server_load": scenario.server_load,
        "size_mw": scenario.size_mw,
        "climate_zone": scenario.climate_zone,
        "cooling_type": scenario.cooling_type,
        "water_source": scenario.water_source,
        **payload.parameters,
    }

    predictions = run_simulation(parameters)
    sim = models.Simulation(scenario_id=scenario.id, parameters=payload.parameters, predictions=predictions)
    db.add(sim)
    db.commit()
    db.refresh(sim)
    return sim

@router.get("/{scenario_id}", response_model=List[schemas.SimulationOut])
def list_simulations(scenario_id: int, db: Session = Depends(get_db), user: models.User = Depends(auth.get_current_user)):
    scenario = db.query(models.Scenario).filter(models.Scenario.id == scenario_id, models.Scenario.owner_id == user.id).first()
    if not scenario:
        raise HTTPException(status_code=404, detail="Scenario not found")
    return db.query(models.Simulation).filter(models.Simulation.scenario_id == scenario_id).order_by(models.Simulation.created_at.desc()).all()
