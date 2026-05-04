import { describe, expect, it } from "vitest";
import { fetchMockAssistantReply } from "./mock-ai";

describe("fetchMockAssistantReply", () => {
  it("returns text for empty input", async () => {
    const r = await fetchMockAssistantReply("   ");
    expect(r.text.length).toBeGreaterThan(0);
  });

  it("responds to goal-related prompts", async () => {
    const r = await fetchMockAssistantReply("I need help with my goals");
    expect(r.text.toLowerCase()).toMatch(/outcome|week|metric|blocker/);
  });

  it("echoes long generic prompts with mock framing", async () => {
    const long = "hello ".repeat(40);
    const r = await fetchMockAssistantReply(long);
    expect(r.text).toContain("mock");
  });
});
