const routes = {
  home: { view: "homeView", title: "NIA Youth Transition" },
  school: { view: "schoolView", title: "NIA School Profile" },
  profile: { view: "profileView", title: "Transition Readiness Profile" },
  passport: { view: "passportView", title: "Afrique Passport" },
  dashboard: { view: "dashboardView", title: "Cohort Dashboard" },
  life: { view: "lifeView", title: "NIA Youth Transition" }
};

const doorConfig = {
  "Know Yourself": {
    badge: "Self-Aware Starter",
    proof: "My Strength Signals Map",
    next: "Write three moments that show what you are good at, then discuss one with a trusted adult.",
    parent: "Encourage the learner to name real strengths from daily life before pushing them toward a pathway.",
    teacher: "Support with self-awareness prompts and examples from class participation, discipline, and effort."
  },
  "Belong Well": {
    badge: "Belonging & Boundaries Builder",
    proof: "My Support Circle Map",
    next: "Name three people who can support your pathway decision and what each person can help with.",
    parent: "Help the learner feel safe enough to discuss peer pressure, family expectations, and uncertainty.",
    teacher: "Watch for peer influence or confidence issues that may affect pathway decision-making."
  },
  "Future Ready": {
    badge: "Future Ready Explorer",
    proof: "My Pathway Reflection Note",
    next: "Compare two senior school pathway options using your strengths, interests, and current subjects.",
    parent: "Discuss possible pathways without treating the first answer as final. Look for evidence, not pressure.",
    teacher: "Guide the learner to connect subject strengths, learning habits, and possible senior school tracks."
  },
  "Solve & Build": {
    badge: "Initiative Explorer",
    proof: "My Problem-Solving Evidence Card",
    next: "Choose one small problem at school or home and write how you would improve it.",
    parent: "Notice where the learner shows creativity, practical initiative, or enterprise curiosity.",
    teacher: "Offer project-based reflection tasks where the learner can show initiative and practical thinking."
  },
  "Lead With Others": {
    badge: "Young Leader Signal",
    proof: "My Responsibility Evidence Card",
    next: "Name one responsibility you can take this week and what evidence will show you followed through.",
    parent: "Give the learner a real responsibility and review what they learned from doing it.",
    teacher: "Look for teamwork, service, facilitation, and follow-through signals in group settings."
  }
};

const demoLearners = [
  {
    name: "Amina Otieno",
    school: "Umoja Junior School",
    county: "Nairobi",
    grade: "Grade 9",
    strengths: "People trust me to organise group work and remind others what needs to be done.",
    interests: "Business studies, writing, class projects, and helping classmates understand work.",
    pressure: "I worry that I may choose the wrong pathway because everyone has different advice.",
    support: "My class teacher, my mother, and my cousin in senior school.",
    confidence: 7,
    pressureLevel: 6,
    digital: 6,
    helpSeeking: 7,
    door: "Future Ready",
    createdAt: new Date().toISOString()
  },
  {
    name: "Brian Mwangi",
    school: "Mavuno Junior School",
    county: "Kiambu",
    grade: "Grade 9",
    strengths: "I like repairing things, testing ideas, and helping with small technical problems.",
    interests: "Science, technical work, agriculture projects, and making things work better.",
    pressure: "I compare myself with students who score higher in exams.",
    support: "My uncle, science teacher, and a church mentor.",
    confidence: 6,
    pressureLevel: 7,
    digital: 5,
    helpSeeking: 5,
    door: "Solve & Build",
    createdAt: new Date().toISOString()
  },
  {
    name: "Neema Wanjiku",
    school: "Baraka Junior School",
    county: "Nakuru",
    grade: "Grade 9",
    strengths: "People trust me to listen, calm arguments, and speak for the group.",
    interests: "Social studies, debate, music, and community service.",
    pressure: "Sometimes friends influence what I think I should choose.",
    support: "My grandmother, class teacher, and best friend.",
    confidence: 8,
    pressureLevel: 4,
    digital: 7,
    helpSeeking: 8,
    door: "Lead With Others",
    createdAt: new Date().toISOString()
  }
];

let learners = JSON.parse(localStorage.getItem("niaSchoolLearners") || "[]");
let currentLearner = JSON.parse(localStorage.getItem("niaSchoolCurrent") || "null");

function saveState() {
  localStorage.setItem("niaSchoolLearners", JSON.stringify(learners));
  localStorage.setItem("niaSchoolCurrent", JSON.stringify(currentLearner));
}

function setRoute(route) {
  const config = routes[route] || routes.home;
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  document.getElementById(config.view).classList.add("active");
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.route === route);
  });
  document.getElementById("pageTitle").textContent = config.title;
  if (route === "profile") renderProfile();
  if (route === "passport") renderPassport();
  if (route === "dashboard") renderDashboard();
}

function makePassportId(index) {
  return `AYTE-SCH-2026-${String(index + 1).padStart(6, "0")}`;
}

function summarizeText(text, fallback) {
  const clean = (text || "").trim();
  if (!clean) return fallback;
  return clean.length > 170 ? `${clean.slice(0, 170)}...` : clean;
}

function supportNeed(learner) {
  if (Number(learner.helpSeeking) <= 4 || Number(learner.pressureLevel) >= 8) return "High";
  if (Number(learner.helpSeeking) <= 6 || Number(learner.pressureLevel) >= 6) return "Moderate";
  return "Light";
}

function renderProfile() {
  const empty = document.getElementById("emptyProfile");
  const content = document.getElementById("profileContent");
  if (!currentLearner) {
    empty.classList.remove("hidden");
    content.classList.add("hidden");
    return;
  }

  const config = doorConfig[currentLearner.door] || doorConfig["Know Yourself"];
  empty.classList.add("hidden");
  content.classList.remove("hidden");

  document.getElementById("profileName").textContent = currentLearner.name;
  document.getElementById("profileMeta").textContent = `${currentLearner.grade} | ${currentLearner.school} | ${currentLearner.county || "County not set"}`;
  document.getElementById("profileBadge").textContent = config.badge;
  document.getElementById("confidenceScore").textContent = `${currentLearner.confidence}/10`;
  document.getElementById("pressureScore").textContent = `${currentLearner.pressureLevel}/10`;
  document.getElementById("digitalScore").textContent = `${currentLearner.digital}/10`;
  document.getElementById("supportScore").textContent = `${currentLearner.helpSeeking}/10`;
  document.getElementById("recommendedDoor").textContent = currentLearner.door;
  document.getElementById("strengthSummary").textContent = summarizeText(currentLearner.strengths, "Strength signals not yet captured.");
  document.getElementById("pathwaySummary").textContent = summarizeText(currentLearner.interests, "Pathway interests not yet captured.");
  document.getElementById("supportSummary").textContent = `${supportNeed(currentLearner)} support need. ${summarizeText(currentLearner.support, "Support circle not yet named.")}`;
  document.getElementById("nextAction").textContent = config.next;
  document.getElementById("parentSummary").textContent = `${config.parent} Current pressure note: ${summarizeText(currentLearner.pressure, "No pressure note captured.")}`;
  document.getElementById("teacherSummary").textContent = `${config.teacher} Suggested guidance door: ${currentLearner.door}. Support level: ${supportNeed(currentLearner)}.`;
  document.getElementById("proofTask").textContent = config.proof;
}

function renderPassport() {
  if (!currentLearner) return;
  const index = learners.findIndex((learner) => learner.createdAt === currentLearner.createdAt);
  const config = doorConfig[currentLearner.door] || doorConfig["Know Yourself"];
  document.getElementById("passportName").textContent = currentLearner.name;
  document.getElementById("passportId").textContent = makePassportId(Math.max(index, 0));
  document.getElementById("passportDoor").textContent = currentLearner.door;
  document.getElementById("passportBadge").textContent = config.badge;
  document.getElementById("passportProof").textContent = config.proof;
  document.getElementById("passportTimeline").innerHTML = `
    <div class="timeline-item"><span></span><p>NIA School profile created for ${currentLearner.grade} transition reflection.</p></div>
    <div class="timeline-item"><span></span><p>${config.badge} badge unlocked through self-built reflection evidence.</p></div>
    <div class="timeline-item"><span></span><p>Next proof task: ${config.proof}.</p></div>
  `;
}

function renderDashboard() {
  document.getElementById("metricProfiles").textContent = learners.length;
  document.getElementById("metricSupport").textContent = learners.filter((learner) => supportNeed(learner) === "High").length;
  document.getElementById("metricBadges").textContent = learners.length;

  const counts = Object.keys(doorConfig).reduce((acc, door) => ({ ...acc, [door]: 0 }), {});
  learners.forEach((learner) => {
    counts[learner.door] = (counts[learner.door] || 0) + 1;
  });

  const topDoor = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  document.getElementById("metricDoor").textContent = topDoor && topDoor[1] ? topDoor[0] : "None";

  const max = Math.max(...Object.values(counts), 1);
  document.getElementById("barChart").innerHTML = Object.entries(counts).map(([door, count]) => `
    <div class="bar-row">
      <span>${door}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${(count / max) * 100}%"></div></div>
      <strong>${count}</strong>
    </div>
  `).join("");

  document.getElementById("learnerList").innerHTML = learners.length ? learners.map((learner, index) => {
    const config = doorConfig[learner.door] || doorConfig["Know Yourself"];
    return `
      <button class="learner-row" data-index="${index}">
        <span><strong>${learner.name}</strong><span>${learner.school} | ${learner.door}</span></span>
        <span><strong>${config.badge}</strong><span>${supportNeed(learner)} support</span></span>
      </button>
    `;
  }).join("") : "<p class='soft'>No learner profiles yet. Load demo learners or create a profile.</p>";
}

document.addEventListener("click", (event) => {
  const routeButton = event.target.closest("[data-route]");
  if (routeButton) {
    setRoute(routeButton.dataset.route);
  }

  const learnerRow = event.target.closest(".learner-row");
  if (learnerRow) {
    currentLearner = learners[Number(learnerRow.dataset.index)];
    saveState();
    setRoute("profile");
  }
});

document.querySelectorAll('input[type="range"]').forEach((range) => {
  range.addEventListener("input", () => {
    document.querySelector(`[data-for="${range.name}"]`).textContent = `${range.value}/10`;
  });
});

document.getElementById("niaForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const learner = Object.fromEntries(data.entries());
  learner.confidence = Number(learner.confidence);
  learner.pressureLevel = Number(learner.pressureLevel);
  learner.digital = Number(learner.digital);
  learner.helpSeeking = Number(learner.helpSeeking);
  learner.createdAt = new Date().toISOString();

  learners.unshift(learner);
  currentLearner = learner;
  saveState();
  setRoute("profile");
});

document.getElementById("seedDemoBtn").addEventListener("click", () => {
  learners = [...demoLearners, ...learners];
  currentLearner = demoLearners[0];
  saveState();
  setRoute("dashboard");
});

renderProfile();
renderPassport();
renderDashboard();
