const root = document.documentElement;
const countOutput = document.getElementById("click-count");
const countBtn = document.getElementById("count-btn");
const resetBtn = document.getElementById("reset-btn");
const themeToggleBtn = document.getElementById("theme-toggle");

const THEME_STORAGE_KEY = "theme";
let clickCount = 0;

function readSavedTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  if (isDark) {
    root.setAttribute("data-theme", "dark");
  } else {
    root.removeAttribute("data-theme");
  }

  themeToggleBtn.setAttribute("aria-pressed", String(isDark));
  themeToggleBtn.textContent = isDark ? "Tema claro" : "Tema escuro";
}

function updateCounter(nextCount) {
  clickCount = nextCount;
  countOutput.textContent = String(clickCount);
}

const initialTheme = readSavedTheme() === "dark" ? "dark" : "light";
applyTheme(initialTheme);

countBtn.addEventListener("click", () => {
  updateCounter(clickCount + 1);
});

resetBtn.addEventListener("click", () => {
  updateCounter(0);
});

themeToggleBtn.addEventListener("click", () => {
  const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  saveTheme(nextTheme);
});
