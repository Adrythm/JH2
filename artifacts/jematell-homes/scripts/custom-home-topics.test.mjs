import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";

// Use the workspace's existing compiler, without introducing a test framework.
const require = createRequire(import.meta.url);
const { build } = createRequire(new URL("../../api-server/package.json", import.meta.url))("esbuild");
const { outputFiles } = await build({
  entryPoints: [fileURLToPath(new URL("../src/components/CustomHomeTopics.tsx", import.meta.url))],
  bundle: true,
  write: false,
  platform: "node",
  format: "cjs",
  jsx: "automatic",
  packages: "external",
  loader: { ".css": "empty" },
  plugins: [{
    name: "test-next-link",
    setup(build) {
      build.onResolve({ filter: /^next\/link$/ }, () => ({ path: "next/link", namespace: "test" }));
      build.onLoad({ filter: /.*/, namespace: "test" }, () => ({
        resolveDir: fileURLToPath(new URL("../", import.meta.url)),
        contents: `const React = require("react");
          module.exports = function Link({prefetch, children, ...props}) {
            return React.createElement("a", props, children);
          };`,
        loader: "js",
      }));
    },
  }],
});
const module = { exports: {} };
new Function("require", "module", "exports", outputFiles[0].text)(require, module, module.exports);
const { CustomHomeTopics } = module.exports;
const topics = [
  { id: "choosing", label: "Choosing a builder", items: [{ to: "/faq/choosing", label: "How do I choose?", kind: "faq" }] },
  { id: "budget", label: "Budget", items: [{ to: "/faq/budget", label: "How do loans work?", kind: "faq", blurb: "A real answer." }] },
  { id: "places", label: "Places", items: [{ to: "/where-we-build/scottsdale", label: "Scottsdale", kind: "service" }] },
];

test("city resources reuse the topic browser with their own heading and labels", () => {
  const html = renderToStaticMarkup(React.createElement(CustomHomeTopics, {
    topics,
    title: "Building in Scottsdale",
    lead: "Local building resources.",
    id: "region-building-resources",
    testId: "region-interlink",
    tabListLabel: "Choose a building topic for Scottsdale",
  }));
  const document = new JSDOM(html).window.document;
  assert.equal(document.querySelector("h2").textContent, "Building in Scottsdale");
  assert.equal(document.querySelector(".ch-topics__lead").textContent, "Local building resources.");
  assert.equal(document.querySelector("section").id, "region-building-resources");
  assert.equal(document.querySelector("section").dataset.testid, "region-interlink");
  assert.equal(document.querySelector('[role="tablist"]').getAttribute("aria-label"), "Choose a building topic for Scottsdale");
  assert.deepEqual(Array.from(document.querySelectorAll(".ch-topics__count"), el => el.textContent), ["01", "02", "03"]);
  for (const topic of topics) {
    for (const item of topic.items) assert.ok(document.querySelector(`a[href="${item.to}"]`));
  }
});

test("server rendering preserves every topic and resource with one visible panel", () => {
  const html = renderToStaticMarkup(React.createElement(CustomHomeTopics, { topics }));
  const document = new JSDOM(html).window.document;
  assert.equal(document.querySelectorAll('[role="tab"]').length, 3);
  assert.equal(document.querySelectorAll('[role="tabpanel"]:not([hidden])').length, 1);
  for (const topic of topics) {
    assert.ok(document.querySelector(`a[href="${topic.items[0].to}"]`));
  }
  for (const href of ["/faq", "/where-we-build", "/guides/how-to-build-a-custom-home-in-arizona"]) {
    assert.ok(document.querySelector(`a[href="${href}"]`));
  }
  for (const tab of document.querySelectorAll('[role="tab"]')) {
    const panel = document.getElementById(tab.getAttribute("aria-controls"));
    assert.equal(panel.getAttribute("aria-labelledby"), tab.id);
  }
  assert.equal(renderToStaticMarkup(React.createElement(CustomHomeTopics, { topics: [] })), "");
});

test("topic selection and keyboard navigation update the visible panel and focus", async () => {
  const dom = new JSDOM("<div id='root'></div>", { url: "https://example.test" });
  const globals = ["window", "document", "HTMLElement", "IS_REACT_ACT_ENVIRONMENT"];
  const previous = globals.map((key) => Object.getOwnPropertyDescriptor(globalThis, key));
  for (const key of globals) {
    Object.defineProperty(globalThis, key, {
      configurable: true, writable: true,
      value: key === "IS_REACT_ACT_ENVIRONMENT" ? true : dom.window[key],
    });
  }
  const root = createRoot(dom.window.document.getElementById("root"));
  try {
    await act(() => root.render(React.createElement(CustomHomeTopics, { topics })));
    const tabs = [...document.querySelectorAll('[role="tab"]')];
    const selected = () => tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
    const key = async (value) => {
      await act(() => tabs[selected()].dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: value, bubbles: true })));
    };
    await act(() => tabs[1].click());
    assert.equal(selected(), 1);
    assert.equal(document.querySelector('[role="tabpanel"]:not([hidden]) h3').textContent, "Budget");
    await key("ArrowDown");
    assert.equal(selected(), 2);
    assert.equal(document.activeElement, tabs[2]);
    await key("ArrowRight");
    assert.equal(selected(), 0);
    await key("End");
    assert.equal(selected(), 2);
    await key("Home");
    assert.equal(selected(), 0);
    await key("ArrowUp");
    assert.equal(selected(), 2);
    await key("ArrowLeft");
    assert.equal(selected(), 1);
    assert.equal(tabs.filter((tab) => tab.tabIndex === 0).length, 1);
    assert.equal(document.querySelectorAll('[role="tabpanel"]:not([hidden])').length, 1);
  } finally {
    await act(() => root.unmount());
    dom.window.close();
    globals.forEach((key, index) => {
      if (previous[index]) Object.defineProperty(globalThis, key, previous[index]);
      else delete globalThis[key];
    });
  }
});
