import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LUXURY_EASE } from '../../utils/motionVariants.js';
import { homepageApi } from '../../services/homepageApi.js';
import './OfferPopup.css';

// Once a visitor closes or clicks an offer, remember it so it never shows again in this browser.
// Keyed by id + last edit, so a new or edited offer is shown again.
const SEEN_KEY = 'sushita-offer-seen';
const offerKey = (o) => `${o._id}:${o.updatedAt}`;
const readSeen = () => { try { return localStorage.getItem(SEEN_KEY); } catch { return null; } };
const writeSeen = (key) => { try { localStorage.setItem(SEEN_KEY, key); } catch { /* private mode: just hides for this visit */ } };

export const OfferPopup = () => {
  const [offer, setOffer] = useState(null);
  const [isDismissed, setIsDismissed] = useState(false);
  const [ratio, setRatio] = useState(1); // image width / height, read on load so the popup takes the image's shape

  // Fetch the active offer and show it straight away, unless this visitor already closed it
  useEffect(() => {
    let isMounted = true;
    homepageApi.getOffers().then((offers) => {
      const top = offers?.[0];
      if (isMounted && top && readSeen() !== offerKey(top)) setOffer(top);
    });
    return () => { isMounted = false; };
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    writeSeen(offerKey(offer));
  };

  return (
    <AnimatePresence>
      {offer && !isDismissed && (
        <motion.aside 
          className="offer-modal-overlay" 
          aria-label="Exclusive Real Estate Announcement"
          role="complementary"
          onClick={(e) => e.target === e.currentTarget && handleDismiss()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: LUXURY_EASE }}
        >
          <div data-lenis-prevent className={`offer-card offer-size-${offer.size || 'medium'}`}>
            <div className="offer-media">
              {offer.imageUrl ? (
                <Link to="/contact/" onClick={handleDismiss}>
                  <img
                    className="offer-image"
                    src={offer.imageUrl}
                    alt={offer.title || 'Current offer from Sushita Ventures'}
                    style={{ '--ar': ratio }}
                    onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
                  />
                </Link>
              ) : (
                <div className="offer-text">
                  <h3 className="offer-title">{offer.title}</h3>
                  {offer.shortDescription && <p className="offer-description">{offer.shortDescription}</p>}
                </div>
              )}
              <button type="button" className="offer-close-x" aria-label="Close offer" onClick={handleDismiss}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <Link to="/contact/" className="offer-cta" onClick={handleDismiss}>
              {offer.ctaLabel || 'Enquire now'}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
