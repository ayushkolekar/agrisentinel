<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://placehold.co/120x120/2a2a2a/F5F5DC?text=AS&font=PT%20Sans">
    <img src="https://placehold.co/120x120/F5F5DC/A67B5B?text=AS&font=PT%20Sans" alt="AgriSentinel Logo" width="120">
  </picture>
</p>

<h1 align="center">AgriSentinel</h1>

<p align="center">
  <b>Your Farm Command Center</b><br>
  AI-powered remote agricultural monitoring, anomaly detection, and field intelligence.
</p>

<p align="center">
  <a href="https://agrisentinel-nine.vercel.app" target="_blank">
    <img src="https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=flat-square&logo=vercel" alt="Vercel">
  </a>
  <a href="https://agrisentinel-mz7o.onrender.com" target="_blank">
    <img src="https://img.shields.io/badge/Deployment-Render-46E3B7?style=flat-square&logo=render" alt="Render">
  </a>
  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" alt="Next.js 15">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/AI-Genkit%20%2B%20Groq-4285F4?style=flat-square" alt="AI Stack">
  <img src="https://img.shields.io/badge/license-proprietary-red?style=flat-square" alt="License">
</p>

---

## Overview

AgriSentinel is a **next-generation agricultural intelligence platform** that transforms how farmers and agronomists monitor, analyze, and manage their fields. By combining real-time IoT sensor data, drone imagery, and LLM-powered AI analysis, AgriSentinel delivers actionable insights directly from the browser.

**The problem:** Traditional farming relies on manual scouting, delayed response to threats, and fragmented data sources. Pests, diseases, water stress, and nutrient deficiencies often go undetected until significant damage has occurred.

**The solution:** AgriSentinel provides a unified command center with live sensor dashboards, AI-driven drone image analysis, automated anomaly detection in crop data, and remote equipment control — all accessible from any device.

**Target audience:** Farmers, agronomists, agricultural cooperatives, and precision agriculture researchers.

---

## Features

### User Features

| Feature | Description |
|---------|-------------|
| **Live Sensor Dashboard** | Real-time card-based display of field temperature, soil moisture, light levels, humidity, and wind speed |
| **Drone Imagery Analysis** | Upload drone photos; AI vision model assesses crop health, stress, pests, and anomalies |
| **Field Observation Log** | Free-text natural language observations analyzed by LLM for causes and suggested actions |
| **Anomaly Detection Engine** | Automated scan of tabular crop yield data detecting extreme values, missing fields, swapped categories, and logical contradictions |
| **Historical Data & Charts** | Bar chart visualizations of crop yield averages with 90-day weather summary metrics |
| **Remote Equipment Control** | Simulated control of irrigation valves, ventilation fans, and autonomous drone deployment |
| **Alert System** | Badge-based notification count on sidebar feeding from anomaly detection results |

### Technical Features

| Feature | Description |
|---------|-------------|
| **Server-Side AI Flows** | Genkit-defined flows for structured, typed AI orchestration |
| **Hybrid AI Architecture** | Google Gemini 1.5 Flash (Genkit) + Groq LLaMA models (3.3-70b, 11b-vision) |
| **Statistical Anomaly Detection** | 3-sigma outlier detection, categorical rarity analysis, and physical-consistency validation |
| **Real-Time Sensor Polling** | 5-second interval fetch from `/api/sensors` for live dashboard updates |
| **Responsive Sidebar** | shadcn/ui sidebar with collapsible navigation, breadcrumbs, and alert badges |
| **CORS Middleware** | Configurable origin-based CORS for API routes |
| **Dark Mode** | Full CSS-variable dark theme via Tailwind `class`-based strategy |

### Developer Features

| Feature | Description |
|---------|-------------|
| **Full TypeScript** | Strict mode, path aliases (`@/*`), typed AI flows with Zod schemas |
| **shadcn/ui Component Library** | 36+ accessible, customizable UI primitives |
| **Tailwind CSS v3** | Utility-first styling with custom theme (beige/brown agricultural palette) |
| **Genkit Dev Tooling** | Hot-reload AI flow development (`npm run genkit:dev`) |
| **Multiple Deploy Targets** | Vercel, Render, Firebase App Hosting configurations included |

---

## Screenshots

> Screenshot placeholders — visual assets to be added. The application includes a landing page with hero section and feature cards, a sidebar-navigated dashboard with live sensor tiles, farm overview map, drone imagery upload, field observation text area, anomaly detection results, historical yield bar charts, and remote control panels.

---

## Demo

| Environment | URL |
|-------------|-----|
| **Live (Vercel)** | [https://agrisentinel-nine.vercel.app](https://agrisentinel-nine.vercel.app) |
| **Live (Render)** | [https://agrisentinel-mz7o.onrender.com](https://agrisentinel-mz7o.onrender.com) |

---

## Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 15 (App Router, Turbopack) |
| **Language** | TypeScript 5 (strict) |
| **Styling** | Tailwind CSS 3, `tailwindcss-animate`, `tailwind-merge` |
| **UI Components** | shadcn/ui (36+ Radix primitives) |
| **Icons** | Lucide React |
| **Charts** | Recharts |
| **Date Handling** | date-fns |
| **AI Framework** | Google Genkit 1.32 |
| **Vision Model** | Groq — LLaMA 3.2 11B Vision |
| **Language Models** | Groq — LLaMA 3.3 70B (structured JSON) |
| **Gen AI SDK** | `@genkit-ai/google-genai`, `@genkit-ai/next` |
| **Auth (Dev)** | Firebase Auth + Firestore emulators |
| **Forms** | react-hook-form, @hookform/resolvers, Zod |
| **Carousel** | Embla Carousel (React) |
| **Environment** | dotenv |
| **Dev Platform** | Firebase Studio (Nix-based workspace) |
| **Deployment** | Vercel, Render, Firebase App Hosting |
| **CI** | GitHub Actions (keep-alive cron) |

---

## Architecture Overview

AgriSentinel follows a **layered server-client architecture** with AI processing orchestrated through Genkit flows.

```mermaid
flowchart TB
    subgraph Client["Next.js Client (Browser)"]
        LP[Landing Page]
        DASH[Dashboard]
        DI[Drone Imagery]
        FO[Field Observation]
        AD[Anomaly Detection]
        HD[Historical Data]
        RC[Remote Control]
    end

    subgraph Server["Next.js Server (App Router)"]
        API[API Routes<br/>/api/sensors, /api/health]
        SA[Server Actions<br/>/lib/actions.ts]
        MID[CORS Middleware]
    end

    subgraph AI["Genkit AI Layer"]
        AF[AI Flows<br/>analyzeFieldObservation<br/>analyzeDroneImagery<br/>detectAnomalies]
        AT[AI Tools<br/>getAnomalyScore]
        GK[Genkit Engine<br/>Gemini 1.5 Flash]
        GQ[Groq SDK<br/>LLaMA 3.3-70B<br/>LLaMA 3.2-11B Vision]
    end

    subgraph Data["Data Layer"]
        CSV[Static CSV Dataset<br/>crop-yield-data.ts]
        AS[Anomaly Detection Service<br/>Statistical Analysis]
        SIM[Simulated Sensor Data<br/>/api/sensors]
    end

    subgraph Ext["External"]
        DC[Drone Image URL<br/>Google Cloud Storage]
    end

    LP --> DASH & DI & FO & AD & HD & RC
    DASH --> API
    DI & FO & AD --> SA
    SA --> AF
    AF --> GK & GQ
    AD --> AT --> AS
    AS --> CSV
    API --> SIM
    DI --> DC
```

### Data Flow

1. **Sensor Data** — The dashboard client polls `GET /api/sensors` every 5 seconds; the endpoint returns simulated temperature, moisture, light, humidity, and wind values.
2. **Drone Imagery** — A photo is uploaded (or fetched from a mock drone URI), sent via server action to the `analyzeDroneImagery` Genkit flow, which calls Groq's vision model and returns a text analysis.
3. **Field Observations** — Natural language text is sent via server action to `analyzeFieldObservation`, which queries Groq's LLaMA 3.3-70B for structured JSON (causes + actions).
4. **Anomaly Detection** — Static TSV crop yield data is parsed by a local statistical service (3-sigma outliers, null checks, category rarity, logical rules), then findings are summarized by Groq into structured alert objects.
5. **Remote Control** — UI toggles and sliders dispatch toast notifications; drone deployment triggers a simulated flight cycle.

---

## Project Structure

```
agrisentinel-main/
├── .github/workflows/      # CI: keep-alive cron pings health endpoint
├── .idx/                   # Firebase Studio workspace config (Nix, emulators)
├── docs/
│   └── blueprint.md        # Design spec: features, colors, fonts, style
├── src/
│   ├── ai/                 # Genkit AI layer
│   │   ├── flows/          # Typed Genkit flow definitions
│   │   │   ├── analyze-drone-imagery.ts
│   │   │   ├── analyze-field-observations.ts
│   │   │   ├── detect-anomalies.ts
│   │   │   └── recommend-irrigation-schedule.ts  # (deprecated)
│   │   ├── tools/          # Genkit tool definitions
│   │   │   └── anomaly-detection-tool.ts
│   │   ├── dev.ts          # Dev entry: imports flows + tools for Genkit
│   │   └── genkit.ts       # Genkit + Groq client initialization
│   ├── app/                # Next.js App Router pages
│   │   ├── api/            # API route handlers
│   │   │   ├── health/     # GET /api/health (uptime monitoring)
│   │   │   └── sensors/    # GET /api/sensors (simulated live data)
│   │   ├── dashboard/      # Dashboard pages (6 sub-routes)
│   │   │   ├── anomaly-detection/
│   │   │   ├── drone-imagery/
│   │   │   ├── field-observation/
│   │   │   ├── historical-data/
│   │   │   ├── irrigation-optimizer/  # (redirects to /dashboard)
│   │   │   ├── remote-control/
│   │   │   ├── layout.tsx  # Sidebar + header + providers
│   │   │   └── page.tsx    # Main dashboard overview
│   │   ├── globals.css     # Tailwind + CSS variables (beige/brown theme)
│   │   ├── layout.tsx      # Root layout with Toaster
│   │   └── page.tsx        # Landing page
│   ├── components/         # React components
│   │   ├── ui/             # 36 shadcn/ui primitives
│   │   ├── anomaly-detection-client.tsx
│   │   ├── dashboard-client.tsx
│   │   ├── dashboard-header.tsx
│   │   ├── drone-imagery-client.tsx
│   │   ├── field-observation-client.tsx
│   │   ├── historical-data-client.tsx
│   │   ├── icons.tsx       # Custom AgriSentinel SVG logo
│   │   ├── irrigation-optimizer-client.tsx  # (deprecated)
│   │   ├── landing-page.tsx
│   │   └── remote-control-client.tsx
│   ├── data/
│   │   └── crop-yield-data.ts   # 189-row agricultural dataset with injected anomalies
│   ├── hooks/
│   │   ├── use-alerts.tsx       # Alert count context (badge on sidebar)
│   │   ├── use-drone.tsx        # Drone state machine + mock image fetching
│   │   ├── use-mobile.tsx       # Responsive breakpoint detection
│   │   ├── use-page-title.tsx   # Dynamic page title + breadcrumbs
│   │   └── use-toast.ts         # Toast notification system
│   ├── lib/
│   │   ├── actions.ts           # Server actions wrapping AI flows
│   │   └── utils.ts             # cn() utility (clsx + tailwind-merge)
│   ├── services/
│   │   └── anomaly-detection-service.ts  # Statistical detection engine
│   └── middleware.ts             # CORS middleware for API routes
├── apphosting.yaml        # Firebase App Hosting configuration
├── components.json        # shadcn/ui configuration
├── next.config.ts         # Next.js config (TS/ESLint skip, image domains)
├── package.json           # Dependencies, scripts (dev, build, lint, typecheck)
├── postcss.config.mjs     # PostCSS (Tailwind)
├── render.yaml            # Render deployment configuration
├── tailwind.config.ts     # Tailwind theme (beige/brown, dark mode, animations)
└── tsconfig.json          # TypeScript strict config (ES2017, bundler module)
```

---

## How It Works

### User Workflow

1. **Landing** — User arrives at `/` with a hero section and feature cards linking to each dashboard module.
2. **Dashboard** — Main `/dashboard` shows live sensor data (auto-refreshing every 5s) and a farm overview card.
3. **Module Navigation** — The sidebar provides access to six modules; each module updates the page title and breadcrumbs via React context.
4. **Drone Imagery** — User uploads an image (or deploys the simulated drone from Remote Control); AI analysis returns crop health assessment.
5. **Field Observation** — User types natural-language observations; AI returns structured causes and actions.
6. **Anomaly Detection** — On page load, 189 crop yield records are automatically analyzed; results display column-level alerts grouped by anomaly type.
7. **Historical Data** — Pre-computed static charts show average yields per crop type with weather summaries.
8. **Remote Control** — Toggle switches and sliders simulate equipment management; drone deploy triggers a multi-phase flight simulation.

### System Workflow

- **All AI flows** are defined as typed Genkit `ai.defineFlow` blocks with Zod input/output schemas.
- **Server actions** (`src/lib/actions.ts`) wrap each flow, catching errors and returning `{ data }` or `{ error }` shapes.
- **Genkit** provides the flow orchestration framework; Gemini 1.5 Flash is configured as the default Genkit model but is not directly used — all AI calls go through **Groq** for production inference.
- **Anomaly detection** uses a two-phase approach: (1) a local deterministic service detects raw anomalies via statistics and rules, (2) Groq's LLaMA 3.3-70B summarizes findings into categorized, severity-ranked alerts as structured JSON.

---

## Installation

### Prerequisites

- Node.js 20+
- npm
- A [Groq API key](https://console.groq.com) (for AI features)
- (Optional) A [Google AI API key](https://aistudio.google.com) for Genkit

### Clone Repository

```bash
git clone https://github.com/<your-org>/agrisentinel.git
cd agrisentinel
```

### Install Dependencies

```bash
npm install
```

### Configure Environment

Create a `.env.local` file in the project root:

```env
GROQ_API_KEY=gsk_your_groq_api_key_here
```

Optional — Genkit / Google AI:

```env
GOOGLE_GENAI_API_KEY=your_google_genai_key
```

### Start Application

```bash
npm run dev
```

The app starts on **http://localhost:9002** (configured via `-p 9002` in dev script).

### AI Development (Genkit UI)

```bash
npm run genkit:dev
```

Opens the Genkit developer UI for flow testing and monitoring.

### Build for Production

```bash
npm run build
npm start
```

---

## Environment Variables

| Variable | Purpose | Required |
|----------|---------|----------|
| `GROQ_API_KEY` | API key for Groq (LLaMA models — vision + text) | Yes (for AI features) |
| `NEXT_PUBLIC_GROQ_API_KEY` | Public fallback for Groq key (client-side) | No |
| `GOOGLE_GENAI_API_KEY` | API key for Google Generative AI (Gemini) | No (for Genkit UI) |
| `NODE_ENV` | Runtime environment (`production` in deployment) | No |

---

## Configuration

### Runtime Configuration

| File | Purpose |
|------|---------|
| `next.config.ts` | Next.js settings: image remote patterns (placehold.co), TS/ESLint build-error suppression |
| `tailwind.config.ts` | Custom theme: beige (`#F5F5DC`), muted brown (`#A67B5B`), dark mode via `class`, accordion animations |
| `components.json` | shadcn/ui config: default style, RSC, CSS variables, path aliases |
| `tsconfig.json` | Strict TypeScript, `@/*` path alias, ES2017 target |

### Environment-Specific

| File | Platform |
|------|----------|
| `render.yaml` | Render: web service, build/start commands, env vars |
| `apphosting.yaml` | Firebase App Hosting: max instances |
| `.idx/dev.nix` | Firebase Studio: Node 20, Firebase emulators, workspace preview |

---

## API Documentation

### `GET /api/health`

Returns a health-check JSON response for uptime monitoring.

**Authentication:** None

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-01-15T10:30:00.000Z"
}
```

### `GET /api/sensors`

Returns simulated real-time sensor data.

**Authentication:** None

**Response:**
```json
{
  "temperature": 28.5,
  "soilMoisture": 48.2,
  "lightLevel": 55000,
  "humidity": 65.1,
  "wind": 15.3
}
```

### CORS Policy

Defined in `src/middleware.ts`. Allowed origins:
- `https://agrisentinel-nine.vercel.app`
- `https://agrisentinel-mz7o.onrender.com`
- `http://localhost:3000`
- `http://localhost:9002`

---

## Database Design

> **Needs Confirmation** — No persistent database is configured in the repository. Sensor data is simulated in-memory at the API route level. Crop yield data is stored as a static TypeScript array (`src/data/crop-yield-data.ts`, 189 rows). Firebase emulators (Auth, Firestore) are available in the Firebase Studio dev environment but are not integrated in the current code.

---

## Authentication & Authorization

> **Needs Confirmation** — The application does not implement authentication. The dashboard layout includes a mock user avatar dropdown with placeholder items ("My Account", "Settings", "Support", "Logout") but no actual auth logic. Firebase Auth emulators are configured in the development environment (`dev.nix`) but are not wired into the application.

---

## Build Process

```bash
npm run build          # next build (skips TS/ESLint errors in config)
npm run start          # next start (production server)
npm run lint           # next lint
npm run typecheck      # tsc --noEmit (full type checking)
```

The build uses **Next.js 15 with Turbopack** in development and the default webpack-based bundler in production.

---

## Deployment

### Vercel

The primary deployment target. Health endpoint used by Render's keep-alive:

```
https://agrisentinel-nine.vercel.app
```

### Render

Deployment configured via `render.yaml`:

- **Runtime:** Node
- **Build:** `npm install && npm run build`
- **Start:** `npm start`
- **Cron:** GitHub Actions pings `/api/health` every 12 minutes to prevent Render free-tier spin-down

### Firebase App Hosting

Configured via `apphosting.yaml` (max 1 instance). Requires Firebase project setup with the `firebase.json` file (not included in repo).

### Production Considerations

- Set `GROQ_API_KEY` and optionally `GOOGLE_GENAI_API_KEY` as environment variables on the deployment platform
- The simulated sensor data endpoint should be replaced with a real IoT backend for production use
- Static `crop-yield-data.ts` should be migrated to a database for dynamic updates

---

## Testing

> **Needs Confirmation** — No tests, test frameworks, or test scripts were found in the repository.

---

## CI/CD

**GitHub Actions** — A single workflow (`.github/workflows/keep-alive.yml`) runs on a cron schedule (`*/12 * * * *`) and manually via `workflow_dispatch`. It curls the Render health endpoint to prevent the free-tier service from spinning down.

---

## Security Considerations

| Aspect | Status |
|--------|--------|
| **Authentication** | Not implemented |
| **Authorization** | Not implemented |
| **API Key Management** | `GROQ_API_KEY` and `GOOGLE_GENAI_API_KEY` loaded via environment variables |
| **CORS** | Whitelist-based origin validation in middleware |
| **Input Validation** | Zod schemas on all AI flow inputs |
| **Secrets in .gitignore** | `.env*` files excluded |
| **HTTPS** | Enforced by deployment platforms |

---

## Performance Considerations

- **Sensor polling** uses a 5-second interval with cleanup on unmount
- **AI flows** run server-side via server actions — no client-side model loading
- **TypeScript/ESLint checks skipped** during production builds (`next.config.ts`) to reduce build time
- **Chart rendering** uses Recharts lightweight SVG primitives
- **Static data** (`crop-yield-data.ts`) is imported at build time with no database round-trips during rendering

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| **AI features return errors** | Ensure `GROQ_API_KEY` is set in `.env.local` or deployment environment variables |
| **Genkit dev UI not starting** | Run `npm run genkit:dev` from the project root; requires Google AI API key |
| **"Could not generate analysis"** | Check Groq quota limits or network connectivity to `api.groq.com` |
| **Sensor data not updating** | Verify the browser console for fetch errors; endpoint returns simulated data only |
| **Build fails with type errors** | The config sets `ignoreBuildErrors: true` — run `npm run typecheck` to diagnose |
| **Port conflict** | The dev server runs on port 9002; change with `-p <port>` in the dev script |

---

## Development Guide

### Local Development

```bash
npm run dev              # Next.js dev server (Turbopack, port 9002)
npm run genkit:dev       # Genkit AI flow development UI
npm run typecheck        # Full TypeScript check
npm run lint             # ESLint
```

### Project Conventions

- **Path aliases:** `@/` maps to `src/` (e.g., `@/components/ui/button`)
- **Components:** Client components use `"use client"` directive; server components are the default
- **AI Flows:** Defined with `ai.defineFlow()` in `src/ai/flows/` with Zod schemas for input/output
- **Server Actions:** Wrapped in `src/lib/actions.ts` for consistent error handling
- **Styling:** Tailwind utility classes with `cn()` for conditional merging; CSS variables in `globals.css`
- **State:** React Context for cross-component state (alerts, drone, page title, toasts)
- **Naming:** PascalCase for components, camelCase for functions/variables, kebab-case for files

### Adding a New Dashboard Page

1. Create `src/app/dashboard/<name>/page.tsx` with an imported client component
2. Create the client component in `src/components/<name>-client.tsx`
3. Add navigation entry in `src/app/dashboard/layout.tsx` `navItems` array
4. Register page title in the component via `usePageTitle`

---

## Roadmap

### Existing Blueprint Items (from `docs/blueprint.md`)

- Sensor data visualization (implemented)
- Anomaly detection (implemented)
- Alert system (implemented)
- Historical data analysis (implemented)
- Remote monitoring (implemented)
- Manual field observation input (implemented)
- Weather data integration (implemented — static summary)
- Irrigation optimization (redirects to dashboard — not yet implemented)

### Suggested Enhancements

- **Real IoT Integration** — Replace simulated `/api/sensors` with MQTT or WebSocket-backed live sensor feeds
- **Persistent Database** — Migrate static crop yield data and user observations to PostgreSQL or Firestore
- **User Authentication** — Implement Firebase Auth or NextAuth for multi-tenant farm accounts
- **Automated Drone Scheduling** — Cron-based periodic drone image capture and AI analysis
- **Push Notifications** — Real-time alerts via web push or email when anomalies are detected
- **Mobile App** — React Native or PWA for on-the-go field monitoring
- **Multi-Farm Support** — Organization-level management for agricultural cooperatives
- **Data Export** — CSV/PDF export of sensor logs, anomaly reports, and yield analytics
- **Integration APIs** — RESTful webhooks for third-party farm management software
- **End-to-End Tests** — Playwright or Cypress test suite for UI regression prevention

---

## Contributing

Contributions are welcome. To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure your code follows the existing conventions, passes TypeScript checks (`npm run typecheck`), and includes appropriate documentation.

---

## License

> **Needs Confirmation** — No license file was detected in the repository. The project is listed as `"private": true` in `package.json`. Please contact the repository owner for usage terms.

---

## Acknowledgements

- [Next.js](https://nextjs.org/) — React framework
- [shadcn/ui](https://ui.shadcn.com/) — Accessible component primitives
- [Radix UI](https://www.radix-ui.com/) — Headless UI primitives
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [Lucide](https://lucide.dev/) — Icon library
- [Recharts](https://recharts.org/) — Charting library
- [Genkit](https://firebase.google.com/docs/genkit) — AI framework by Google
- [Groq](https://groq.com/) — High-performance LLM inference
- [Google Gemini](https://deepmind.google/technologies/gemini/) — Foundation models
- [Firebase Studio](https://firebase.google.com/docs/studio) — Cloud development environment
- [Render](https://render.com/) — Hosting platform
- [Vercel](https://vercel.com/) — Deployment platform
- [date-fns](https://date-fns.org/) — Date utility library

---

<p align="center">
  Built with Next.js · TypeScript · Tailwind CSS · Genkit · Groq
</p>
