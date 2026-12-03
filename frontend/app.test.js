const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function startApp(window) {
  const elements = Object.fromEntries(
    ["todo-list", "summary", "add-form", "new-title", "theme-toggle", "shortcut-enabled"].map((id) => [id, {
      addEventListener(type, handler) { this[type] = handler; },
      replaceChildren() {},
      setAttribute(name, value) { this[name] = value; },
    }]),
  );
  const document = {
    getElementById: (id) => elements[id],
    documentElement: { dataset: {} },
    addEventListener(type, handler) { this[type] = handler; },
  };
  const context = vm.createContext({
    document,
    window,
    fetch: async () => ({ json: async () => [] }),
  });
  for (const file of ["logic.js", "app.js"]) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, file), "utf8"), context);
  }
  elements["shortcut-enabled"].checked = true;
  return { document, input: elements["new-title"], button: elements["theme-toggle"], shortcut: elements["shortcut-enabled"], root: document.documentElement };
}

test("theme remains usable when accessing localStorage throws on startup", () => {
  const window = { get localStorage() { throw new Error("blocked"); } };
  const { button, root } = startApp(window);
  assert.equal(root.dataset.theme, "light");
  assert.equal(button.textContent, "Light mode (switch to dark)");
  assert.equal(button["aria-pressed"], undefined);
  button.click();
  assert.equal(root.dataset.theme, "dark");
  assert.equal(button.textContent, "Dark mode (switch to light)");
  assert.equal(button["aria-pressed"], undefined);
});

test("theme updates if accessing localStorage becomes blocked after startup", () => {
  let blocked = false;
  const storage = { getItem: () => "dark", setItem() {} };
  const window = { get localStorage() {
    if (blocked) throw new Error("blocked");
    return storage;
  } };
  const { button, root } = startApp(window);
  assert.equal(root.dataset.theme, "dark");
  assert.equal(button.textContent, "Dark mode (switch to light)");
  assert.equal(button["aria-pressed"], undefined);
  blocked = true;
  button.click();
  assert.equal(root.dataset.theme, "light");
  assert.equal(button.textContent, "Light mode (switch to dark)");
  assert.equal(button["aria-pressed"], undefined);
});

test("theme choice persists across page loads", () => {
  let saved = null;
  const window = { localStorage: {
    getItem: () => saved,
    setItem: (key, value) => { saved = value; },
  } };
  const first = startApp(window);
  first.button.click();
  const second = startApp(window);
  assert.equal(second.root.dataset.theme, "dark");
  assert.equal(second.button.textContent, "Dark mode (switch to light)");
  assert.equal(second.button["aria-pressed"], undefined);
});

test("pressing / on a todo checkbox focuses the new todo input", () => {
  const { document, input } = startApp({ localStorage: null });
  let focused = false, prevented = false;
  input.focus = () => { focused = true; };
  document.keydown({ key: "/", target: { tagName: "INPUT", type: "checkbox" }, preventDefault() { prevented = true; } });
  assert.ok(focused && prevented);
});

test("typing / in a text input is not intercepted", () => {
  const { document, input } = startApp({ localStorage: null });
  let focused = false, prevented = false;
  input.focus = () => { focused = true; };
  document.keydown({ key: "/", target: { tagName: "INPUT", type: "text" }, preventDefault() { prevented = true; } });
  assert.equal(focused, false);
  assert.equal(prevented, false);
});

test("the shortcut can be disabled and enabled again", () => {
  const { document, input, shortcut } = startApp({ localStorage: null });
  let focused = false, prevented = false;
  input.focus = () => { focused = true; };
  const pressSlash = () => document.keydown({ key: "/", target: { tagName: "BODY" }, preventDefault() { prevented = true; } });
  shortcut.checked = false;
  pressSlash();
  assert.equal(focused, false);
  assert.equal(prevented, false);
  shortcut.checked = true;
  pressSlash();
  assert.equal(focused, true);
  assert.equal(prevented, true);
});
