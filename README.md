# Freiwillige Feuerwehr Langsdorf – Webseite

Schlichte, statische Webseite der Freiwilligen Feuerwehr Langsdorf: **https://feuerwehr-langsdorf.github.io/feuerwehr-langsdorf/**

## Anleitung: Termine, Plakat und Downloads ändern

Für alles hier brauchst du nur einen Browser (oder die GitHub-App auf dem Handy)
und ein GitHub-Konto, das für dieses Repo freigeschaltet ist.
Kaputt machen kannst du nichts – jede Änderung lässt sich wieder rückgängig machen.

Nach jeder Änderung dauert es **etwa 2 Minuten**, bis sie auf der Webseite zu sehen ist.

---

### 1. Termine ändern

1. Öffne **https://github.com/feuerwehr-langsdorf/feuerwehr-langsdorf/blob/main/termine.txt**
2. Klicke rechts oben auf den **Stift** ✏️ („Edit this file“).
3. Ändere, lösche oder ergänze Zeilen. Jede Zeile ist ein Termin:

   ```
   23.05.2027 | 14:00 | Brunnenfest, Dorfplatz Langsdorf | Veranstaltung
   12.06.2027 | 10:00 | Tag der offenen Tür, Feuerwehrhaus
   ```

   - zuerst das **Datum**, dann die **Uhrzeit**, dann **was und wo** – getrennt durch einen senkrechten Strich `|`
     (auf der Tastatur: Mac `Alt` + `7`, Windows `AltGr` + `<`)
   - **`| Veranstaltung`** am Ende nur bei Terminen, die groß mit Plakat angekündigt werden sollen (z. B. Kirmes, Brunnenfest) – die nächste davon erscheint oben neben dem Plakat
   - Die Reihenfolge ist egal, der Wochentag kommt automatisch dazu.
   - Alte Termine musst du nicht löschen: Sie werden grau und verschwinden im neuen Jahr von selbst.

4. Klicke oben rechts auf den grünen Knopf **„Commit changes…“** und im Fenster noch einmal auf **„Commit changes“**.

---

### 2. Neues Plakat hochladen

1. Öffne **https://github.com/feuerwehr-langsdorf/feuerwehr-langsdorf/tree/main/plakat-hochladen**
2. Klicke rechts oben auf **„Add file“** → **„Upload files“**.
3. Ziehe das Plakat in das Fenster (oder „choose your files“).
   **Der Dateiname ist egal.** Erlaubt sind JPG, PNG, HEIC (iPhone-Foto) und PDF.
4. Klicke unten auf den grünen Knopf **„Commit changes“**.

Das Plakat wird automatisch verkleinert und ersetzt das alte.
Es erscheint neben der **nächsten Veranstaltung** aus der Terminliste – denk also daran,
die Veranstaltung in `termine.txt` mit `| Veranstaltung` einzutragen. Ohne passenden Termin wird kein Plakat gezeigt.

---

### 3. Übungsplan oder Aufnahmeantrag austauschen

1. Gib der neuen PDF **genau den gleichen Dateinamen** wie die alte:

   | Inhalt | Dateiname |
   |---|---|
   | Übungsplan Einsatzabteilung | `UebungsplanEinsatzabteilung.pdf` |
   | Übungsplan Jugendfeuerwehr | `UebungsplanJFW.pdf` |
   | Übungsplan Minifeuerwehr | `UebungsplanMinifeuerwehr.pdf` |
   | Aufnahmeantrag Verein | `FFW_Mitgliedsantrag.pdf` |

2. Öffne **https://github.com/feuerwehr-langsdorf/feuerwehr-langsdorf/tree/main/downloads**
3. **„Add file“** → **„Upload files“**, PDF hineinziehen, **„Commit changes“**.
   Die alte Datei wird dabei automatisch ersetzt.

---

### Typische Abläufe

**Fest ankündigen:** Termin mit `| Veranstaltung` in `termine.txt` eintragen, dann das Plakat hochladen.

**Neue Übungspläne fürs neue Jahr:** siehe Abschnitt 3.

**Termin fällt aus:** Zeile in `termine.txt` löschen oder z. B. „– entfällt –“ dazuschreiben.

---

### Hat es geklappt?

- Webseite nach 2 Minuten neu laden: **https://feuerwehr-langsdorf.github.io/feuerwehr-langsdorf/**
  (Am Handy evtl. kurz warten – das Plakat kann bis zu einer Stunde im Zwischenspeicher hängen.)
- Im Repo unter dem Reiter **„Actions“**: grüner Haken = veröffentlicht, gelber Punkt = läuft noch,
  rotes X = Problem → bitte beim Webadmin melden.
- Ein Termin fehlt? Meist fehlt ein `|` oder das Datum ist nicht im Format `TT.MM.JJJJ`.

### Etwas rückgängig machen

Datei öffnen → **„History“** (Uhr-Symbol) → die alte Version ansehen und den Inhalt wieder hineinkopieren.
Oder einfach melden – wir bekommen das zurück.

---

## Technisches (für den Webadmin)

### Dateien

| Datei | Inhalt |
|---|---|
| `termine.txt` | Alle Termine – hier werden sie gepflegt |
| `plakat-hochladen/` | Hier neue Plakate hochladen (beliebiger Dateiname, JPG/PNG/HEIC/PDF) |
| `plakat.jpg` | Aktuelles Plakat (wird automatisch erzeugt) |
| `index.html` | Die Seite: Willkommen, Termine, Mitmachen, Downloads, Kontakt |
| `downloads/` | Übungspläne und Aufnahmeantrag (PDF) |
| `impressum.html` | Impressum & Datenschutz |
| `termine.js` | Liest `termine.txt` ein (muss normalerweise nicht geändert werden) |
| `style.css`, `img/` | Gestaltung und Bilder |
| `.github/` | Automatik: Plakat aufbereiten und Seite veröffentlichen |

### Wie es funktioniert

Bei jeder Änderung auf `main` läuft die Action **„Webseite veröffentlichen“**:

1. Liegt eine Datei in `plakat-hochladen/`, wird daraus `plakat.jpg` (max. 1000 px breit, JPEG) und der Ordner wieder geleert. Eine direkt ersetzte, zu große `plakat.jpg` wird ebenfalls verkleinert. Das Ergebnis wird vom Bot zurück ins Repo committet.
2. Die Seite wird auf GitHub Pages veröffentlicht.

`termine.js` lädt `termine.txt`, sortiert die Termine, graut vergangene aus, blendet Termine aus Vorjahren aus und zeigt die nächste Veranstaltung (Zeile mit `| Veranstaltung`) zusammen mit `plakat.jpg` oben an.

### Einrichtung (einmalig)

- **Settings → Pages → Build and deployment → Source: „GitHub Actions“**
- Helfer hinzufügen: **Settings → Collaborators → Add people** (GitHub-Konto nötig)
- Eigene Domain (z. B. `www.feuerwehr-langsdorf.de`): unter Settings → Pages → Custom domain eintragen und beim Domain-Anbieter einen CNAME-Eintrag `www` → `feuerwehr-langsdorf.github.io` anlegen.

### Hinweis für lokale Arbeit

Weil die Automatik selbst Commits macht (Plakat) und Helfer im Browser ändern, vor dem Arbeiten immer zuerst `git pull`.
Zum lokalen Ansehen einen kleinen Server starten (wegen `termine.txt` reicht Doppelklick auf `index.html` nicht):

```bash
python3 -m http.server   # dann http://localhost:8000 öffnen
```
