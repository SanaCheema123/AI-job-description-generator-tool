from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq
from dotenv import load_dotenv
import json, os, re, traceback

# ── Load .env ─────────────────────────────────────────────────────────────────
load_dotenv(override=True)

app = FastAPI(title="AIVONEX JD Generator API", version="3.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Groq client ───────────────────────────────────────────────────────────────
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "").strip()

print("\n" + "="*55)
print("  AIVONEX JD Generator — Startup Check")
print("="*55)
print(f"  GROQ_API_KEY found : {'YES ✓' if GROQ_API_KEY else 'NO ✗'}")
if GROQ_API_KEY:
    print(f"  Key preview        : {GROQ_API_KEY[:8]}...{GROQ_API_KEY[-4:]}")
else:
    print("  ✗ Create backend/.env with: GROQ_API_KEY=gsk_xxxx")
print("="*55 + "\n")

try:
    client = Groq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None
except Exception as e:
    print(f"  Groq client error: {e}")
    client = None


# ── Models ────────────────────────────────────────────────────────────────────
class JDRequest(BaseModel):
    job_title:        str
    industry:         str = ""
    experience_level: str = ""
    employment_type:  str = ""
    work_mode:        str = ""
    salary_range:     str = ""
    context:          str = ""
    tone:             str = "professional"

class JDResponse(BaseModel):
    summary:             str
    skills:              dict
    responsibilities:    list
    qualifications:      list
    screening_questions: list
    benefits:            list = []


# ── Helpers ───────────────────────────────────────────────────────────────────
def clean_text(text: str) -> str:
    text = re.sub(r'\*{1,3}(.*?)\*{1,3}', r'\1', text)
    text = re.sub(r'^#{1,6}\s+', '', text, flags=re.MULTILINE)
    text = re.sub(r'^[-_*]{3,}$', '', text, flags=re.MULTILINE)
    for p in [r'^here is.*?:\s*', r'^here\'s.*?:\s*', r'^below is.*?:\s*', r'^sure.*?:\s*']:
        text = re.sub(p, '', text, flags=re.IGNORECASE)
    return text.strip()

def clean_list(items: list) -> list:
    cleaned = []
    for item in items:
        if isinstance(item, str):
            item = clean_text(item)
            item = re.sub(r'^[\-\•\*\>\d+\.]\s*', '', item).strip()
            if item:
                cleaned.append(item)
        else:
            cleaned.append(item)
    return cleaned

def extract_json(raw: str) -> dict:
    raw = raw.replace("```json", "").replace("```", "").strip()
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        pass
    match = re.search(r'\{.*\}', raw, re.DOTALL)
    if match:
        try:
            return json.loads(match.group())
        except:
            pass
    raise ValueError(f"Cannot parse JSON. Raw response starts with: {raw[:200]}")


# ── Routes ────────────────────────────────────────────────────────────────────
@app.get("/")
def root():
    return {"status": "running", "groq_key_set": bool(GROQ_API_KEY)}

@app.get("/health")
def health():
    return {
        "status": "healthy",
        "groq_key_configured": bool(GROQ_API_KEY),
        "key_preview": f"{GROQ_API_KEY[:8]}...{GROQ_API_KEY[-4:]}" if GROQ_API_KEY else "NOT SET"
    }

@app.post("/generate", response_model=JDResponse)
def generate_jd(req: JDRequest):
    if not client:
        raise HTTPException(status_code=500,
            detail="GROQ_API_KEY missing. Add GROQ_API_KEY=gsk_xxxx to backend/.env and restart server.")

    tone_map = {
        "professional": "formal, polished, industry-standard",
        "friendly":     "warm, approachable, conversational yet professional",
        "startup":      "bold, energetic, innovative",
        "formal":       "highly formal, corporate enterprise-level",
    }

    prompt = f"""You are an HR specialist for AIVONEX SMC-PVT LTD, an AI company in Pakistan.
Tone: {tone_map.get(req.tone, 'professional')}
Job Title: {req.job_title}
Industry: {req.industry or 'AI & Technology'}
Experience: {req.experience_level or 'Not specified'}
Type: {req.employment_type or 'Not specified'}
Mode: {req.work_mode or 'Not specified'}
Salary: {req.salary_range or 'Competitive'}
Context: {req.context or 'None'}

Output ONLY this JSON (no text before or after, no markdown):
{{
  "summary": "3-4 sentence role overview mentioning AIVONEX.",
  "skills": {{
    "required": ["Skill 1","Skill 2","Skill 3","Skill 4","Skill 5","Skill 6"],
    "nice_to_have": ["Skill A","Skill B","Skill C","Skill D"]
  }},
  "responsibilities": ["Responsibility 1.","Responsibility 2.","Responsibility 3.","Responsibility 4.","Responsibility 5.","Responsibility 6.","Responsibility 7."],
  "qualifications": ["Qualification 1.","Qualification 2.","Qualification 3.","Qualification 4.","Qualification 5."],
  "screening_questions": [
    {{"q":"Question 1?","why":"Reason 1."}},
    {{"q":"Question 2?","why":"Reason 2."}},
    {{"q":"Question 3?","why":"Reason 3."}},
    {{"q":"Question 4?","why":"Reason 4."}},
    {{"q":"Question 5?","why":"Reason 5."}}
  ],
  "benefits": ["Benefit 1.","Benefit 2.","Benefit 3.","Benefit 4.","Benefit 5."]
}}"""

    try:
        print(f"\n→ Generating JD for: {req.job_title}")
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": "Output ONLY valid JSON. No extra text."},
                {"role": "user",   "content": prompt}
            ],
            temperature=0.5,
            max_tokens=2000,
        )
        raw = completion.choices[0].message.content.strip()
        print(f"→ AI response received ({len(raw)} chars)")

        data = extract_json(raw)
        data["summary"]          = clean_text(data.get("summary", ""))
        data["responsibilities"] = clean_list(data.get("responsibilities", []))
        data["qualifications"]   = clean_list(data.get("qualifications", []))
        data["benefits"]         = clean_list(data.get("benefits", []))
        skills = data.get("skills", {})
        skills["required"]       = clean_list(skills.get("required", []))
        skills["nice_to_have"]   = clean_list(skills.get("nice_to_have", []))
        data["skills"] = skills
        for item in data.get("screening_questions", []):
            if isinstance(item, dict):
                item["q"]   = clean_text(item.get("q", ""))
                item["why"] = clean_text(item.get("why", ""))

        print(f"✓ JD generated successfully for: {req.job_title}")
        return JDResponse(**data)

    except HTTPException:
        raise
    except Exception as e:
        err = str(e)
        print(f"\n✗ ERROR: {err}")
        traceback.print_exc()
        if "401" in err or "invalid_api_key" in err or "Invalid API" in err:
            raise HTTPException(status_code=500,
                detail="Invalid API Key. Visit https://console.groq.com/keys → create new key → paste in backend/.env → restart server.")
        if "rate_limit" in err or "429" in err:
            raise HTTPException(status_code=500,
                detail="Groq rate limit hit. Wait 30 seconds and try again.")
        if "model" in err.lower():
            raise HTTPException(status_code=500,
                detail=f"Model error: {err}. Check your Groq account has access to llama-3.3-70b-versatile.")
        raise HTTPException(status_code=500, detail=f"Error: {err}")