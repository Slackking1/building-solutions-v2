# Building Solutions, Not Just Software

Daniel Bo Olesen · Ruka Hub Inspiration Day · Kutaisi, Georgia · 30 November 2026

<!-- Edited from Daniel's own text and dictation. Claims with a source link were checked against that source on 3 December 2026. -->

I made this talk to give people who have not started working with AI a way in, and to expose them to the tools and concepts. There is not one way to do it. There are many, and this is just one.

My method is to stay critical and to build feedback into everything I do. The AI can be wrong, and it can tell you things that are not true. So test what it gives you and verify what it says. You can use AI for the checking too, as long as you check.

To work well with AI you have to learn how it actually works and how it feels to use. After that, what works and what does not starts to feel natural. It can do almost anything you can think of, but if you do not know what to ask for, it is hard to get. So be curious and explore.

This is a quick starter. It does not explain everything.

> **Not technical?** Give your AI the link to this page and start asking it questions. It will explain the technical words.

> **Last updated 3 December 2026.** This page is a snapshot. AI tools change fast, so parts of it will be out of date within months.

## Start here: work in a folder, not in a chat window

The easy way to start is to install one desktop app and let it work with the files on your computer. The rest of this page is for people who want to go deeper.

- [Claude](https://claude.com/download), [Codex](https://openai.com/codex/) and [Google Antigravity](https://antigravity.google/) are apps that work on the files in a folder on your computer. Pick one and point it at a real project.
- [opencode](https://opencode.ai/) is an open-source alternative that is not tied to one AI provider.
- Learn the built-in commands of the app you pick. Most have commands for planning, for repeating a task and for working toward a goal.

## Let the AI check its own work

An AI that can see the result of its own work can fix its own mistakes. This is one type of feedback loop.

- [agent-browser](https://github.com/vercel-labs/agent-browser) lets the AI open a web page and look at what it just built. There are other ways to do the same thing, such as browser plugins and browsers made for agents.
- [Playwright](https://playwright.dev/) is for the day you find a browser task you want to repeat often. You have the AI write a script once, and after that the task runs the same way every time, without AI.

## Goals and schedules

- **Goals.** A goal command keeps the session working until a condition you set is met. You tell it what done looks like, for example "do not stop before every link on the page works".
- **Schedules.** A schedule runs a task again at set times. It fits anything that comes back, such as "check this page every morning and tell me what changed".

## Words that change what the AI does

Certain words trigger certain behaviour. If you say "HTML", you get HTML. If you say "concise", the AI puts real weight on that word and the answer gets shorter. Which words work changes over time, but the pattern holds. These four are from the talk:

- **Occam's razor:** cut everything that is not essential. It usually helps, but it can also cut something you needed.
- **Concise:** drop the filler and get to the point.
- **Source of truth:** read the real file, database or calendar instead of guessing.
- **Verify:** test the real output and fix mistakes before delivering.

## API, MCP or CLI?

This is a more advanced topic, but understanding it helps you make better decisions when you design systems with AI.

- **API.** Programs talk to each other through an API. A shop's system might answer "how many cars are in stock, and how many are yellow?" through its API. An AI agent cannot use an API well until something tells it what the API can do.
- **MCP.** [MCP](https://modelcontextprotocol.io/) is a layer on top of an API, created by Anthropic, that describes those functions to the agent. Apps also call these connectors. The cost is that every description is loaded into the AI's context when the conversation starts. With 40 or 50 of them connected, a good part of the AI's working memory is used before you have typed anything.
- **CLI.** A CLI is a program the agent runs in the terminal. It takes almost no context until it is used. If a service offers both an MCP and a CLI, pick the CLI.
- **Search and execute.** The newer pattern is a tiny MCP that exposes only two functions: one to search for what the service can do, and one to execute it. Cloudflare's API has over 2,500 endpoints. Loaded the traditional way it would take 1.17 million tokens, more than a model can hold. With search and execute it takes about 1,000. See [Cloudflare's description of the pattern](https://blog.cloudflare.com/code-mode-mcp/) and [Anthropic's](https://www.anthropic.com/engineering/code-execution-with-mcp).

## Do not build an agentic framework

The internet is full of people who say that if you do it exactly their way, it will work. That is not true, and whatever was true changes with every new model.

One trend is to build a huge framework of agents, skills and instruction files. Before you do, ask how you will maintain it and what you will do when the next model arrives. The people who build the models and the apps around them are good at this, and they have already built the general parts. What is left for you is the small custom part that fits you. A few carefully chosen skills for work you repeat make sense. Hundreds of files do not.

Anthropic has said the same about its own setup: it found it was over-constraining Claude Code through its own instructions and skills, and that newer models need fewer of them. See [The new rules of context engineering](https://claude.com/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models). When a new model arrives, try removing your instructions and see what you still need.

## Always-on assistants, with care

The market for always-on assistants is big, because you can build useful automations and schedules with them. The price is security. I would not recommend these tools before you understand how they work. An assistant that acts for you can also do things you did not want, so what it is allowed to do, and what it can reach, matters more than what it can do.

I build my own harness for always-on agents, because I want to control behaviour, access and trust myself.

If someone praises tools like these without a warning, treat it as hype.

- [Hermes Agent](https://hermes-agent.nousresearch.com/) and [OpenClaw](https://openclaw.ai/) are open-source assistants that can connect to email and chat apps. Start read-only, and keep a human approval step before they send, delete or pay for anything.

## Video and 3D

- [Remotion](https://www.remotion.dev/) makes video from code. The clip in the talk was made with it. Companies should check its license before using it.
- Plain JavaScript in the browser is enough for animation too. Several slides in the talk are animated that way.
- [Blender](https://www.blender.org/) is a free program for 3D modelling and animation. One technique is to build a simple 3D scene, animate it roughly, and then let an AI video service such as [Higgsfield](https://higgsfield.ai/) turn it into the finished shot. The rough animation already holds the movement and the camera, so the AI only has to make it look good.
- Dan Kieft walks through the whole technique in [Claude + Blender Is The Best Way To Make AI Videos](https://www.youtube.com/watch?v=OO6J2w_FBnE) (YouTube).
- [Mickmumpitz](https://www.youtube.com/@mickmumpitz) shows this kind of workflow too, for example in [AI renderings of your 3D animations](https://www.youtube.com/watch?v=mu3JEfx3PHM) (YouTube).

## People who build with AI and show their work

Treat these people as one voice each in a field that has a thousand, not as the truth. They have opinions. If one of them makes a hundred claims, do not believe all hundred. It is fine to disagree with most of what someone says and still take one good concept from them. Make your own opinion.

X has a lot of the interesting, cutting-edge AI discussion, often before it reaches anywhere else.

- **YouTube:** [AI Engineer](https://www.youtube.com/@aiDotEngineer) publishes conference talks by engineers who build AI systems for a living.
- **YouTube:** [Matt Pocock](https://www.youtube.com/@mattpocockuk) teaches AI-assisted coding as engineering, not as "vibe coding".
- **YouTube:** [IndyDevDan](https://www.youtube.com/@indydevdan) shows how he plans work before letting an AI agent build it. He tends to over-engineer his solutions, but sometimes he has good ideas.
- **YouTube:** [Dr. Josh C. Simmons](https://www.youtube.com/@drjoshcsimmons) takes apart how AI and the hardware under it work, and how they break.
- **YouTube:** [The Pragmatic Engineer](https://www.youtube.com/@pragmaticengineer) interviews working software engineers.
- **YouTube:** [Modern Software Engineering](https://www.youtube.com/@ModernSoftwareEngineeringYT) covers the engineering habits that also keep AI-written code honest: small steps, tests and fast feedback.
- **YouTube:** [Syntax](https://www.youtube.com/@syntaxfm) is a podcast about web development and AI engineering.
- **X:** [Andrej Karpathy](https://x.com/karpathy) explains how the models work, from someone who has built them.
- **X:** [Boris Cherny](https://x.com/bcherny) created Claude Code and posts how he uses it.

## Words worth knowing

- **Context** is everything the AI can see while it works: your message, the files it has read and its instructions.
- **Context rot** is what happens when the context fills up. The AI gets less accurate and starts to forget what it was told first.
- **Token** is the unit context is measured in. A token is roughly a short word.
- **Harness** is the app around the AI model, such as Claude, Codex or Antigravity. It gives the model access to your files and tools.
- **Skill** is a saved set of instructions for a task you repeat, which the AI loads only when it needs it.
- **Sub-agent** is a helper the AI starts for one part of a job, so the main conversation stays short.
- **Feedback loop** means the AI tests its own output, sees the result and fixes it before you get it.
- **Deterministic** describes a tool that gives the same answer every time, such as a calculator or a price list. Use those for facts and let the AI do the rest.

## The two versions of the talk

- **V2: the talk as given.** [Open the slides](https://slackking1.github.io/building-solutions-v2/v2/). The source is the root of this repository.
- **V1: an AI slop example.** Generated by AI from one prompt and left as is, on purpose. [Open it](https://slackking1.github.io/building-solutions-v2/v1-ai-slop/). The source is in [`v1-ai-slop/`](v1-ai-slop/).

## Run V2 locally

Give your AI this link, https://github.com/Slackking1/building-solutions-v2, and tell it to start it. Or do it yourself:

```bash
npm install
npm run dev
```

Arrow keys or Space move between slides.
