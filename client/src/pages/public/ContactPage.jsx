import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../../components/navigation/Navbar.jsx';
import { ContactUs } from '../../components/contact/ContactUs.jsx';
import { PremiumFooter } from '../../components/footer/PremiumFooter.jsx';
import { useSeo } from '../../seo/useSeo.js';

export const ContactPage = () => {
  useSeo('/contact');
  const { hash } = useLocation();
  useEffect(() => {
    // Route is lazy, so SmoothScrollProvider's hash scroll runs before the form exists — handle it here
    const el = hash && document.getElementById(hash.slice(1));
    if (!el) {
      window.scrollTo(0, 0);
      return;
    }
    const t = setTimeout(() => (window.lenis ? window.lenis.scrollTo(el, { offset: -75 }) : el.scrollIntoView({ behavior: 'smooth' })), 120);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <div className="contact-page-root">
      {/* 1. Global Navigation Bar */}
      <Navbar />

      {/* 2. Main Contact Us Content */}
      <main id="main-content">
        <ContactUs />
      </main>

      {/* 3. Global Premium Footer */}
      <PremiumFooter />
    </div>
  );
};
