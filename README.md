# SenseCanvas X: Education Without Barriers

**One lesson. Every learner.**  
*Aethermind 2026 | Category: Education (Edtech) | Primary SDG: 4.5 | Supporting SDGs: 4.a, 10.2, 10.3*

SenseCanvas X is a full-stack, accessibility-first Progressive Web App (PWA) for Bangladeshi classrooms. It enables visually impaired students to study graphs, charts, and textbook diagrams independently through **Bangla spoken explanations, musical sound graphs (sonification), and phone vibration patterns (haptics)** — while adapting the exact same Universal Content Blocks for **learners with dyslexia, deaf/hard-of-hearing learners, learners with attention/cognitive support needs, and standard classroom learners**.

---

## Clear Role-Separated Portals

1. **Student Portal (`শিক্ষার্থী পোর্টাল`)** — Distraction-free learning workspace:
   - **My Lessons**: Adaptive renderer + 3-Layer Graph Explorer (Bangla Speech, Sonification, Haptics, Voice/AI Tutor).
   - **Scan Textbook (AI)**: Upload a textbook photo or PDF to extract structured text and graphs.
   - **My Setup**: Needs-based 5-step onboarding (*"Needs, not labels"*).
2. **Teacher & Specialist Studio (`শিক্ষক ও বিশেষজ্ঞ প্যানেল`)** — Human-in-the-loop authoring & review:
   - **Review Queue**: Edit and approve low-confidence AI chart extractions and Bangla adaptations before caching.
   - **Publish Lesson Once**: Create structured blocks once and automatically adapt them for all 5 learner profiles.
   - **Governance Audit Log & Live Telemetry**: Full accountability trail and learning-state insights.
3. **Judge Showcase (`বিচারক ডেমো`)** — Built for live 3-minute hackathon demos:
   - **5-Profile Live Demo**: Side-by-side view of one lesson transforming across Standard, Blind/Low-Vision, Dyslexia, Deaf, and Cognitive modes.
   - **Architecture, AI & SDG**: Business model, SDG alignment, ethics, and roadmap.

---

## Backend API & AI Integration

### Backend Routes (`src/app/api/...`) & Storage (`src/lib/server/db.ts`)
- Persistent server store at `data/sensecanvas-db.json` (mirroring Section 21: lessons, blocks, learner profiles, learning events, and audit logs).
- `GET /api/health` — Backend status, storage info, and active AI provider/model.
- `GET, POST /api/lessons` — Fetch lessons/audit log or publish a new lesson with server-side AI adaptive rewriting.
- `GET, POST /api/profile` — Load/save learner profile preferences and telemetry events.
- `POST /api/teacher/approve` — Human-in-the-loop approval and caching of adapted blocks.
- `POST /api/charts/confirm` — Confirm or edit extracted chart values and persist to DB.
- `POST /api/ai/extract-chart` — Vision AI / layout extraction of uploaded textbook images/PDFs.
- `POST /api/ai/tutor` — Curriculum-grounded RAG AI Tutor over lesson blocks and chart insights.

### Where AI Is Used (`src/lib/server/aiService.ts`, Zod-Validated)
1. **Vision Chart & Text Extraction (`/api/ai/extract-chart`)**: Uses Gemini Vision (`gemini-2.5-flash`) or OpenAI Vision (`gpt-4o-mini`) when an API key is configured (via `.env.local` or the top-right **Backend + AI** button), validated strictly with Zod (`ExtractedChartSchema`), with a deterministic local fallback when offline or unconfigured.
2. **Adaptive Rewriting (`/api/lessons`)**: Rewrites lesson paragraphs into short simplified sentences, literal wording, dyslexia chunks, and visual captions (`AdaptiveRewriteSchema`).
3. **Curriculum-Grounded AI Tutor (`/api/ai/tutor`)**: Retrieves lesson blocks and chart values to answer student questions strictly from lesson content (`TutorResponseSchema`).
4. **Deterministic Engines (Non-AI, 100% Offline)**:
   - `src/lib/insightEngine.ts`: Peak, trough, trend, jump, and Bangla/English narrative generation.
   - `src/lib/sonificationEngine.ts`: Web Audio API pitch & stereo-panning sound graphs.
   - `src/lib/hapticEngine.ts`: Device Vibration API (`navigator.vibrate`) + visual pulse monitor.

---

## Running Locally

```bash
npm install
npm run typecheck
npm run dev
```

Optionally create `.env.local` with `GEMINI_API_KEY=...` or `OPENAI_API_KEY=...` (or click the **Backend + AI** button in the top bar to test live AI Vision & RAG without restarting).
