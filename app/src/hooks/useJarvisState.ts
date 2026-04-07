import { useCallback, useEffect, useReducer, useState } from "react";
import { runCommand } from "../lib/commands";
import { loadJson, saveJson } from "../lib/storage";
import type { ChatMessage, Todo } from "../types";

const KEY_MESSAGES = "messages";
const KEY_TODOS = "todos";

function uid(): string {
  return crypto.randomUUID();
}

const welcome: ChatMessage = {
  id: uid(),
  role: "assistant",
  text: "Mini-Jarvis bereit. Tippe `hilfe` für Befehle.",
  createdAt: Date.now(),
};

type JarvisState = {
  messages: ChatMessage[];
  todos: Todo[];
};

type Action =
  | { type: "hydrate"; messages: ChatMessage[]; todos: Todo[] }
  | { type: "send"; text: string };

function reducer(state: JarvisState, action: Action): JarvisState {
  switch (action.type) {
    case "hydrate":
      return {
        messages:
          action.messages.length > 0 ? action.messages : [welcome],
        todos: action.todos,
      };
    case "send": {
      const trimmed = action.text.trim();
      if (!trimmed) return state;

      const userMsg: ChatMessage = {
        id: uid(),
        role: "user",
        text: trimmed,
        createdAt: Date.now(),
      };

      const { reply, nextTodos } = runCommand(trimmed, state.todos);
      const assistantMsg: ChatMessage = {
        id: uid(),
        role: "assistant",
        text: reply,
        createdAt: Date.now(),
      };

      return {
        messages: [...state.messages, userMsg, assistantMsg],
        todos: nextTodos,
      };
    }
    default:
      return state;
  }
}

export function useJarvisState() {
  const [state, dispatch] = useReducer(reducer, {
    messages: [welcome],
    todos: [] as Todo[],
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const storedMsgs = loadJson<ChatMessage[] | null>(KEY_MESSAGES, null);
    const storedTodos = loadJson<Todo[]>(KEY_TODOS, []);
    dispatch({
      type: "hydrate",
      messages: storedMsgs ?? [],
      todos: storedTodos,
    });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveJson(KEY_MESSAGES, state.messages);
  }, [state.messages, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveJson(KEY_TODOS, state.todos);
  }, [state.todos, hydrated]);

  const send = useCallback((text: string) => {
    dispatch({ type: "send", text });
  }, []);

  return { messages: state.messages, send, hydrated };
}
