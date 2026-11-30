export interface SlideInfo {
  id: number;
  label: string;
  title: string;
  timeWindow: string;
  cues: string[];
  transition: string;
}

export const SLIDES: SlideInfo[] = [
  {
    id: 1,
    label: '01 / 11',
    title: 'Building Solutions, Not Just Software',
    timeWindow: '0:00 – 0:45',
    cues: [
      'Open cleanly: carpenter & structural engineer with deep computational & parametric design experience before coding 4–5 years ago.',
      'Frame the whole talk: uncommon ideas and patterns for evolving with AI — and building real systems.',
    ],
    transition: 'Before we talk craft, let me show you what one spoken prompt built in 19 minutes.',
  },
  {
    id: 2,
    label: '02 / 11',
    title: 'The 1-Prompt Baseline (V1 Portal)',
    timeWindow: '0:45 – 2:00',
    cues: [
      'Press V or click the yellow button to open the V1 Origin & Highlighted Prompt in a new tab.',
      'Show the speed — and honestly call out the AI slop — then come back to V2.',
    ],
    transition: 'To cut slop and get real work out of AI, you first have to understand how its working memory behaves.',
  },
  {
    id: 3,
    label: '03 / 11',
    title: 'AI Basics: Context & Context Rot',
    timeWindow: '2:00 – 3:30',
    cues: [
      'Say once: the curve is illustrative, not a benchmark. Then walk the 4 zones on the brain & curve (press A to step 10% Tooling → 35% Peak → 72% Context Rot → 94% Auto-Erase, or drag slider).',
      'Point out the cliff: past ~50% the brain gets cluttered; past ~80% it starts erasing early rules to make room.',
      'Press M for Leadership Scale (and T to cycle 5 → 15 → 40 Agents): sub-agents burn heavy disposable research locally and pass back only short summaries, keeping the Leader brain calm in the green sweet spot.',
    ],
    transition: 'Here are three real systems built on this foundation.',
  },
  {
    id: 4,
    label: '04 / 11',
    title: 'Three Systems Running Today',
    timeWindow: '3:30 – 5:15',
    cues: [
      'Click any screenshot to zoom fullscreen (Esc closes).',
      'OCplan: structural engineering calculations and Eurocode documentation.',
      'OCvoice: live church translation in 60 languages via QR on phones.',
      'OCassist: personal assistant and closed-loop control center where deterministic gates reject broken commits.',
    ],
    transition: 'Notice that each problem needed a completely different technical stack.',
  },
  {
    id: 5,
    label: '05 / 11',
    title: 'Your Stack Choice Changes Everything',
    timeWindow: '5:15 – 6:45',
    cues: [
      'Point to the exact shared prompt bar — only the yellow stack suffix changes across all 3 tabs (all 3 depict Attempt → Miss → Measure Δ → Lock On Target).',
      'Tab 1 (Raw JS Canvas): click anywhere on the canvas to move the target live and watch it miss, measure Δ, and re-lock in real time.',
      'Tab 2 (Remotion): exact same 4-beat concept rendered as a deterministic 60fps 1920×1080 MP4.',
      'Tab 3 (AI Video, Image & Audio): 3-shot cinematic storyboard + synced voiceover waveform — high emotion, harder pixel control.',
    ],
    transition: 'That brings us to the single most important architectural split in AI.',
  },
  {
    id: 6,
    label: '06 / 11',
    title: 'Use As Little AI As Possible',
    timeWindow: '6:45 – 8:00',
    cues: [
      'Core design principle for every business owner: never ask AI to do math when a calculator exists.',
      'Left (Probabilistic AI): great for messy client messages, translating speech, brainstorming, and rough notes — guesses by likelihood.',
      'Right (Deterministic Rules & Tools): calculator, fixed price list, checklist, calendar, approval click — 100% exact every time.',
      'Land the golden rule: push determinism into as many layers as possible; use AI only where the world is messy.',
    ],
    transition: 'And once you think this way, a handful of ordinary words become real levers.',
  },
  {
    id: 7,
    label: '07 / 11',
    title: 'Words Are Levers, Not Politeness',
    timeWindow: '8:00 – 9:15',
    cues: [
      'Left column changes WHAT AI builds: JavaScript/Canvas, TypeScript & SQL, Terminal & CLI, Computer Use.',
      'Right column kills slop and changes HOW it works: Occam’s razor, Concise, Source of truth, Verify & Feedback loop.',
    ],
    transition: 'Here is what a closed feedback loop actually looks like in motion.',
  },
  {
    id: 8,
    label: '08 / 11',
    title: 'Prompting Is Half. Context + Feedback Is the System.',
    timeWindow: '9:15 – 10:45',
    cues: [
      'Say once: the rates are illustrative, not measured. Step 1 (Prompt Only ~50%): wide fuzzy uncertainty halo — roughly a coin flip with no self-correction.',
      'Press L → Step 2 (+ Good Context ~75%): uncertainty halo tightens sharply into a yellow zone — much closer, still open-loop.',
      'Press L → Step 3 (+ Feedback Loop 95–100%): sensor feeds Δ error back and locks dead-center green. Highlight Recursive improvement honestly: tricky, but possible when every pass measures real error against a deterministic check.',
    ],
    transition: 'Let me show you a live feedback loop cutting AI slop right here on stage.',
  },
  {
    id: 9,
    label: '09 / 11',
    title: 'Live Feedback Demo (Cut the Slop)',
    timeWindow: '10:45 – 12:30',
    cues: [
      'Laugh with the room at this deliberately bloated corporate slop slide.',
      'Press ⌘⇧K to point directly at the slop and cut it live.',
      'Wi-Fi safety net: Shift+D toggles local "Cut Slop" fallback; Shift+R resets.',
    ],
    transition: 'You do not need to build a personal assistant from scratch to start tomorrow morning.',
  },
  {
    id: 10,
    label: '10 / 11',
    title: 'Getting Started Tomorrow Morning',
    timeWindow: '12:30 – 14:10',
    cues: [
      '1) Desktop Apps — set them up once (Claude Desktop, Codex, Google Antigravity): leave the browser chatbox, point at a real folder + short context file.',
      '2) Scheduled Tasks & Recurring Loops: automate one weekly draft/summary/checklist with a human review step.',
      '3) Always-On Assistants like Hermes (USE WITH CARE): powerful for email/Telegram/WhatsApp, so start read-only, never grant blind send/delete/payment rights, and keep a human approval gate.',
      'Land bottom bar: provider-agnostic across Google, Anthropic, OpenAI, and open-source — never locked to one vendor.',
    ],
    transition: 'Which brings us straight back to today’s question.',
  },
  {
    id: 11,
    label: '11 / 11',
    title: 'The Close',
    timeWindow: '14:10 – 15:00',
    cues: [
      'Pause for two full seconds after advancing.',
      'Deliver both lines cleanly: "Stop asking a chat for favors. Build a system that checks itself."',
      'Thank Kutaisi and invite questions over coffee.',
    ],
    transition: 'Thank you — let’s talk over coffee.',
  },
];
