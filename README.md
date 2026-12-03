# Building Solutions, Not Just Software

Daniel Bo Olesen · Ruka Hub Inspiration Day · Kutaisi, Georgia · 30 November 2026

<!-- DRAFT for Daniel to review. The intro is written from his dictated notes. The links come from his GitHub stars, his YouTube subscriptions, the accounts he follows on X, and the tools named in the talk. -->

If you are not technical, or want to play around, give your ai the link the this page, and start asking it questions. It will help you with technical words. 

I made this talk to give people who have not started working with AI a way in, and exspose them to tools and concepts. There is not one way to do it. There are many, and this is just one.

My method is to stay critical and think in feedback from the things we are doing. The AI can be wrong, and it can tell you things that are not true. So test what it gives you and verify what it says. You can use AI for the checking too, as long as you check.

To work well with AI you have to learn how it actually works and how it feels to use. After that, what works and what does not starts to feel natural. 

Learning to use AI and the surrounding system, is about being curious and exploring, it can do almost anything you can think of. But if you dont know what to ask for it's hard to get it. 

This is meant as a quick starter, not a understand everything. 

## Resources

> Last updated 3 December 2026. This list is a snapshot. AI tools change fast, so parts of it will be out of date within months.

This list leans toward people who want to go deep. The easy way to start is simpler: install one desktop app and let it work with the files on your computer.

### Work in a folder, not in a chat window

- [Claude](https://claude.com/download), [Codex](https://openai.com/codex/) and [Google Antigravity](https://antigravity.google/) are apps that work on the files in a folder on your computer. Pick one and point it at a real project.
- [opencode](https://opencode.ai/) is an open-source alternative that is not tied to one AI provider.
- Learn the built-in commands of the app you pick. Most have commands for planning, for running a task in a loop and for working toward a goal, for example `/loop` in Claude Code and `/goal` in Antigravity.

### Let the AI check its own work

- [agent-browser](https://github.com/vercel-labs/agent-browser) lets the AI open a web page and look at what it just built.

Other options are different plugins for browser, or other agent focus browser and methods.

One agents and ai in the browser, down the road when you find something you want to repeat in the browser often you can use playwright, and write scripts, then things will always be the same. 

### Always-on assistants, with care

The marked for these are big, because you can make some cool ai automations and schedules, but it comes at a price in relation to security. I would not recommend using tools like these before you understand how it works. Personally i build my own herness for always on agents, because i want to control behavior, access security and what it can do, also the trust model in what they are allowed to do is something that potentially does things for you, you dont want. So handle with care. 

If somebody praises tools like these, and dont have any disclaimer or similar, you know they are preaching ai hype, which i would try to avoid.
- [Hermes Agent](https://hermes-agent.nousresearch.com/) and [OpenClaw](https://openclaw.ai/) are open-source assistants that can connect to email and chat apps. Start read-only, and keep a human approval step before they send, delete or pay for anything.

### Video made with code

- [Remotion](https://www.remotion.dev/) makes video from code. The clip in the talk was made with it. Companies should check its license before using it. insert Giffs? 
- Using raw js for animations and videos is also cool. insert Giffs? 

### Blender
Do 3d stuff in blender, blender can edit and make animation videos. You can find people on youtube playing with this. On strategy is make a simple 3d sceen animate it, and then use services like higgsfield to make everything look cool.
The technique used in places like this is to steer the video ai generation with already made animations that are basic, but has all the basic movement and so forth, that way the ai can focus on making just the elements work well. 

PLACEHOLDER; find youtube video with dinasours, cant rememeber his name AI RESEARH. ALSO FIND SOME 3d modelling in blender. 

### DONT MAKE AGENTIC FRAMEWORKS. 
The internet is full of people who will tell you to exactly do it this way, and then it will work. That is simply not the truth. This changes whenever there's a new model. One trend from people who go on YouTube and copy what other people say is to make these huge agentic frameworks. But what you have to consider is: how do you maintain this? What do you do when there's a new model? So it is good to have some carefully selected skills and agents and stuff that repeats, that makes a lot of sense, but you have to ensure that you don't go too far. You have to remember that the people who made these AIs and these harnesses, they in fact are truly skilled at it, so they made the good skills, they made the right things. All you have to do is make the custom things that fit you. Don't fall in the trap of creating tons and tons and tons of files and stuff like this. There's no need for it. Actually, quite a lot of the big studios or stuff like Anthropic and OpenAI, they'll encourage you to try to delete all your skills and delete everything that you have when you start a new model.


### MCP, API, CLI or?? 
So, how this works is basically: whenever you have some code, you access it in general through API. That is saying it very simple, but it's for the beginner. API is cu- communication, so it's communication between a server and a website or a server and me. But AI agents are not so good with APIs. They need some sort of way. To understand what this communication can do. So, for instance, it can read how many cars are currently in the shop that we own, and how many of them are yellow. So to fix this, people or Anthropic made MCP, it's a layer on top of the API that exposes that these functionalities are actually there and that we can use them this way. This is super good, but MCP is read into the context of your AI whenever you start a conversation. So if you start a conversation and you have 40 or 50 of these MCPs or custom connectors or whatever they choose to call them in a different platforms, well, then you've already spent 10% of your brain capacity, so to say, in that session. That is your context, you're wasting. You're wasting good memory to have in memory that you can do some stupid thing somewhere. So to fix this, you can do another thing is you can try to see if you can get CLI instead. It's command line interface, and if there's both an MCP and a CLI, always pick the CLI, because the CLI will be not taking up your context as much. It's much better. Then the new pattern that has emerged is that you make MCPs, but you make them tiny. And people who are ahead in these fields or have large MCPs will build towards this. So the thing is here, what you do is you have a search, and an execute. These are the only two things that I exposed. So imagine that you are a huge company and your communication layer has maybe 1,000 points. So you can do 1,000 things in the communication layer. If you did that in a traditional way, you would have used all the context you have in your session just by loading that MCP. So the solution is that you make a search, and then you make an execute. That way we can make some quite big infrastructures and then the agent will still have access to the right stuff that it needs without it being bloated with a lot of noise. This is a complex, more advanced pattern to start to understand, but this is what will help you make better decisions when you work and design systems with AI.



### Schedules 
Schedules are powerfull for task that returns, use cases can be "check my facebook every morning"

### trigger words. 
Uh, you can go. There's some examples in the slides about this, but it's important to understand certain words will trigger certain things. So if you say a word like HTML, the agent will know this and it will produce HTML for you if you ask for it. If you say words like "answer me very concise," then it will read the word "concise" and it will have a heavy reading on it, and it will actually put emphasis on making a short output. These words change over time, but, um, I. There is a, an overall. Tendency of which kinds of words work. For instance, a word like "Occam's razor" would tend to make things super simple and, and try to cut it into the core. So that can be good, but it can also be bad. But in general, it's a pretty good one.

### Goal. 
Functionalities like goal can be used so the agent or the session doesn't stop. That's useful. For instance, you set a goal and in the goal you say, "I don't want you to stop before this has happened," so you give it some way of saying, "This is what you want."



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
