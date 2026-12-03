# Building Solutions, Not Just Software

Daniel Bo Olesen · Ruka Hub Inspiration Day · Kutaisi, Georgia · 30 November 2026

<!-- DRAFT for Daniel to review. The intro is written from his dictated notes. The links come from his GitHub stars, his YouTube subscriptions, the accounts he follows on X, and the tools named in the talk. -->

I made this talk to give people who have not started working with AI a way in. There is not one way to do it. There are many, and this is just mine.

My method is to stay critical. The AI can be wrong, and it can tell you things that are not true. So test what it gives you and verify what it says. You can use AI for the checking too, as long as you check.

To work well with AI you have to learn how it actually works and how it feels to use. After that, what works and what does not starts to feel natural.

## Resources

> Last updated 3 December 2026. This list is a snapshot. AI tools change fast, so parts of it will be out of date within months.

This list leans toward people who want to go deep. The easy way to start is simpler: install one desktop app and let it work with the files on your computer.

### Work in a folder, not in a chat window

- [Claude](https://claude.com/download), [Codex](https://openai.com/codex/) and [Google Antigravity](https://antigravity.google/) are apps that work on the files in a folder on your computer. Pick one and point it at a real project.
- [opencode](https://opencode.ai/) is an open-source alternative that is not tied to one AI provider.
- [AGENTS.md](https://agents.md/) is an open format for the short context file that tells the AI how your project works.
- Learn the built-in commands of the app you pick. Most have commands for planning, for running a task in a loop and for working toward a goal, for example `/loop` in Claude Code and `/goal` in Antigravity.

### Let the AI check its own work

- [agent-browser](https://github.com/vercel-labs/agent-browser) lets the AI open a web page and look at what it just built.

### Always-on assistants, with care

- [Hermes Agent](https://hermes-agent.nousresearch.com/) and [OpenClaw](https://openclaw.ai/) are open-source assistants that can connect to email and chat apps. Start read-only, and keep a human approval step before they send, delete or pay for anything.

### Video made with code

- [Remotion](https://www.remotion.dev/) makes video from code. The clip in the talk was made with it. Companies should check its license before using it.

### People who build with AI and show their work

- [AI Engineer](https://www.youtube.com/@aiDotEngineer) publishes conference talks by engineers who build AI systems for a living.
- [Matt Pocock](https://www.youtube.com/@mattpocockuk) teaches AI-assisted coding as engineering, not as "vibe coding".
- [IndyDevDan](https://www.youtube.com/@indydevdan) shows how he plans work before letting an AI agent build it.
- [Dr. Josh C. Simmons](https://www.youtube.com/@drjoshcsimmons) takes apart how AI and the hardware under it work, and how they break.
- [The Pragmatic Engineer](https://www.youtube.com/@pragmaticengineer) interviews working software engineers.
- [Modern Software Engineering](https://www.youtube.com/@ModernSoftwareEngineeringYT) covers the engineering habits that also keep AI-written code honest: small steps, tests and fast feedback.
- [Syntax](https://www.youtube.com/@syntaxfm) is a podcast about web development and AI engineering.
- [Andrej Karpathy](https://x.com/karpathy) explains how the models work, from someone who has built them.
- [Boris Cherny](https://x.com/bcherny) created Claude Code and posts how he uses it.

## Words worth knowing

- **Context** is everything the AI can see while it works: your message, the files it has read and its instructions.
- **Context rot** is what happens when the context fills up. The AI gets less accurate and starts to forget what it was told first.
- **Harness** is the app around the AI model, such as Claude, Codex or Antigravity. It gives the model access to your files and tools.
- **Sub-agent** is a helper the AI starts for one part of a job, so the main conversation stays short.
- **Feedback loop** means the AI tests its own output, sees the result and fixes it before you get it.
- **Deterministic** describes a tool that gives the same answer every time, such as a calculator or a price list. Use those for facts and let the AI do the rest.

## Words that change what the AI does

These are from the talk. Put them in your prompt when you want that behaviour.

- **Occam's razor:** cut everything that is not essential.
- **Concise:** drop the filler and get to the point.
- **Source of truth:** read the real file, database or calendar instead of guessing.
- **Verify:** test the real output and fix mistakes before delivering.

## The two versions

- **V2: the talk as given.** [Open the slides](https://slackking1.github.io/building-solutions-v2/v2/). The source is the root of this repository.
- **V1: an AI slop example.** Generated by AI from one prompt and left as is, on purpose. [Open it](https://slackking1.github.io/building-solutions-v2/v1-ai-slop/). The source is in [`v1-ai-slop/`](v1-ai-slop/).

## Run V2 locally

Or just give this link to your AI, https://github.com/Slackking1/building-solutions-v2, and tell it to start it.

```bash
npm install
npm run dev
```

Arrow keys or Space move between slides.
