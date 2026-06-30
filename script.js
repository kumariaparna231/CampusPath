const suggestions = {
  coding: {
    title: "Recommended Path: CSE / IT",
    badge: "Best for software-minded students",
    why: "This path may suit you if you enjoy coding, websites, apps, AI, problem-solving and technology-based solutions.",
    skills: ["Programming basics", "Web development", "Problem solving", "Projects and GitHub"],
    questions: ["What programming support is available?", "Are project-based activities conducted?", "What placement preparation is provided?"]
  },

  electronics: {
    title: "Recommended Path: ECE",
    badge: "Best for electronics and smart-device interest",
    why: "This path may suit you if you like circuits, sensors, IoT, Arduino, communication systems, robotics and hardware-based projects.",
    skills: ["Circuit basics", "Arduino/IoT", "Embedded systems", "Communication fundamentals"],
    questions: ["What lab facilities are available?", "Are IoT or hardware projects supported?", "What software skills should ECE students learn?"]
  },

  business: {
    title: "Recommended Path: Management",
    badge: "Best for leadership and business interest",
    why: "This path may suit you if you are interested in communication, leadership, marketing, startups, teamwork and business planning.",
    skills: ["Communication", "Presentation", "Team management", "Business understanding"],
    questions: ["What activities improve communication?", "Are internships or industry visits available?", "What career guidance is provided?"]
  },

  projects: {
    title: "Recommended Path: Innovation-Focused Learning",
    badge: "Best for creative builders",
    why: "This path may suit you if you enjoy building new ideas, joining competitions, presenting projects and solving real-life problems.",
    skills: ["Idea building", "Prototype making", "Teamwork", "Presentation skills"],
    questions: ["Are hackathons or project exhibitions conducted?", "Can students build working prototypes?", "Is mentor guidance available?"]
  },

  unsure: {
    title: "Recommended Path: Explore Before Deciding",
    badge: "Best for confused students",
    why: "It is completely normal to feel confused before admission. Explore branches, ask questions, compare your interests and talk to seniors or teachers before deciding.",
    skills: ["Self-analysis", "Basic research", "Question asking", "Decision making"],
    questions: ["Which branch matches my interest?", "What are the future opportunities?", "Can I talk to a senior or counsellor?"]
  }
};

window.showSuggestion = function(type) {
  const item = suggestions[type];
  const box = document.getElementById("suggestionBox");

  if (!box) {
    alert("suggestionBox id nahi mil raha. HTML check karo.");
    return;
  }

  if (!item) {
    alert("Button value galat hai: " + type);
    return;
  }

  box.innerHTML = `
    <div class="result-badge">${item.badge}</div>
    <h3>${item.title}</h3>
    <p>${item.why}</p>

    <div class="result-grid">
      <div>
        <h4>Skills to Build</h4>
        <ul>
          ${item.skills.map(skill => `<li>${skill}</li>`).join("")}
        </ul>
      </div>

      <div>
        <h4>Questions to Ask</h4>
        <ul>
          ${item.questions.map(question => `<li>${question}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;
};

window.calculateReadiness = function() {
  const checks = document.querySelectorAll(".ready-check");
  const checked = document.querySelectorAll(".ready-check:checked").length;

  const total = checks.length;
  const score = Math.round((checked / total) * 100);

  const scoreText = document.getElementById("scoreText");
  const scoreMessage = document.getElementById("scoreMessage");
  const scoreFill = document.getElementById("scoreFill");

  scoreText.textContent = score + "%";
  scoreFill.style.width = score + "%";

  if (score === 0) {
    scoreMessage.textContent = "Start checking your admission readiness.";
  } else if (score <= 35) {
    scoreMessage.textContent = "You are at the starting stage. Explore courses, documents and admission doubts first.";
  } else if (score <= 70) {
    scoreMessage.textContent = "You are almost ready. Clear your remaining doubts before final admission.";
  } else {
    scoreMessage.textContent = "Great! You look ready to take the next step. Still verify official details before admission.";
  }
};

document.addEventListener("DOMContentLoaded", function() {
  const enquiryForm = document.getElementById("enquiryForm");

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", function(event) {
      event.preventDefault();

      const formMessage = document.getElementById("formMessage");
      formMessage.textContent = "Your enquiry has been saved successfully. Thank you!";

      enquiryForm.reset();
    });
  }
});
const helpDeskLink = document.getElementById("helpDeskLink");
const helpDeskSection = document.getElementById("help-desk");

if (helpDeskLink && helpDeskSection) {
  helpDeskLink.addEventListener("click", function(event) {
    event.preventDefault();

    helpDeskSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
}