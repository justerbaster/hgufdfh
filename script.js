'use strict';

/* Paste your X (Twitter) URL here when ready — e.g. 'https://x.com/yourhandle' */
const SOCIAL_X_URL = 'https://x.com/RecruiterDotFun';

/* ============================================
   QUIZ DATA
   ============================================ */

const QUESTIONS = [
  {
    q: "How many hours a day do you spend staring at charts?",
    options: [
      "I don't know what a chart is. I work with my hands.",
      "Maybe 1–2 hours. I have a life outside the screen.",
      "6–12 hours. Market hours are sacred.",
      "24/7, including crypto. I sleep next to my monitors."
    ]
  },
  {
    q: "When your trade drops -50%, your reaction is:",
    options: [
      "I don't trade. I get paid hourly and sleep fine.",
      "Close the position, take the loss, move on.",
      "Buy more — perfect chance to average down!",
      "Open a new browser tab and pretend it's not there."
    ]
  },
  {
    q: "How long can you physically hold one position without moving?",
    options: [
      "15 minutes max. My body needs to actually function.",
      "2–3 hours if I have coffee and snacks.",
      "8+ hours. I forget I have legs.",
      "I've developed a permanent chair shape. I AM the chair."
    ]
  },
  {
    q: "When was the last time you went outside for more than 10 minutes?",
    options: [
      "Today. I work outdoors. I know what air smells like.",
      "Yesterday. I'm basically normal.",
      "Last week? There was some daylight, I think.",
      "I genuinely cannot remember. Please send help."
    ]
  },
  {
    q: "How many monitors do you currently use?",
    options: [
      "Zero. My phone counts as a computer.",
      "One. I am a reasonable human being.",
      "3 to 4. I am efficient.",
      "More than 4. My electricity bill is a second mortgage."
    ]
  },
  {
    q: "What's your weekly exercise routine?",
    options: [
      "Daily gym + outdoor work. I have actual muscles.",
      "2–3 times a week. Somewhat functioning body.",
      "Does walking to the fridge count as cardio?",
      "My right clicking finger is incredibly toned."
    ]
  },
  {
    q: "What is your relationship with physical tools?",
    options: [
      "I use them every single day for actual work.",
      "Pretty handy — I fix things around the house.",
      "I'm pretty sure I have a hammer somewhere.",
      "My mouse is a tool. That's a tool. That counts."
    ]
  },
  {
    q: "Your total trading losses to date can be described as:",
    options: [
      "I don't trade. I make money by doing actual things.",
      "I'm profitable. I have risk management.",
      "Enough to be embarrassed about it.",
      "I deleted the app so legally I don't know."
    ]
  },
  {
    q: "Which phrase do you say most often?",
    options: [
      "\"Hand me that wrench.\"",
      "\"I'll cut my losses here.\"",
      "\"It'll bounce back. Trust the process.\"",
      "\"This is definitely the bottom. This time.\""
    ]
  },
  {
    q: "If you had to work with your hands for a full day, you would:",
    options: [
      "No problem. That's literally what I do.",
      "Sure. Could be interesting. I'm adaptable.",
      "I'd survive... probably. Muscle soreness for a week.",
      "File for medical leave in advance. Just to be safe."
    ]
  }
];

/* ============================================
   JOBS DATA
   ============================================ */

/** Score 10–40 (sum of 10 answers × 1–4). Lower = healthier; higher = more screen/degen → rougher manual match. */
const JOBS = [
  {
    score:   [10, 12],
    icon:    "🌿",
    title:   "LANDSCAPER",
    desc:    "You actually go outside and your spine still works. Rare. Monetize touching grass — professionally.",
    salary:  "$38,000 – $62,000 / yr",
    vacancies: [
      { company: "Indeed Search", role: "Landscaping Crew Member", location: "Phoenix, AZ", salary: "$18–22/hr", url: "https://www.indeed.com/jobs?q=landscaping+crew+member&l=Phoenix%2C+AZ" },
      { company: "Indeed Search", role: "Lawn Care Specialist", location: "Dallas, TX", salary: "$16–20/hr", url: "https://www.indeed.com/jobs?q=lawn+care+specialist&l=Dallas%2C+TX" },
      { company: "Indeed Search", role: "Arborist Apprentice", location: "Denver, CO", salary: "$19–24/hr", url: "https://www.indeed.com/jobs?q=arborist+apprentice&l=Denver%2C+CO" },
      { company: "Indeed Search", role: "Groundskeeper", location: "Austin, TX", salary: "$17–21/hr", url: "https://www.indeed.com/jobs?q=groundskeeper&l=Austin%2C+TX" },
      { company: "Indeed Search", role: "Grounds Maintenance Worker", location: "Atlanta, GA", salary: "$15–19/hr", url: "https://www.indeed.com/jobs?q=grounds+maintenance+worker&l=Atlanta%2C+GA" },
      { company: "Indeed Search", role: "Irrigation Technician", location: "Las Vegas, NV", salary: "$20–26/hr", url: "https://www.indeed.com/jobs?q=irrigation+technician&l=Las+Vegas%2C+NV" }
    ]
  },
  {
    score:   [13, 15],
    icon:    "🏠",
    title:   "ROOFER",
    desc:    "You're not glued to a chair yet. Roofers get paid well, work in the sun, and the only thing that leaks is your old trading strategy.",
    salary:  "$42,000 – $72,000 / yr",
    vacancies: [
      { company: "Indeed Search", role: "Commercial Roofer", location: "Pittsburgh, PA", salary: "$22–32/hr", url: "https://www.indeed.com/jobs?q=commercial+roofer&l=Pittsburgh%2C+PA" },
      { company: "Indeed Search", role: "Roofing Installer", location: "Raleigh, NC", salary: "$20–28/hr", url: "https://www.indeed.com/jobs?q=roofing+installer&l=Raleigh%2C+NC" },
      { company: "Indeed Search", role: "Roofing Laborer", location: "Chicago, IL", salary: "$18–26/hr", url: "https://www.indeed.com/jobs?q=roofing+laborer&l=Chicago%2C+IL" },
      { company: "Indeed Search", role: "Sheet Metal Roofer", location: "Houston, TX", salary: "$24–34/hr", url: "https://www.indeed.com/jobs?q=sheet+metal+roofer&l=Houston%2C+TX" },
      { company: "Indeed Search", role: "Residential Roofer", location: "Dallas, TX", salary: "$19–27/hr", url: "https://www.indeed.com/jobs?q=residential+roofer&l=Dallas%2C+TX" },
      { company: "Indeed Search", role: "Roofing Apprentice", location: "Atlanta, GA", salary: "$17–24/hr", url: "https://www.indeed.com/jobs?q=roofing+apprentice&l=Atlanta%2C+GA" }
    ]
  },
  {
    score:   [16, 18],
    icon:    "🪚",
    title:   "CARPENTER",
    desc:    "Wood doesn't rug pull. Redirect your pain tolerance into something that stays standing after a red day.",
    salary:  "$48,000 – $78,000 / yr",
    vacancies: [
      { company: "Indeed Search", role: "Commercial Carpenter", location: "Boston, MA", salary: "$28–36/hr", url: "https://www.indeed.com/jobs?q=commercial+carpenter&l=Boston%2C+MA" },
      { company: "Indeed Search", role: "Finish Carpenter", location: "New York, NY", salary: "$32–42/hr", url: "https://www.indeed.com/jobs?q=finish+carpenter&l=New+York%2C+NY" },
      { company: "Indeed Search", role: "Rough Carpenter", location: "San Francisco, CA", salary: "$30–40/hr", url: "https://www.indeed.com/jobs?q=rough+carpenter&l=San+Francisco%2C+CA" },
      { company: "Indeed Search", role: "Carpenter Apprentice", location: "Charlotte, NC", salary: "$22–28/hr", url: "https://www.indeed.com/jobs?q=carpenter+apprentice&l=Charlotte%2C+NC" },
      { company: "Indeed Search", role: "Lead Carpenter", location: "St. Louis, MO", salary: "$34–44/hr", url: "https://www.indeed.com/jobs?q=lead+carpenter&l=St.+Louis%2C+MO" },
      { company: "Indeed Search", role: "Cabinet & Trim Carpenter", location: "Minneapolis, MN", salary: "$27–35/hr", url: "https://www.indeed.com/jobs?q=cabinet+trim+carpenter&l=Minneapolis%2C+MN" }
    ]
  },
  {
    score:   [19, 21],
    icon:    "❄️",
    title:   "HVAC TECHNICIAN",
    desc:    "You know hot and cold — mostly from liquidations. Now fix real AC units; people tip when it's 100°F outside.",
    salary:  "$45,000 – $85,000 / yr",
    vacancies: [
      { company: "Indeed Search", role: "HVAC Service Technician", location: "Miami, FL", salary: "$24–35/hr", url: "https://www.indeed.com/jobs?q=hvac+service+technician&l=Miami%2C+FL" },
      { company: "Indeed Search", role: "HVAC Installer", location: "Charlotte, NC", salary: "$22–32/hr", url: "https://www.indeed.com/jobs?q=hvac+installer&l=Charlotte%2C+NC" },
      { company: "Indeed Search", role: "HVAC Apprentice", location: "Dallas, TX", salary: "$18–26/hr", url: "https://www.indeed.com/jobs?q=hvac+apprentice&l=Dallas%2C+TX" },
      { company: "Indeed Search", role: "Residential HVAC Tech", location: "Phoenix, AZ", salary: "$25–38/hr", url: "https://www.indeed.com/jobs?q=residential+hvac+technician&l=Phoenix%2C+AZ" },
      { company: "Indeed Search", role: "Commercial HVAC Mechanic", location: "Milwaukee, WI", salary: "$28–42/hr", url: "https://www.indeed.com/jobs?q=commercial+hvac+mechanic&l=Milwaukee%2C+WI" },
      { company: "Indeed Search", role: "HVAC Maintenance Tech", location: "Houston, TX", salary: "$23–34/hr", url: "https://www.indeed.com/jobs?q=hvac+maintenance+technician&l=Houston%2C+TX" }
    ]
  },
  {
    score:   [22, 24],
    icon:    "⚡",
    title:   "ELECTRICIAN",
    desc:    "Real sparks, real pay. No one asks you to 'diamond hand' a circuit breaker.",
    salary:  "$52,000 – $95,000 / yr",
    vacancies: [
      { company: "Indeed Search", role: "Apprentice Electrician", location: "Houston, TX", salary: "$20–26/hr", url: "https://www.indeed.com/jobs?q=apprentice+electrician&l=Houston%2C+TX" },
      { company: "Indeed Search", role: "Journeyman Electrician", location: "Chicago, IL", salary: "$35–48/hr", url: "https://www.indeed.com/jobs?q=journeyman+electrician&l=Chicago%2C+IL" },
      { company: "Indeed Search", role: "Commercial Electrician", location: "Tampa, FL", salary: "$28–40/hr", url: "https://www.indeed.com/jobs?q=commercial+electrician&l=Tampa%2C+FL" },
      { company: "Indeed Search", role: "Electrical Installer", location: "Seattle, WA", salary: "$30–42/hr", url: "https://www.indeed.com/jobs?q=electrical+installer&l=Seattle%2C+WA" },
      { company: "Indeed Search", role: "Industrial Electrician", location: "San Jose, CA", salary: "$38–52/hr", url: "https://www.indeed.com/jobs?q=industrial+electrician&l=San+Jose%2C+CA" },
      { company: "Indeed Search", role: "Electrical Apprentice", location: "St. Petersburg, FL", salary: "$19–25/hr", url: "https://www.indeed.com/jobs?q=electrical+apprentice&l=St.+Petersburg%2C+FL" }
    ]
  },
  {
    score:   [25, 27],
    icon:    "🔧",
    title:   "PLUMBER",
    desc:    "Everything you own already went down the drain. Might as well charge to fix other people's pipes.",
    salary:  "$55,000 – $98,000 / yr",
    vacancies: [
      { company: "Indeed Search", role: "Plumber Apprentice", location: "Columbus, OH", salary: "$22–30/hr", url: "https://www.indeed.com/jobs?q=plumber+apprentice&l=Columbus%2C+OH" },
      { company: "Indeed Search", role: "Service Plumber", location: "Nashville, TN", salary: "$28–40/hr", url: "https://www.indeed.com/jobs?q=service+plumber&l=Nashville%2C+TN" },
      { company: "Indeed Search", role: "Journeyman Plumber", location: "Orlando, FL", salary: "$30–45/hr", url: "https://www.indeed.com/jobs?q=journeyman+plumber&l=Orlando%2C+FL" },
      { company: "Indeed Search", role: "Commercial Plumber", location: "Denver, CO", salary: "$35–50/hr", url: "https://www.indeed.com/jobs?q=commercial+plumber&l=Denver%2C+CO" },
      { company: "Indeed Search", role: "Licensed Plumber", location: "Los Angeles, CA", salary: "$26–38/hr", url: "https://www.indeed.com/jobs?q=licensed+plumber&l=Los+Angeles%2C+CA" },
      { company: "Indeed Search", role: "Drain Technician", location: "Phoenix, AZ", salary: "$20–28/hr", url: "https://www.indeed.com/jobs?q=drain+technician+plumber&l=Phoenix%2C+AZ" }
    ]
  },
  {
    score:   [28, 30],
    icon:    "🔩",
    title:   "AUTO / DIESEL MECHANIC",
    desc:    "Engines don't ghost you after a rug. Wrench time > refresh button.",
    salary:  "$42,000 – $78,000 / yr",
    vacancies: [
      { company: "Indeed Search", role: "Diesel Technician", location: "Philadelphia, PA", salary: "$24–38/hr", url: "https://www.indeed.com/jobs?q=diesel+technician&l=Philadelphia%2C+PA" },
      { company: "Indeed Search", role: "Fleet Maintenance Technician", location: "Miami, FL", salary: "$22–34/hr", url: "https://www.indeed.com/jobs?q=fleet+maintenance+technician&l=Miami%2C+FL" },
      { company: "Indeed Search", role: "Automotive Technician", location: "Nashville, TN", salary: "$18–28/hr", url: "https://www.indeed.com/jobs?q=automotive+technician&l=Nashville%2C+TN" },
      { company: "Indeed Search", role: "Heavy Equipment Mechanic", location: "Denver, CO", salary: "$26–40/hr", url: "https://www.indeed.com/jobs?q=heavy+equipment+mechanic&l=Denver%2C+CO" },
      { company: "Indeed Search", role: "Diesel Engine Technician", location: "Columbus, OH", salary: "$26–40/hr", url: "https://www.indeed.com/jobs?q=diesel+engine+technician&l=Columbus%2C+OH" },
      { company: "Indeed Search", role: "Truck Mechanic", location: "Houston, TX", salary: "$28–42/hr", url: "https://www.indeed.com/jobs?q=truck+mechanic&l=Houston%2C+TX" }
    ]
  },
  {
    score:   [31, 33],
    icon:    "🥩",
    title:   "BUTCHER",
    desc:    "You've been slicing PnL for years. The meat counter pays in actual dollars.",
    salary:  "$40,000 – $68,000 / yr",
    vacancies: [
      { company: "Indeed Search", role: "Meat Cutter Butcher", location: "Austin, TX", salary: "$19–26/hr", url: "https://www.indeed.com/jobs?q=meat+cutter+butcher&l=Austin%2C+TX" },
      { company: "Indeed Search", role: "Meat Department Associate", location: "Cincinnati, OH", salary: "$17–23/hr", url: "https://www.indeed.com/jobs?q=meat+department+associate&l=Cincinnati%2C+OH" },
      { company: "Indeed Search", role: "Meat Cutter", location: "Los Angeles, CA", salary: "$22–30/hr", url: "https://www.indeed.com/jobs?q=meat+cutter&l=Los+Angeles%2C+CA" },
      { company: "Indeed Search", role: "Journeyman Butcher", location: "New York, NY", salary: "$24–32/hr", url: "https://www.indeed.com/jobs?q=journeyman+butcher&l=New+York%2C+NY" },
      { company: "Indeed Search", role: "Meat Processing Technician", location: "Chicago, IL", salary: "$18–24/hr", url: "https://www.indeed.com/jobs?q=meat+processing+technician&l=Chicago%2C+IL" },
      { company: "Indeed Search", role: "Grocery Meat Associate", location: "San Antonio, TX", salary: "$20–28/hr", url: "https://www.indeed.com/jobs?q=grocery+meat+associate&l=San+Antonio%2C+TX" }
    ]
  },
  {
    score:   [34, 36],
    icon:    "🧱",
    title:   "WELDER",
    desc:    "You already burn capital. Arc welding pays better and the metal holds value.",
    salary:  "$44,000 – $82,000 / yr",
    vacancies: [
      { company: "Indeed Search", role: "Production Welder", location: "Cleveland, OH", salary: "$22–32/hr", url: "https://www.indeed.com/jobs?q=production+welder&l=Cleveland%2C+OH" },
      { company: "Indeed Search", role: "Fabrication Welder", location: "Charlotte, NC", salary: "$25–36/hr", url: "https://www.indeed.com/jobs?q=fabrication+welder&l=Charlotte%2C+NC" },
      { company: "Indeed Search", role: "Structural Welder", location: "Baltimore, MD", salary: "$28–40/hr", url: "https://www.indeed.com/jobs?q=structural+welder&l=Baltimore%2C+MD" },
      { company: "Indeed Search", role: "Pipeline Welder", location: "Houston, TX", salary: "$32–48/hr", url: "https://www.indeed.com/jobs?q=pipeline+welder&l=Houston%2C+TX" },
      { company: "Indeed Search", role: "TIG MIG Welder", location: "Boston, MA", salary: "$26–38/hr", url: "https://www.indeed.com/jobs?q=tig+mig+welder&l=Boston%2C+MA" },
      { company: "Indeed Search", role: "Aerospace Welder", location: "Los Angeles, CA", salary: "$28–45/hr", url: "https://www.indeed.com/jobs?q=aerospace+welder&l=Los+Angeles%2C+CA" }
    ]
  },
  {
    score:   [37, 40],
    icon:    "🧹",
    title:   "PROFESSIONAL JANITOR",
    desc:    "You wipe accounts regularly — now wipe floors for money. Recession-proof. The tile never calls you a bagholder.",
    salary:  "$32,000 – $55,000 / yr",
    vacancies: [
      { company: "Indeed Search", role: "Custodial Specialist", location: "New York, NY", salary: "$16–22/hr", url: "https://www.indeed.com/jobs?q=custodial+specialist&l=New+York%2C+NY" },
      { company: "Indeed Search", role: "Janitorial Technician", location: "Memphis, TN", salary: "$15–20/hr", url: "https://www.indeed.com/jobs?q=janitorial+technician&l=Memphis%2C+TN" },
      { company: "Indeed Search", role: "Environmental Services Worker", location: "Philadelphia, PA", salary: "$15–19/hr", url: "https://www.indeed.com/jobs?q=environmental+services+worker&l=Philadelphia%2C+PA" },
      { company: "Indeed Search", role: "Custodian Healthcare", location: "Chicago, IL", salary: "$16–21/hr", url: "https://www.indeed.com/jobs?q=custodian+healthcare&l=Chicago%2C+IL" },
      { company: "Indeed Search", role: "Warehouse Cleaning Associate", location: "Seattle, WA", salary: "$17–22/hr", url: "https://www.indeed.com/jobs?q=warehouse+cleaning+associate&l=Seattle%2C+WA" },
      { company: "Indeed Search", role: "Building Services Technician", location: "Atlanta, GA", salary: "$16–22/hr", url: "https://www.indeed.com/jobs?q=building+services+technician&l=Atlanta%2C+GA" }
    ]
  }
];

/* ============================================
   CHATBOT KNOWLEDGE BASE
   ============================================ */

const CHAT_KB = [
  {
    keys: ["how", "test", "work", "assessment", "quiz"],
    reply: "The assessment has 10 questions about your daily habits, screen time, and relationship with physical reality. Answer honestly! Each option is scored 1–4, and your total score (10–40) determines your ideal career path. 🎯"
  },
  {
    keys: ["real", "job", "listing", "vacancy", "vacancies"],
    reply: "Every 'VIEW JOBS ON INDEED' button opens a live Indeed.com search filtered by job title and city — so you always see current, real openings. No fake listings here. ✅"
  },
  {
    keys: ["retake", "again", "redo", "restart", "reset"],
    reply: "Absolutely! After you see your results, hit the '↺ RETAKE TEST' button. Maybe this time you'll score Landscaper instead of Janitor. We believe in you. 💪"
  },
  {
    keys: ["job", "match", "score", "matched", "calculation", "calculate"],
    reply: "Each answer scores 1 (outdoors/physical) to 4 (screen/degen). Sum 10–40 maps to 10 jobs: 10–12 Landscaper, 13–15 Roofer, 16–18 Carpenter, 19–21 HVAC Tech, 22–24 Electrician, 25–27 Plumber, 28–30 Auto/Diesel Mechanic, 31–33 Butcher, 34–36 Welder, 37–40 Janitor."
  },
  {
    keys: ["apply", "how apply", "application"],
    reply: "Click 'VIEW JOBS ON INDEED' on any card. It opens an Indeed.com search with real, live job listings for that exact role and city. Create a free Indeed account to apply. Yes, you'll need a resume. No, your trading history doesn't count. 📄"
  },
  {
    keys: ["salary", "pay", "money", "earn", "wage"],
    reply: "Manual labor pays surprisingly well! Electricians and plumbers can earn $55k–$95k+. Welders $44k–$82k. And none of them have to watch a liquidation bar drain to zero. 💰"
  },
  {
    keys: ["funny", "joke", "real", "serious", "accurate"],
    reply: "The test is satirical and meant to be funny, BUT the career recommendations and job listings are 100% real and legitimate. Many traders have found genuine new directions after a rough market. 😄"
  },
  {
    keys: ["start", "begin", "where", "first"],
    reply: "Hit the big orange '▶ START ASSESSMENT' button on the homepage! It takes about 2–3 minutes to complete all 10 questions. ⚡"
  },
  {
    keys: ["support", "help", "contact", "human"],
    reply: "I'm PIXEL HELPER 2000 — the only support you'll get around here. I answer questions about the test, results, and vacancies. For real job inquiries, contact the companies directly through their career portals. 🤖"
  }
];

const FALLBACK_REPLIES = [
  "Hmm, I'm not sure about that one. Try asking about how the test works, job matching, or the vacancies. 🤔",
  "That's outside my expertise. I'm a pixel bot, not a financial advisor. Ask me about the test or careers! 🎮",
  "I didn't catch that. Try: 'How does scoring work?' or 'Are jobs real?' 📡",
  "As they say in trading: 'When in doubt, zoom out.' When in doubt about my answers, try rephrasing! 🔍"
];

/* ============================================
   STATE
   ============================================ */

let currentQuestion = 0;
let answers = [];
let chatOpen = false;

/* ============================================
   STARS INIT
   ============================================ */

function initStars() {
  const container = document.getElementById('stars');
  for (let i = 0; i < 80; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      --dur: ${2 + Math.random() * 4}s;
      --delay: ${Math.random() * 4}s;
      --op: ${0.3 + Math.random() * 0.7};
    `;
    container.appendChild(star);
  }
}

/* ============================================
   SCREEN NAVIGATION
   ============================================ */

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  el.classList.add('active');
  el.scrollTop = 0;
  window.scrollTo(0, 0);
}

/* ============================================
   QUIZ LOGIC
   ============================================ */

function startQuiz() {
  currentQuestion = 0;
  answers = [];
  showScreen('screen-quiz');
  document.getElementById('q-total').textContent = QUESTIONS.length;
  renderQuestion();
  updateSideStats();
}

function renderQuestion() {
  const q = QUESTIONS[currentQuestion];
  const letters = ['A', 'B', 'C', 'D'];

  document.getElementById('q-current').textContent = currentQuestion + 1;
  document.getElementById('quiz-q-num').textContent = `Q.${String(currentQuestion + 1).padStart(2, '0')}`;
  document.getElementById('quiz-question').textContent = q.q;

  const pct = Math.round((currentQuestion / QUESTIONS.length) * 100);
  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('progress-label').textContent = pct + '%';

  const optContainer = document.getElementById('quiz-options');
  optContainer.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.innerHTML = `<span class="option-letter">${letters[idx]}</span>${opt}`;
    btn.onclick = () => selectOption(idx);
    optContainer.appendChild(btn);
  });
}

function selectOption(idx) {
  const btns = document.querySelectorAll('.quiz-option');
  btns.forEach(b => b.classList.remove('selected'));
  btns[idx].classList.add('selected');

  setTimeout(() => {
    answers.push(idx + 1);
    updateSideStats();

    if (currentQuestion < QUESTIONS.length - 1) {
      currentQuestion++;
      renderQuestion();
    } else {
      finishQuiz();
    }
  }, 350);
}

function updateSideStats() {
  const avgScore = answers.length
    ? answers.reduce((a, b) => a + b, 0) / answers.length
    : 1;

  const hopeWidth  = Math.max(5, Math.round(100 - (avgScore - 1) * 33));
  const skillWidth = Math.max(5, Math.round(100 - (avgScore - 1) * 28));

  document.getElementById('stat-hope').style.width  = hopeWidth + '%';
  document.getElementById('stat-skill').style.width = skillWidth + '%';

  const portfolioVals = ['-∞%', '-47%', '-89%', '-99.9%', '🪦'];
  const idx = Math.min(Math.round(avgScore), portfolioVals.length - 1);
  document.getElementById('stat-portfolio').textContent = portfolioVals[idx];
}

/* ============================================
   RESULTS
   ============================================ */

function finishQuiz() {
  const total = answers.reduce((a, b) => a + b, 0);

  const job = JOBS.find(j => total >= j.score[0] && total <= j.score[1])
            || JOBS[JOBS.length - 1];

  const verdicts = [
    { max: 18, label: 'FUNCTIONAL HUMAN', stars: '★☆☆☆☆' },
    { max: 24, label: 'CASUAL TRADER',    stars: '★★☆☆☆' },
    { max: 29, label: 'SCREEN ADDICT',    stars: '★★★☆☆' },
    { max: 33, label: 'DEGEN LEVEL 3',    stars: '★★★★☆' },
    { max: 40, label: 'FULL DEGEN',       stars: '★★★★★' }
  ];
  const verdict = verdicts.find(v => total <= v.max) || verdicts[verdicts.length - 1];

  document.getElementById('res-score').textContent     = total;
  document.getElementById('res-verdict').textContent   = verdict.label;
  document.getElementById('res-stars').textContent     = verdict.stars;
  document.getElementById('res-job-icon').textContent  = job.icon;
  document.getElementById('res-job-title').textContent = job.title;
  document.getElementById('res-job-desc').textContent  = job.desc;
  document.getElementById('res-job-salary').textContent = '💰 Avg. salary: ' + job.salary;

  renderVacancies(job.vacancies);
  showScreen('screen-results');
}

function renderVacancies(vacancies) {
  const grid = document.getElementById('vacancies-grid');
  grid.innerHTML = '';
  vacancies.forEach(v => {
    const card = document.createElement('div');
    card.className = 'vacancy-card';
    card.innerHTML = `
      <div class="vacancy-platform">&#128269; Indeed.com</div>
      <div class="vacancy-role">${v.role}</div>
      <div class="vacancy-location">&#128205; ${v.location}</div>
      <div class="vacancy-salary">${v.salary}</div>
      <a class="vacancy-apply" href="${v.url}" target="_blank" rel="noopener noreferrer">
        &#9658; VIEW JOBS ON INDEED
      </a>
    `;
    grid.appendChild(card);
  });
}

function retakeQuiz() {
  startQuiz();
}

function shareResult() {
  const title = document.getElementById('res-job-title').textContent;
  const score = document.getElementById('res-score').textContent;
  const text  = `I just took the Recruiter Career Assessment and scored ${score}/40! Apparently I should be a ${title}. 😂 Take the test yourself!`;

  if (navigator.share) {
    navigator.share({ title: 'Recruiter Result', text, url: window.location.href }).catch(() => {});
  } else {
    navigator.clipboard.writeText(text).then(() => {
      alert('Result copied to clipboard! Share it with your trading group 😄');
    }).catch(() => {
      alert(text);
    });
  }
}

/* ============================================
   SUPPORT CHAT
   ============================================ */

function toggleChat() {
  chatOpen = !chatOpen;
  const win = document.getElementById('chat-window');
  win.classList.toggle('open', chatOpen);
  if (chatOpen) {
    setTimeout(() => {
      const input = document.getElementById('chat-input');
      if (input) input.focus();
    }, 200);
  }
}

function quickQuestion(topic) {
  addUserMessage(topic);
  respondToMessage(topic);
}

function sendChat() {
  const input = document.getElementById('chat-input');
  const text  = input.value.trim();
  if (!text) return;
  input.value = '';
  addUserMessage(text);
  respondToMessage(text);
}

function addUserMessage(text) {
  const msgs = document.getElementById('chat-messages');
  const div  = document.createElement('div');
  div.className = 'chat-msg user';
  div.innerHTML = `<div class="chat-bubble">${escapeHtml(text)}</div>`;
  msgs.appendChild(div);
  scrollChat();
}

function respondToMessage(text) {
  const lower = text.toLowerCase();

  showTyping();
  setTimeout(() => {
    removeTyping();

    let reply = null;
    for (const entry of CHAT_KB) {
      if (entry.keys.some(k => lower.includes(k))) {
        reply = entry.reply;
        break;
      }
    }
    if (!reply) {
      reply = FALLBACK_REPLIES[Math.floor(Math.random() * FALLBACK_REPLIES.length)];
    }

    addBotMessage(reply);
  }, 900 + Math.random() * 600);
}

function addBotMessage(text) {
  const msgs = document.getElementById('chat-messages');
  const div  = document.createElement('div');
  div.className = 'chat-msg bot';
  div.innerHTML = `<div class="chat-bubble">${text}</div>`;
  msgs.appendChild(div);
  scrollChat();
}

function showTyping() {
  const msgs = document.getElementById('chat-messages');
  const div  = document.createElement('div');
  div.className = 'chat-msg bot';
  div.id = 'typing-msg';
  div.innerHTML = `
    <div class="typing-indicator">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>`;
  msgs.appendChild(div);
  scrollChat();
}

function removeTyping() {
  const el = document.getElementById('typing-msg');
  if (el) el.remove();
}

function scrollChat() {
  const msgs = document.getElementById('chat-messages');
  msgs.scrollTop = msgs.scrollHeight;
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ============================================
   INIT
   ============================================ */

function initSocialXLinks() {
  document.querySelectorAll('[data-social="x"]').forEach((el) => {
    const url = (SOCIAL_X_URL || '').trim();
    if (url) {
      el.href = url;
      el.classList.remove('social-x-pending');
      el.removeAttribute('title');
    } else {
      el.href = '#';
      el.classList.add('social-x-pending');
      el.title = 'X link: set SOCIAL_X_URL in script.js';
      el.addEventListener('click', (e) => e.preventDefault());
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initStars();
  initSocialXLinks();
});
