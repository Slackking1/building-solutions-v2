(function () {
  'use strict';

  const guides = Array.isArray(window.STARTER_KIT_GUIDES) ? window.STARTER_KIT_GUIDES : [];
  const tabsEl = document.getElementById('guide-tabs');
  const readerEl = document.getElementById('guide-reader');
  const stepEl = document.getElementById('reader-step');
  const timeEl = document.getElementById('reader-time');
  const rawLinkEl = document.getElementById('reader-raw-link');
  const contentEl = document.getElementById('reader-content');
  const prevBtn = document.getElementById('btn-prev-guide');
  const nextBtn = document.getElementById('btn-next-guide');
  const readKitCta = document.getElementById('cta-read-kit');

  const promptTabsEl = document.getElementById('prompt-tabs');
  const promptBodyEl = document.getElementById('prompt-body');
  const promptFootEl = document.getElementById('prompt-foot');
  const copyPromptBtn = document.getElementById('btn-copy-prompt');

  let activeIndex = 0;
  let activePromptKey = 'en';

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Highlight trigger phrases in plain text safely without overlapping tags
  function highlightTriggers(rawText, rules) {
    const escaped = escapeHtml(rawText);
    const sorted = rules
      .map(function (r) {
        return { phrase: escapeHtml(r.phrase), cls: r.cls };
      })
      .sort(function (a, b) {
        return b.phrase.length - a.phrase.length;
      });

    if (!sorted.length) return escaped;

    const pattern = new RegExp(
      sorted
        .map(function (r) {
          return escapeRegex(r.phrase);
        })
        .join('|'),
      'gi'
    );

    const clsMap = {};
    sorted.forEach(function (r) {
      clsMap[r.phrase.toLowerCase()] = r.cls;
    });

    return escaped.replace(pattern, function (match) {
      const cls = clsMap[match.toLowerCase()] || 'hl-tech';
      return '<mark class="hl ' + cls + '">' + match + '</mark>';
    });
  }

  // Extract verbatim Part A (Danish) and Part B (/swarm+/goal) from Guide 03 so single source of truth stays in sync
  function extractCodeBlocksFromGuide03() {
    const guide03 = guides.find(function (g) {
      return g.id === 'trigger-words';
    });
    if (!guide03 || !guide03.markdown) return { da: '', swarm: '' };
    const blocks = [];
    const re = /```text\n([\s\S]*?)\n```/g;
    let m;
    while ((m = re.exec(guide03.markdown)) !== null) {
      blocks.push(m[1].trim());
    }
    return {
      da: blocks[0] || '',
      swarm: blocks[1] || '',
    };
  }

  const extractedPrompts = extractCodeBlocksFromGuide03();

  const englishPromptText =
    "Try to check my calendar and next Monday, you'll see I have a talk about — AI and software; it's only 15 minutes, so we need to be super precise. Uh, I don't quite know what kind of audience I'm walking into, so I'm a bit in limbo on whether to go one way or the other. One idea was to talk a lot about how context and the feedback back to an AI is one of the most important things, and of course also understanding the right words so you kick off the right processes. That half of it isn't explaining — half of it is understanding how you can feed information into the AI so it does what you ask. That was one idea I had. Another idea I had was maybe showing some of my translation app. I thought maybe we could weave that into this — it has to be something that inspires. Another idea was maybe showing our Jarvis, and then giving people other, more accessible tools like Hermes that they can use. Something else could be covering computer use — uh, it could also be that we put together a small starter pack of things we consider critical to know nowadays: AI is not a chatbot, it is a tool. You can set it free by using different trigger words inside your sentences depending on what you want. That makes it start doing things in new ways — uh, you can get it working in the terminal, so in principle it can do anything on the computer. There are a lot of things people don't realize you can do with AI, that people who work with it know well. That means it can help you with so many things — including building a presentation like this. I'm wondering if we should make a quick presentation here — uh, we could build it as a repository if we want, put it on GitHub, make it public, and maybe do a showcase with some super short generated JavaScript video or maybe Remotion video. Then we do an overview of the concepts and how things work, and at the end there's this repository with a QR code people can scan to land on GitHub, download it, and find stripped-down, super simple principles and learning material based on what I just said. I think you should plan this — uh, and try making a goal command to the level where you have a presentation ready for me. This just needs to be super crisp, the kind of thing where people think 'Wow' when they see it. Focus on business people — it's for Ruka Hub and church leaders and people who want to be part of R-U-K-A-H-U-B, and future entrepreneurs starting businesses. So we need to spark the idea of how to build systems and start thinking in systems in your work, instead of just 'now I'm asking a chat for something.' That feedback loop is pretty essential for the title — not just software, but systems.";

  const promptTabsData = {
    en: {
      raw: englishPromptText,
      mono: false,
      foot: 'Faithful English translation of the raw dictated voice prompt · Scroll inside to read all.',
      rules: [
        // Tech & Tool Triggers (yellow)
        { phrase: 'Remotion video', cls: 'hl-tech' },
        { phrase: 'JavaScript video', cls: 'hl-tech' },
        { phrase: 'computer use', cls: 'hl-tech' },
        { phrase: 'terminal', cls: 'hl-tech' },
        { phrase: 'GitHub', cls: 'hl-tech' },
        { phrase: 'QR code', cls: 'hl-tech' },
        { phrase: 'Hermes', cls: 'hl-tech' },
        { phrase: 'Jarvis', cls: 'hl-tech' },
        { phrase: 'translation app', cls: 'hl-tech' },
        { phrase: 'repository', cls: 'hl-tech' },
        // Process & Context Triggers (green)
        { phrase: 'check my calendar', cls: 'hl-proc' },
        { phrase: 'next Monday', cls: 'hl-proc' },
        { phrase: 'feedback loop', cls: 'hl-proc' },
        { phrase: 'feedback', cls: 'hl-proc' },
        { phrase: 'context', cls: 'hl-proc' },
        { phrase: 'plan this', cls: 'hl-proc' },
        { phrase: 'goal command', cls: 'hl-proc' },
        // Audience & Constraint Triggers (blue)
        { phrase: '15 minutes', cls: 'hl-aud' },
        { phrase: 'super precise', cls: 'hl-aud' },
        { phrase: 'AI is not a chatbot', cls: 'hl-aud' },
        { phrase: 'trigger words', cls: 'hl-aud' },
        { phrase: 'think in systems', cls: 'hl-aud' },
        { phrase: 'thinking in systems', cls: 'hl-aud' },
        { phrase: 'Ruka Hub', cls: 'hl-aud' },
        { phrase: 'R-U-K-A-H-U-B', cls: 'hl-aud' },
      ],
    },
    da: {
      raw: extractedPrompts.da,
      mono: false,
      foot: 'Verbatim raw Danish dictated via OCassist Voice (unedited, filler words included) — the exact input that started the whole build.',
      rules: [
        // Tech & Tool Triggers (yellow)
        { phrase: 'remotion-video', cls: 'hl-tech' },
        { phrase: 'JavaScript-video', cls: 'hl-tech' },
        { phrase: 'computer use', cls: 'hl-tech' },
        { phrase: 'terminalen', cls: 'hl-tech' },
        { phrase: 'GitHub', cls: 'hl-tech' },
        { phrase: 'QR-kode', cls: 'hl-tech' },
        { phrase: 'Hermes', cls: 'hl-tech' },
        { phrase: 'Jarvis', cls: 'hl-tech' },
        { phrase: 'oversættelsesapp', cls: 'hl-tech' },
        { phrase: 'repository', cls: 'hl-tech' },
        // Process & Context Triggers (green)
        { phrase: 'tjekke min kalender', cls: 'hl-proc' },
        { phrase: 'næste mandag', cls: 'hl-proc' },
        { phrase: 'feedback loop', cls: 'hl-proc' },
        { phrase: 'feedbacket', cls: 'hl-proc' },
        { phrase: 'kontekst', cls: 'hl-proc' },
        { phrase: 'planlægge', cls: 'hl-proc' },
        { phrase: 'goal command', cls: 'hl-proc' },
        // Audience & Constraint Triggers (blue)
        { phrase: '15 minutter', cls: 'hl-aud' },
        { phrase: 'super præcise', cls: 'hl-aud' },
        { phrase: 'AI er ikke en chatbot', cls: 'hl-aud' },
        { phrase: 'trigger words', cls: 'hl-aud' },
        { phrase: 'tænke i sit arbejde i systemer', cls: 'hl-aud' },
        { phrase: 'RookerHub', cls: 'hl-aud' },
        { phrase: 'R-U-K-A-H-U-B', cls: 'hl-aud' },
      ],
    },
    swarm: {
      raw: extractedPrompts.swarm,
      mono: true,
      foot: 'The complete autonomous /swarm + /goal execution prompt generated from the voice brainstorm above — 4 parallel agents + strict verification gates.',
      rules: [
        // Process & Context Triggers (green)
        { phrase: '/swarm', cls: 'hl-proc' },
        { phrase: '/goal', cls: 'hl-proc' },
        { phrase: 'GOAL-MODE EXECUTION', cls: 'hl-proc' },
        { phrase: 'Feedback Loop', cls: 'hl-proc' },
        { phrase: 'Feedback Loops', cls: 'hl-proc' },
        { phrase: 'Context In', cls: 'hl-proc' },
        { phrase: 'Verify Output', cls: 'hl-proc' },
        { phrase: 'Verify your own output', cls: 'hl-proc' },
        { phrase: 'Plan before acting', cls: 'hl-proc' },
        { phrase: 'Interview me first', cls: 'hl-proc' },
        // Tech & Tool Triggers (yellow)
        { phrase: 'remotion', cls: 'hl-tech' },
        { phrase: 'QR code', cls: 'hl-tech' },
        { phrase: 'browser', cls: 'hl-tech' },
        { phrase: 'GitHub Pages', cls: 'hl-tech' },
        { phrase: 'OCassist Voice', cls: 'hl-tech' },
        { phrase: 'OCvoice', cls: 'hl-tech' },
        { phrase: 'Jarvis', cls: 'hl-tech' },
        { phrase: 'Hermes Agent', cls: 'hl-tech' },
        { phrase: 'Terminal', cls: 'hl-tech' },
        { phrase: 'Computer Use', cls: 'hl-tech' },
        // Audience & Constraint Triggers (blue)
        { phrase: 'ZERO secrets', cls: 'hl-aud' },
        { phrase: 'Zero bullet walls', cls: 'hl-aud' },
        { phrase: '15-minute', cls: 'hl-aud' },
        { phrase: 'Ruka Hub Inspiration Day', cls: 'hl-aud' },
        { phrase: 'Ruka Hub', cls: 'hl-aud' },
        { phrase: 'Think in Systems', cls: 'hl-aud' },
        { phrase: 'Trigger Words', cls: 'hl-aud' },
        { phrase: '390x844', cls: 'hl-aud' },
        { phrase: '1920x1080', cls: 'hl-aud' },
      ],
    },
  };

  function selectPromptTab(key) {
    const data = promptTabsData[key];
    if (!data || !promptBodyEl) return;
    activePromptKey = key;

    if (promptTabsEl) {
      promptTabsEl.querySelectorAll('.prompt-tab').forEach(function (btn) {
        const active = btn.getAttribute('data-prompt-tab') === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }

    promptBodyEl.classList.toggle('is-mono', Boolean(data.mono));
    const highlighted = highlightTriggers(data.raw, data.rules);
    promptBodyEl.innerHTML = data.mono ? highlighted : '<p>' + highlighted + '</p>';
    promptBodyEl.scrollTop = 0;

    if (promptFootEl) {
      promptFootEl.textContent = data.foot;
    }
  }

  function renderInline(text) {
    let out = escapeHtml(text);

    // Inline code first so formatting inside backticks stays literal
    const codeSlots = [];
    out = out.replace(/`([^`]+)`/g, function (_, code) {
      const idx = codeSlots.length;
      codeSlots.push('<code>' + code + '</code>');
      return '\u0000CODE' + idx + '\u0000';
    });

    // Links [label](url)
    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (_, label, url) {
      const cleanUrl = url.trim();
      const internalGuide = guides.find(function (g) {
        return cleanUrl.endsWith(g.file);
      });
      if (internalGuide) {
        return (
          '<a href="#guide-' +
          internalGuide.id +
          '" data-guide-id="' +
          internalGuide.id +
          '">' +
          label +
          '</a>'
        );
      }
      const external = /^https?:\/\//i.test(cleanUrl);
      const targetAttr = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + cleanUrl + '"' + targetAttr + '>' + label + '</a>';
    });

    // Bold and italic
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');

    // Restore inline code
    out = out.replace(/\u0000CODE(\d+)\u0000/g, function (_, idx) {
      return codeSlots[Number(idx)];
    });

    return out;
  }

  function renderMarkdown(md) {
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    const html = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Blank line
      if (/^\s*$/.test(line)) {
        i += 1;
        continue;
      }

      // Fenced code block
      const fenceMatch = line.match(/^```(\w*)\s*$/);
      if (fenceMatch) {
        const lang = fenceMatch[1] || 'prompt';
        const codeLines = [];
        i += 1;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          codeLines.push(lines[i]);
          i += 1;
        }
        if (i < lines.length) i += 1;
        const rawCode = codeLines.join('\n');
        const label = lang === 'text' ? 'prompt' : lang;
        html.push(
          '<div class="code-block">' +
            '<div class="code-block-bar">' +
            '<span class="code-lang">' +
            escapeHtml(label) +
            '</span>' +
            '<button type="button" class="copy-btn" data-copy="true">Copy</button>' +
            '</div>' +
            '<pre><code>' +
            escapeHtml(rawCode) +
            '</code></pre>' +
            '</div>'
        );
        continue;
      }

      // Horizontal rule
      if (/^---+\s*$/.test(line)) {
        html.push('<hr />');
        i += 1;
        continue;
      }

      // Headings
      const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        html.push('<h' + level + '>' + renderInline(headingMatch[2].trim()) + '</h' + level + '>');
        i += 1;
        continue;
      }

      // Blockquote
      if (/^>\s?/.test(line)) {
        const quoteLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          quoteLines.push(lines[i].replace(/^>\s?/, ''));
          i += 1;
        }
        const quoteHtml = quoteLines
          .map(function (ql) {
            return renderInline(ql.replace(/\s{2}$/, ''));
          })
          .join('<br />');
        html.push('<blockquote><p>' + quoteHtml + '</p></blockquote>');
        continue;
      }

      // Markdown table
      if (
        line.trim().startsWith('|') &&
        i + 1 < lines.length &&
        /^\s*\|[\s:-]+\|/.test(lines[i + 1])
      ) {
        const parseRow = function (rowStr) {
          return rowStr
            .trim()
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map(function (c) {
              return c.trim();
            });
        };
        const headers = parseRow(line);
        i += 2; // Skip header + separator
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          rows.push(parseRow(lines[i]));
          i += 1;
        }
        let tableHtml = '<div class="table-scroll"><table><thead><tr>';
        headers.forEach(function (h) {
          tableHtml += '<th>' + renderInline(h) + '</th>';
        });
        tableHtml += '</tr></thead><tbody>';
        rows.forEach(function (r) {
          tableHtml += '<tr>';
          r.forEach(function (cell) {
            tableHtml += '<td>' + renderInline(cell) + '</td>';
          });
          tableHtml += '</tr>';
        });
        tableHtml += '</tbody></table></div>';
        html.push(tableHtml);
        continue;
      }

      // Unordered list
      if (/^\s*[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*[-*]\s+/, ''));
          i += 1;
        }
        html.push(
          '<ul>' +
            items
              .map(function (item) {
                return '<li>' + renderInline(item) + '</li>';
              })
              .join('') +
            '</ul>'
        );
        continue;
      }

      // Ordered list
      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
          i += 1;
        }
        html.push(
          '<ol>' +
            items
              .map(function (item) {
                return '<li>' + renderInline(item) + '</li>';
              })
              .join('') +
            '</ol>'
        );
        continue;
      }

      // Paragraph
      const paraLines = [];
      while (
        i < lines.length &&
        !/^\s*$/.test(lines[i]) &&
        !/^(#{1,3}\s+|```|---+\s*$|>\s?|\s*[-*]\s+|\s*\d+\.\s+)/.test(lines[i])
      ) {
        if (
          lines[i].trim().startsWith('|') &&
          i + 1 < lines.length &&
          /^\s*\|[\s:-]+\|/.test(lines[i + 1])
        ) {
          break;
        }
        paraLines.push(lines[i]);
        i += 1;
      }
      const joined = paraLines
        .map(function (pl) {
          return renderInline(pl.replace(/\s{2}$/, ''));
        })
        .join('<br />');
      html.push('<p>' + joined + '</p>');
    }

    return html.join('\n');
  }

  function initTabs() {
    tabsEl.innerHTML = guides
      .map(function (guide, idx) {
        const active = idx === activeIndex;
        return (
          '<button type="button" role="tab" class="guide-tab' +
          (active ? ' is-active' : '') +
          '" aria-selected="' +
          (active ? 'true' : 'false') +
          '" data-index="' +
          idx +
          '">' +
          '<span class="guide-tab-left">' +
          '<span class="guide-num">' +
          escapeHtml(guide.num) +
          '</span>' +
          '<span class="guide-tab-text">' +
          '<span class="guide-tab-title">' +
          escapeHtml(guide.title) +
          '</span>' +
          '<span class="guide-tab-sub">' +
          escapeHtml(guide.subtitle) +
          '</span>' +
          '</span>' +
          '</span>' +
          '<span class="guide-tab-time">' +
          escapeHtml(guide.readTime) +
          '</span>' +
          '</button>'
        );
      })
      .join('');
  }

  function updateTabState() {
    const buttons = tabsEl.querySelectorAll('.guide-tab');
    buttons.forEach(function (btn, idx) {
      const active = idx === activeIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function selectGuide(index, opts) {
    if (!guides.length) return;
    const bounded = Math.max(0, Math.min(guides.length - 1, index));
    activeIndex = bounded;
    const guide = guides[bounded];

    if (!tabsEl.children.length) {
      initTabs();
    } else {
      updateTabState();
    }

    stepEl.textContent = 'GUIDE ' + guide.num + ' / 0' + guides.length;
    timeEl.textContent = guide.readTime.toUpperCase();
    rawLinkEl.setAttribute('href', './starter-kit/' + guide.file);
    rawLinkEl.setAttribute('download', guide.file);
    contentEl.innerHTML = renderMarkdown(guide.markdown);

    prevBtn.disabled = bounded === 0;
    nextBtn.disabled = bounded === guides.length - 1;
    nextBtn.textContent =
      bounded === guides.length - 1 ? 'All 5 Guides Complete ✓' : 'Next Guide →';

    if (opts && opts.updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#guide-' + guide.id);
    }

    if (opts && opts.scrollToReader) {
      readerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function copyText(text, btn) {
    const showCopied = function () {
      const original = btn.dataset.originalLabel || btn.textContent;
      btn.dataset.originalLabel = original;
      btn.textContent = 'Copied ✓';
      btn.classList.add('is-copied');
      window.setTimeout(function () {
        btn.textContent = original;
        btn.classList.remove('is-copied');
      }, 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(showCopied)
        .catch(function () {
          fallbackCopy(text, showCopied);
        });
    } else {
      fallbackCopy(text, showCopied);
    }
  }

  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      done();
    } catch (_) {
      // Ignore clipboard restriction
    }
    document.body.removeChild(ta);
  }

  if (promptTabsEl) {
    promptTabsEl.addEventListener('click', function (e) {
      const tab = e.target.closest('.prompt-tab');
      if (!tab) return;
      selectPromptTab(tab.getAttribute('data-prompt-tab'));
    });
  }

  if (copyPromptBtn) {
    copyPromptBtn.addEventListener('click', function () {
      const current = promptTabsData[activePromptKey];
      if (current && current.raw) {
        copyText(current.raw, copyPromptBtn);
      }
    });
  }

  tabsEl.addEventListener('click', function (e) {
    const tab = e.target.closest('.guide-tab');
    if (!tab) return;
    selectGuide(Number(tab.dataset.index), { updateHash: true, scrollToReader: false });
  });

  contentEl.addEventListener('click', function (e) {
    const copyBtn = e.target.closest('.copy-btn');
    if (copyBtn) {
      const block = copyBtn.closest('.code-block');
      const codeEl = block && block.querySelector('pre code');
      if (codeEl) copyText(codeEl.textContent, copyBtn);
      return;
    }

    const internalLink = e.target.closest('a[data-guide-id]');
    if (internalLink) {
      e.preventDefault();
      const targetId = internalLink.getAttribute('data-guide-id');
      const idx = guides.findIndex(function (g) {
        return g.id === targetId;
      });
      if (idx !== -1) {
        selectGuide(idx, { updateHash: true, scrollToReader: true });
      }
    }
  });

  prevBtn.addEventListener('click', function () {
    selectGuide(activeIndex - 1, { updateHash: true, scrollToReader: true });
  });

  nextBtn.addEventListener('click', function () {
    selectGuide(activeIndex + 1, { updateHash: true, scrollToReader: true });
  });

  if (readKitCta) {
    readKitCta.addEventListener('click', function () {
      if (activeIndex !== 0) {
        selectGuide(0, { updateHash: false, scrollToReader: false });
      }
    });
  }

  function initFromHash() {
    const hash = window.location.hash || '';
    const match = hash.match(/^#guide-(.+)$/);
    if (match) {
      const idx = guides.findIndex(function (g) {
        return g.id === match[1];
      });
      if (idx !== -1) {
        selectGuide(idx, { updateHash: false, scrollToReader: false });
        return;
      }
    }
    selectGuide(0, { updateHash: false, scrollToReader: false });
  }

  window.addEventListener('hashchange', initFromHash);
  selectPromptTab('en');
  initFromHash();
})();
