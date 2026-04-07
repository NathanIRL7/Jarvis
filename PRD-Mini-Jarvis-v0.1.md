# Mini-Jarvis – Product Requirements Document (PRD)

**Version:** v0.1  
**Status:** Entwurf / Lernprojekt

---

## 1. Produktvision

Ein persönlicher, einfacher Assistent (Web-App), der:

- Nachrichten annimmt und beantwortet
- lokale Befehle ausführt (z. B. Zeit, Todo)
- später sicher mit deinem Heim-PC verbunden werden kann (nur dein PC, nur mit Zustimmung)

---

## 2. Problem

Du willst einen Assistenten bauen, der dir im Alltag hilft und später auch Aufgaben auf deinem eigenen PC starten kann, ohne unsichere „Hacks“.

---

## 3. Ziele (MVP zuerst)

- Chat-UI mit Eingabe + Antwortliste
- Command-System (`hilfe`, `zeit`, `todo add`, `todo list`)
- Daten lokal speichern (`localStorage`)
- Saubere, verständliche TSX-Struktur

---

## 4. Nicht-Ziele (vorerst)

- Kein „vollautomatisches“ heimliches PC-Steuern
- Kein Zugriff auf fremde Geräte
- Keine komplexe KI-Infrastruktur am Anfang
- Kein eigener Betriebssystem-Remote-Client in v1

---

## 5. Zielgruppe

- Du selbst (Einzelnutzer)
- Lernprojekt mit Fokus auf **Verständnis** statt nur „Prompting“

---

## 6. Kern-Features

### V1 (Pflicht)

- Chatfenster
- Texteingabe + Senden
- Nachrichtenhistorie
- Lokale Befehle:
  - `hilfe`
  - `zeit`
  - `todo add <text>`
  - `todo list`
  - `todo delete <id>`

### V2 (Optional)

- Spracheingabe (Web Speech API)
- Sprachausgabe (SpeechSynthesis)

### V3 (Später: Zugriff auf eigenen PC)

- „Remote Connector“ auf deinem Heim-PC (separater Dienst)
- Nur freigegebene Befehle (Whitelist)
- Jede kritische Aktion braucht Bestätigung
- Audit-Log („wer hat wann was ausgelöst“)

---

## 7. Sicherheitsanforderungen (sehr wichtig)

| Thema | Anforderung |
|--------|--------------|
| Zugang | Login + starkes Passwort |
| 2FA | später |
| Transport | Verschlüsselte Verbindung (HTTPS) |
| Sitzungen | Token mit kurzer Laufzeit |
| Befehle | Befehls-Whitelist (keine freien Shell-Befehle) |
| Kontrolle | Not-Aus-Schalter („Remote deaktivieren“) |
| Scope | Zugriff nur auf deinen PC und nur mit deiner Zustimmung |

---

## 8. Technischer Vorschlag

| Bereich | Vorschlag |
|---------|-----------|
| Frontend | React + TypeScript (Vite) |
| Backend | ab V2/V3: Node.js + Express |
| Storage MVP | `localStorage` |
| Storage später | SQLite / Postgres |
| Remote später | kleiner Agent auf Heim-PC + sichere API / WebSocket |

---

## 9. User Stories

1. Als Nutzer will ich eine Nachricht eingeben und eine Antwort sehen.
2. Als Nutzer will ich Todos per Befehl verwalten.
3. Als Nutzer will ich später meinen Heim-PC nur über sichere, bestätigte Aktionen steuern.

---

## 10. Akzeptanzkriterien (MVP)

- Eingabe + Senden funktioniert ohne Fehler
- Befehle `hilfe`, `zeit`, `todo add`, `todo list` funktionieren
- Daten bleiben nach Reload erhalten
- Keine Console-Errors im Normalfall

---

## 11. Meilensteine

| Meilenstein | Inhalt |
|-------------|--------|
| **M1** | UI + Chatlog |
| **M2** | Command-Parser + Todo |
| **M3** | Persistenz + Cleanup |
| **M4** | Voice optional |
| **M5** | Sichere Remote-Architektur (Design + Prototyp) |
