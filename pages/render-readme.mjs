// Renders README.md as the Pages front page, so the text and the resource list
// have one source: the README people also read on GitHub.
import { readFileSync, writeFileSync } from 'node:fs';
import { marked } from 'marked';

const [readmePath, outPath] = process.argv.slice(2);
if (!readmePath || !outPath) {
  console.error('usage: node render-readme.mjs <README.md> <index.html>');
  process.exit(1);
}

// Absolute links to this Pages site become relative, so the page also works when
// served locally or from another host.
const PAGES_URL = 'https://slackking1.github.io/building-solutions-v2/';

const markdown = readFileSync(readmePath, 'utf8');
const title = markdown.match(/^# (.+)$/m)?.[1] ?? 'Building Solutions, Not Just Software';
const body = marked.parse(markdown).replaceAll(`href="${PAGES_URL}`, 'href="./');

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

writeFileSync(
  outPath,
  `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<style>
  :root { color-scheme: dark; --bg: #0a0a09; --text: #f5f4ef; --muted: #8f8d82; --yellow: #ffde2e; --line: rgba(245, 244, 239, 0.12); }
  body { margin: 0; background: var(--bg); color: var(--text); font: 17px/1.6 system-ui, -apple-system, 'Segoe UI', sans-serif; }
  nav { display: flex; gap: 20px; justify-content: flex-end; max-width: 760px; margin: 0 auto; padding: 20px 24px 0; font-size: 15px; }
  nav a { color: var(--muted); text-decoration: none; }
  nav a:hover { color: var(--text); }
  main { max-width: 760px; margin: 0 auto; padding: 40px 24px 96px; }
  h1 { font-size: clamp(34px, 7vw, 56px); font-weight: 800; line-height: 1.05; letter-spacing: -0.03em; margin: 0 0 12px; }
  h1 + p { color: var(--muted); margin: 0 0 8px; }
  h2 { font-size: 26px; letter-spacing: -0.01em; margin: 64px 0 16px; padding-top: 24px; border-top: 1px solid var(--line); }
  h3 { font-size: 18px; margin: 32px 0 8px; }
  a { color: var(--yellow); text-underline-offset: 3px; }
  blockquote { margin: 0 0 24px; padding: 12px 16px; border-left: 3px solid var(--yellow); background: #141412; color: var(--muted); font-size: 15px; }
  blockquote p { margin: 0; }
  ul { padding-left: 20px; }
  li { margin: 10px 0; }
  code, pre { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 14px; }
  pre { background: #141412; border: 1px solid var(--line); border-radius: 10px; padding: 14px 16px; overflow-x: auto; }
</style>
</head>
<body>
<nav>
  <a href="./v2/">Slides</a>
  <a href="https://github.com/Slackking1/building-solutions-v2">GitHub</a>
</nav>
<main>
${body}
</main>
</body>
</html>
`,
);
console.log(`Rendered ${readmePath} -> ${outPath}`);
