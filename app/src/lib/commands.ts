import type { Todo } from "../types";

export type CommandOutcome = {
  reply: string;
  nextTodos: Todo[];
};

function newId(): string {
  return crypto.randomUUID();
}

const HELP = `Verfügbare Befehle:
• hilfe — diese Übersicht
• zeit — aktuelle lokale Zeit
• todo add <Text> — Todo hinzufügen
• todo list — alle Todos anzeigen
• todo delete <id> — Todo anhand der ID löschen

Jede Zeile, die mit einem dieser Befehle beginnt, wird lokal ausgeführt.`;

export function runCommand(input: string, todos: Todo[]): CommandOutcome {
  const line = input.trim();
  if (!line) {
    return { reply: "(Leere Eingabe.)", nextTodos: todos };
  }

  const lower = line.toLowerCase();

  if (lower === "hilfe" || lower === "help") {
    return { reply: HELP, nextTodos: todos };
  }

  if (lower === "zeit" || lower === "time") {
    return {
      reply: `Lokale Zeit: ${new Date().toLocaleString("de-DE", {
        dateStyle: "medium",
        timeStyle: "medium",
      })}`,
      nextTodos: todos,
    };
  }

  const addMatch = line.match(/^todo\s+add\s+(.+)$/i);
  if (addMatch) {
    const text = addMatch[1].trim();
    if (!text) {
      return {
        reply: "Nach `todo add` brauche ich einen Text, z. B. `todo add Milch kaufen`.",
        nextTodos: todos,
      };
    }
    const todo: Todo = { id: newId(), text, createdAt: Date.now() };
    return {
      reply: `Todo hinzugefügt (ID: ${todo.id.slice(0, 8)}…): ${text}`,
      nextTodos: [...todos, todo],
    };
  }

  if (/^todo\s+list$/i.test(line)) {
    if (todos.length === 0) {
      return { reply: "Keine Todos gespeichert. `todo add …` zum Starten.", nextTodos: todos };
    }
    const lines = todos.map((t) => `• ${t.id} — ${t.text}`);
    return { reply: ["Todos:", ...lines].join("\n"), nextTodos: todos };
  }

  const delMatch = line.match(/^todo\s+delete\s+(\S+)$/i);
  if (delMatch) {
    const idPart = delMatch[1];
    const match = todos.find(
      (t) => t.id === idPart || t.id.startsWith(idPart)
    );
    if (!match) {
      return {
        reply: `Kein Todo mit ID „${idPart}“ gefunden. Nutze \`todo list\` für IDs.`,
        nextTodos: todos,
      };
    }
    return {
      reply: `Todo gelöscht: ${match.text}`,
      nextTodos: todos.filter((t) => t.id !== match.id),
    };
  }

  return {
    reply:
      "Unbekannter Befehl. Tippe `hilfe` für eine Liste der Befehle.",
    nextTodos: todos,
  };
}
