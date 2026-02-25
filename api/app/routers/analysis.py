from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from .. import models, schemas, auth
from ..database import get_db
from ..ai_engine import predict_water_usage, detect_alerts

router = APIRouter(prefix="/analysis", tags=["analysis"])

@router.post("/{scenario_id}", response_model=schemas.AnalysisResultOut)
def run_analysis(scenario_id: int, db: Session = Depends(get_db), user: models.User = Depends(auth.get_current_user)):
    scenario = db.query(models.Scenario).filter(models.Scenario.id == scenario_id, models.Scenario.owner_id == user.id).first()
    if not scenario:
        raise HTTPException(status_code=404, detail="Scenario not found")

    inputs = {
        "server_load": scenario.server_load,
        "size_mw": scenario.size_mw,
        "climate_zone": scenario.climate_zone,
        "cooling_type": scenario.cooling_type,
        "water_source": scenario.water_source,
        "peak_hours": scenario.peak_hours,
    }
    result = predict_water_usage(inputs)
    analysis = models.AnalysisResult(
        scenario_id=scenario.id,
        water_consumption=result["water_consumption"],
        freshwater_reduction=result["freshwater_reduction"],
        cooling_efficiency=result["cooling_efficiency"],
        savings_forecast=result["savings_forecast"],
        recommendations=result["recommendations"],
    )
    db.add(analysis)
    db.commit()
    db.refresh(analysis)

    alerts = detect_alerts(result)
    for level, message in alerts:
        db.add(models.Alert(scenario_id=scenario.id, level=level, message=message))
    db.commit()

    return analysis

@router.get("/{scenario_id}", response_model=List[schemas.AnalysisResultOut])
def list_results(scenario_id: int, db: Session = Depends(get_db), user: models.User = Depends(auth.get_current_user)):
    scenario = db.query(models.Scenario).filter(models.Scenario.id == scenario_id, models.Scenario.owner_id == user.id).first()
    if not scenario:
        raise HTTPException(status_code=404, detail="Scenario not found")
    return db.query(models.AnalysisResult).filter(models.AnalysisResult.scenario_id == scenario_id).order_by(models.AnalysisResult.created_at.desc()).all()
