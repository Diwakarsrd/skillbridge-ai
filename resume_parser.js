const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

// Master skill dictionary — mapped to JD keywords
const SKILL_MAP = {
  // Programming
  "python": { skill: "Python", category: "Programming", keywords: ["python", "py", "django", "flask", "fastapi", "pandas", "numpy", "pytorch", "tensorflow"] },
  "javascript": { skill: "JavaScript", category: "Programming", keywords: ["javascript", "js", "es6", "es2015", "node", "nodejs", "react", "vue", "angular", "typescript", "ts"] },
  "java": { skill: "Java / Spring Boot", category: "Programming", keywords: ["java", "spring", "spring boot", "maven", "gradle", "hibernate", "j2ee"] },
  "sql": { skill: "SQL / MySQL", category: "Database", keywords: ["sql", "mysql", "postgresql", "postgres", "oracle", "sqlite", "database", "db", "rdbms"] },
  "html": { skill: "HTML / CSS", category: "Frontend", keywords: ["html", "css", "html5", "css3", "sass", "scss", "bootstrap", "tailwind"] },
  // DevOps
  "docker": { skill: "Docker & CI/CD", category: "DevOps", keywords: ["docker", "container", "containerization", "kubernetes", "k8s", "ci/cd", "cicd", "jenkins", "github actions", "gitlab ci", "travis", "pipeline"] },
  "git": { skill: "Git / Version Control", category: "DevOps", keywords: ["git", "github", "gitlab", "bitbucket", "version control", "svn"] },
  "aws": { skill: "AWS / Cloud", category: "Cloud", keywords: ["aws", "amazon web services", "azure", "gcp", "google cloud", "cloud", "s3", "ec2", "lambda"] },
  "linux": { skill: "Linux / Bash", category: "OS", keywords: ["linux", "ubuntu", "centos", "bash", "shell", "unix", "terminal", "command line"] },
  // Frontend
  "react": { skill: "React.js", category: "Frontend", keywords: ["react", "reactjs", "react.js", "redux", "next.js", "nextjs", "hooks"] },
  "nodejs": { skill: "Node.js", category: "Backend", keywords: ["node", "nodejs", "node.js", "express", "expressjs", "npm"] },
  // Backend
  "restapi": { skill: "REST APIs", category: "Backend", keywords: ["rest", "api", "restful", "http", "json", "postman", "swagger", "openapi", "graphql", "websocket"] },
  "mongodb": { skill: "MongoDB / NoSQL", category: "Database", keywords: ["mongodb", "mongo", "nosql", "redis", "cassandra", "dynamodb", "firebase"] },
  // CS Fundamentals
  "dsa": { skill: "DSA (Arrays/DP)", category: "CS Fundamentals", keywords: ["data structure", "algorithm", "dsa", "dynamic programming", "dp", "leetcode", "competitive programming", "array", "linked list", "tree", "graph"] },
  "systemdesign": { skill: "System Design", category: "Architecture", keywords: ["system design", "architecture", "microservices", "distributed", "scalability", "high availability", "load balancing", "caching"] },
  // Methodology
  "agile": { skill: "Agile / Scrum", category: "Methodology", keywords: ["agile", "scrum", "kanban", "sprint", "jira", "confluence"] },
  // ML/AI
  "ml": { skill: "Machine Learning", category: "AI/ML", keywords: ["machine learning", "ml", "deep learning", "ai", "artificial intelligence", "nlp", "computer vision", "scikit", "keras", "pytorch", "tensorflow"] },
  // TypeScript
  "typescript": { skill: "TypeScript", category: "Programming", keywords: ["typescript", "ts"] },
};

// Extract text from PDF or DOCX
async function extractText(buffer, mimetype) {
  try {
    if (mimetype === "application/pdf") {
      const data = await pdfParse(buffer);
      return data.text.toLowerCase();
    } else if (mimetype.includes("word") || mimetype.includes("docx")) {
      const result = await mammoth.extractRawText({ buffer });
      return result.value.toLowerCase();
    } else if (mimetype === "text/plain") {
      return buffer.toString("utf-8").toLowerCase();
    }
    return "";
  } catch (e) {
    console.error("Text extraction error:", e.message);
    return "";
  }
}

// Score each skill based on keyword matches in resume text
function scoreSkills(text) {
  const foundSkills = {};

  Object.values(SKILL_MAP).forEach(({ skill, category, keywords }) => {
    let matchCount = 0;
    let matchedKeywords = [];

    keywords.forEach(kw => {
      const regex = new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, "gi");
      const matches = text.match(regex);
      if (matches) {
        matchCount += matches.length;
        matchedKeywords.push(kw);
      }
    });

    if (matchCount > 0) {
      // Score: more mentions = higher confidence (cap at 85)
      const score = Math.min(85, 20 + matchCount * 12);
      foundSkills[skill] = { score, category, matchedKeywords, mentions: matchCount };
    }
  });

  return foundSkills;
}

// Extract candidate info (name, email, etc.)
function extractInfo(text) {
  const emailMatch = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/);
  const phoneMatch = text.match(/(\+91[-\s]?)?[6-9]\d{9}/);

  // Detect experience level
  const expMatch = text.match(/(\d+)\s*(?:\+\s*)?years?\s*(?:of\s*)?(?:experience|exp)/i);
  const years = expMatch ? parseInt(expMatch[1]) : 0;

  // Detect education — check ME/MTech first (more specific), then BE/BTech
  const hasME = /\bm\.?e\.?\b|\bm\.?tech\b|\bmaster of/i.test(text);
  const hasBE = /\bb\.?e\.?\b|\bb\.?tech\b|\bbachelor of/i.test(text);

  // Detect cities
  const cities = ["nagpur", "mumbai", "pune", "bengaluru", "bangalore", "hyderabad", "chennai", "delhi", "kolkata", "ahmedabad"];
  const detectedCity = cities.find(c => text.includes(c)) || "India";

  return {
    email: emailMatch ? emailMatch[0] : null,
    phone: phoneMatch ? phoneMatch[0] : null,
    experience_years: years,
    education: hasME ? "M.Tech/ME" : hasBE ? "B.Tech/BE" : "Graduate",
    city: detectedCity.charAt(0).toUpperCase() + detectedCity.slice(1)
  };
}

// Main parse function
async function parseResume(buffer, mimetype) {
  const text = await extractText(buffer, mimetype);
  if (!text || text.length < 50) {
    throw new Error("Could not extract text from resume. Please upload a text-based PDF or DOCX.");
  }

  const foundSkills = scoreSkills(text);
  const info = extractInfo(text);

  return { text_length: text.length, skills: foundSkills, info };
}

module.exports = { parseResume };
