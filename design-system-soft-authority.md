
**Design System**

Soft Authority

Manrope · Blue Primary · Amber CTA · Tailwind CSS

Version 1.0 — Februar 2026

Marketingberatung & Onlinekurs

# **1. Design-Prinzipien**
Das Design System basiert auf drei Kernprinzipien, die jede Entscheidung leiten:

**Klarheit vor Dekoration.** Jedes Element muss einen Zweck erfüllen. Kein visuelles Rauschen, keine unnötigen Animationen, keine Elemente die nur „hübsch“ sind. Wenn etwas entfernt werden kann ohne dass die Funktion leidet, wird es entfernt.

**Vertrauen durch Konsistenz.** Gleiche Patterns für gleiche Funktionen. Ein Button sieht immer gleich aus, ein Abstand folgt immer der gleichen Skala. Konsistenz signalisiert Kompetenz.

**Raum zum Atmen.** Großzügiger Weißraum ist kein verschwendeter Platz, sondern ein bewusstes Gestaltungsmittel. Er lenkt den Blick und gibt dem Content Gewicht.

# **2. Farbpalette**
## **2.1 Primärfarben**
Zwei Farbgruppen mit klar getrennten Rollen: Blau für Branding, Navigation und informative Elemente. Amber für Handlungsaufforderungen.

|**Name**|**Hex**|**CSS Variable**|**Verwendung**|
| :- | :- | :- | :- |
|**Primary**|#2563EB|--color-primary|Links, Badge-Hintergründe, Navigation-Akzente, Modul-Labels|
|**Primary Hover**|#1D4ED8|--color-primary-hover|Hover-State von Primary-Elementen|
|**CTA**|#F59E0B|--color-cta|Primäre Action-Buttons, Newsletter-Submit, Kauf-Buttons|
|**CTA Hover**|#D97706|--color-cta-hover|Hover-State von CTA-Buttons|

## **2.2 Neutrale Farben**

|**Name**|**Hex**|**CSS Variable**|**Verwendung**|
| :- | :- | :- | :- |
|**Background**|#FAFBFC|--color-bg|Seiten-Hintergrund|
|**Surface**|#FFFFFF|--color-surface|Cards, Modals, Inputs|
|**Surface Alt**|#F1F4F8|--color-surface-alt|Sektionswechsel, Newsletter-Banner, Testimonials|
|**Text**|#111827|--color-text|Headlines, Body-Text, Labels|
|**Text Muted**|#6B7280|--color-text-muted|Beschreibungen, Timestamps, Platzhalter|
|**Border**|#E5E7EB|--color-border|Card-Rahmen, Input-Borders, Trennlinien|
|**Border Subtle**|#F3F4F6|--color-border-subtle|Sehr dezente Trennungen, Hover-Hintergründe|

## **2.3 Semantische Farben**

|**Name**|**Hex**|**CSS Variable**|**Verwendung**|
| :- | :- | :- | :- |
|**Success**|#10B981|--color-success|Erfolgs-Meldungen, Bestätigungen, Checkmarks|
|**Error**|#EF4444|--color-error|Fehlermeldungen, Validierung, Pflichtfelder|
|**Warning**|#F59E0B|--color-warning|Hinweise, Warnungen (identisch mit CTA)|

## **2.4 Regeln für Farbverwendung**
- **CTA-Farbe (Amber) nur für handlungsauslösende Buttons.** Nicht für Links, Badges oder dekorative Elemente. Wenn alles Amber ist, fällt nichts mehr auf.
- **Primary (Blau) für alles Informative:** Links, Tags, Badges, aktive Navigation. Blau ist die „Arbeitsfarbe“, Amber die „Handlungsfarbe“.
- **Soft-Varianten für Hintergründe:** Statt voller Farbe auf großen Flächen, nutze die Farbe bei 8–12% Opacity als Background (z.B. primary/10 für Badge-Backgrounds).

# **3. Typografie**
## **3.1 Schriftart**
**Manrope Variable** ist die einzige Schriftart im System. Semi-condensed mit markanten Details. Wirkt technisch kompetent und seriös. Die engere Laufweite gibt Headlines einen selbstbewussten Charakter.

**Installation (Fontsource, Self-Hosted)**

npm install @fontsource-variable/manrope



// Layout.astro oder global.css

import '@fontsource-variable/manrope';

**Tailwind Config**

// tailwind.config.mjs

export default {

`  `theme: {

`    `fontFamily: {

`      `sans: ['Manrope Variable', 'Manrope', 'sans-serif'],

`    `},

`  `},

};

## **3.2 Type Scale**
Alle Größen mit zugehörigen Gewichten, Line-Heights und Letter-Spacing. Diese Kombinationen sind fest und werden nicht situativ angepasst.

|**Name**|**Size**|**Weight**|**Line-H.**|**Tracking**|**Tailwind**|
| :- | :- | :- | :- | :- | :- |
|**Display**|48px|700|1\.1|-0.03em|text-5xl font-bold tracking-tight|
|**H1**|36px|700|1\.15|-0.025em|text-4xl font-bold tracking-tight|
|**H2**|28px|600|1\.2|-0.02em|text-2xl font-semibold|
|**H3**|20px|600|1\.3|-0.01em|text-xl font-semibold|
|**Body**|16px|400|1\.65|0|text-base font-normal|
|**Body Small**|14px|500|1\.5|0|text-sm font-medium|
|**Caption**|12px|500|1\.4|0\.02em|text-xs font-medium tracking-wide|
|**Overline**|11px|700|1\.2|0\.06em|text-[11px] font-bold uppercase tracking-widest|

# **4. Spacing & Layout**
## **4.1 Spacing Scale**
Basiert auf einer 4px Basis-Einheit. Tailwind-Standardwerte werden direkt verwendet.

|**Token**|**Pixel**|**Tailwind**|**Verwendung**|
| :- | :- | :- | :- |
|**space-1**|4px|p-1, gap-1|Icon-Padding, minimale Trennung|
|**space-2**|8px|p-2, gap-2|Inline-Elemente, Badge-Padding|
|**space-3**|12px|p-3, gap-3|Button-Padding vertikal, Input-Padding|
|**space-4**|16px|p-4, gap-4|Card-Padding intern, Element-Abstände|
|**space-6**|24px|p-6, gap-6|Card-Padding, Gruppen-Abstände|
|**space-8**|32px|p-8, gap-8|Section-interner Abstand|
|**space-12**|48px|py-12|Zwischen Content-Blöcken|
|**space-16**|64px|py-16|Zwischen Sections (Mobile)|
|**space-20**|80px|py-20|Section-Padding (Desktop)|
|**space-24**|96px|py-24|Hero-Padding, große Sections|

## **4.2 Layout**
- **Max Content Width:** 1120px (max-w-[1120px] oder eigenes Token max-w-content)
- **Max Text Width:** 640px (max-w-prose). Fließtext nie breiter als 65–75 Zeichen pro Zeile.
- **Container Padding:** 16px mobile (px-4), 24px tablet (md:px-6), 32px desktop (lg:px-8)
- **Grid:** 12-Spalten Grid für komplexe Layouts, aber für die Landing Page reichen einfache Flexbox/Grid-Layouts.

# **5. Border Radius**

|**Token**|**Wert**|**Tailwind**|**Verwendung**|
| :- | :- | :- | :- |
|**radius-sm**|4px|rounded|Badges, Tags, kleine Elemente|
|**radius-md**|8px|rounded-lg|Buttons, Inputs, Cards|
|**radius-lg**|12px|rounded-xl|Große Cards, Sections, Modals|
|**radius-full**|9999px|rounded-full|Pill-Badges, Avatare|

# **6. Schatten**
Sparsam einsetzen. Schatten werden nur für Elevation verwendet, nicht als Dekoration.

|**Name**|**CSS Value**|**Verwendung**|
| :- | :- | :- |
|**shadow-sm**|0 1px 2px rgba(0,0,0,0.05)|Inputs (Focus), Badges|
|**shadow-md**|0 4px 6px -1px rgba(0,0,0,0.07)|Cards, Dropdowns|
|**shadow-lg**|0 10px 25px -3px rgba(0,0,0,0.08)|Modals, Sticky Nav|
|**shadow-cta**|0 2px 8px rgba(245,158,11,0.25)|CTA-Buttons (Amber Glow)|

# **7. Komponenten-Spezifikationen**
## **7.1 Buttons**

|**Variante**|**Background**|**Text**|**Tailwind Classes**|
| :- | :- | :- | :- |
|**CTA Primary**|Amber (#F59E0B)|White|bg-cta text-white font-semibold rounded-lg px-7 py-3 shadow-cta hover:bg-cta-hover|
|**Secondary**|Transparent|Text (#111827)|bg-transparent text-text border-1.5 border-border rounded-lg px-7 py-3 hover:bg-surface-alt|
|**Ghost**|Transparent|Primary (#2563EB)|bg-transparent text-primary font-medium hover:bg-primary/5 rounded-lg px-4 py-2|

Button-Padding: 12px vertikal, 28px horizontal (py-3 px-7). Font-Size: 15px (text-[15px]). Font-Weight: 600 (font-semibold). Border-Radius: 8px (rounded-lg).

## **7.2 Inputs**
/\* Standard Input \*/

border: 1.5px solid var(--color-border);  /\* #E5E7EB \*/

border-radius: 8px;

padding: 12px 16px;

font-size: 14px;

background: var(--color-surface);          /\* #FFFFFF \*/

color: var(--color-text);                  /\* #111827 \*/



/\* Focus State \*/

border-color: var(--color-primary);        /\* #2563EB \*/

box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);

outline: none;



/\* Placeholder \*/

color: var(--color-text-muted);            /\* #6B7280 \*/



/\* Tailwind \*/

class="border-1.5 border-border rounded-lg px-4 py-3

`  `text-sm bg-surface text-text placeholder:text-text-muted

`  `focus:border-primary focus:ring-3 focus:ring-primary/10

`  `outline-none transition-colors"

## **7.3 Cards**
/\* Standard Card \*/

background: var(--color-surface);

border: 1px solid var(--color-border);

border-radius: 12px;     /\* rounded-xl \*/

padding: 24px;           /\* p-6 \*/



/\* Hover (optional, für klickbare Cards) \*/

border-color: var(--color-primary);

box-shadow: 0 4px 6px -1px rgba(0,0,0,0.07);



/\* Tailwind \*/

class="bg-surface border border-border rounded-xl p-6

`  `hover:border-primary hover:shadow-md transition-all"

## **7.4 Badges / Tags**
/\* Primary Badge \*/

background: rgba(37, 99, 235, 0.08);

color: var(--color-primary);

padding: 4px 12px;

border-radius: 9999px;

font-size: 12px;

font-weight: 600;



/\* Tailwind \*/

class="bg-primary/8 text-primary text-xs font-semibold

`  `px-3 py-1 rounded-full"

## **7.5 Testimonial-Block**
/\* Container \*/

background: var(--color-surface-alt);  /\* #F1F4F8 \*/

border-radius: 12px;

padding: 24px;



/\* Quote Text \*/

font-size: 14px;

font-style: italic;

color: var(--color-text);

line-height: 1.65;

margin-bottom: 12px;



/\* Author: Avatar (Initialen) + Name + Rolle \*/

/\* Avatar: 32px, rounded-full, bg-primary/15,

`   `text-primary font-bold text-sm \*/

## **7.6 Newsletter-Banner**
/\* Container \*/

background: var(--color-surface-alt);

border-radius: 12px;

padding: 24px;



/\* Layout: Flex, space-between, wrap \*/

/\* Left: Headline (H3) + Subtext (Body Small, muted) \*/

/\* Right: Input + CTA Button (Amber) \*/

# **8. Tailwind CSS Konfiguration**
Die vollständige Tailwind Config, die alle Design Tokens als Custom-Klassen verfügbar macht:

// tailwind.config.mjs

export default {

`  `content: ['./src/\*\*/\*.{astro,html,js,jsx,md,mdx,ts,tsx}'],

`  `theme: {

`    `fontFamily: {

`      `sans: ['Manrope Variable', 'Manrope', 'sans-serif'],

`    `},

`    `extend: {

`      `colors: {

`        `primary: {

`          `DEFAULT: '#2563EB',

`          `hover: '#1D4ED8',

`        `},

`        `cta: {

`          `DEFAULT: '#F59E0B',

`          `hover: '#D97706',

`        `},

`        `bg: '#FAFBFC',

`        `surface: {

`          `DEFAULT: '#FFFFFF',

`          `alt: '#F1F4F8',

`        `},

`        `text: {

`          `DEFAULT: '#111827',

`          `muted: '#6B7280',

`        `},

`        `border: {

`          `DEFAULT: '#E5E7EB',

`          `subtle: '#F3F4F6',

`        `},

`        `success: '#10B981',

`        `error: '#EF4444',

`      `},

`      `maxWidth: {

`        `content: '1120px',

`      `},

`      `boxShadow: {

`        `cta: '0 2px 8px rgba(245, 158, 11, 0.25)',

`      `},

`    `},

`  `},

`  `plugins: [],

};

# **9. CSS Custom Properties**
Zusätzlich zur Tailwind Config werden die Farben als CSS Variables definiert, damit sie auch außerhalb von Tailwind-Klassen verfügbar sind (z.B. in serverseitigem Rendering oder Third-Party Components):

/\* src/styles/global.css \*/

@tailwind base;

@tailwind components;

@tailwind utilities;



@layer base {

`  `:root {

`    `--color-primary: #2563EB;

`    `--color-primary-hover: #1D4ED8;

`    `--color-cta: #F59E0B;

`    `--color-cta-hover: #D97706;

`    `--color-bg: #FAFBFC;

`    `--color-surface: #FFFFFF;

`    `--color-surface-alt: #F1F4F8;

`    `--color-text: #111827;

`    `--color-text-muted: #6B7280;

`    `--color-border: #E5E7EB;

`    `--color-border-subtle: #F3F4F6;

`    `--color-success: #10B981;

`    `--color-error: #EF4444;

`  `}



`  `body {

`    `background-color: var(--color-bg);

`    `color: var(--color-text);

`    `font-feature-settings: 'cv11', 'ss01';

`    `-webkit-font-smoothing: antialiased;

`  `}

}

# **10. Anwendungsregeln**
## **10.1 Do’s**
- **Amber NUR für primäre CTAs verwenden.** Ein CTA pro sichtbarem Viewport. Maximal.
- **Großzügigen Abstand zwischen Sections lassen.** Minimum 80px (py-20) auf Desktop.
- **Body-Text auf max. 640px begrenzen.** Lesekomfort hat Priorität.
- **Konsistente Spacing-Tokens verwenden.** Keine willkürlichen Werte wie p-[13px]. Nur Werte aus der Skala.
- **Hover-States für alle interaktiven Elemente.** Transition: 150ms ease.

## **10.2 Don’ts**
- **Amber für dekorative Elemente verwenden.** Jedes Amber-Element sieht aus wie ein Button. Das verwirrt.
- **Mehr als zwei Farben gleichzeitig prominent zeigen.** Blau + Amber reichen. Keine dritten Akzentfarben.
- **Borders UND Shadows gleichzeitig auf einem Element.** Entweder Border (Standard) oder Shadow (erhöht). Nicht beides.
- **Text kleiner als 12px.** Die Caption-Size (12px) ist das Minimum.
- **Custom Fonts nachladen die nicht Manrope sind.** Eine Schrift. Keine Ausnahmen.

*Design System v1.0 — Soft Authority — Februar 2026*
