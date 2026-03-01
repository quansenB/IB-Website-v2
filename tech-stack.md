# Tech-Stack & Architektur

> **Projekt:** Landing Page — Marketingberatung & Onlinekurs  
> **Design System:** Soft Authority (Manrope · Blue Primary · Amber CTA)  
> **Version:** 1.0 — Februar 2026

---

## 1. Stack-Übersicht

| Komponente | Technologie | Begründung |
|---|---|---|
| Framework | Astro (Hybrid: Static + SSR) | Zero JS default, Markdown nativ, API Routes |
| Hosting | Cloudflare Pages | Edge Functions, kein Cold Start, Free Tier |
| Styling | Tailwind CSS | Utility-first, Purge, passt zu Atomic Design |
| Datenbank | Cloudflare D1 (SQLite) | Edge-nah, kostenlos, für Logging + Sessions |
| E-Mail | ConvertKit | API + Webhooks, Tag-basierte Automationen |
| Tracking | Facebook CAPI (serverseitig) | Ad-Blocker-resistent, bessere Datenqualität |
| Content | Markdown / MDX (Content Collections) | Schnelle Erstellung, Git-versioniert, Zod-Schema |
| Images | Astro `<Image />` (Build-Time) | WebP-Konvertierung, kein externer Service |
| Fonts | Fontsource (Manrope Variable) | Self-hosted, DSGVO-konform, kein Google CDN |
| Komponentenstruktur | Atomic Design | Wiederverwendbarkeit, Konsistenz, Skalierbarkeit |

---

## 2. Architektur

### 2.1 Request Flow

```
Besucher → Astro (Static HTML + First-Party Session Cookie)
              │
         Form Submit → API Route (/api/subscribe)
              │                        │
      ConvertKit API            Facebook CAPI
      (Subscriber + Tag)        (Lead Event)
              │                        │
              └───── Cloudflare D1 ────┘
                    (Request Log)

ConvertKit Webhook → API Route (/api/webhook/convertkit)
              │                        │
       Facebook CAPI            Cloudflare D1
       (Conversion Event)       (Request Log)
```

### 2.2 Projektstruktur

```
src/
  content/                          ← Markdown Content Collections
    config.ts                       ← Zod Schema für Frontmatter
    pages/
      index.md
      about.md
      angebot.md

  components/
    atoms/                          ← Kleinste, unteilbare UI-Einheiten
      Button.astro
      Input.astro
      Badge.astro
      Logo.astro
      Icon.astro
      Text.astro
      Heading.astro
      Link.astro

    molecules/                      ← Kombinationen aus Atoms
      InputGroup.astro              ← Input + Button (z.B. E-Mail + Submit)
      NavLinks.astro                ← Mehrere Link-Atoms
      TestimonialCard.astro         ← Text + Badge + Author-Info
      ModuleCard.astro              ← Badge + Heading + Text
      SocialProofItem.astro         ← Heading (Zahl) + Text (Label)
      CookieConsent.astro           ← Text + Button + Button

    organisms/                      ← Eigenständige Sektionen
      Header.astro                  ← Logo + NavLinks + Button (CTA)
      Hero.astro                    ← Badge + Heading + Text + Buttons
      ModuleGrid.astro              ← Mehrere ModuleCards
      SocialProofBar.astro          ← Mehrere SocialProofItems
      TestimonialSection.astro      ← Mehrere TestimonialCards
      NewsletterBanner.astro        ← Heading + Text + InputGroup
      Footer.astro                  ← Logo + NavLinks + Text

    layouts/
      BaseLayout.astro              ← HTML Head, Font Import, global.css
      PageLayout.astro              ← BaseLayout + Header + Footer

  pages/
    [...slug].astro                 ← Dynamischer Markdown-Renderer
    api/
      subscribe.ts                  ← Form Handler → ConvertKit + CAPI
      track.ts                      ← Page View / Event Tracking
      webhook/
        convertkit.ts               ← ConvertKit Webhook Empfänger
      admin/
        replay.ts                   ← Failed Requests erneut senden

  lib/
    facebook-capi.ts                ← FB CAPI Helper
    convertkit.ts                   ← ConvertKit API Helper
    session.ts                      ← Session/Cookie Logic
    tracking-logger.ts              ← D1 Log Wrapper

  styles/
    global.css                      ← Tailwind Directives + CSS Variables

public/
  favicon.svg

astro.config.mjs
tailwind.config.mjs
wrangler.toml                       ← Cloudflare D1 Config
schema.sql                          ← D1 Tracking Log Schema
```

---

## 3. Atomic Design

### 3.1 Prinzip

Jede UI-Komponente wird genau einmal gebaut und dann wiederverwendet. Bevor eine neue Komponente erstellt wird, prüfen ob eine bestehende Komponente mit anderen Props den Zweck erfüllt.

**Atoms** sind die kleinsten Einheiten. Sie haben keine Abhängigkeiten zu anderen Komponenten. Ein Atom kennt nur sich selbst und seine Props.

**Molecules** kombinieren Atoms zu funktionalen Gruppen. Ein Molecule hat eine klar definierte Aufgabe (z.B. "E-Mail-Eingabe mit Submit-Button").

**Organisms** sind eigenständige Sektionen, die direkt auf einer Seite platziert werden. Ein Organism kann Atoms und Molecules enthalten.

### 3.2 Regel: Prüfen vor Erstellen

Bevor ein neues Atom, Molecule oder Organism angelegt wird:

1. Gibt es bereits eine Komponente, die das gleiche tut?
2. Kann eine bestehende Komponente mit einem zusätzlichen Prop erweitert werden?
3. Ist die Unterscheidung groß genug, dass eine neue Komponente gerechtfertigt ist?

Nur wenn alle drei Fragen mit "Nein, Nein, Ja" beantwortet werden, wird eine neue Komponente erstellt.

### 3.3 Atom-Spezifikationen

#### Button

```astro
---
// atoms/Button.astro
interface Props {
  variant: 'cta' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  type?: 'button' | 'submit';
  class?: string;
}

const { variant, size = 'md', href, type = 'button', class: className } = Astro.props;

const base = 'inline-flex items-center justify-center font-semibold rounded-lg transition-colors duration-150';

const variants = {
  cta: 'bg-cta text-white hover:bg-cta-hover shadow-cta',
  secondary: 'bg-transparent text-text border-[1.5px] border-border hover:bg-surface-alt',
  ghost: 'bg-transparent text-primary font-medium hover:bg-primary/5',
};

const sizes = {
  sm: 'text-sm px-4 py-2',
  md: 'text-[15px] px-7 py-3',
  lg: 'text-base px-8 py-3.5',
};

const classes = `${base} ${variants[variant]} ${sizes[size]} ${className || ''}`;
---

{href ? (
  <a href={href} class={classes}><slot /></a>
) : (
  <button type={type} class={classes}><slot /></button>
)}
```

#### Input

```astro
---
// atoms/Input.astro
interface Props {
  type?: string;
  placeholder?: string;
  name: string;
  required?: boolean;
  class?: string;
}

const { type = 'text', placeholder, name, required = false, class: className } = Astro.props;
---

<input
  type={type}
  name={name}
  placeholder={placeholder}
  required={required}
  class:list={[
    'border-[1.5px] border-border rounded-lg px-4 py-3',
    'text-sm bg-surface text-text placeholder:text-text-muted',
    'focus:border-primary focus:ring-3 focus:ring-primary/10',
    'outline-none transition-colors w-full',
    className,
  ]}
/>
```

#### Badge

```astro
---
// atoms/Badge.astro
interface Props {
  variant?: 'primary' | 'cta';
  class?: string;
}

const { variant = 'primary', class: className } = Astro.props;

const variants = {
  primary: 'bg-primary/8 text-primary',
  cta: 'bg-cta/10 text-cta-hover',
};
---

<span class:list={[
  'inline-block text-xs font-semibold px-3 py-1 rounded-full',
  variants[variant],
  className,
]}>
  <slot />
</span>
```

#### Heading

```astro
---
// atoms/Heading.astro
interface Props {
  level: 1 | 2 | 3;
  class?: string;
}

const { level, class: className } = Astro.props;

const styles = {
  1: 'text-4xl font-bold tracking-tight leading-[1.15]',
  2: 'text-2xl font-semibold leading-[1.2]',
  3: 'text-xl font-semibold leading-[1.3]',
};

const Tag = `h${level}`;
---

<Tag class:list={['text-text', styles[level], className]}>
  <slot />
</Tag>
```

#### Text

```astro
---
// atoms/Text.astro
interface Props {
  variant?: 'body' | 'small' | 'caption' | 'overline';
  muted?: boolean;
  class?: string;
}

const { variant = 'body', muted = false, class: className } = Astro.props;

const styles = {
  body: 'text-base leading-[1.65]',
  small: 'text-sm font-medium leading-[1.5]',
  caption: 'text-xs font-medium leading-[1.4] tracking-wide',
  overline: 'text-[11px] font-bold uppercase tracking-widest leading-[1.2]',
};
---

<p class:list={[
  styles[variant],
  muted ? 'text-text-muted' : 'text-text',
  className,
]}>
  <slot />
</p>
```

### 3.4 Molecule-Spezifikationen

#### InputGroup

```astro
---
// molecules/InputGroup.astro
import Input from '../atoms/Input.astro';
import Button from '../atoms/Button.astro';

interface Props {
  placeholder?: string;
  buttonText: string;
  inputName?: string;
}

const { placeholder = 'deine@email.de', buttonText, inputName = 'email' } = Astro.props;
---

<div class="flex gap-2 flex-wrap">
  <div class="flex-1 min-w-[200px]">
    <Input type="email" name={inputName} placeholder={placeholder} required />
  </div>
  <Button variant="cta" type="submit">{buttonText}</Button>
</div>
```

#### ModuleCard

```astro
---
// molecules/ModuleCard.astro
import Badge from '../atoms/Badge.astro';
import Heading from '../atoms/Heading.astro';
import Text from '../atoms/Text.astro';

interface Props {
  moduleNumber: string;
  title: string;
  description: string;
}

const { moduleNumber, title, description } = Astro.props;
---

<div class="bg-surface border border-border rounded-xl p-6 hover:border-primary hover:shadow-md transition-all">
  <Text variant="overline" class="text-primary mb-2">MODUL {moduleNumber}</Text>
  <Heading level={3} class="mb-2">{title}</Heading>
  <Text variant="small" muted>{description}</Text>
</div>
```

### 3.5 Organism-Spezifikationen

#### NewsletterBanner

```astro
---
// organisms/NewsletterBanner.astro
import Heading from '../atoms/Heading.astro';
import Text from '../atoms/Text.astro';
import InputGroup from '../molecules/InputGroup.astro';
---

<section class="bg-surface-alt rounded-xl p-6 md:p-8">
  <form action="/api/subscribe" method="POST" class="flex flex-col md:flex-row md:items-center gap-6">
    <div class="flex-1">
      <Heading level={3} class="mb-1">Wöchentliche Marketing-Impulse</Heading>
      <Text variant="small" muted>Kein Spam. Nur das, was funktioniert.</Text>
    </div>
    <div class="flex-1 max-w-md">
      <InputGroup buttonText="Anmelden" />
    </div>
  </form>
</section>
```

---

## 4. Content Management

### 4.1 Content Collections

```typescript
// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const pages = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.date().optional(),
    draft: z.boolean().default(false),
    ogImage: z.string().optional(),
  }),
});

export const collections = { pages };
```

### 4.2 Seiten-Renderer

```astro
---
// src/pages/[...slug].astro
import { getCollection } from 'astro:content';
import PageLayout from '../components/layouts/PageLayout.astro';

export async function getStaticPaths() {
  const pages = await getCollection('pages', ({ data }) => !data.draft);
  return pages.map(page => ({
    params: { slug: page.slug },
    props: { page },
  }));
}

const { page } = Astro.props;
const { Content } = await page.render();
---

<PageLayout title={page.data.title} description={page.data.description}>
  <article class="max-w-prose mx-auto">
    <Content />
  </article>
</PageLayout>
```

---

## 5. Session Tracking

```typescript
// src/lib/session.ts
export function getOrCreateSession(
  request: Request,
  headers: Headers
): string {
  const cookies = request.headers.get('cookie') || '';
  const match = cookies.match(/session_id=([^;]+)/);

  if (match) return match[1];

  const sessionId = crypto.randomUUID();
  headers.append(
    'Set-Cookie',
    `session_id=${sessionId}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=7776000`
  );
  return sessionId;
}
```

Nur nach DSGVO-Consent setzen. Cookie-Banner (CookieConsent Molecule) muss vor dem ersten Seitenaufruf Consent einholen.

---

## 6. Facebook CAPI

```typescript
// src/lib/facebook-capi.ts
const PIXEL_ID = import.meta.env.FB_PIXEL_ID;
const ACCESS_TOKEN = import.meta.env.FB_ACCESS_TOKEN;

function hash(value: string): string {
  const encoder = new TextEncoder();
  const data = encoder.encode(value.toLowerCase().trim());
  return crypto.subtle.digest('SHA-256', data)
    .then(buf => Array.from(new Uint8Array(buf))
      .map(b => b.toString(16).padStart(2, '0')).join(''));
}

export async function sendEvent(params: {
  eventName: string;
  email?: string;
  sessionId: string;
  sourceUrl: string;
  userAgent: string;
  ip: string;
  eventId?: string;
}) {
  const payload = {
    data: [{
      event_name: params.eventName,
      event_time: Math.floor(Date.now() / 1000),
      event_source_url: params.sourceUrl,
      event_id: params.eventId,
      action_source: 'website',
      user_data: {
        em: params.email ? [await hash(params.email)] : undefined,
        client_ip_address: params.ip,
        client_user_agent: params.userAgent,
        external_id: [await hash(params.sessionId)],
      },
    }],
  };

  return fetch(
    `https://graph.facebook.com/v19.0/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }
  );
}
```

Bei gleichzeitiger Nutzung des Browser-Pixels: identische `event_id` auf beiden Seiten senden, sonst zählt Facebook doppelt.

---

## 7. ConvertKit Integration

### 7.1 API Helper

```typescript
// src/lib/convertkit.ts
const API_KEY = import.meta.env.CONVERTKIT_API_KEY;
const API_SECRET = import.meta.env.CONVERTKIT_API_SECRET;
const BASE_URL = 'https://api.convertkit.com/v3';

export async function addSubscriber(params: {
  email: string;
  firstName?: string;
  tags?: number[];
  fields?: Record<string, string>;
}) {
  // Add subscriber via form or direct
  const res = await fetch(`${BASE_URL}/subscribers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      api_secret: API_SECRET,
      email_address: params.email,
      first_name: params.firstName,
      fields: params.fields,
    }),
  });

  const data = await res.json();
  const subscriberId = data.subscriber?.id;

  // Add tags
  if (params.tags?.length && subscriberId) {
    for (const tagId of params.tags) {
      await fetch(`${BASE_URL}/tags/${tagId}/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          api_secret: API_SECRET,
          email: params.email,
        }),
      });
    }
  }

  return data;
}
```

### 7.2 Form Handler

```typescript
// src/pages/api/subscribe.ts
import { addSubscriber } from '../../lib/convertkit';
import { sendTrackedRequest } from '../../lib/tracking-logger';
import { getOrCreateSession } from '../../lib/session';
import { sendEvent } from '../../lib/facebook-capi';

export async function POST({ request, locals }) {
  const { email, firstName, tags } = await request.json();
  const db = locals.runtime.env.DB;
  const headers = new Headers();
  const sessionId = getOrCreateSession(request, headers);

  // 1. ConvertKit
  await addSubscriber({ email, firstName, tags });

  // 2. Facebook CAPI (via Logger)
  const eventId = crypto.randomUUID();
  await sendTrackedRequest(db, {
    eventType: 'fb_capi',
    endpoint: `https://graph.facebook.com/v19.0/${import.meta.env.FB_PIXEL_ID}/events`,
    payload: {
      data: [{
        event_name: 'Lead',
        event_time: Math.floor(Date.now() / 1000),
        event_id: eventId,
        action_source: 'website',
        user_data: { em: [email] }, // wird im Logger gehashed
      }],
    },
    sessionId,
  });

  return new Response(JSON.stringify({ ok: true, eventId }), { headers });
}
```

### 7.3 Webhook-Empfang

```typescript
// src/pages/api/webhook/convertkit.ts
import { sendTrackedRequest } from '../../../lib/tracking-logger';

export async function POST({ request, url, locals }) {
  const secret = url.searchParams.get('secret');
  if (secret !== import.meta.env.WEBHOOK_SECRET) {
    return new Response('Unauthorized', { status: 401 });
  }

  const data = await request.json();
  const db = locals.runtime.env.DB;

  // ConvertKit sendet: subscriber.id, subscriber.email_address, tag etc.
  await sendTrackedRequest(db, {
    eventType: 'fb_capi',
    endpoint: `https://graph.facebook.com/v19.0/${import.meta.env.FB_PIXEL_ID}/events`,
    payload: {
      data: [{
        event_name: 'Purchase', // oder Custom Event je nach Tag
        event_time: Math.floor(Date.now() / 1000),
        action_source: 'website',
        user_data: {
          em: [data.subscriber?.email_address],
        },
      }],
    },
    sessionId: 'webhook', // kein Browser-Session bei Webhooks
  });

  return new Response('OK');
}
```

Webhook-URL: `https://deine-domain.com/api/webhook/convertkit?secret=DEIN_TOKEN`

---

## 8. Request Logging & Replay

### 8.1 D1 Schema

```sql
-- schema.sql
CREATE TABLE tracking_log (
  id TEXT PRIMARY KEY,
  created_at INTEGER NOT NULL,
  event_type TEXT NOT NULL,
  endpoint TEXT NOT NULL,
  request_payload TEXT NOT NULL,
  response_status INTEGER,
  response_body TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  retry_count INTEGER DEFAULT 0,
  session_id TEXT
);

CREATE INDEX idx_status ON tracking_log(status);
CREATE INDEX idx_created ON tracking_log(created_at);
```

### 8.2 Tracking Logger

```typescript
// src/lib/tracking-logger.ts
export async function sendTrackedRequest(
  db: D1Database,
  params: {
    eventType: string;
    endpoint: string;
    payload: object;
    sessionId: string;
  }
) {
  const id = crypto.randomUUID();

  await db.prepare(
    `INSERT INTO tracking_log
     (id, created_at, event_type, endpoint, request_payload, status, session_id)
     VALUES (?, ?, ?, ?, ?, 'pending', ?)`
  ).bind(
    id, Date.now(), params.eventType,
    params.endpoint, JSON.stringify(params.payload),
    params.sessionId
  ).run();

  try {
    const res = await fetch(params.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params.payload),
    });
    const body = await res.text();

    await db.prepare(
      `UPDATE tracking_log
       SET status = ?, response_status = ?, response_body = ?
       WHERE id = ?`
    ).bind(res.ok ? 'success' : 'failed', res.status, body, id).run();

  } catch (err) {
    await db.prepare(
      `UPDATE tracking_log
       SET status = 'failed', response_body = ?
       WHERE id = ?`
    ).bind(String(err), id).run();
  }
}
```

### 8.3 Replay

```typescript
// src/pages/api/admin/replay.ts
export async function POST({ request, locals }) {
  const auth = request.headers.get('Authorization');
  if (auth !== `Bearer ${import.meta.env.ADMIN_TOKEN}`) {
    return new Response('Unauthorized', { status: 401 });
  }

  const db = locals.runtime.env.DB;
  const failed = await db.prepare(
    `SELECT * FROM tracking_log
     WHERE status = 'failed' AND retry_count < 3`
  ).all();

  let replayed = 0;
  for (const row of failed.results) {
    try {
      const res = await fetch(row.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: row.request_payload,
      });

      await db.prepare(
        `UPDATE tracking_log
         SET status = ?, retry_count = retry_count + 1,
         response_status = ?, response_body = ?
         WHERE id = ?`
      ).bind(
        res.ok ? 'replayed' : 'failed',
        res.status, await res.text(), row.id
      ).run();

      if (res.ok) replayed++;
    } catch (err) {
      await db.prepare(
        `UPDATE tracking_log
         SET retry_count = retry_count + 1, response_body = ?
         WHERE id = ?`
      ).bind(String(err), row.id).run();
    }
  }

  return new Response(JSON.stringify({ replayed, total: failed.results.length }));
}
```

Max 3 Retries. Danach bleibt der Request im Status `failed` und muss manuell geprüft werden.

---

## 9. Cloudflare Konfiguration

### 9.1 wrangler.toml

```toml
name = "meine-landing-page"
compatibility_date = "2024-01-01"

[[d1_databases]]
binding = "DB"
database_name = "tracking-log"
database_id = "<wird nach d1 create generiert>"
```

### 9.2 Astro Config

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  output: 'hybrid',
  adapter: cloudflare({
    platformProxy: { enabled: true },
  }),
  integrations: [tailwind()],
});
```

### 9.3 Setup-Befehle

```bash
# Projekt erstellen
npm create astro@latest

# Abhängigkeiten
npm install @astrojs/cloudflare @astrojs/tailwind tailwindcss
npm install @fontsource-variable/manrope

# D1 Datenbank
npx wrangler d1 create tracking-log
npx wrangler d1 execute tracking-log --file=./schema.sql
```

### 9.4 Environment Variables

| Variable | Beschreibung |
|---|---|
| `FB_PIXEL_ID` | Facebook Pixel ID |
| `FB_ACCESS_TOKEN` | Facebook Conversions API Token |
| `CONVERTKIT_API_KEY` | ConvertKit Public API Key |
| `CONVERTKIT_API_SECRET` | ConvertKit API Secret |
| `WEBHOOK_SECRET` | Geheimer Token für Webhook-Validierung |
| `ADMIN_TOKEN` | Bearer Token für Admin-Endpunkte (Replay) |

Lokal: `.env` File. Production: Cloudflare Dashboard → Pages → Settings → Environment Variables.

---

## 10. Fehlerquellen

1. **Facebook Event Deduplication:** Bei Browser-Pixel + CAPI muss eine identische `event_id` auf beiden Seiten gesendet werden.

2. **ConvertKit Webhook-Sicherheit:** Geheimen Query-Parameter in die Webhook-URL einbauen und serverseitig prüfen. ConvertKit signiert Webhooks nicht.

3. **DSGVO / Cookie Consent:** Session Cookie und Facebook CAPI erfordern Consent. Erst nach Zustimmung das Cookie setzen und Events feuern.

4. **Environment Variables:** Secrets niemals im Code oder Git. `.env` für lokal, Cloudflare Dashboard für Production.

5. **Markdown Frontmatter:** Zod Schema in Content Collections fängt ungültige Metadaten beim Build ab statt in Production.

6. **Facebook API Versionierung:** Graph API URL enthält eine Version (v19.0). Regelmäßig prüfen und aktualisieren.

7. **D1 Limits:** Free Tier hat 5M Reads und 100K Writes pro Tag. Für eine kleine Landing Page ausreichend.

8. **Replay Max Retries:** Begrenzt auf 3 Versuche. Danach manuell prüfen.

9. **Atomic Design Disziplin:** Vor jeder neuen Komponente prüfen, ob eine bestehende mit anderen Props den Zweck erfüllt. Keine Duplikate.
