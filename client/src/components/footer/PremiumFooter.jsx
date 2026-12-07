import { useRef } from "react";
import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./PremiumFooter.css";

gsap.registerPlugin(ScrollTrigger);

const WORDMARK = "SUSHITA VENTURES";

const FOOTER_EXPERTISE_LINKS = [
  { title: "Hotel & Resorts", slug: "hotel-resorts" },
  { title: "Leasing", slug: "leasing" },
  { title: "Residential Property", slug: "residential-property" },
  { title: "Commercial Property", slug: "commercial-property" },
  { title: "Industrial Property", slug: "industrial-property" },
  { title: "Exchange Property", slug: "exchange-property" },
  { title: "Land & Plots", slug: "land-plots" },
  { title: "Sick Property", slug: "sick-property" },
];

export const PremiumFooter = () => {
  const footerRef = useRef(null);
  const containerRef = useRef(null);

  // GSAP Rising-Card Parallax Reveal
  useGSAP(
    () => {
      if (!footerRef.current || !containerRef.current) return;

      gsap.fromTo(
        containerRef.current,
        { yPercent: -15, opacity: 0.85 },
        {
          yPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );

      // Signature wordmark: letters rise in, then a gold fill sweeps through them.
      // Scrubbed against the same footer reveal, so it plays forward/back with scroll.
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const footer = footerRef.current;
        const wordmark = footer.querySelector(".ft-wordmark");
        // Distance from the wordmark down to the footer's bottom edge. The footer is
        // sticky at bottom: 0 with overflow hidden, so that edge is the screen's bottom line.
        // (offsetTop is relative to the transformed inner container, so add its own offset)
        const toScreenBottom = () =>
          footer.clientHeight -
          (containerRef.current.offsetTop + wordmark.offsetTop);

        gsap
          .timeline({
            scrollTrigger: {
              trigger: footer,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          })
          .from(
            ".ft-char",
            {
              y: toScreenBottom,
              stagger: 0.06,
              duration: 0.6,
              ease: "power3.out",
            },
            0.1,
          )
          .to(
            ".ft-char",
            { color: "#A68C65", stagger: 0.04, duration: 0.35, ease: "none" },
            ">-0.3",
          );
      });
      return () => mm.revert();
    },
    { scope: footerRef },
  );

  const handleBackToTop = (e) => {
    e.preventDefault();
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer ref={footerRef} className="ft" aria-label="Sushita Ventures Footer">
      <div ref={containerRef} className="ft-inner">
        <div className="ft-top">
          {/* Brand */}
          <div className="ft-brand">
            <Link
              to="/"
              className="ft-lockup"
              aria-label="Sushita Ventures home"
            >
              <img
                src="/images/branding/logo.png"
                alt="Sushita Ventures"
                className="ft-logo"
              />
            </Link>
            <p className="ft-motto">Where Trust Builds Wealth.</p>
            <div className="ft-social" aria-label="Social Media">
              <a
                href="https://www.instagram.com/sushitaventures/"
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social-btn"
                aria-label="Instagram"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/SushitaVentures/"
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social-btn"
                aria-label="Facebook"
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.55V4.47A20.7 20.7 0 0 0 14.3 4.3c-2.24 0-3.8 1.37-3.8 3.9v2.3H8v3h2.5V21z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@SushitaVentures"
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social-btn"
                aria-label="YouTube"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Explore */}
          <nav className="ft-col" aria-label="Explore">
            <h3 className="ft-title">Explore</h3>
            <ul className="ft-list">
              <li>
                <Link to="/" className="ft-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about/" className="ft-link">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/#services-section" className="ft-link">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact/" className="ft-link">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          {/* Expertise */}
          <nav className="ft-col" aria-label="Our Expertise">
            <h3 className="ft-title">Our Expertise</h3>
            <ul className="ft-list">
              {FOOTER_EXPERTISE_LINKS.map((item) => (
                <li key={item.slug}>
                  <Link to={`/services/${item.slug}/`} className="ft-link">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="ft-col">
            <h3 className="ft-title">Get in Touch</h3>
            <ul className="ft-list ft-contact">
              <li>
                <span className="ft-label">Call now</span>
                <a href="tel:+919988529555" className="ft-link">+91 99885 29555</a>
              </li>
              <li>
                <span className="ft-label">Email</span>
                <a
                  href="mailto:contact@sushitaventures.com"
                  className="ft-link"
                >
                  contact@sushitaventures.com
                </a>
              </li>
              <li>
                <span className="ft-label">Headquarters</span>
                <span>55-56, 3rd Floor, Sushma Infinium, Zirakpur, SAS Nagar, Punjab 140603</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Signature wordmark */}
        <div className="ft-wordmark" aria-hidden="true">
          {[...WORDMARK].map((c, i) => (
            <span key={i} className="ft-char">
              {c}
            </span>
          ))}
        </div>

        <section className="ft-disclaimer" aria-label="Disclaimer">
          <h3 className="ft-title">Disclaimer</h3>
          <ul>
            <li>
              All website content, images, prices, floor plans, specifications,
              and offers are for general information only, do not constitute a
              legal offer or commitment, and are subject to change without
              notice.
            </li>
            <li>
              Sushita Ventures acts solely as a real estate consultant, not as a
              project developer, promoter, or financial advisor.
            </li>
            <li>
              Buyers must independently verify RERA registration, approvals,
              property details, pricing, area, and possession timelines, conduct
              complete due diligence, and seek professional advice before
              purchase.
            </li>
            <li>
              Sushita Ventures shall not be liable for any loss arising from
              reliance on website information.
            </li>
          </ul>
        </section>

        <div className="ft-bottom">
          <p className="ft-copy">
            &copy; {new Date().getFullYear()} Sushita Ventures. All rights
            reserved.
          </p>
          <p className="ft-legal">
            <Link to="/privacy-policy/">Privacy Policy</Link>
            <span aria-hidden="true">·</span>
            <Link to="/terms-and-conditions/">Terms &amp; Conditions</Link>
          </p>
          <p className="ft-credit">
            Designed &amp; maintained by{' '}
            <a href="https://www.linkedin.com/in/dev-ritik-saini/" target="_blank" rel="noopener noreferrer">
              Ritik Saini
            </a>
          </p>
          <button
            type="button"
            className="ft-top-btn"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            Back to Top
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default PremiumFooter;
