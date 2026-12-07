import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './WhatsAppButton.css';

const WA_URL = `https://wa.me/919988529555?text=${encodeURIComponent('Hello Sushita Ventures, I would like to enquire about ')}`;

// Floating quick actions on every public page: Enquire Now (Contact Us) + WhatsApp.
export const WhatsAppButton = () => {
  const { pathname } = useLocation();
  const onContact = pathname.startsWith('/contact');
  const [shown, setShown] = useState(false);

  // Stay out of the way over the hero; appear once the visitor scrolls past most of the first screen
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <div className={`fab-stack${shown ? '' : ' is-hidden'}`} aria-hidden={!shown}>
      {!onContact && (
        <Link className="fab fab-enquire" to="/contact/" tabIndex={shown ? 0 : -1}>
          Enquire Now
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
        </Link>
      )}
      <a className="fab wa-float" tabIndex={shown ? 0 : -1} href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
        <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" fill="currentColor">
          <path d="M16.04 3C9 3 3.3 8.7 3.3 15.73c0 2.25.59 4.44 1.7 6.37L3.2 28.8l6.88-1.8a12.7 12.7 0 0 0 5.96 1.52h.01c7.02 0 12.73-5.71 12.73-12.74C28.78 8.7 23.07 3 16.04 3Zm0 23.37h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.08 1.07 1.09-3.98-.25-.41a10.56 10.56 0 0 1-1.62-5.62c0-5.84 4.76-10.6 10.61-10.6 2.83 0 5.5 1.1 7.5 3.11a10.53 10.53 0 0 1 3.1 7.5c0 5.85-4.76 10.64-10.55 10.64Zm5.81-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.56-1.58-.95-.85-1.59-1.89-1.77-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.44 4.81.76.33 1.35.52 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
        </svg>
        <span className="fab-label">WhatsApp</span>
      </a>
    </div>
  );
};
