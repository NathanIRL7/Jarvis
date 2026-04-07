# Mini-Jarvis

Persönlicher Assistent (Web-UI) nach [PRD-Mini-Jarvis-v0.1.md](PRD-Mini-Jarvis-v0.1.md).

## Stack (Stand jetzt)

| Teil | Technologie |
|------|-------------|
| Frontend (MVP) | React, TypeScript, Vite — Ordner [`app/`](app/) |
| Backend (vorbereitet) | **Go** — Ordner [`go/`](go/) |
| Später | **Java** (eigener Service oder Modul, noch nicht angelegt) |

Go-Modul ist absichtlich `example.com/jarvis`. Wenn du auf **GitHub** pushst, solltest du den Modulpfad anpassen (siehe unten).

---

## Voraussetzungen

- [Node.js](https://nodejs.org/) (LTS) — für `app/`
- [Go](https://go.dev/dl/) 1.22+ — für `go/`
- [Git](https://git-scm.com/downloads) — für Versionskontrolle
- Optional: Konto auf [GitHub](https://github.com)

---

## Frontend starten

```bash
cd app
npm install
npm run dev
```

Browser: meist `http://localhost:5173`

---

## Go bauen und ausführen

Im Projektroot:

```bash
cd go
go run ./cmd/jarvis
```

Oder Binary bauen:

```bash
go build -o ../bin/jarvis ./cmd/jarvis
```

(`bin/` liegt in `.gitignore`.)

---

## Git & GitHub (Schnellweg)

**Auf deinem PC** muss [Git](https://git-scm.com/downloads) installiert sein. In dieser Umgebung kann Git oft nicht ausgeführt werden — lokal im Projektroot:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\setup-git.ps1
```

Mit GitHub-Benutzer und Repo-Name (Remote `https://github.com/USER/REPO.git`):

```powershell
.\scripts\setup-git.ps1 -GitHubUser "DEIN_GITHUB_USER" -RepoName "mini-jarvis"
```

Oder direkt mit URL:

```powershell
.\scripts\setup-git.ps1 -RemoteUrl "https://github.com/DEIN_USER/mini-jarvis.git"
```

Danach auf GitHub ein **leeres** Repository gleichen Namens anlegen (ohne README), dann:

```bash
git push -u origin main
```

---

## Git: Repository lokal einrichten (manuell)

Im Ordner `Jarvis` (Projektroot), **einmalig**:

```bash
git init
git add .
git commit -m "Initial commit: PRD, Frontend, Go-Stub"
```

Standard-Branch ist oft `main` (Git 2.28+). Falls bei dir `master` heißt:

```bash
git branch -M main
```

---

## GitHub: Remote anlegen und pushen

1. Auf [github.com](https://github.com) **New repository** erstellen, z. B. `mini-jarvis`, **ohne** README (du hast schon eines hier).

2. **HTTPS** (einfach):

   ```bash
   git remote add origin https://github.com/DEIN_GITHUB_USER/mini-jarvis.git
   git push -u origin main
   ```

   Beim ersten Push: GitHub fragt nach Anmeldung (Browser oder Personal Access Token).

3. **SSH** (wenn du SSH-Keys eingerichtet hast):

   ```bash
   git remote add origin git@github.com:DEIN_GITHUB_USER/mini-jarvis.git
   git push -u origin main
   ```

`DEIN_GITHUB_USER` und Repo-Name durch deine echten Werte ersetzen.

---

## Go-Modulpfad auf GitHub umstellen

Wenn das Repo z. B. `github.com/deinuser/mini-jarvis` heißt:

```bash
cd go
go mod edit -module github.com/deinuser/mini-jarvis
go mod tidy
```

Danach in `cmd/jarvis/main.go` keine Importe ändern nötig, solange alles im gleichen Modul bleibt.

---

## Java später

Wenn du ein Java-Modul ergänzt (z. B. Gradle/Maven), `.gitignore` ist schon für typische Build-Artefakte vorbereitet. Kein Java-Code liegt hier noch an — bewusst, bis du startest.

---

## Lizenz

Noch nicht festgelegt — bei Bedarf später ergänzen.
