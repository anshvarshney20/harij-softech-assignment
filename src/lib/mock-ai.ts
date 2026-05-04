/** Structured like a future `/api/chat` response. */
export async function fetchMockAssistantReply(
  userText: string
): Promise<{ text: string }> {
  const trimmed = userText.trim();
  await new Promise((r) => setTimeout(r, 650 + Math.random() * 400));

  if (!trimmed) {
    return { text: "Add a short prompt and I can suggest the next step." };
  }

  const lower = trimmed.toLowerCase();
  if (lower.includes("goal")) {
    return {
      text: "Great focus. Try one outcome for this week, one metric, and one blocker you want help with.",
    };
  }
  if (lower.includes("checklist") || lower.includes("task")) {
    return {
      text: "Work top to bottom on the checklist. Each item unlocks the next so progress stays intentional.",
    };
  }
  if (lower.includes("progress") || lower.includes("percent")) {
    return {
      text: "Progress updates as you complete tasks. The ring mirrors the bar so you always see the same completion signal.",
    };
  }

  return {
    text: `I received: “${trimmed.slice(0, 120)}${trimmed.length > 120 ? "…" : ""}”. Here is a mock model reply you can swap for a real API later.`,
  };
}
