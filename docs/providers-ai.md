# Providers-only AI (canonical)

**Locked:** MyProblem / Relay SI does **not** run a batch GPU fleet (no Spot A30 / Florence / self-hosted Whisper workers). All AI — text decisions, ASR, stills, and video understanding — goes through **metered API providers** (Groq, Bedrock, and peers). Switch models when cost or quality underperforms. **No custom model training for MVP** — quality comes from **context** (rules, KB, tip/thread retrieval, structured schemas).

Replaces the abandoned Spot GPU MVP: [`abandoned/spot-ai-mvp.md`](./abandoned/spot-ai-mvp.md).

Related: [`backbone-escalate.md`](./backbone-escalate.md) · [`batch-phases.md`](./batch-phases.md) · [`projects.md`](./projects.md) · [`progressive-transcription.md`](./progressive-transcription.md) · [`knowledge-base.md`](./knowledge-base.md).

---

## Architecture

```mermaid
flowchart LR
  Capture[Capture_AV_text]
  Intake[CPU_Intake_queue]
  Providers[Groq_Bedrock_other_APIs]
  Merge[SI_commit_merge]

  Capture --> Intake
  Intake -->|text_and_media| Providers
  Providers -->|transcript_summary_verdict| Merge
```

| Layer | Role |
|---|---|
| **CPU Intake** | Always-on cache + enqueue; hard policy gates; no frontier in the live capture loop |
| **Batch SI** | Phase 1 Cursor / Phase 2 automated drain on CPU — same procedure ([`batch-phases.md`](./batch-phases.md)) |
| **Providers** | Groq / Bedrock / peers for ASR, VL, video, Project reasoning, Clevertree curation |
| **KB + tip context** | Assembled into each call; check KB before expensive escalate |

---

## Provider / model switching

- Prefer **cheap** models (e.g. Groq Scout / 8B class, Bedrock Haiku) for gray-zone spam, short verdicts, first-pass summaries.
- Escalate or **switch** when confidence is low or eval shows underperformance (Sonnet / stronger VL / native video APIs).
- Track **$/request** (tokens × list price or provider invoice fields). Surface after successful work. Public AI stays free; cost is covered by donations and (later) private-chat revenue (homepage `#simple-max` intent — no tip-push on the homepage).
- Recipes and preferred models live in public KB escalate docs — not in model weights.

### Groq free tier → Bedrock failover (text SI)

**Text** curation / SI calls prefer **Groq free tier** first, then **automatically** fall back to **Bedrock** when Groq hits limits (HTTP 429 / rate-limit / quota body; optional 5xx).

| | |
|---|---|
| Implementation | Clevertree chat-host `clevertree_chat/providers.py` (`complete_text`); probe via `action=text_complete` / `action=provider_status` |
| Enable | `CLEVERTREE_PROVIDER_FAILOVER` (default on); `CLEVERTREE_BEDROCK_FAILOVER_ON_5XX` (default on) |
| Groq | `GROQ_API_KEY`, `GROQ_TEXT_MODEL` (default `openai/gpt-oss-20b`) — **paste on pub1; never commit** |
| Bedrock | `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` / optional `AWS_SESSION_TOKEN`; `CLEVERTREE_BEDROCK_REGION` or `AWS_REGION`; `CLEVERTREE_BEDROCK_MODEL_ID` (default Haiku) |
| Missing Bedrock | Log + stay failed on Groq rate-limit (no invented keys); if Groq unset but Bedrock creds exist, use Bedrock directly |

### Manual `!investigate` (text SI only)

Text SI does **not** run on every message. CPU heuristics file claims; Groq text runs only when a human posts **`!investigate`** (optional focus text) in the channel or taps **Investigate** in the room UI.

| Soft Free-tier gate (host disk `var/clevertree-live/quota/`) | Default |
|---|---|
| Per-channel cooldown | `CLEVERTREE_INVESTIGATE_COOLDOWN_S=600` (10 min) |
| Org daily max | `CLEVERTREE_INVESTIGATE_DAILY_MAX=48` |
| Enable | `CLEVERTREE_INVESTIGATE=1` |

Ops: `action=drain_investigate`, `action=quota_status`. Deny replies: `SI: investigate cooling down…`.

**Reply handling (today):** `SI investigate:` lines are **in-channel chat only** (WS + IRC log). They are **not** auto-parsed into debate keys, counters, or tickets — humans (or a later batch/Cursor pass) act on them. Structured headings: `Topics` / `Hurdles` / `Abuse` / `Ask`. CPU `abuse_cues` hint spam/scam/harassment into the prompt; classify files obvious abuse under `other` (not a new key). Prefer `max_tokens` ≥ ~400–900 with `openai/gpt-oss-20b` (reasoning can starve `content` at low caps; host falls back to `reasoning` then strips CoT leakage). HTTP clients must send a `User-Agent` (pub1 uses `clevertree-chat/1.0`) or Cloudflare may return **403/1010**. IRC ring hydrates from disk after chat-host restart so investigate keeps context.

**Channel media AI:** every `[[mp:media]]` audio/video post auto-enqueues on the chat host (`var/clevertree-live/queue/channel_asr/`). **Audio** drains first (priority 0). **Video** is delayed (`CLEVERTREE_ASR_VIDEO_DELAY_SEC`, default 120s), then ffmpeg samples stills for **Groq VL** describe + strips mono audio for **Groq Whisper**; if VL is unavailable/soft-capped, reply is ASR-only. Soft caps: `CLEVERTREE_ASR_SOFT_RPD=1500` / `CLEVERTREE_ASR_SOFT_RPM=15` and vision soft caps. Default Whisper `whisper-large-v3-turbo`. **No Bedrock Whisper**; Bedrock Claude vision failover is later. On Groq 429 / soft cap, jobs stay `pending` with `not_before` (never drop).

### On-demand chat history translation (Clevertree room)

Room UI language (`en` / `he`, switcher + page default) requests translations only for **visible** history lines (`action=translate_lines`), working viewport-first then scrolling up. Each `(message_id, target_lang)` is cached once in host `history.sqlite` for all visitors — never written back to IRC/Ergo (no translation loops). Soft Free-tier gate ahead of Groq’s published Free caps for `openai/gpt-oss-20b` (**~30 RPM / 1,000 RPD / 8K TPM / 200K TPD**, org-wide; confirm in [Groq Limits](https://console.groq.com/settings/limits)):

| Soft gate | Default |
|---|---|
| `CLEVERTREE_TRANSLATE_SOFT_RPM` | `12` |
| `CLEVERTREE_TRANSLATE_SOFT_RPD` | `600` |
| `CLEVERTREE_TRANSLATE_BATCH_SIZE` | `8` (JSON micro-batch + channel/SI context) |

429 → Bedrock failover when configured, else `pending` + `not_before`. Thumbs up/down are a **quality statistic** only (`translation_feedback`, soft **5 feedbacks per unique user**); negative votes do **not** auto-redo yet. Detail: Clevertree [`docs/chat-host.md`](../../clevertree-chat/docs/chat-host.md).

---

## Context, not training (MVP)

| Do | Don’t |
|---|---|
| Rules + few-shot + JSON schema | LoRA / SFT as a Phase 2 gate |
| Region KB + tip retrieval before the call | Treat server weights as the knowledge store |
| Hard policy before/after LLM | Let the model be the only spam gate |
| Eval + switch provider/model | Fine-tune before automation |

Optional later: distill a cheap specialist for one high-volume narrow job if API $ justifies it. Default remains providers + context.

---

## Media (audio / video / stills)

| Job | Path |
|---|---|
| ASR | Provider API (e.g. Groq Whisper) from the **batch** / chat-host drain only — never a client `/api/transcribe`. **No Bedrock Whisper failover** (text SI only). |
| Stills / OCR / VL | Provider vision APIs |
| Deferred video | Provider video understanding (or frame package → VL); no local GPU preprocess fleet |
| Choice stills | Batch may still select/publish Bunny stills after provider analysis |

Realtime path stays stills (+ audio on APK); no live server video analysis.

---

## Cost publicity + donations

Relay Network is SI-driven and free to use. Voluntary tips, if offered, are not tax-deductible charitable gifts while Clevertree LLC operates the project. We **publish what requests cost**. A future umbrella nonprofit may later fund free public AI; that organization is not formed ([umbrella nonprofit roadmap](../../tablet/quizgate/docs/501C3_PLAN.md)). MyProblem public services stay free at the point of public use. Proposed private hosted-inference fees are separate and not live.

---

## Ordered next steps

1. Wire Intake → shared queue → batch SI calling Groq/Bedrock (ASR + text decide first).
2. Log `$/request` on each provider call; show after successful ticket/Project steps (UX).
3. Add model-switch eval sheet (correct / accurate / fast / $).
4. Video/still provider path for deferred inbox jobs.
5. KB recipes for escalate + preferred model ids.
