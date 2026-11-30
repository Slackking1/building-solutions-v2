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
  :root { color-scheme: dark; }
  body { margin: 0; background: #0a0a09; color: #f5f4ef; font: 17px/1.6 system-ui, -apple-system, 'Segoe UI', sans-serif; }
  main { max-width: 720px; margin: 0 auto; padding: 56px 24px 96px; }
  h1 { font-size: 40px; line-height: 1.1; letter-spacing: -0.02em; margin: 0 0 8px; }
  h2 { font-size: 22px; margin: 48px 0 12px; }
  a { color: #ffde2e; }
  code, pre { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 14px; }
  pre { background: #141412; border: 1px solid rgba(245, 244, 239, 0.12); border-radius: 10px; padding: 14px 16px; overflow-x: auto; }
  li { margin: 6px 0; }
</style>
</head>
<body>
<main>
${body}
</main>
</body>
</html>
`,
);
console.log(`Rendered ${readmePath} -> ${outPath}`);
