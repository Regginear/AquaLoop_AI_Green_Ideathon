from datetime import datetime
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, EmailStr
from .models import UserRole

class UserCreate(BaseModel):
    email: EmailStr
    name: str
    password: str
    role: UserRole = UserRole.user

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserOut(BaseModel):
    id: int
    email: EmailStr
    name: str
    role: UserRole
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class ScenarioBase(BaseModel):
    name: str
    location: str
    climate_zone: str
    server_load: float
    cooling_type: str
    water_source: str
    size_mw: float
    peak_hours: str

class ScenarioCreate(ScenarioBase):
    pass

class ScenarioOut(ScenarioBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class AnalysisResultOut(BaseModel):
    id: int
    water_consumption: float
    freshwater_reduction: float
    cooling_efficiency: float
    savings_forecast: Dict[str, Any]
    recommendations: str
    created_at: datetime

    class Config:
        from_attributes = True

class SimulationRun(BaseModel):
    parameters: Dict[str, Any]

class SimulationOut(BaseModel):
    id: int
    parameters: Dict[str, Any]
    predictions: Dict[str, Any]
    created_at: datetime

    class Config:
        from_attributes = True

class AlertOut(BaseModel):
    id: int
    level: str
    message: str
    created_at: datetime

    class Config:
        from_attributes = True

class ReportRequest(BaseModel):
    type: str

class ReportOut(BaseModel):
    id: int
    type: str
    file_path: str
    created_at: datetime

    class Config:
        from_attributes = True

class PasswordReset(BaseModel):
    email: EmailStr
