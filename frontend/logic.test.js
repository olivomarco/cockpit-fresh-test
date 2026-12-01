const { test } = require("node:test");
const assert = require("node:assert/strict");
const { remainingCount, summaryText, pageTitle } = require("./logic");

test("counts only incomplete todos", () => {
  assert.equal(remainingCount([{ done: true }, { done: false }, { done: false }]), 2);
});

test("summary text pluralises", () => {
  assert.equal(summaryText([{ done: false }]), "1 item left");
  assert.equal(summaryText([]), "0 items left");
});

test("page title shows remaining count", () => {
  assert.equal(pageTitle([]), "Todo");
  assert.equal(pageTitle([{ done: false }, { done: false }]), "(2) Todo");
  assert.equal(pageTitle([{ done: false }, { done: true }, { done: false }]), "(2) Todo");
  assert.equal(pageTitle([{ done: true }]), "Todo");
});
