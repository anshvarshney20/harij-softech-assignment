"use client";

import { useCallback, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { fetchMockAssistantReply } from "@/lib/mock-ai";
import type { ChatMessage } from "@/lib/types";

const CHIPS = [
  "What are the future benefits of choosing PCM or PCB?",
  "How to balance board exams and competitive prep?",
];

function uid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function ConsultOpenAIWidget() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "w",
      role: "assistant",
      content: "Ask anything about PCM, boards, or study planning — mock replies for now.",
      createdAt: 0,
    },
  ]);
  const [pending, setPending] = useState(false);
  const sendingRef = useRef(false);
  const listRef = useRef<HTMLDivElement>(null);

  const append = useCallback((next: ChatMessage[]) => {
    setMessages((prev) => [...prev, ...next]);
    requestAnimationFrame(() => {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
    });
  }, []);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || sendingRef.current) return;
      sendingRef.current = true;
      append([{ id: uid(), role: "user", content: text, createdAt: Date.now() }]);
      setInput("");
      setPending(true);
      try {
        const { text: reply } = await fetchMockAssistantReply(text);
        append([{ id: uid(), role: "assistant", content: reply, createdAt: Date.now() }]);
      } finally {
        sendingRef.current = false;
        setPending(false);
      }
    },
    [append]
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  const onChip = (t: string) => {
    setInput(t);
    void send(t);
  };

  return (
    <section
      id="consult-open-ai"
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm"
    >
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--teal-soft)] text-[var(--teal)]">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-[var(--text)]">ConsultOpen AI</h2>
          <p className="text-xs text-[var(--text-muted)]">Suggestions auto-send like the brief.</p>
        </div>
      </div>

      <div
        ref={listRef}
        className="mb-4 max-h-40 space-y-2 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg-page)] p-3"
      >
        {messages.map((m) => (
          <div
            key={m.id}
            className={
              m.role === "user"
                ? "ml-6 rounded-xl bg-[var(--teal)] px-3 py-2 text-right text-xs font-medium text-white"
                : "mr-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs leading-relaxed text-[var(--text)]"
            }
          >
            {m.content}
          </div>
        ))}
        {pending ? (
          <p className="text-xs text-[var(--text-muted)]">Thinking…</p>
        ) : null}
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        {CHIPS.map((c) => (
          <button
            key={c}
            type="button"
            disabled={pending}
            onClick={() => onChip(c)}
            className="rounded-full border border-[var(--border)] bg-[var(--bg-page)] px-3 py-2 text-left text-xs font-medium text-[var(--text)] hover:border-[var(--teal)]/40 disabled:opacity-50"
          >
            {c}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="relative">
        <label htmlFor="co-ai-input" className="sr-only">
          Ask ConsultOpen AI
        </label>
        <textarea
          id="co-ai-input"
          rows={2}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={pending}
          placeholder="Type your specific question here..."
          className="min-h-[52px] w-full resize-none rounded-2xl border border-[var(--border)] bg-[var(--bg-page)] py-3 pl-4 pr-14 text-sm text-[var(--text)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--teal)] focus:ring-2 focus:ring-[var(--teal-ring)]"
        />
        <button
          type="submit"
          disabled={pending || !input.trim()}
          className="absolute bottom-2 right-2 inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#ff7a59] via-[#e94e89] to-[#a855f7] px-4 text-sm font-semibold text-white shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          Send
        </button>
      </form>
    </section>
  );
}
