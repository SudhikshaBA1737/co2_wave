# CO2 Monitor (Phase 1)

This workspace contains a backend (FastAPI) that generates capnography / CO2 waveforms and a frontend (React + Vite) that renders backend-generated samples using Smoothie Charts.

Quick start (dev):

Backend (recommended Python 3.12):

```bash
python -m venv .venv
source .venv/bin/activate  # or .venv\Scripts\Activate.ps1 on Windows
pip install -r backend/requirements.txt
uvicorn backend.app.main:app --reload --port 8000
```

Frontend:

```bash
cd frontend
npm ci
npm run dev
```

Tests and CI:

Backend tests: run `pytest` in `backend`.
Frontend tests: run `npm test` in `frontend` (uses Vitest).
CI file: `.github/workflows/ci.yml` runs backend pytest and frontend tests/build.

Notes:

The generator models a capnography breath cycle with inspiratory baseline, expiratory upstroke, alveolar plateau, ETCO2 peak, and inspiratory downstroke.
If you need environment parity with a strict Python 3.12 runtime, install and use `python@3.12`.

## Healthcare Simulation Monitor

Simulation training project (non-diagnostic) for a professional-style monitor.

## Implemented Modules

Implemented:

- Folder structure
- Backend Python dependencies in `requirements.txt`
- FastAPI setup
- React + TypeScript + Vite + Tailwind setup
- CO2 mathematical waveform engine
- Waveform repetition engine (continuous 5-second waveform)
- CO2 REST API and WebSocket streaming
- Instructor dashboard (ETCO2 / RR / baseline / waveform shape + update)
- Patient monitor chart with real-time updates

Current scope remains simulation training only.

## Folder Structure

```text
co2/
├─ backend/
│  ├─ requirements.txt
│  └─ app/
│     ├─ main.py
│     ├─ api/
│     │  └─ routes_co2.py
│     ├─ core/
│     │  └─ config.py
│     ├─ generator/
│     │  └─ co2_generator.py
│     ├─ models/
│     │  └─ co2_waveform.py
│     ├─ schemas/
│     │  └─ co2.py
│     └─ services/
│        └─ co2_service.py
└─ frontend/
   ├─ package.json
   ├─ index.html
   ├─ vite.config.ts
   ├─ tsconfig.json
   ├─ tailwind.config.ts
   ├─ postcss.config.js
   └─ src/
      ├─ main.tsx
      ├─ App.tsx
      ├─ charts/
      │  └─ renderCo2Smoothie.ts
      ├─ components/
      │  ├─ controls/
      │  │  └─ InstructorPanel.tsx
      │  └─ monitor/
      │     ├─ Co2Chart.tsx
      │     └─ PatientMonitor.tsx
      ├─ hooks/
      │  └─ useCo2Stream.ts
      ├─ pages/
      │  └─ Co2MonitorPage.tsx
      ├─ services/
      │  ├─ apiClient.ts
      │  └─ wsClient.ts
      ├─ styles/
      │  └─ tailwind.css
      └─ types/
         └─ co2.ts
```

## Backend Setup (FastAPI)

Create and activate a Python 3.12 virtual environment.

Install dependencies:

```bash
cd backend
pip install -r requirements.txt
```

Run API server:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Verify endpoints:

```text
GET /
GET /health
POST /api/co2/update
GET /api/co2/waveform
GET /api/co2/state
WS /ws/co2
```

## Mathematical Model

CO2 waveform implemented in backend generator:

```text
Phase I: inspiratory baseline
Phase II: expiratory upstroke
Phase III: alveolar plateau rising toward ETCO2
Phase 0: inspiratory downstroke back to baseline
```

One breath cycle is generated first, then repeated by respiratory period:

```text
Respiratory Period = 60 / RR
```

The API returns approximately 5 seconds of CO2 samples at configured sampling frequency.

## Frontend Setup (React)

Install dependencies:

```bash
cd frontend
npm install
```

Run dev server:

```bash
npm run dev
```

Open Vite URL from terminal, typically `http://localhost:5173`.

## Technology Stack

Backend: Python 3.12, FastAPI, Uvicorn, NumPy, Pydantic
Frontend: React, TypeScript, Vite, TailwindCSS, Smoothie Charts
Rendering target: HTML5 Canvas / Smoothie Charts
Communication target: REST + WebSocket

## Runtime Flow

Instructor updates ETCO2, RR, baseline, and waveform shape on dashboard.
Frontend sends `POST /api/co2/update`.
FastAPI validates request and updates patient state.
Backend generates ~5 seconds of CO2 samples.
Backend broadcasts update on `WS /ws/co2`.
React monitor receives data and chart updates immediately.
