# PV-Guard

## Edge AI Enabled Fault Detection in Solar PV Systems

PV-Guard is a machine learning based system designed to detect faults in solar photovoltaic (PV) systems using electrical and environmental parameters.

The system uses a Random Forest machine learning model and provides predictions through a FastAPI REST API.

## Features

- Solar PV fault detection
- Random Forest machine learning model
- FastAPI REST API
- JSON prediction endpoint
- Confidence score
- Class probability output
- Web-based prediction interface

## Input Parameters

The model uses the following five parameters:

- current_A
- voltage_V
- power_W
- irradiance
- panel_temp_C

## Fault Classes

The model predicts one of the following classes:

- normal
- degradation
- open_circuit
- partial_shading
- short_circuit

## Project Structure

```text
PV-Guard/
├── README.md
├── app.py
├── index.html
├── requirements.txt
└── model/
    ├── feature_names.joblib
    ├── label_encoder.joblib
    └── pv_guard_rf_model.joblib
