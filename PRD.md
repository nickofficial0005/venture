Nice — I read both PDFs and put together a clear, actionable summary of **what the client wants** plus a practical **technical architecture** and a **step-by-step development roadmap** you can follow (MVP → production + stretch). I referenced the source docs while writing — see the inline file citations.

---

# 1) What the client actually wants (detailed)

**Core goal (problem):** build a thesis-driven VC sourcing product that turns a fund’s unique investment thesis into an “always-on” discovery workflow — fast discovery, low noise, explainable matches, and easy triage/actions (save, note, export). 

**Primary product experience (MVP-level):**

* A modern intelligence UI: global search + sidebar navigation + faceted filters + sortable/paginated results table. 
* Company profile page: overview, signals timeline, notes, save-to-list, and a clear “Enrich” action. 
* Live enrichment (server-side): one-click fetch of *public* website content, then AI-powered extraction that returns:

  * Short summary (1–2 sentences)
  * “What they do” (3–6 bullets)
  * Keywords (5–10)
  * Derived signals (2–4 inferences like “careers page exists”, “recent blog post”)
  * Sources list (exact URLs + timestamps) — and show these to the user. 
* Lists & saved searches: create lists, add/remove companies, export CSV/JSON, persist locally (localStorage acceptable for the assignment). 
* Keys and secrets: enrichment must be implemented server-side (API route) so API keys never reach the browser. 

**Behavior & workflow expectations:**

* Discover → open profile → Enrich (live) → take actions (save, add note, export). UI must feel premium, fast, and responsive. 

**MVP vs Stretch features (explicit from docs):**

* **MVP:** UI shell, companies page (search/filters/table/pagination), profile page, lists/saved searches (localStorage), one end-to-end enrichment path (server-side) with caching and sources. 
* **Stretch:** queueing/rate-limiting, LLM extractor pipeline, scoring engine (thesis scoring + explainability), vector store / similarity search, integrations (Slack/email/CRM), richer signals (social, GitHub, job boards). 

**Competitor/UX inspiration** (reference list mentioned in docs): Harmonic, Cardinal, PitchBook, Crunchbase, CB Insights, Affinity, Dealroom, Tracxn, SourceScrub. Use these as UI/workflow references, not to copy features. 

**Deployment preference (intern spec):** prefer deploying to Vercel (Netlify acceptable). 

---

# 2) Proposed technical architecture (high-level)

Below is an architecture that satisfies the MVP requirements while being production-friendly and clearly extensible to the stretch items.

## Components & responsibilities

1. **Frontend (browser)**

   * Framework: **Next.js** (React + TypeScript) — single repo; use app or pages routing per your preference.
   * UI: Tailwind CSS (or design system of your choice), clean typography, responsive layout.
   * Pages/components:

     * `/companies` — search + filters + table with sort + pagination
     * `/companies/[id]` — profile with Enrich button, signals, notes, save-to-list
     * `/lists` and `/saved`
     * App shell: sidebar, global search, user settings
   * State: React Query / SWR for server data; localStorage for lists & saved searches (as required).

2. **Backend / Server-side**

   * Option A (recommended for speed): Next.js API routes (serverless functions) — place `/api/enrich` to run enrichment server-side.
   * Option B: Node.js Express / Fastify microservice (if you need persistent background jobs).
   * Responsibilities:

     * Fetch public pages (respect robots.txt and rate limits).
     * Transform HTML → text (cheerio or html-to-text).
     * Call LLM / AI scraper provider server-side to extract structured fields.
     * Cache results and return provenance (URLs + timestamps) to frontend.
     * Store user artifacts (notes, lists) if moving beyond localStorage.

3. **Enrichment / AI pipeline**

   * Server-side fetcher → preprocessor (clean HTML, dedupe) → LLM extractor (prompted to return JSON fields).
   * Important specifics:

     * All LLM/API calls must be from server-side only; keys in env vars.
     * Keep strict input sanitization; never render raw third-party HTML insecurely.
     * Store sources array with timestamps and original page snapshots (optional).
   * Caching: short-term cache (Redis or in-memory) keyed by URL + hash; include TTL and last-fetched timestamp.

4. **Storage**

   * **MVP (intern assignment):** keep companies mock JSON + lists/saved searches in localStorage; enrichment cache can be in-memory or simple file/JSON store.
   * **Production:** Postgres (companies, lists, notes, enrichment metadata) + Redis cache + Vector DB (Pinecone/Weaviate/FAISS) if adding similarity search.

5. **Search & Filters**

   * MVP: client-side filtering over mock data or server-side pagination with simple SQL `ILIKE` / Postgres full-text.
   * Stretch: add ElasticSearch or Postgres + trigram / tsvector; vector similarity for semantic queries.

6. **Security & infra**

   * Store secrets in env vars (Vercel/Netlify env settings).
   * Rate-limit enrichment calls per-user & per-domain.
   * Respect robots.txt & legal constraints (public pages only).
   * Observability: Sentry + logs; show enrichment errors gracefully in UI.

7. **Deployment**

   * Frontend + serverless API: deploy to Vercel for simplicity. For more heavy backend work consider separate Cloud run / ECS / Heroku.
   * CI: GitHub Actions for build/test/deploy.

---

# 3) Concrete data models & API contracts (MVP)

### Company (mock seed)

```json
{
  "id": "acme-123",
  "name": "Acme AI",
  "domain": "acme.ai",
  "short_desc": "AI tooling for X",
  "tags": ["ai","developer tooling"],
  "founded": 2021,
  "seeded": true
}
```

### Enrichment response (from `/api/enrich`)

```json
{
  "companyId": "acme-123",
  "fetchedAt": "2026-02-18T12:00:00Z",
  "summary": "One-line summary...",
  "whatTheyDo": ["bullet 1", "bullet 2"],
  "keywords": ["nlp", "sdk", "developer"],
  "derivedSignals": ["careers page exists", "recent blog post (30 days)"],
  "sources": [
    {"url":"https://acme.ai","fetchedAt":"2026-02-18T11:58:00Z"}
  ],
  "rawText": "..." // optional for debugging, keep size limits
}
```

---

# 4) Step-by-step development roadmap (practical, actionable)

This roadmap assumes you’ll do an MVP first (usable product), then iterate to stretch features. I give tasks, deliverables, and implementation notes.

## Phase 0 — Prep (0.5 day)

* Create repo + README (env vars, run/deploy instructions). 
* Create basic mock dataset `data/companies.json`.
* Choose stack: Next.js + TypeScript + Tailwind + React Query.

## Phase 1 — Scaffold & Basic UI (1 day)

* Implement app shell (sidebar + global search).
* Add routing: `/companies`, `/companies/[id]`, `/lists`, `/saved`.
* Load mock companies into `/companies` and show table with columns (name, domain, tags, last enriched).
* Implement pagination & sortable columns (client-side for MVP).
* Persist lists & saved searches to localStorage.

## Phase 2 — Company Profile & Actions (1 day)

* `/companies/[id]` profile: show overview, tags, mock signals timeline (static), notes textarea, save-to-list button, “Enrich” button placeholder.
* Implement notes UI and save to localStorage.
* Implement lists page: create lists, add/remove companies, export JSON/CSV.

## Phase 3 — Server-side enrichment (1.5–2 days)

* Create server API `/api/enrich` (POST body: `{ companyId, url }`).
* Server-side flow:

  1. Validate URL (same origin/domain as company domain or provided).
  2. Fetch page (follow redirects, set user-agent).
  3. Parse HTML → text with cheerio or html-to-text.
  4. Construct prompt for LLM extractor: ask for summary, bullets, keywords, derived signals, and return JSON only.
  5. Call LLM (OpenAI or chosen provider) **server-side** using env key.
  6. Parse LLM response; store or cache result and return to frontend with sources and fetchedAt.
* Implement UI loading & error states; show sources with timestamps.
* Implement simple cache (in-memory or file) to avoid re-hitting provider during demo.

> Security note: DO NOT expose API keys to client; document env var setup in README. 

## Phase 4 — Polish & QA (0.5–1 day)

* Improve spacing/typography, add responsive tweaks, loading skeletons.
* Add small interactions: keyboard shortcut for save, bulk select on companies page (stretch).
* Test enrichment error cases (404, 403, timeouts) and show friendly messages.

## Phase 5 — Deploy + Documentation (0.5 day)

* Deploy to Vercel (or Netlify). Verify serverless APIs run. 
* Finalize README: env vars, how to run locally, which keys to set, rate-limits, and where to change caching.

## Stretch roadmap (post-MVP)

* **Queue & Rate Limit**: Introduce job queue (BullMQ + Redis) to manage fetch/retries/backoff.
* **LLM Extractor Pipeline**: Move heavy parsing to background jobs; add a small LLM prompt-engine service returning strict JSON schema.
* **Signal engine**: run lightweight rules to create signals from enriched content (e.g., “has jobs”, “recent blog”).
* **Scoring & Explainability**: allow funds to store thesis rules; scoring engine explains why a company matched.
* **Vector store & similarity**: add embeddings + vector DB for semantic search / similar company suggestions.
* **Integrations**: Slack, email, CRM exports, webhooks.

---

# 5) Risks, constraints & operational notes

* **Legal/ethical:** only scrape public pages; respect `robots.txt` and terms of service for data sources. Do not attempt to bypass access controls. 
* **Cost:** LLM calls can be expensive — cache aggressively and restrict full-page enrichment to on-demand user actions. 
* **Reliability:** public pages vary in structure — always show sources and a “confidence” or “raw output” so users can verify. 

---

# 6) Immediate next steps you can copy/paste

1. Create GitHub repo and `README.md` with env var placeholders for: `LLM_API_KEY`, `CACHE_TTL`, `DEPLOY_TARGET` (Vercel). 
2. Scaffold Next.js + TypeScript + Tailwind app; add mock `data/companies.json`.
3. Implement `/companies` (table + filters + pagination) and `/companies/[id]` (profile + Enrich button).
4. Implement `/api/enrich` server route using this minimal flow: fetch → html-to-text → LLM JSON extractor → cache → return. Ensure keys in env. 

---
