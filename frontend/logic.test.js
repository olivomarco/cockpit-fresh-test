const { test } = require("node:test");
const assert = require("node:assert/strict");
const { remainingCount, summaryText, loadTheme, saveTheme, toggleTheme, themeLabel, isFocusShortcut } = require("./logic");

test("counts only incomplete todos", () => {
  assert.equal(remainingCount([{ done: true }, { done: false }, { done: false }]), 2);
});

test("summary text pluralises", () => {
  assert.equal(summaryText([{ done: false }]), "1 item left");
  assert.equal(summaryText([]), "0 items left");
});

function fakeStorage(initial) {
  const data = { ...initial };
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
  };
}

test("loadTheme defaults to light and ignores bad values", () => {
  assert.equal(loadTheme(fakeStorage({})), "light");
  assert.equal(loadTheme(fakeStorage({ theme: "purple" })), "light");
  assert.equal(loadTheme(fakeStorage({ theme: "dark" })), "dark");
});

test("saveTheme persists the choice", () => {
  const s = fakeStorage({});
  saveTheme(s, "dark");
  assert.equal(loadTheme(s), "dark");
});

test("loadTheme and saveTheme survive unavailable storage", () => {
  const broken = { getItem() { throw new Error("no"); }, setItem() { throw new Error("no"); } };
  assert.equal(loadTheme(broken), "light");
  saveTheme(broken, "dark");
});

test("toggleTheme flips the mode", () => {
  assert.equal(toggleTheme("light"), "dark");
  assert.equal(toggleTheme("dark"), "light");
});

test("themeLabel names the current mode and the action", () => {
  assert.equal(themeLabel("light"), "Light mode (switch to dark)");
  assert.equal(themeLabel("dark"), "Dark mode (switch to light)");
});

test("isFocusShortcut excludes editable fields and modified keys", () => {
  assert.equal(isFocusShortcut({ key: "/", target: { tagName: "BODY" } }), true);
  for (const target of [
    { tagName: "INPUT", type: "text" },
    { tagName: "INPUT", type: "search" },
    { tagName: "TEXTAREA" },
    { tagName: "SELECT" },
    { tagName: "DIV", isContentEditable: true },
  ]) {
    assert.equal(isFocusShortcut({ key: "/", target }), false);
  }
  for (const modifier of ["ctrlKey", "metaKey", "altKey"]) {
    assert.equal(isFocusShortcut({ key: "/", [modifier]: true, target: { tagName: "BODY" } }), false);
  }
  assert.equal(isFocusShortcut({ key: "a", target: { tagName: "BODY" } }), false);
});

test("isFocusShortcut accepts / on non-editable controls", () => {
  for (const type of ["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]) {
    assert.equal(isFocusShortcut({ key: "/", target: { tagName: "INPUT", type } }), true);
  }
  assert.equal(isFocusShortcut({ key: "/", target: { tagName: "BUTTON" } }), true);
});
