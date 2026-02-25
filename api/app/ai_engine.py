from typing import Dict, Any

COOLING_EFFICIENCY = {
    "evaporative cooling": 0.72,
    "closed-loop cooling": 0.84,
    "immersion cooling": 0.9,
}

WATER_SOURCE_FACTOR = {
    "freshwater": 1.0,
    "recycled water": 0.55,
    "rainwater harvesting": 0.35,
}

def predict_water_usage(inputs: Dict[str, Any]) -> Dict[str, Any]:
    load = inputs.get("server_load", 0)
    size = inputs.get("size_mw", 1)
    climate_factor = 1.15 if inputs.get("climate_zone", "temperate").lower() in ["arid", "hot"] else 1.0
    cooling_eff = COOLING_EFFICIENCY.get(inputs.get("cooling_type", "evaporative cooling"), 0.7)
    source_factor = WATER_SOURCE_FACTOR.get(inputs.get("water_source", "freshwater"), 1)

    baseline = load * size * climate_factor * (1.2 - cooling_eff)
    adjusted = baseline * source_factor

    savings = max(0, baseline - adjusted)
    reduction_pct = (savings / baseline * 100) if baseline else 0

    return {
        "water_consumption": round(adjusted, 2),
        "baseline": round(baseline, 2),
        "freshwater_reduction": round(reduction_pct, 2),
        "cooling_efficiency": round(cooling_eff * 100, 2),
        "savings_forecast": {
            "quarter": round(savings * 90, 2),
            "year": round(savings * 365, 2),
        },
        "recommendations": _build_recommendations(inputs, reduction_pct, cooling_eff),
    }

def _build_recommendations(inputs: Dict[str, Any], reduction_pct: float, cooling_eff: float) -> str:
    recs = []
    if reduction_pct < 60:
        recs.append("Switch to recycled or rainwater sources to target 60% freshwater reduction.")
    if cooling_eff < 85:
        recs.append("Evaluate closed-loop or immersion cooling to lift efficiency above 85%.")
    if inputs.get("peak_hours"):
        recs.append("Schedule AI workloads to cooler night hours to flatten thermal peaks.")
    if not recs:
        recs.append("Scenario meets AquaLoop sustainability targets; monitor for anomalies.")
    return " ".join(recs)

def run_simulation(parameters: Dict[str, Any]) -> Dict[str, Any]:
    # Simple what-if adjustments applied to prediction
    base = predict_water_usage(parameters)
    temperature_rise = float(parameters.get("delta_temp", 0))
    workload_increase = float(parameters.get("delta_workload", 0))

    factor = 1 + (temperature_rise * 0.02) + (workload_increase * 0.01)
    base["water_consumption"] = round(base["water_consumption"] * factor, 2)
    base["freshwater_reduction"] = max(0, round(base["freshwater_reduction"] - temperature_rise * 0.5, 2))
    base["cooling_efficiency"] = max(0, round(base["cooling_efficiency"] - workload_increase * 0.3, 2))
    base["savings_forecast"]["quarter"] = round(base["savings_forecast"]["quarter"] * factor, 2)
    base["savings_forecast"]["year"] = round(base["savings_forecast"]["year"] * factor, 2)
    base["scenario_note"] = "Adjusted for what-if parameters"
    return base

def detect_alerts(result: Dict[str, Any]) -> Dict[str, str]:
    alerts = []
    if result.get("water_consumption", 0) > result.get("baseline", 0) * 0.9:
        alerts.append(("high", "Water consumption approaching baseline; optimize cooling."))
    if result.get("freshwater_reduction", 0) < 50:
        alerts.append(("medium", "Freshwater reduction below 50% target."))
    if result.get("cooling_efficiency", 0) < 70:
        alerts.append(("medium", "Cooling efficiency degraded; inspect loops."))
    return alerts
