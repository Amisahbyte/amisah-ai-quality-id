/* ============================================================
   SEMUA ISI PORTFOLIO ADA DI FILE INI — edit teks di sini saja.
   Link per lamaran:  ?role=enforcement  atau  ?role=evaluation
   ============================================================ */

const roles = {
  enforcement: {
    tab: "Data Quality Enforcement",
    title: "AI Data Quality Enforcement Expert — Indonesian Speaking",
    headline: "I turn clear standards into consistent, high-quality data.",
    summary: "Native Indonesian speaker with a law degree and hands-on content review experience. I apply written policies consistently, judge borderline cases with cultural context, and report quality clearly.",
    fit: [
      ["Review data & AI outputs against standards", "Reviewed e-commerce listings against content policies and SOPs, with accept / restrict / remove decisions (EVO Business Consulting, 2021–2024)."],
      ["Judge complex & borderline cases", "Legal training in interpreting rules; escalated unclear cases; identified and restricted counterfeit listings."],
      ["Indonesian language & cultural nuance", "Native Indonesian; understands local online language and social norms; fluent in Malay."],
      ["Track quality & improve process", "Worked to daily quality and productivity targets; prepared daily work reports."],
      ["Foundation-model products & AI limits", "Daily hands-on use of ChatGPT, Gemini and Claude; IBM SkillsBuild AI certifications; studied LLMs and RAG."]
    ]
  },
  evaluation: {
    tab: "Model Evaluation & Quality Strategy",
    title: "AI Model Evaluation & Quality Strategy Specialist",
    headline: "I help define what “high-quality data” means — and make it repeatable.",
    summary: "Law and education background that trains structured thinking: interpreting rules, writing clear criteria, and explaining judgments in ambiguous cases. Practical content review experience and growing AI literacy.",
    fit: [
      ["Define quality standards & acceptance criteria", "Designed syllabi, exams and quizzes with defined assessment criteria; legal training in writing clear, testable rules."],
      ["Turn decisions into reusable rules", "Applied SOPs consistently in content review; structured, detail-oriented approach to documenting decisions."],
      ["Assess ambiguous & boundary cases", "Made accept / restrict / remove calls on ambiguous listings; escalated complex cases."],
      ["Work across teams & markets", "Worked across Indonesia and Malaysia; clear written reporting; led study sessions at IIUM."],
      ["Hands-on with large models", "Regular use of ChatGPT, Gemini and Claude for research, analysis and debugging; AI API and RAG fundamentals from bootcamp."]
    ]
  }
};
const defaultRole = "enforcement";

const experience = [
  { title: "Content Review Associate", org: "EVO Business Consulting Sdn Bhd · Kuala Lumpur, Malaysia", period: "Dec 2021 – Nov 2024", key: true,
    points: [
      "Reviewed e-commerce product listings against content policies and SOPs, making accurate and consistent accept / restrict / remove decisions.",
      "Identified quality and policy issues, including counterfeit listings, and restricted them to protect platform quality and compliance.",
      "Maintained accuracy while meeting daily productivity and quality targets.",
      "Prepared daily work reports and collaborated with teammates on unclear or borderline cases."
    ] },
  { title: "Customer Service & Digital Payment Assistant", org: "Family Retail Counter · Medan, Indonesia", period: "Jan 2025 – Present",
    points: [
      "Served customers on mobile services and digital payments (DANA, GoPay, OVO, ShopeePay, bank transfers).",
      "Kept daily cash records and transaction reconciliation accurate."
    ] },
  { title: "Customer Service (PT VAD Indonesia · Aegis BPO Malaysia)", org: "Jakarta, Indonesia · Johor, Malaysia", period: "Jan 2019 – May 2020",
    points: ["Resolved complaints by phone, escalated complex cases by procedure, and explained products clearly in a high-volume BPO setting."] },
  { title: "Teacher", org: "SMK Swasta Harapan Al-Wasliyah · Medan, Indonesia", period: "Jun 2018 – Oct 2018",
    points: ["Designed syllabi, lesson plans, exams and quizzes with clear assessment criteria."] }
];

const education = [
  { degree: "Master of Education — Educational Management & Leadership", school: "International Islamic University Malaysia (IIUM)", period: "Feb 2013 – Dec 2017" },
  { degree: "Bachelor of Laws", school: "Universitas Islam Sumatera Utara (UISU)", period: "Sep 2004 – Feb 2008" }
];

const skills = [
  ["Quality & Evaluation", ["Content review", "Policy & SOP compliance", "Borderline case judgment", "Quality reporting", "Structured analysis", "Attention to detail"]],
  ["Language & Culture", ["Indonesian (native)", "English (professional)", "Malay (fluent)", "Indonesian online culture & nuance"]],
  ["AI Literacy", ["ChatGPT", "Google Gemini", "Claude", "LLMs & RAG basics", "AI API integration", "Prompting for research & debugging"]],
  ["Data & Tools", ["Excel", "Python (basic)", "PostgreSQL (basic)", "Git / GitHub", "VS Code"]],
  ["Web Development (bonus)", ["HTML / CSS / JavaScript", "React", "Next.js", "Node.js", "Tailwind CSS", "Vercel"]]
];

// featured:true = tampil di awal. image: "proyek/nama.png" (opsional)
const projects = [
  { name: "Siklus Hijau — Environmental Education", featured: true, tags: ["HTML", "CSS", "JavaScript", "AI assistant", "Bilingual"], desc: "Interactive environmental education site on waste management and circular economy, with an AI-powered assistant, bilingual (EN/ID) content and light/dark themes.", url: "https://siklus-hijau.vercel.app/" },
  { name: "Ami Web Studio", featured: true, tags: ["HTML", "CSS", "JavaScript", "Bilingual"], desc: "Responsive digital agency site with EN/ID support, dark mode, portfolio showcase and WhatsApp integration.", url: "https://ami-web-studio.netlify.app/" },
  { name: "Perempuan Pesisir Berdikari", featured: true, tags: ["Responsive", "Community"], desc: "Community platform helping coastal women turn local seafood into income, with training schedules and clear registration guidance.", url: "https://perempuan-pesisir-berdikari-ppb.vercel.app/" },
  { name: "Yayasan Miftahul Ilmi Al-Fikri", featured: true, tags: ["HTML", "CSS", "JavaScript", "PHP"], desc: "Full-stack website for a non-profit foundation with program information and an online registration system.", url: "https://miftahulilmi.byethost16.com/?i=1" },
  { name: "Thai Heritage", featured: true, tags: ["Bilingual EN/MS", "Reservation"], desc: "Restaurant site with EN/Malay support, interactive menu, online table reservation and WhatsApp ordering.", url: "https://thai-heritage.vercel.app/" },
  { name: "Ridho Cell", featured: true, tags: ["Responsive", "Business"], desc: "Business website for a local phone service and digital payment center.", url: "https://ridho-cell.vercel.app/" },
  { name: "Vespera Coffee", tags: ["Landing page", "Dark mode"], desc: "Minimalist dark-mode landing page for a premium coffee brand.", url: "https://vespera-coffee.vercel.app/" },
  { name: "Taqiyya Care Centre", tags: ["Landing page"], desc: "Landing page for a childcare and early education center.", url: "https://taqiyya-care-centre.vercel.app/" },
  { name: "Family Vision & Life Journey", tags: ["Interactive", "Dark/Light"], desc: "Interactive personal vision board with themes and animations.", url: "https://cita-keluarga-amisah.vercel.app/" },
  { name: "Aqiqah Invitation", tags: ["Guestbook", "Maps"], desc: "Digital invitation with event details, map, gallery and guestbook.", url: "https://undangan-aqiqah-maulana-amri.vercel.app/" }
];

/* ---------------- Kode tampilan (tidak perlu diedit) ---------------- */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function setRole(key) {
  const r = roles[key];
  $("roleTitle").textContent = r.title;
  $("roleHeadline").textContent = r.headline;
  $("roleSummary").textContent = r.summary;
  $("fitSub").textContent = `What “${r.title}” needs — and the evidence from my background.`;
  $("fitList").innerHTML = r.fit.map(([n, p]) => `<div class="row"><div class="need">${esc(n)}</div><div>${esc(p)}</div></div>`).join("");
  document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.key === key));
  const url = new URL(location.href);
  url.searchParams.set("role", key);
  history.replaceState({}, "", url);
}

$("tabs").innerHTML = Object.entries(roles).map(([k, r]) => `<button class="tab" data-key="${k}">${esc(r.tab)}</button>`).join("");
$("tabs").addEventListener("click", (e) => { if (e.target.dataset.key) setRole(e.target.dataset.key); });

$("expList").innerHTML = experience.map((j) => `
  <article class="card ${j.key ? "key" : ""}">
    <div class="head"><h3>${esc(j.title)}</h3><span class="period">${esc(j.period)}</span></div>
    <div class="org">${esc(j.org)}</div>
    <ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
  </article>`).join("");

$("eduList").innerHTML = education.map((e) => `<div class="card"><h3>${esc(e.degree)}</h3><p>${esc(e.school)}<br>${esc(e.period)}</p></div>`).join("");

$("skillList").innerHTML = skills.map(([t, items]) => `
  <div class="card"><h3>${esc(t)}</h3><div class="chips">${items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div></div>`).join("")
  + `<div class="card"><h3>Languages</h3><p><b>Indonesian</b> — Native<br><b>English</b> — Professional working<br><b>Malay</b> — Fluent</p></div>`;

let showAll = false;
function renderProjects() {
  const list = showAll ? projects : projects.filter((p) => p.featured);
  $("projList").innerHTML = list.map((p) => `
    <article class="card proj">
      ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}">` : ""}
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.desc)}</p>
      <div>${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <a href="${esc(p.url)}" target="_blank" rel="noopener">View website →</a>
    </article>`).join("");
  $("moreBtn").textContent = showAll ? "Show fewer" : `Show all ${projects.length} projects`;
}
$("moreBtn").addEventListener("click", () => { showAll = !showAll; renderProjects(); });

const q = new URLSearchParams(location.search).get("role");
setRole(q && roles[q] ? q : defaultRole);
renderProjects();
$("year").textContent = new Date().getFullYear();
