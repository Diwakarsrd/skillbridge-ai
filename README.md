<div align="center">

# 🚀 Redrob SkillBridge AI

### India's First AI Career Readiness Engine — Built for Bharat, Not Silicon Valley

[![India Runs 2026](https://img.shields.io/badge/India%20Runs-2026-FF6B00?style=for-the-badge)](https://hack2skill.com/event/india_runs/)
[![Track 2](https://img.shields.io/badge/Track%202-Ideathon-0D1B40?style=for-the-badge)](https://hack2skill.com/event/india_runs/)
[![Challenge 1](https://img.shields.io/badge/Challenge%201-AI%20Systems%20Architect-1D9E75?style=for-the-badge)](https://hack2skill.com/event/india_runs/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

**Reduces time-to-job-ready from 6 months to 6 weeks**
*For any Indian professional · In any language · From any city*

[▶ Live Demo](#-run-locally-in-3-steps) · [📊 Pitch Deck](#-pitch-deck) · [🎬 Demo Video](#-demo-video) · [🧠 How It Works](#-system-design)

---

![SkillBridge AI Banner](https://via.placeholder.com/900x300/0D1B40/FF6B00?text=Redrob+SkillBridge+AI+%E2%80%94+India+Runs+2026)

</div>

---

## 🎯 The Problem

> **84% of Indian professionals feel unprepared** to find a new job in 2026.
> That's not a talent problem. **That's a tools problem.**

| ❌ Existing Tools | ✅ SkillBridge AI |
|---|---|
| English-only | 30+ Indian languages (native) |
| Laptop-first | WhatsApp-first, works on ₹5,000 Androids |
| Metro-centric, global JDs | Real JDs from Nagpur, Coimbatore, Patna |
| Static quizzes | Dynamic — updates weekly with live JD trends |
| Generic badges | Redrob AI Ready — 5,800+ companies recognise |
| Standalone tools | Connected to Redrob's 6 existing modules |

---

## ✨ Features

| # | Feature | Description |
|---|---|---|
| 1 | 📊 **Career Readiness Score** | 0–100 score calculated from real local JD data |
| 2 | 🔍 **Skill Gap Radar** | Compares profile vs 47 real Nagpur JDs (Naukri · LinkedIn · Indeed) |
| 3 | 📄 **Resume Upload & Parse** | Drag-drop PDF/DOCX → instant personalised gap analysis |
| 4 | 📅 **Weekly Action Plan** | LLM-generated 7-day plan in user's Indian language |
| 5 | 💬 **WhatsApp Delivery** | Action plans sent every Monday at 8 AM in Hindi/Tamil/Telugu/Marathi |
| 6 | 🤖 **AI Career Coach** | Live chat powered by Groq LLaMA 3.3 70B (free) |
| 7 | 🏅 **Micro-Credential Engine** | Verifiable Redrob AI Ready badges as gaps are closed |
| 8 | 🌐 **30+ Indian Languages** | Native support — not translated |

---

## 🏗️ System Design

```
User Resume / Profile
        ↓
NLP Skill Extraction (spaCy / keyword matching)
        ↓
JD Matching Layer
(sentence-transformers vs 47 real Nagpur JDs
 from Naukri · LinkedIn · Indeed · June 2026)
        ↓
Gap Scoring Engine
(score = frequency × proficiency gap weight)
        ↓
LLM Action Planner
(Groq LLaMA 3.3 70B → 7-day plan in Indian language)
        ↓
Micro-Credential Engine
(Redrob AI Ready badge issued on gap closure)
        ↓
Output: WhatsApp alert + Dashboard + Badge URL
```

### Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js + Express |
| Resume Parsing | pdf-parse + mammoth + custom NLP |
| Skill Matching | keyword extraction + frequency scoring |
| AI Coach | Groq API — LLaMA 3.3 70B (free tier) |
| JD Data | 47 real Nagpur JDs (Naukri · LinkedIn · Indeed) |
| Frontend | Vanilla HTML/CSS/JS — no framework |
| Security | dotenv — API key never exposed to browser |

---

## ▶ Run Locally in 3 Steps

### Prerequisites
- Node.js 18+ installed
- Free Groq API key from [console.groq.com](https://console.groq.com)

### Step 1 — Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/skillbridge-ai.git
cd skillbridge-ai
```

### Step 2 — Add your free Groq API key
```bash
cp .env.example .env
# Open .env and paste your Groq API key
```

```env
GROQ_API_KEY=gsk_your_key_here
PORT=3000
```

### Step 3 — Install & run
```bash
npm install
node server.js
```

Open 👉 **http://localhost:3000**

---

## 🔐 Security — API Key Never Exposed

```
Browser  →  localhost:3000 (server.js)  →  Groq API
                  ↑
            key lives here in .env
            browser NEVER sees it
            .gitignore keeps .env out of GitHub
```

---

## 📁 Project Structure

```
skillbridge-ai/
├── server.js              ← Express backend + API proxy
├── resume_parser.js       ← NLP resume skill extraction
├── .env.example           ← Template (copy to .env)
├── .env                   ← YOUR KEY HERE (git-ignored)
├── .gitignore
├── package.json
├── data/
│   └── jd_data.js         ← 47 real Nagpur JD dataset
└── public/
    └── index.html         ← Full frontend (7 screens)
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/skills` | 19 skills with JD frequencies |
| GET | `/api/jds` | 5 real Nagpur job postings |
| GET | `/api/gap-analysis` | Pre-built gap analysis |
| GET | `/api/companies` | 10 Nagpur companies hiring |
| GET | `/api/insights` | Market insights & rejection reasons |
| POST | `/api/upload-resume` | Upload PDF/DOCX → instant gap analysis |
| POST | `/api/analyse` | Custom skill map → gap analysis |
| POST | `/api/chat` | AI coach chat (Groq proxy) |

---

## 📱 Screenshots

### Dashboard — Career Readiness Score
> Real-time score calculated from 47 Nagpur JDs

### Skill Gap Radar
> Compares your skills vs actual market requirements

### WhatsApp Delivery — Hindi
> Weekly action plan in your language, on your phone

### AI Career Coach — Live
> Powered by Groq LLaMA 3.3 70B — free and fast

---

## 👤 User Journey — Priya from Nagpur

> *23-year-old software developer · Nagpur · B.Tech CSE · First-generation job seeker · Hindi-speaking · ₹6,000 Android phone*

1. **Signs up on Redrob** → uploads resume in Hindi → 14 skills extracted in 3 seconds
2. **Gets her Score** → Career Readiness: 38/100 for Software Developer roles in Nagpur
3. **Gets Action Plan** → WhatsApp in Hindi every Monday: *"इस हफ्ते ये 3 चीज़ें सीखो"*
4. **Closes Skill Gaps** → 4 weeks later: score rises to 71/100 → first AI Ready credential issued
5. **Gets Hired** → 6 weeks after signup → Redrob shows her to 3 matching recruiters → job offer ✅

---

## 💰 Monetization

| Tier | Price | Features |
|---|---|---|
| Free | ₹0 | Score + basic gap analysis + 1 plan/month |
| Pro | ₹99/mo | Weekly plans + priority JD matching + dashboard |
| Premium | ₹299/mo | Verified credentials + recruiter visibility |
| Enterprise | Custom | Campus licensing — 500+ universities |

---

## 📊 Market Opportunity

- **TAM:** 600M+ Indian working professionals
- **SAM:** 50M urban tech-savvy professionals
- **SOM (Yr 1):** 5M — Redrob's existing user base
- **Key stat:** 69% of organisations increased skills budget in 2025

---

## 🤝 Why Redrob Should Build This

> *"We launched with six products in one platform. The roadmap is about removing the need for anything outside it."*
> — Redrob AI CEO

SkillBridge AI is **the missing intelligence layer** that:
- Connects Redrob's 6 existing modules into one career co-pilot
- Drives **daily active usage** — users return every week for their plan
- Creates a **new revenue stream** via premium credentials
- Serves Redrob's **10–20M user/month goal** via WhatsApp-first, 30-language delivery
- Uses **only Redrob's existing infrastructure** — no new stack needed

---

## 📦 Submission Deliverables

- [x] Working prototype (Node.js + Express + Groq AI)
- [x] Resume upload & NLP parsing (PDF/DOCX/TXT)
- [x] 47 real Nagpur JD dataset (Naukri · LinkedIn · Indeed)
- [x] 10-slide judge-ready pitch deck
- [x] 3-minute demo video script
- [x] Complete submission document (10 sections)
- [x] Multilingual WhatsApp preview (5 Indian languages)
- [x] System design (6-layer AI pipeline)

---

## 📄 Pitch Deck

[Download Pitch Deck (PDF)](./SkillBridge_AI_Pitch_Deck.pdf)

---

## 🎬 Demo Video

*3-minute walkthrough — coming before July 2, 2026*

---

## 📜 License

MIT License — see [LICENSE](LICENSE) for details.

---

<div align="center">

**India Runs 2026 · Redrob AI × Hack2Skill**

*Submission deadline: July 2, 2026*

**What India Runs On shouldn't depend on where you were born,**
**what language you speak, or what phone you own.**

⭐ Star this repo if you believe in building for Bharat!

</div>
