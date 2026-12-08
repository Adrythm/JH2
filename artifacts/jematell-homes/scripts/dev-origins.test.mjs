import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import config from "../next.config.mjs";

const require = createRequire(import.meta.url);
const { isCsrfOriginAllowed } = require("next/dist/server/app-render/csrf-protection");

test("preview origins permit hydration across nested Replit preview hosts", () => {
  for (const host of [
    "workspace.worf.replit.dev",
    "workspace.picard.replit.dev",
    "workspace.replit.dev",
    "127.0.0.1",
  ]) {
    assert.equal(isCsrfOriginAllowed(host, config.allowedDevOrigins), true, host);
  }
});

test("preview permissions still reject unrelated origins", () => {
  for (const host of ["example.com", "replit.dev.example.com", "fake-replit.dev"]) {
    assert.equal(isCsrfOriginAllowed(host, config.allowedDevOrigins), false, host);
  }
});
