import React, { useEffect } from 'react';
import { Navbar } from '../../components/navigation/Navbar.jsx';
import { PremiumFooter } from '../../components/footer/PremiumFooter.jsx';
import { useSeo } from '../../seo/useSeo.js';
import { parseLegal } from '../../content/legal/parseLegal.js';
import termsRaw from '../../content/legal/terms.txt?raw';
import privacyRaw from '../../content/legal/privacy.txt?raw';
import './LegalPage.css';

// Text is the lawyer-approved PDF verbatim — edit the .txt, never this markup. Check: node scripts/check-legal.mjs
const DOCS = { '/terms-and-conditions': parseLegal(termsRaw), '/privacy-policy': parseLegal(privacyRaw) };

const Block = ({ b }) => {
  if (b.type === 'h2') return <h2>{b.text}</h2>;
  if (b.type === 'h3') return <h3>{b.text}</h3>;
  if (b.type === 'hr') return <hr />;
  if (b.type === 'ul') return <ul>{b.items.map((t, i) => <li key={i}>{t}</li>)}</ul>;
  if (b.type === 'ol') return <ol>{b.items.map((t, i) => <li key={i}>{t}</li>)}</ol>;
  return <p>{b.text}</p>;
};

export const LegalPage = ({ path }) => {
  useSeo(path);
  useEffect(() => window.scrollTo(0, 0), [path]);
  const { title, meta, blocks } = DOCS[path];

  return (
    <div className="legal-page-root">
      <Navbar />
      <main id="main-content" className="legal-page">
        <article className="legal-doc">
          <h1>{title}</h1>
          <div className="legal-meta">{meta.map((m) => <p key={m}>{m}</p>)}</div>
          {blocks.map((b, i) => <Block key={i} b={b} />)}
        </article>
      </main>
      <PremiumFooter />
    </div>
  );
};
