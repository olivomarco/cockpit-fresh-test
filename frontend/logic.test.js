const { test } = require("node:test");
const assert = require("node:assert/strict");
const { remainingCount, summaryText, pageTitle, loadTheme, saveTheme, toggleTheme, themeLabel } = require("./logic");

test("counts only incomplete todos", () => {
  assert.equal(remainingCount([{ done: true }, { done: false }, { done: false }]), 2);
});

test("summary text pluralises", () => {
  assert.equal(summaryText([{ done: false }]), "1 item left");
  assert.equal(summaryText([]), "0 items left");
});

test("page title shows remaining count", () => {
  assert.equal(pageTitle([]), "My todos");
  assert.equal(pageTitle([{ done: false }, { done: false }]), "(2) My todos");
  assert.equal(pageTitle([{ done: false }, { done: true }, { done: false }]), "(2) My todos");
  assert.equal(pageTitle([{ done: true }]), "My todos");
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
