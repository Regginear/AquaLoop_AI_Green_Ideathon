import os
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from fpdf import FPDF
from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/reports", tags=["reports"])

REPORT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "data", "reports"))
os.makedirs(REPORT_DIR, exist_ok=True)

class ReportPDF(FPDF):
    def header(self):
        self.set_font('Arial', 'B', 14)
        self.cell(0, 10, 'AquaLoop Sustainability Report', ln=1, align='C')
        self.ln(5)

@router.post("/{scenario_id}")
def generate_report(scenario_id: int, payload: schemas.ReportRequest, db: Session = Depends(get_db), user: models.User = Depends(auth.get_current_user)):
    scenario = db.query(models.Scenario).filter(models.Scenario.id == scenario_id, models.Scenario.owner_id == user.id).first()
    if not scenario:
        raise HTTPException(status_code=404, detail="Scenario not found")
    latest = db.query(models.AnalysisResult).filter(models.AnalysisResult.scenario_id == scenario_id).order_by(models.AnalysisResult.created_at.desc()).first()
    if not latest:
        raise HTTPException(status_code=400, detail="Run analysis before generating reports")

    pdf = ReportPDF()
    pdf.add_page()
    pdf.set_font('Arial', '', 12)
    pdf.cell(0, 10, f"Scenario: {scenario.name}", ln=1)
    pdf.cell(0, 10, f"Location: {scenario.location} | Climate: {scenario.climate_zone}", ln=1)
    pdf.cell(0, 10, f"Cooling: {scenario.cooling_type} | Water: {scenario.water_source}", ln=1)
    pdf.cell(0, 10, f"Water consumption: {latest.water_consumption} m3", ln=1)
    pdf.cell(0, 10, f"Freshwater reduction: {latest.freshwater_reduction}%", ln=1)
    pdf.multi_cell(0, 10, f"Recommendations: {latest.recommendations}")

    filename = f"report_{scenario.id}_{payload.type}.pdf"
    path = os.path.join(REPORT_DIR, filename)
    pdf.output(path)

    report = models.Report(scenario_id=scenario.id, type=payload.type, file_path=path)
    db.add(report)
    db.commit()
    db.refresh(report)
    return {"report_id": report.id, "file_path": path}

@router.get("/download/{report_id}")
def download_report(report_id: int, db: Session = Depends(get_db), user: models.User = Depends(auth.get_current_user)):
    report = db.query(models.Report).join(models.Scenario).filter(models.Report.id == report_id, models.Scenario.owner_id == user.id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    if not os.path.exists(report.file_path):
        raise HTTPException(status_code=404, detail="File missing; regenerate report")
    return FileResponse(report.file_path, media_type='application/pdf', filename=os.path.basename(report.file_path))
