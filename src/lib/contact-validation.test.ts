import test from "node:test";
import assert from "node:assert/strict";
import {
  validateContactPayload,
  isHoneypotTriggered,
  buildContactEmailBody,
} from "./contact-validation.ts";

const valid = {
  name: "Jordan Smith",
  email: "jordan@example.com",
  organisation: "Example Ltd",
  message: "This is a perfectly ordinary enquiry message.",
};

test("accepts a valid payload", () => {
  const result = validateContactPayload(valid);
  assert.equal(result.ok, true);
});

test("trims fields and treats blank organisation as absent", () => {
  const result = validateContactPayload({
    ...valid,
    name: "  Jordan Smith  ",
    organisation: "   ",
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.name, "Jordan Smith");
    assert.equal(result.data.organisation, null);
  }
});

test("rejects empty name", () => {
  const result = validateContactPayload({ ...valid, name: "" });
  assert.equal(result.ok, false);
  if (!result.ok) assert.ok(result.fieldErrors.name);
});

test("rejects invalid email", () => {
  const result = validateContactPayload({ ...valid, email: "not-an-email" });
  assert.equal(result.ok, false);
  if (!result.ok) assert.ok(result.fieldErrors.email);
});

test("rejects missing message", () => {
  const result = validateContactPayload({ ...valid, message: "" });
  assert.equal(result.ok, false);
  if (!result.ok) assert.ok(result.fieldErrors.message);
});

test("rejects message below minimum length", () => {
  const result = validateContactPayload({ ...valid, message: "too short" });
  assert.equal(result.ok, false);
  if (!result.ok) assert.ok(result.fieldErrors.message);
});

test("rejects message above maximum length", () => {
  const result = validateContactPayload({ ...valid, message: "a".repeat(5001) });
  assert.equal(result.ok, false);
  if (!result.ok) assert.ok(result.fieldErrors.message);
});

test("accepts message at exactly the maximum length", () => {
  const result = validateContactPayload({ ...valid, message: "a".repeat(5000) });
  assert.equal(result.ok, true);
});

test("rejects organisation above maximum length", () => {
  const result = validateContactPayload({ ...valid, organisation: "a".repeat(151) });
  assert.equal(result.ok, false);
  if (!result.ok) assert.ok(result.fieldErrors.organisation);
});

test("honeypot: untouched field is not triggered", () => {
  assert.equal(isHoneypotTriggered({ ...valid, website: "" }), false);
  assert.equal(isHoneypotTriggered({ ...valid }), false);
});

test("honeypot: filled field is triggered", () => {
  assert.equal(isHoneypotTriggered({ ...valid, website: "http://spam.example" }), true);
});

test("email body includes organisation when present", () => {
  const result = validateContactPayload(valid);
  assert.equal(result.ok, true);
  if (!result.ok) return;
  const body = buildContactEmailBody(result.data, {
    submittedAt: "2026-08-01T00:00:00.000Z",
    site: "https://brandsleeks.com",
  });
  assert.match(body, /Organisation: Example Ltd/);
  assert.match(body, /Name: Jordan Smith/);
  assert.match(body, /Message:\nThis is a perfectly ordinary enquiry message\./);
});

test("email body omits organisation line when absent", () => {
  const result = validateContactPayload({ ...valid, organisation: "" });
  assert.equal(result.ok, true);
  if (!result.ok) return;
  const body = buildContactEmailBody(result.data, {
    submittedAt: "2026-08-01T00:00:00.000Z",
    site: "https://brandsleeks.com",
  });
  assert.doesNotMatch(body, /Organisation:/);
});
