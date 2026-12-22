const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

root.dataset.theme = "light";

toggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
});
