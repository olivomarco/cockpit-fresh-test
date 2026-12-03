function remainingCount(todos) {
  return todos.filter((t) => !t.done).length;
}

function summaryText(todos) {
  const n = remainingCount(todos);
  return n === 1 ? "1 item left" : `${n} items left`;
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

function isFocusShortcut(event) {
  if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return false;
  const t = event.target;
  if (!t) return true;
  if (t.isContentEditable || ["TEXTAREA", "SELECT"].includes(t.tagName)) return false;
  return t.tagName !== "INPUT" || ["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"].includes(t.type);
}

if (typeof module !== "undefined") module.exports = { remainingCount, summaryText, loadTheme, saveTheme, toggleTheme, themeLabel, isFocusShortcut };
