import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import Base, engine
from .routers import auth, scenario, analysis, simulation, alerts, reports, admin

Base.metadata.create_all(bind=engine)

app = FastAPI(title="AquaLoop API", version="1.0.0")

origins = ["*", "http://localhost:3000"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(scenario.router)
app.include_router(analysis.router)
app.include_router(simulation.router)
app.include_router(alerts.router)
app.include_router(reports.router)
app.include_router(admin.router)

@app.get("/")
def health():
    return {"status": "ok", "service": "aqualoop-api"}

if __name__ == "__main__":
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
