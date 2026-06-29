require("dotenv").config();
const express = require("express");
const path = require("path");
const multer = require("multer");
const { parseResume } = require("./resume_parser");
const jdData = require("./data/jd_data");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Multer — memory storage (no files saved to disk)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    const allowed = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "text/plain"];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error("Only PDF, DOCX, or TXT files allowed"));
  }
});

// ── JD Data Endpoints ────────────────────────────────────────────
app.get("/api/skills", (req, res) => res.json({ skills: jdData.skills, meta: jdData.meta }));
app.get("/api/gap-analysis", (req, res) => res.json(jdData.priya_gap_analysis));
app.get("/api/jds", (req, res) => res.json({ jds: jdData.sample_jds, total: jdData.meta.total_jds }));
app.get("/api/insights", (req, res) => res.json(jdData.market_insights));
app.get("/api/companies", (req, res) => res.json({ companies: jdData.companies }));

// ── Resume Upload & Analysis ──────────────────────────────────────
app.post("/api/upload-resume", upload.single("resume"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  try {
    console.log(`📄 Parsing resume: ${req.file.originalname} (${req.file.mimetype})`);
    const parsed = await parseResume(req.file.buffer, req.file.mimetype);

    // Map found skills to JD market data
    const skillsVsMarket = jdData.skills.map(jdSkill => {
      const found = parsed.skills[jdSkill.skill];
      const userScore = found ? found.score : 0;
      const gap = Math.max(0, jdSkill.market_requirement - userScore);
      const priority = jdSkill.frequency >= 70 && gap > 25 ? "CRITICAL"
                     : jdSkill.frequency >= 50 && gap > 15 ? "HIGH"
                     : gap > 5 ? "MEDIUM" : "OK";
      return {
        skill: jdSkill.skill,
        category: jdSkill.category,
        userScore,
        marketRequirement: jdSkill.market_requirement,
        jdFrequency: jdSkill.frequency,
        gap,
        priority,
        found: !!found,
        matchedKeywords: found ? found.matchedKeywords : []
      };
    }).sort((a, b) => (b.jdFrequency * b.gap) - (a.jdFrequency * a.gap));

    // Calculate readiness score
    let totalWeight = 0, weightedScore = 0;
    jdData.skills.forEach(s => {
      const found = parsed.skills[s.skill];
      const userScore = found ? found.score : 0;
      const ratio = Math.min(1, userScore / s.market_requirement);
      weightedScore += ratio * s.frequency;
      totalWeight += s.frequency;
    });
    const readinessScore = Math.round((weightedScore / totalWeight) * 100);

    // Top 3 priority actions
    const topActions = skillsVsMarket
      .filter(s => s.priority === "CRITICAL" || s.priority === "HIGH")
      .slice(0, 3)
      .map(s => ({
        skill: s.skill,
        action: `Close ${s.skill} gap (+${Math.round(s.jdFrequency * 0.15)} score points)`,
        urgency: s.priority
      }));

    // Matching jobs count
    const matchingJobs = jdData.sample_jds.filter(jd => {
      const userSkillNames = Object.keys(parsed.skills);
      const matches = jd.skills_required.filter(s => userSkillNames.some(u => u.toLowerCase().includes(s.toLowerCase())));
      return matches.length >= 2;
    }).length;

    res.json({
      success: true,
      filename: req.file.originalname,
      info: parsed.info,
      readinessScore,
      skillsFound: Object.keys(parsed.skills).length,
      skillsVsMarket,
      topActions,
      matchingJobs: matchingJobs * 180, // Scale to India-wide estimate
      meta: jdData.meta
    });

  } catch (err) {
    console.error("Resume parse error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── AI Chat Proxy ────────────────────────────────────────────────
app.post("/api/chat", async (req, res) => {
  const { message, userScore, topGap, userName, userCity } = req.body;
  if (!message) return res.status(400).json({ error: "No message" });
  try {
    const fetch = (await import("node-fetch")).default;
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${process.env.GROQ_API_KEY}` },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        max_tokens: 200,
        messages: [
          {
            role: "system",
            content: `You are SkillBridge AI, a warm and helpful AI career coach inside Redrob's platform for Indian professionals. You are helping ${userName || "a software developer"} from ${userCity || "Nagpur"} with career readiness score ${userScore || 38}/100. Their top skill gap is: ${topGap || "Docker & CI/CD"}. Real market data: 47 Nagpur JDs analysed. Docker in 71% JDs. DSA in 76%. Git in 91%. Be specific, data-driven, India-aware. Use Hindi phrases naturally. Keep responses under 120 words. Always give actionable advice.`
          },
          { role: "user", content: message }
        ]
      })
    });
    const data = await response.json();
    if (data.error) return res.status(500).json({ error: data.error.message });
    res.json({ reply: data.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: "AI service unavailable. Check your GROQ_API_KEY in .env" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n✅  SkillBridge AI  →  http://localhost:${PORT}`);
  console.log(`    Real JD data: ${jdData.meta.total_jds} JDs loaded`);
  console.log(`    Resume upload: enabled (PDF · DOCX · TXT)`);
  console.log(`    AI coach: Groq LLaMA 3.3 70B`);
  console.log(`    API key: hidden in .env ✓\n`);
});
