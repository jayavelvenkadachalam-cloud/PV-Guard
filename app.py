import os
import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Dict

app = FastAPI(
    title="PV-Guard ML Backend",
    description="API for Photovoltaic fault classification",
    version="1.0.0"
)

# Configure CORS for any browser client integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Using relative path mapping for independent local runtimes
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, 'model', 'pv_guard_rf_model.joblib')
LE_PATH = os.path.join(BASE_DIR, 'model', 'label_encoder.joblib')
FEATURES_PATH = os.path.join(BASE_DIR, 'model', 'feature_names.joblib')

try:
    model = joblib.load(MODEL_PATH)
    le = joblib.load(LE_PATH)
    feature_names = joblib.load(FEATURES_PATH)
except Exception as e:
    raise RuntimeError(f"Failed to load model artifacts. Details: {str(e)}")

class PVInput(BaseModel):
    current_A: float = Field(..., description="Current in Amperes")
    voltage_V: float = Field(..., description="Voltage in Volts")
    power_W: float = Field(..., description="Power in Watts")
    irradiance: float = Field(..., description="Irradiance in W/m2")
    panel_temp_C: float = Field(..., description="Panel temperature in Celsius")

class PredictionResponse(BaseModel):
    prediction: str
    confidence: float
    probabilities: Dict[str, float]

@app.get("/")
def read_root():
    return {
        "project": "PV-Guard",
        "status": "API is running"
    }

@app.post("/predict", response_model=PredictionResponse)
def predict_fault(payload: PVInput):
    try:
        input_data = pd.DataFrame([[
            payload.current_A,
            payload.voltage_V,
            payload.power_W,
            payload.irradiance,
            payload.panel_temp_C
        ]], columns=feature_names)

        pred_idx = int(model.predict(input_data)[0])
        prob_array = model.predict_proba(input_data)[0]

        predicted_label = str(le.inverse_transform([pred_idx])[0])
        confidence_val = float(prob_array[pred_idx])

        probabilities_map = {
            str(le.inverse_transform([i])[0]): float(prob_array[i])
            for i in range(len(prob_array))
        }

        return PredictionResponse(
            prediction=predicted_label,
            confidence=confidence_val,
            probabilities=probabilities_map
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")
