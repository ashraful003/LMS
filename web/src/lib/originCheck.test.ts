import assert from "node:assert/strict";
import { test } from "node:test";
import { configuredOrigins, originAllowed } from "./originCheck.ts";

const plain = { urlHost: "localhost:3100", host: "localhost:3100", forwardedHost: null };

test("a request from the site's own address is allowed, and so is one without an Origin", () => {
  assert.equal(originAllowed("http://localhost:3100", plain), true);
  assert.equal(originAllowed(null, plain), true);
});

test("another site is refused, whatever it claims", () => {
  assert.equal(originAllowed("https://evil.example", plain), false);
  assert.equal(originAllowed("https://localhost:3100.evil.example", plain), false);
  assert.equal(originAllowed("null", plain), false);
  assert.equal(originAllowed("not an address", plain), false);
});

test("behind a proxy the host the visitor used comes in X-Forwarded-Host", () => {
  const proxied = { urlHost: "proshikhon-web.onrender.com", host: "proshikhon-web.onrender.com", forwardedHost: "lms-web-ashraful003.vercel.app" };
  assert.equal(originAllowed("https://lms-web-ashraful003.vercel.app", proxied), true);
  assert.equal(originAllowed("https://proshikhon-web.onrender.com", proxied), true);
  assert.equal(originAllowed("https://evil.example", proxied), false);
  // the proxy chain's list: any of its hosts counts
  assert.equal(originAllowed("https://a.example", { ...proxied, forwardedHost: "a.example, b.example" }), true);
  assert.equal(originAllowed("https://b.example", { ...proxied, forwardedHost: "a.example, b.example" }), true);
});

test("hosts compare without regard to case", () => {
  assert.equal(originAllowed("https://LMS-Web.Example", { ...plain, forwardedHost: "lms-web.example" }), true);
});

test("TRUSTED_ORIGINS adds addresses by hand", () => {
  const manual = { ...plain, extraOrigins: "https://one.example, https://two.example https://bad value" };
  assert.equal(originAllowed("https://one.example", manual), true);
  assert.equal(originAllowed("https://two.example", manual), true);
  assert.equal(originAllowed("https://three.example", manual), false);
  assert.equal(originAllowed("https://one.example", plain), false);
});

test("settings: TRUSTED_ORIGINS and the host names Vercel puts in the environment", () => {
  const settings = configuredOrigins({
    TRUSTED_ORIGINS: "https://own.example",
    VERCEL_URL: "lms-web-abc123.vercel.app",
    VERCEL_PROJECT_PRODUCTION_URL: "lms-web.vercel.app",
  });
  for (const origin of ["https://own.example", "https://lms-web-abc123.vercel.app", "https://lms-web.vercel.app"]) {
    assert.equal(originAllowed(origin, { urlHost: "upstream.example", host: "upstream.example", forwardedHost: null, extraOrigins: settings }), true, origin);
  }
  assert.equal(originAllowed("https://evil.example", { urlHost: "upstream.example", host: "upstream.example", forwardedHost: null, extraOrigins: settings }), false);
  assert.equal(configuredOrigins({}).trim(), "");
});
