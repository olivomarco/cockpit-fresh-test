function remainingCount(todos) {
  return todos.filter((t) => !t.done).length;
}

function summaryText(todos) {
  const n = remainingCount(todos);
  return n === 1 ? "1 item left" : `${n} items left`;
}

function pageTitle(todos) {
  const n = remainingCount(todos);
  return n === 0 ? "My todos" : `(${n}) My todos`;
}

function loadTheme(storage) {
  try {
    return storage.getItem("theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function saveTheme(storage, theme) {
  try {
    storage.setItem("theme", theme);
  } catch {}
}

function toggleTheme(theme) {
  return theme === "dark" ? "light" : "dark";
}

function themeLabel(theme) {
  return theme === "dark" ? "Dark mode (switch to light)" : "Light mode (switch to dark)";
}

if (typeof module !== "undefined") module.exports = { remainingCount, summaryText, pageTitle, loadTheme, saveTheme, toggleTheme, themeLabel };
