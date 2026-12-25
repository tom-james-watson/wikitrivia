import assert from "node:assert/strict";
import { test } from "node:test";
import { formatTimelineYear } from "../lib/timeline-year";

test("formatTimelineYear converts astronomical BCE years", () => {
  assert.equal(formatTimelineYear(-205), "206 BCE");
  assert.equal(formatTimelineYear(-322), "323 BCE");
  assert.equal(formatTimelineYear(-1), "2 BCE");
});

test("formatTimelineYear handles the BCE/CE boundary", () => {
  assert.equal(formatTimelineYear(0), "1 BCE");
  assert.equal(formatTimelineYear(1), "1");
});

test("formatTimelineYear leaves modern years unchanged", () => {
  assert.equal(formatTimelineYear(2026), "2026");
});
