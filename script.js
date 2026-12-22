const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

// Start with the device theme
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
root.dataset.theme = prefersDark ? "dark" : "light";

toggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
});
