import enum
from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Float, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from .database import Base

class UserRole(str, enum.Enum):
    user = "user"
    engineer = "engineer"
    admin = "admin"

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    name = Column(String(255), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    role = Column(String(50), default=UserRole.user.value)
    created_at = Column(DateTime, default=datetime.utcnow)

    scenarios = relationship("Scenario", back_populates="owner")

class Scenario(Base):
    __tablename__ = "scenarios"
    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String(255), nullable=False)
    location = Column(String(255), nullable=False)
    climate_zone = Column(String(100), nullable=False)
    server_load = Column(Float, nullable=False)
    cooling_type = Column(String(100), nullable=False)
    water_source = Column(String(100), nullable=False)
    size_mw = Column(Float, nullable=False)
    peak_hours = Column(String(100), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    owner = relationship("User", back_populates="scenarios")
    analyses = relationship("AnalysisResult", back_populates="scenario", cascade="all, delete")
    simulations = relationship("Simulation", back_populates="scenario", cascade="all, delete")
    alerts = relationship("Alert", back_populates="scenario", cascade="all, delete")

class AnalysisResult(Base):
    __tablename__ = "analysis_results"
    id = Column(Integer, primary_key=True)
    scenario_id = Column(Integer, ForeignKey("scenarios.id"))
    water_consumption = Column(Float)
    freshwater_reduction = Column(Float)
    cooling_efficiency = Column(Float)
    savings_forecast = Column(JSON)
    recommendations = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    scenario = relationship("Scenario", back_populates="analyses")

class Simulation(Base):
    __tablename__ = "simulations"
    id = Column(Integer, primary_key=True)
    scenario_id = Column(Integer, ForeignKey("scenarios.id"))
    parameters = Column(JSON)
    predictions = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)

    scenario = relationship("Scenario", back_populates="simulations")

class Alert(Base):
    __tablename__ = "alerts"
    id = Column(Integer, primary_key=True)
    scenario_id = Column(Integer, ForeignKey("scenarios.id"))
    level = Column(String(50))
    message = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    scenario = relationship("Scenario", back_populates="alerts")

class Report(Base):
    __tablename__ = "reports"
    id = Column(Integer, primary_key=True)
    scenario_id = Column(Integer, ForeignKey("scenarios.id"))
    type = Column(String(100))
    file_path = Column(String(255))
    created_at = Column(DateTime, default=datetime.utcnow)

    scenario = relationship("Scenario")
