export type SessionPhase = "start" | "continue" | "completed";

export type TaskItem = {
  id: string;
  title: string;
  completed: boolean;
};

export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
};
