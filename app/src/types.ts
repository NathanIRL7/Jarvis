export type Role = "user" | "assistant";

export type ChatMessage = {
  id: string;
  role: Role;
  text: string;
  createdAt: number;
};

export type Todo = {
  id: string;
  text: string;
  createdAt: number;
};
