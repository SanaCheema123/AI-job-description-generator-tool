# AIVONEX AI Job Description Generator
<img width="1600" height="761" alt="WhatsApp Image 2026-05-20 at 1 54 50 PM" src="https://github.com/user-attachments/assets/feab566d-0dc3-4e3a-87f0-64858ab9f23a" />
<img width="1600" height="730" alt="WhatsApp Image 2026-05-20 at 1 55 37 PM" src="https://github.com/user-attachments/assets/088c678a-7cf6-4629-8b48-a217553a4428" />
<img width="1600" height="734" alt="WhatsApp Image 2026-05-20 at 1 56 53 PM" src="https://github.com/user-attachments/assets/557c7fc5-c3d3-464a-8736-6fa554fc2177" />

<img width="1600" height="761" alt="WhatsApp Image 2026-05-20 at 1 57 44 PM" src="https://github.com/user-attachments/assets/61a764e1-164c-4744-8e56-3fb84c351341" />




> Full-stack AI-powered Job Description Generator built by **AIVONEX SMC-PVT LTD**  
> Frontend: React + Vite | Backend: FastAPI + Groq (llama-3.3-70b-versatile)

---

## Project Structure

```
aivonex-jd-generator/
├── frontend/                  # React + Vite app
│   ├── src/
│   │   ├── assets/            # AIVONEX logo
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── GeneratorForm.jsx
│   │   │   ├── ResultsPanel.jsx
│   │   │   └── BackgroundGrid.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/                   # FastAPI + Groq
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
│
├── start.sh                   # One-command startup
└── README.md
```

---

## Quick Start

### Step 1 — Get your Groq API Key

1. Go to [https://console.groq.com](https://console.groq.com)
2. Sign up / log in → API Keys → Create new key
3. Copy the key

---

### Step 2 — Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set your Groq API Key
cp .env.example .env
# Open .env and replace: GROQ_API_KEY=your_actual_key_here

# Run the backend
uvicorn main:app --reload --port 8000
```

Backend runs at: **http://localhost:8000**  
API docs at: **http://localhost:8000/docs**

---

### Step 3 — Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

### Step 4 — Open the App

Visit: **http://localhost:5173**

---

## Features

| Feature | Description |
|--------|-------------|
| 📋 Role Overview | Compelling 3–4 sentence job summary |
| 🛠 Skills | Required + nice-to-have skill breakdown |
| ✅ Responsibilities | 8 detailed responsibility bullet points |
| 🎓 Qualifications | Education, certification, and experience requirements |
| ❓ Screening Questions | 5 smart interview questions with rationale |
| 🎁 Benefits | Company perks and benefit highlights |
| 🎨 Tone Selector | Professional / Friendly / Startup / Formal |
| 📤 Export | Download full JD as .txt file |
| 📋 Copy | Copy each section individually |

---

## Environment Variables

```env
# backend/.env
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxx
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 6, Lucide React |
| Backend | FastAPI, Uvicorn |
| AI Engine | Groq API — llama-3.3-70b-versatile |
| Styling | Pure CSS with CSS Variables (dark theme) |
| Typography | Syne (display) + DM Sans (body) |

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/health` | Status |
| POST | `/generate` | Generate job description |
| GET | `/docs` | Swagger UI |

### POST /generate — Request Body

```json
{
  "job_title": "Senior Machine Learning Engineer",
  "industry": "AI & Technology",
  "experience_level": "Senior (5–8 yrs)",
  "employment_type": "Full-time",
  "work_mode": "Remote",
  "salary_range": "$120k–$160k",
  "context": "FastAPI experience required, NLP background preferred",
  "tone": "startup"
}
```

---

© 2025 AIVONEX SMC-PVT LTD — All rights reserved
