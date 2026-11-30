export interface SlideMeta {
  id: number;
  tag: string;
  title: string;
  timeWindow: string;
  durationSec: number;
  hasVideo?: boolean;
  cues: string[];
  transitionLine: string;
}

export const STARTER_KIT_URL =
  'https://slackking1.github.io/building-solutions-v2/v1-ai-slop/';

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    tag: '01 · HOW THIS WAS MADE',
    title: 'The Spoken Prompt',
    timeWindow: '0:00 – 1:00',
    durationSec: 60,
    hasVideo: true,
    cues: [
      'Let the clip play for the first 28 seconds without interrupting — let the room watch the voice dictation and swarm unfold.',
      'Point out: one held Option key, one spoken paragraph, four parallel agents building research, deck, video, and QA.',
      'Press R anytime if you want to replay the opener.',
    ],
    transitionLine: 'So why did one spoken prompt actually work — instead of giving me generic AI fluff?',
  },
  {
    id: 2,
    tag: '02 · WHY THAT WORKED',
    title: 'Why That Worked',
    timeWindow: '1:00 – 1:45',
    durationSec: 45,
    cues: [
      'Three reasons: (1) Context that already knows me, (2) Trigger words /swarm + /goal in Google Antigravity, (3) Human polish at the end.',
      'Land the personal anchor warmly: "I am a carpenter and constructor — not a classically trained programmer."',
      'Acknowledge Jonas right before you: software engineers build amazing things, AND now ordinary builders can build systems too.',
    ],
    transitionLine: 'Let me show you three real systems this mindset helped me build.',
  },
  {
    id: 3,
    tag: '03 · REAL PROBLEMS → REAL SYSTEMS',
    title: 'Real Problems → Real Systems',
    timeWindow: '1:45 – 3:45',
    durationSec: 120,
    cues: [
      'Walk left to right strictly as Problem → System → Result.',
      'OCplan: timber & construction engineering platform paired with a local AI workbench.',
      'OCvoice: live church translation — commercial product running in production today.',
      'Jarvis / OCassist: voice dictation, mail/calendar prep, and a strict human approval gate.',
    ],
    transitionLine: 'Let’s look inside OCvoice and Jarvis for a few seconds.',
  },
  {
    id: 4,
    tag: '04 · INSIDE OCVOICE & JARVIS',
    title: 'Inside OCvoice & Jarvis',
    timeWindow: '3:45 – 5:15',
    durationSec: 90,
    hasVideo: true,
    cues: [
      'Narrate lightly over the 16s showcase clip (press R to replay while speaking if needed).',
      'Part 1 (OCvoice): One speaker on stage → live translated captions on every phone in under a second.',
      'Part 2 (Jarvis): AI prepares drafts and spots calendar conflicts, then stops at a human approval gate.',
    ],
    transitionLine: 'People always ask what prompt I used. That misses the bigger half of the secret.',
  },
  {
    id: 5,
    tag: '05 · THE HALF NOBODY TALKS ABOUT',
    title: 'The Half Nobody Talks About',
    timeWindow: '5:15 – 7:45',
    durationSec: 150,
    hasVideo: true,
    cues: [
      'Let the feedback-loop animation contrast the one-shot Chatbot guess vs. a closed AI System.',
      'Emphasize the headline: Half the job isn’t explaining what you want. It’s feeding context in — and verified feedback back.',
      'When an agent can run tests and open the browser itself, it catches its own mistakes before you ever see them.',
    ],
    transitionLine: 'And that brings us to the biggest divide between casual users and people shipping real work.',
  },
  {
    id: 6,
    tag: '06 · OUT OF THE CHATBOX',
    title: 'Terminal & Computer Use',
    timeWindow: '7:45 – 9:45',
    durationSec: 120,
    cues: [
      'Most people only know AI inside a browser chatbox — copy-paste in, copy-paste out.',
      'Click any of the 3 capability nodes (Terminal, Files, Browser/Computer Use) to spotlight what unlocks.',
      'Once AI can touch your terminal, files, and browser, it can build apps, render 60fps video, analyze data, and automate whole workflows.',
    ],
    transitionLine: 'Once your AI is out of the chatbox, a handful of trigger words completely change how it works.',
  },
  {
    id: 7,
    tag: '07 · TRIGGER WORDS',
    title: 'Trigger Words That Unlock New Processes',
    timeWindow: '9:45 – 11:15',
    durationSec: 90,
    cues: [
      'Click any card to spotlight it live on screen.',
      'Highlight /swarm (parallel specialists), /goal (don’t stop until verified), and "Verify your own output".',
      'Finish on "Turn this into a reusable skill" — solve a problem once, automate it forever.',
    ],
    transitionLine: 'You do not need to build a custom Jarvis from scratch to start using this tomorrow morning.',
  },
  {
    id: 8,
    tag: '08 · YOUR TOOLKIT TOMORROW MORNING',
    title: 'Your Toolkit Tomorrow Morning',
    timeWindow: '11:15 – 13:15',
    durationSec: 120,
    cues: [
      'Three accessible starting points for entrepreneurs, freelancers, and community leaders in Kutaisi.',
      '1) Terminal AI Agents: Google Antigravity, Claude Code, Codex.',
      '2) Hermes Agent (Nous Research): free, open-source, self-hosted personal assistant in Telegram/WhatsApp/terminal.',
      '3) Computer Use & Automation: let AI operate browsers and local tools with human approval.',
    ],
    transitionLine: 'If you remember just one sentence from this talk, make it this one.',
  },
  {
    id: 9,
    tag: '09 · THINK IN SYSTEMS',
    title: 'Think in Systems',
    timeWindow: '13:15 – 14:05',
    durationSec: 50,
    cues: [
      'Slow down. Pause for two full seconds after advancing.',
      'Connect directly to Ruka Hub’s official Key Question: "How can technology help ordinary people solve extraordinary problems?"',
      'Deliver clearly: "Stop asking a chat for favors. Start building repeatable systems."',
    ],
    transitionLine: 'Everything I showed you — the prompts, trigger words, and a 30-minute starter guide — is right here.',
  },
  {
    id: 10,
    tag: '10 · SCAN & BUILD TODAY',
    title: 'Scan & Build Today',
    timeWindow: '14:05 – 15:00',
    durationSec: 55,
    cues: [
      'Leave the QR code up cleanly while inviting the room to scan before the coffee & networking break.',
      'Point out the 5 crisp guides inside: zero fluff, ready on mobile right now.',
      'Thank Ruka Hub Kutaisi and invite questions over coffee.',
    ],
    transitionLine: 'Thank you — let’s talk over coffee!',
  },
];
