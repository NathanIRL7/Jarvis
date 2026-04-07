import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import { useJarvisState } from "../hooks/useJarvisState";
import "./Chat.css";

export function Chat() {
  const { messages, send, hydrated } = useJarvisState();
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const formId = useId();

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function submit() {
    const t = draft.trim();
    if (!t) return;
    send(draft);
    setDraft("");
  }

  function onFormSubmit(e: FormEvent) {
    e.preventDefault();
    submit();
  }

  return (
    <div className="chat" aria-busy={!hydrated}>
      <header className="chat__header">
        <h1 className="chat__title">Mini-Jarvis</h1>
        <p className="chat__subtitle">Lokale Befehle — Daten bleiben im Browser</p>
      </header>

      <div className="chat__log" role="log" aria-live="polite">
        {!hydrated && (
          <p className="chat__meta">Laden…</p>
        )}
        {messages.map((m) => (
          <article
            key={m.id}
            className={`chat__bubble chat__bubble--${m.role}`}
          >
            <span className="chat__role">
              {m.role === "user" ? "Du" : "Jarvis"}
            </span>
            <pre className="chat__text">{m.text}</pre>
          </article>
        ))}
        <div ref={endRef} />
      </div>

      <form className="chat__form" onSubmit={onFormSubmit} id={formId}>
        <label className="visually-hidden" htmlFor={`${formId}-input`}>
          Nachricht
        </label>
        <textarea
          id={`${formId}-input`}
          className="chat__input"
          rows={2}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
          placeholder="z. B. hilfe oder todo add …"
          disabled={!hydrated}
          autoComplete="off"
        />
        <button type="submit" className="chat__send" disabled={!hydrated}>
          Senden
        </button>
      </form>
    </div>
  );
}
