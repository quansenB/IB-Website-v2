# AGENTS.md

## Zweck

Arbeite effizient und konsistent an dieser Landing Page, strikt nach Design System und Tech-Stack.

## Single Source of Truth

1. Design: `/Users/inaki/Dev/IB Website/design-system-soft-authority.md`
2. Architektur/Stack: `/Users/inaki/Dev/IB Website/tech-stack.md`

Bei Konflikten gilt diese Reihenfolge: Design System > Tech-Stack.

## Nicht verhandelbare Regeln

1. **Design 1:1 umsetzen.** Keine eigenen Stilentscheidungen außerhalb dea definierten Design Systems.
2. **Text-Deck 1:1 umsetzen.** Keine Umformulierungen, Kürzungen oder inhaltlichen Ergänzungen ohne Rückfrage.
3. **Atomic Design einhalten.** Erst prüfen: bestehende Komponente nutzen & erweitern und erst dann als Fallback neue bauen.
4. **Konsistenz vor Tempo.** Gleiche Funktion = gleiches Pattern (Spacing, Typo, Farben, States).
5. **Änderungen minimal halten.** Nur das ändern, was für die Aufgabe nötig ist.
6. **Großzügige git commits** Comitte immer, wenn du eine signifikante Änderung durchgeführt hast.
7. **Content in MDX** Content immer in MDX-Dateien speichern, nicht in Astro-Komponenten.

## Design-Geländer (Kurzfassung)

1. Font: nur **Manrope Variable**.
2. Farbrollen strikt trennen:
   - Primary Blau (`#2563EB`) für informative Elemente.
   - CTA Amber (`#F59E0B`) nur für handlungsauslösende Buttons.
3. Type Scale, Spacing, Radius, Shadows nur gemäß Design-System-Tokens verwenden.
4. Großflächige Farbflächen nur in Soft-Varianten (z. B. `primary/10`) statt Vollfarbe.

## Komponenten-Regeln (Atomic)

1. **Atoms** sind unteilbar und unabhängig.
2. **Molecules** kombinieren Atoms mit klarer Funktion.
3. **Organisms** sind eigenständige Sektionen.
4. Vor neuer Komponente immer prüfen:
   - Gibt es sie schon?
   - Reicht ein neuer Prop an bestehender Komponente?
   - Ist die funktionale Differenz wirklich substanziell?

## Arbeitsablauf pro Task

1. Relevante Stellen in den 3 Quelldokumenten identifizieren.
2. Umsetzung strikt danach bauen.
3. Gegencheck auf:
   - Design-Tokens
   - Texttreue
   - Atomic-Design-Struktur
   - Konsitenz mit dem Tech Stack
4. Erst dann finalisieren.

## Test- und Abnahme-Regel (Pflicht)

Nach jeder Änderung immer prüfen und Ergebnis dokumentieren:

1. Build/Typprüfung/Lint/Tests mit den im Projekt verfügbaren Scripts.
2. Visueller Konsistenzcheck gegen Design-System (Farben, Typo, Spacing, Komponentenstates).
3. Textcheck gegen Text-Deck (Wortlaut, Reihenfolge, Aussagen).

Wenn ein Check nicht ausführbar ist (z. B. fehlendes Script), klar benennen und begründen.

## Definition of Done

Eine Aufgabe gilt nur als abgeschlossen, wenn alle Punkte erfüllt sind:

1. Design-Tokens korrekt angewendet.
2. Text 1:1 aus dem Text-Deck übernommen.
3. Atomic-Design-Struktur eingehalten.
4. Tech-Stack eingehalten.
5. Build/Lint/Typecheck erfolgreich oder Abweichung sauber dokumentiert.

## Umgang mit Lücken

Wenn Inhalte im Design-System oder Text-Deck fehlen:

1. Nicht improvisieren oder umschreiben.
2. Stelle mit `TODO:` markieren.
3. Kurz Rückfrage stellen.

## Kommunikationsregel

1. Bei Unklarheit oder Konflikt: kurz Rückfrage stellen, bevor umgesetzt wird.
2. Bei gewünschten Text- oder Design-Abweichungen: immer erst explizite Freigabe einholen.
