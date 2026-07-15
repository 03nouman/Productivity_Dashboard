const dashboardView = document.getElementById("dashboard-view");
const featureContainer = document.querySelector(".feature-container");
const featureScreens = Array.from(document.querySelectorAll(".feature-screen"));
const featureCards = Array.from(document.querySelectorAll(".feature-card"));
const navItems = Array.from(document.querySelectorAll(".nav-item"));
const backButtons = Array.from(document.querySelectorAll(".back-button"));

const featureMap = {
  todo: "todo-screen",
  planner: "planner-screen",
  quote: "quote-screen",
  pomodoro: "pomodoro-screen",
  weather: "weather-screen",
  datetime: "datetime-screen",
  goals: "goals-screen",
};

function setActiveFeature(featureId) {
  const targetScreenId = featureMap[featureId];
  if (!targetScreenId) return;

  dashboardView.style.display = "none";
  featureContainer.style.display = "grid";

  featureScreens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === targetScreenId);
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.feature === featureId);
  });

  featureCards.forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.feature === featureId);
  });
}

function showDashboard() {
  dashboardView.style.display = "grid";
  featureContainer.style.display = "none";

  featureScreens.forEach((screen) => {
    screen.classList.remove("active");
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.feature === "overview");
  });

  featureCards.forEach((card) => {
    card.classList.remove("is-selected");
  });
}

featureCards.forEach((card) => {
  card.addEventListener("click", () => {
    setActiveFeature(card.dataset.feature);
  });
});

navItems.forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();

    if (item.dataset.feature === "overview") {
      showDashboard();
      return;
    }

    setActiveFeature(item.dataset.feature);
  });
});

backButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showDashboard();
  });
});

showDashboard();
