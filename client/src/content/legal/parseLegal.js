// Turns the legal .txt (verbatim from the lawyer-approved PDFs) into render blocks.
// Only whitespace/line breaks are interpreted — every word stays exactly as written.
const HEADING = /^\d+\.\s+[^a-z]+$/; // "7. WHATSAPP COMMUNICATION"
const SUBHEADING = /^[a-z]\.\s/; // "a. Legal and Regulatory Requirements"
const BULLET = /^-\s/;
const NUMBERED = /^\d+\.\s/; // numbered list items (lowercase text, so not headings)
const LABEL = /^[A-Z][\w /]+:\s/; // "Company Name: Sushita Ventures"

export const parseLegal = (raw) => {
  const lines = raw.replace(/\r/g, '').split('\n').map((l) => l.trim());
  const [title, ...rest] = lines;
  const firstHeading = rest.findIndex((l) => HEADING.test(l));
  const meta = rest.slice(0, firstHeading).filter(Boolean);
  const blocks = [];
  let cur = null; // block currently collecting lines
  let prev = '';

  for (const line of rest.slice(firstHeading)) {
    if (!line) { cur = null; prev = ''; continue; }
    if (HEADING.test(line)) { blocks.push({ type: 'h2', text: line }); cur = null; }
    else if (SUBHEADING.test(line)) { blocks.push({ type: 'h3', text: line }); cur = null; }
    else if (line === '---') { blocks.push({ type: 'hr' }); cur = null; }
    else if (BULLET.test(line) || NUMBERED.test(line)) {
      const type = BULLET.test(line) ? 'ul' : 'ol';
      const last = blocks[blocks.length - 1];
      const list = cur && last?.type === type ? last : (blocks.push({ type, items: [] }), blocks[blocks.length - 1]);
      list.items.push(type === 'ul' ? line.replace(BULLET, '') : line);
      cur = list;
    } else if (
      cur && !(prev.length < 70 && (/[.:]$/.test(prev) || LABEL.test(line))) // PDF page breaks drop blank lines
    ) {
      if (cur.items) cur.items[cur.items.length - 1] += ` ${line}`;
      else cur.text += ` ${line}`;
    } else {
      cur = { type: 'p', text: line };
      blocks.push(cur);
    }
    prev = line;
  }
  return { title, meta, blocks };
};

// Flattened words of the rendered blocks, used by scripts/check-legal.mjs.
export const blockWords = ({ title, meta, blocks }) =>
  [title, ...meta, ...blocks.flatMap((b) => (b.type === 'hr' ? ['---'] : b.items ? b.items.map((i) => (b.type === 'ul' ? `- ${i}` : i)) : [b.text]))]
    .join(' ')
    .split(/\s+/)
    .filter(Boolean);
