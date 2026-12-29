/*
 * Splits a post's Markdown into the parts the Article design places differently: the body,
 * the "Key Takeaways" list (shown in a highlighted box) and the "Further Reading" links
 * (shown as "Read next"). Posts without those sections keep everything in the body.
 */

export interface ReadNextLink {
  title: string;
  href: string;
}

export interface ArticleSections {
  body: string;
  takeaways: string | null;
  readNext: ReadNextLink[];
  /** Text after the Further Reading list, kept so nothing in the post is dropped. */
  afterReadNext: string | null;
}

function takeSection(md: string, heading: RegExp): { rest: string; section: string | null } {
  const lines = md.split('\n');
  const start = lines.findIndex(l => heading.test(l.trim()));
  if (start < 0) return { rest: md, section: null };
  let end = start + 1;
  while (end < lines.length && !/^#{1,2}\s/.test(lines[end])) end++;
  const section = lines.slice(start + 1, end).join('\n').trim();
  return { rest: [...lines.slice(0, start), ...lines.slice(end)].join('\n'), section };
}

export function splitArticle(content: string): ArticleSections {
  const t = takeSection(content, /^##\s+key takeaways\s*$/i);
  const f = takeSection(t.rest, /^##\s+further reading\s*$/i);

  const readNext: ReadNextLink[] = [];
  const leftover: string[] = [];
  for (const line of (f.section ?? '').split('\n')) {
    const m = line.match(/^\s*[-*]\s+\[([^\]]+)\]\(([^)]+)\)\s*$/);
    if (m) readNext.push({ title: m[1], href: m[2] });
    else if (line.trim()) leftover.push(line);
  }

  return {
    body: f.rest.trim(),
    takeaways: t.section,
    readNext,
    afterReadNext: leftover.length ? leftover.join('\n') : null,
  };
}

/** "Answer Box: How do you..." headings mark answer-first sections; the label isn't shown. */
export function headingText(text: string): string {
  return text.replace(/^answer box:\s*/i, '');
}
