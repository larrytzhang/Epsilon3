# Procedure Compliance Checker

> A working prototype of [Epsilon3](https://www.epsilon3.io)'s "Adapt with AI" workflow. Drop a procedure document (PDF / DOCX / TXT) and Claude returns a structured compliance report against eight aerospace standards.

Built by **Larry Zhang** as a portfolio piece.

---

## What it does

Aerospace and defense teams write thousands of procedures — assembly, test, maintenance, safety. Reviewing them by hand against standards like AS9100, MIL-STD-882, ANSI Z535, and NASA-STD is slow and inconsistent.

This app does that review in ~30 seconds:

1. Upload a procedure (or click a sample).
2. The server parses the document, validates it, and asks Claude (Sonnet 4) to evaluate it against eight compliance standards using tool-use for guaranteed structured output.
3. The UI renders an executive summary, a pass/warn/fail score, and severity-ranked findings — each with a section reference and a recommendation.

You can export the full report as JSON.

---

## Standards evaluated

| ID            | Standard                                          |
| ------------- | ------------------------------------------------- |
| DOC-STRUCT    | Document Structure                                |
| SAFETY-WARN   | Safety & Hazard Warnings (ANSI Z535 / MIL-STD-882)|
| STEP-CLARITY  | Step Clarity & Specificity                        |
| SIGNOFF-VERIF | Sign-off & Verification                           |
| REV-CTRL      | Revision Control                                  |
| EQUIP-MATL    | Equipment & Materials                             |
| COND-LOGIC    | Conditional Logic & Pass/Fail Criteria            |
| TRACE         | Traceability & References                         |

---

## Tech stack

- **Next.js 15** (App Router, React 19, TypeScript)
- **Tailwind CSS 4**
- **Anthropic Claude Sonnet 4** via `@anthropic-ai/sdk` with tool-use for structured JSON
- **Zod** schemas for runtime validation of model output
- **pdf-parse** + **mammoth** for document parsing
- **Vitest** for unit tests

---

## Run locally

Requires Node 20+.

```bash
git clone https://github.com/larrytzhang/epsilon3-procedure-checker.git
cd epsilon3-procedure-checker
npm install
cp .env.example .env.local
# edit .env.local and paste your Anthropic API key
npm run dev
```

Open http://localhost:3000.

### Tests

```bash
npm test          # run once
npm run test:watch  # watch mode
npm run lint
npm run build
```

All 41 tests should pass; lint and build should succeed.

---

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. In **Settings → Environment Variables**, add:
   - `ANTHROPIC_API_KEY` = your key from [console.anthropic.com](https://console.anthropic.com/settings/keys).
4. Deploy.

`vercel.json` already sets `maxDuration: 60` for `/api/analyze`. The Vercel Hobby plan allows up to 60s function duration, which is enough for the typical analysis.

If you fork this for your own demo, update the LinkedIn / GitHub links in `src/components/Footer.tsx` and `src/components/Header.tsx`.

### Local secret-scan hook (recommended)

A pre-commit hook lives at `.githooks/pre-commit`. It rejects any staged change that contains an Anthropic key (`sk-ant-...`) or other obvious secret. Enable it once per clone:

```bash
git config core.hooksPath .githooks
```

After that, `git commit` will refuse to proceed if a secret slips into staged files.

---

## Architecture

```
src/
├─ app/
│  ├─ api/
│  │  ├─ analyze/route.ts   # POST /api/analyze — main pipeline
│  │  └─ health/route.ts    # GET  /api/health
│  ├─ page.tsx              # Single-page reducer-driven flow
│  └─ layout.tsx
├─ components/              # Presentation only — no business logic
├─ lib/
│  ├─ ai/                   # Claude client, prompt, schemas, standards
│  ├─ document-parser/      # PDF / DOCX / TXT pipeline + sniffer
│  ├─ rate-limit.ts         # In-memory IP rate limiter
│  ├─ samples.ts            # Bundled sample procedures
│  └─ constants.ts          # File-type whitelist
└─ __tests__/               # Vitest specs
```

### Request lifecycle for `POST /api/analyze`

1. **Rate limit** — sliding-window per client IP (5 req / 5 min).
2. **Parse multipart** form data.
3. **Whitelist** the MIME type and extension.
4. **Sniff magic bytes** to confirm the file actually matches its claimed type.
5. **Parse** to text via the format-specific parser.
6. **Token-budget guardrail** — fail fast if the document would exceed ~12K input tokens.
7. **Claude analysis** — tool-use call returns a schema-validated `ComplianceReport`.
8. **Respond** with JSON.

Every error returns `{ success: false, error: { code, message } }`. Codes are strings like `RATE_LIMITED`, `DOC_TOO_LONG`, `PARSE_ERROR`, `AI_ERROR` — the client maps them to friendly UI copy in `ErrorBanner.tsx`.

---

## Security notes

- **Never commit `.env.local`** (gitignored). `.env.example` only ever contains a placeholder.
- Server-side secrets only — the Anthropic key never reaches the browser.
- Strict input validation: file size cap, MIME / extension whitelist, magic-byte sniffing, document text length cap.
- Rate limiting on all public endpoints to protect the demo key from abuse.
- Output is React-rendered (auto-escaped); no `dangerouslySetInnerHTML` anywhere.
- `vercel.json` constrains the analyze function's max duration.

---

## Limitations (intentional, for demo scope)

- In-memory rate limiter — not multi-instance safe. For production, use Upstash / Vercel KV.
- No persistence — every request is independent. No user accounts, no history.
- Token estimate is char-based — fine as a guardrail, not for billing.
- Single bundled language (English).
- Sample procedures are illustrative, not real ITAR-controlled documents.

---

## License

MIT — see `LICENSE`. (Add one if you fork.)
