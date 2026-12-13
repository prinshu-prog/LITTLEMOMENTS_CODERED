# LittleMoments

**A quiet check-in for new mothers.**

LittleMoments is a maternal mental-health screening and support prototype. It combines a mother-facing mobile experience with a care-team workflow intended to connect concerns with human follow-up.

The project is being developed for the CODERED hackathon. This repository is a fork of [dab1704/LITTLEMOMENTS_CODERED](https://github.com/dab1704/LITTLEMOMENTS_CODERED); work on different branches may be at different stages.

> **Prototype only:** LittleMoments provides screening support, not a diagnosis or a replacement for qualified healthcare professionals. It is not clinically validated or ready for real patient use. Use synthetic information and recordings when demonstrating or testing it.

## The idea

A mother can record experiences through a journal and check-ins. The backend applies existing safety rules and supports a staff queue and follow-up workflow. The design goal is to connect an identified concern with human review, intervention, and follow-up.

The repository includes:

- A React Native and Expo frontend with mother-facing and staff-facing screens.
- A FastAPI backend with enrollment, journal, screening, voice-processing, staff authentication, and alert workflow modules.
- An English Edinburgh Postnatal Depression Scale (EPDS) form and a clearly labelled draft Kannada form.
- Tests and synthetic demo data.

Features and integration status vary by branch. A feature's presence in source code does not establish clinical accuracy, production readiness, or end-to-end functionality.

## Technology

| Area | Technology |
| --- | --- |
| Mobile and web frontend | React Native, Expo, Expo Router |
| Backend | Python, FastAPI, SQLAlchemy |
| Local database | SQLite |
| Audio processing | NumPy, Praat-Parselmouth, FFmpeg |
| Testing | pytest |

## Repository layout

    backend/       FastAPI application, safety rules, screening and voice modules
    frontend/      Expo application
    tests/         Automated tests
    docs/          Project and architecture documents
    requirements.txt  Python dependencies

## Run the backend locally

From the repository root in Windows PowerShell:

    python -m venv .venv
    .\.venv\Scripts\Activate.ps1
    pip install -r requirements.txt
    $env:MINDMOM_DEMO = "1"
    python -m backend.seed_demo
    python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000

The seed command creates fictional demo records and prints demo credentials and tokens. Use a dedicated demo database; don't share the output or use real patient information. Demo mode is for controlled testing only.

With the server running, visit http://127.0.0.1:8000/health. A successful response is {"status":"ok"}. FFmpeg must be installed and available on PATH for audio conversion.

## Run the frontend

In a second terminal, from the repository root:

    cd frontend
    npm ci
    npx expo start

Follow Expo's prompts to open a compatible client or the web version. For a phone to reach the backend on a private Wi-Fi network, the server must listen on a reachable interface and the frontend API address must match the laptop's address. Check frontend/config.js on the branch you're using: the main-branch configuration contains a local network address, so it is not a public deployment URL.

Some referenced introductory media may be unavailable in a fresh checkout. Check the assets and coordinate replacements with the frontend owner if a build reports missing files. See [frontend/README.md](frontend/README.md) for frontend notes, while checking the current code for branch-specific behavior.

## Test

From the repository root, with the Python environment activated:

    python -m pytest

Some audio-related tests require FFmpeg. Results depend on the local environment and branch; a passing suite does not constitute clinical validation.

## Privacy and safety

- Use synthetic demo data; do not commit real health information, audio, local databases, model files, or secrets.
- AI-assisted or voice-derived observations must not be presented as a diagnosis.
- The safety gate and clinical escalation policies require human oversight and owner review.
- The local SQLite and development CORS settings are not a production healthcare deployment.

## Project status

This is an actively developed prototype. Features such as offline speech-to-text, web deployment improvements, and onboarding may be experimental or live on separate branches. Consult the relevant branch and team handoff before relying on them.
