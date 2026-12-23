"use client";
import { useId, useState, type ReactNode } from "react";

const services = [
  { title: "Online Marketing", description: "Grow your brand with ads, content and social media across multiple platforms.", image: "/service-online-marketing.jpg", icon: "megaphone" },
  { title: "Offline Marketing", description: "On-ground brand promotion through flyers, pamphlets, and local campaigns.", image: "/service-offline-marketing.jpg", icon: "layers" },
  { title: "Sales Team", description: "A trained, result-driven sales force to generate leads, follow up, and close more deals.", image: "/service-sales-team.jpg", icon: "users" },
  { title: "AI Calling", description: "AI-powered calling to reach more leads, qualify prospects and book appointments automatically.", image: "/service-ai-calling.jpg", icon: "phone" },
  { title: "UGC Content", description: "Authentic, high-converting user-generated content (videos, reviews, lifestyle) for your brand.", image: "/service-ugc-content.jpg", icon: "video" },
  { title: "Website + CRM", description: "Professional, high-performing website development with a CRM to manage leads, sales and customers.", image: "/service-website-crm.jpg", icon: "monitor" },
  { title: "Brand Ambassador Marketing", description: "Build trust and visibility with the right brand ambassadors and influencers.", image: "/service-brand-ambassador.jpg", icon: "star" },
  { title: "Business Automation from Phone for Branches", description: "Manage all your branches, sales, team, stock and performance — anytime, anywhere from your phone.", image: "/service-business-automation.jpg", icon: "settings" },
];

const coreServices = [
  { title: "Sales Team Solutions", description: "Build and manage high-performing sales teams, including up to 100 commission-based sales representatives.", icon: "users" },
  { title: "Offline Marketing", description: "Boost your brand with flyers, events, field campaigns and local outreach.", icon: "megaphone" },
  { title: "Online Marketing", description: "Drive traffic, generate leads and increase sales with performance digital campaigns.", icon: "chart" },
  { title: "Technology & Software", description: "Custom websites, CRM systems, automation and digital solutions to streamline your business.", icon: "code" },
  { title: "Training & Strategy", description: "Equip your team with the skills and strategies for long-term success.", icon: "education" },
];

const iconPaths: Record<string, ReactNode> = {
  megaphone: (
    <>
      <path d="m3 11 18-5v12L3 13z" />
      <path d="M11 14.5 13 21h-4l-2-7" />
      <path d="M21 8v8" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16 9 5 9-5" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72l.45 2.8a2 2 0 0 1-.57 1.7L7.1 10.1a16 16 0 0 0 6 6l1.88-1.89a2 2 0 0 1 1.7-.57l2.8.45a2 2 0 0 1 1.72 1.83Z" />
  ),
  video: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m10 9 5 3-5 3z" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M8 22h8M12 18v4" />
    </>
  ),
  star: (
    <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
  ),
  settings: (
    <>
      <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
      <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8Z" />
    </>
  ),
  chart: (
    <>
      <path d="M3 20h18" />
      <rect x="5" y="12" width="3" height="8" />
      <rect x="11" y="8" width="3" height="12" />
      <rect x="17" y="4" width="3" height="16" />
      <path d="m4 9 6-5 5 2 5-4" />
    </>
  ),
  code: (
    <>
      <path d="m8 7-6 5 6 5" />
      <path d="m16 7 6 5-6 5" />
      <path d="m14 4-4 16" />
    </>
  ),
  education: (
    <>
      <path d="m2 9 10-6 10 6-10 6L2 9Z" />
      <path d="M6 12v5c4 3 8 3 12 0v-5" />
      <path d="M22 9v7" />
    </>
  ),
};

function ServiceIcon({ name }: { name: string }) {
  return (
    <span className="mochi-service-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {iconPaths[name]}
      </svg>
    </span>
  );
}

function CoreIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  );
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 54 42" fill="none">
        <path d="M5 34 17 8c1.5-3.2 5.8-3.5 7.7-.5L35 24 44 7" stroke="url(#mochiMark)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m26 24 8 10" stroke="#0795ff" strokeWidth="11" strokeLinecap="round" />
        <defs>
          <linearGradient id="mochiMark" x1="5" y1="5" x2="46" y2="36">
            <stop stopColor="#00aaff" />
            <stop offset="1" stopColor="#0759e8" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}

function SocialIcon({ type }: { type: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {type === "youtube" && (
        <>
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
        </>
      )}
      {type === "instagram" && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
        </>
      )}
      {type === "facebook" && <path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.5c-.7-.1-1.7-.2-3-.2-3 0-5 1.8-5 5.1V9H7v4h3v8z" />}
      {type === "linkedin" && <path d="M4 9v11M4 4v.1M9 20v-6c0-2 1-3 3-3s3 1 3 3v6M9 11v9M15 14v6M20 20v-6c0-2-1-3-3-3" />}
      {type === "x" && <path d="m4 4 16 16M20 4 4 20M4 4h5l11 16h-5z" />}
      {type === "threads" && (
        <>
          <path d="M18.5 11.5c-.3-4.8-2.8-7.5-6.8-7.5-4.5 0-7.2 3.1-7.2 8s2.7 8 7.2 8c3.8 0 6.3-2.2 6.3-5.1 0-2.2-1.6-3.6-4.1-3.6-2.2 0-3.7 1-3.7 2.6 0 1.3 1 2.2 2.4 2.2 2.8 0 4.3-2.4 4.3-5.2" />
          <path d="M8 8.5c1.2 1.1 3 1.5 5 1.5 2.2 0 4.2.5 5.5 1.5" />
        </>
      )}
    </svg>
  );
}

type CountryFlag = "usa" | "uk" | "india" | "europe" | "uae" | "globe";

function CountryLabel({
  className,
  flag,
  children,
}: {
  className: string;
  flag: CountryFlag;
  children: ReactNode;
}) {
  return (
    <div className={`global-country-label ${className}`}>
      <span className={`country-flag country-flag-${flag}`} aria-hidden="true">
        {flag === "globe" ? "🌐" : null}
      </span>
      <span>{children}</span>
    </div>
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <main className="mochi-page">
      {/* SECTION A — HEADER, HERO AND CORE SERVICES */}
      <section className="mochi-section-a" id="home">
        <header className="mochi-header">
          <a href="#home" className="mochi-logo" aria-label="MochiSales Home">

            <span>MochiSales</span>
          </a>
          <button
            className="mochi-menu-toggle"
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <nav
            className={`mochi-nav ${mobileMenuOpen ? "is-open" : ""}`}
            aria-label="Main navigation"
          >
            <a className="active" href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#global-expansion">Business Growth</a>
            <a href="#services">Talent</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#contact" className="mochi-header-cta">
            Grow My Business <span>→</span>
          </a>
        </header>

        <div className="mochi-hero" id="about">
          <div className="mochi-hero-copy">
            <div className="mochi-eyebrow">
              <span />WELCOME TO MOCHI SALES<span />
            </div>

            <h1>
              Everything Your
              <br />
              Business Needs
              <br />
              <span>to Grow.</span>
            </h1>

            <p className="mochi-hero-description">
              Your all-in-one partner for business growth. From sales and
              marketing to software development, workforce solutions, and
              strategic execution, we help businesses build, grow, and scale.
            </p>

            <div className="mochi-hero-buttons">
              <a href="#contact" className="mochi-primary-button">
                Grow My Business <span>→</span>
              </a>
              <a href="#services" className="mochi-secondary-button">
                Explore Our Solutions
              </a>
            </div>

            <div className="mochi-hero-keywords">
              <span>SALES</span><i>·</i>
              <span>MARKETING</span><i>·</i>
              <span>TECHNOLOGY</span><i>·</i>
              <span>WORKFORCE</span><i>·</i>
              <span>TRAINING</span>
            </div>
          </div>

          <div className="mochi-hero-art">
            <img
              src="/mochi-hero-mobile.png"
              alt="MochiSales business growth services"
              className="mochi-hero-mobile-image"
            />
            <span className="mochi-art-label mochi-art-sales">Sales</span>
            <span className="mochi-art-label mochi-art-marketing">Marketing</span>
            <span className="mochi-art-label mochi-art-technology">Technology</span>
            <span className="mochi-art-label mochi-art-workforce">Workforce</span>
            <span className="mochi-art-label mochi-art-training">Training</span>
          </div>



        </div>

        <div className="mochi-core-strip">
          <h2><span />Our 5 Core Services<span /></h2>
          <div className="mochi-core-grid">
            {coreServices.map((item) => (
              <div className="mochi-core-item" key={item.title}>
                <div className="mochi-core-icon">
                  <CoreIcon name={item.icon} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION B — OUR 8 SERVICES */}
      <section className="mochi-services-section" id="services">
        <div className="mochi-services-heading">
          <span className="mochi-services-pill">Our Services</span>
          <h2>8 Powerful Services to Grow Your Business</h2>
          <p>A complete growth ecosystem — from marketing and sales to technology and automation.</p>
        </div>

        <div className="mochi-services-grid">
          {services.map((service) => (
            <a className="mochi-service-card" href="#contact" key={service.title}>
              <div className="mochi-service-image-wrap">
                <img src={service.image} alt={service.title} className="mochi-service-image" />
              </div>
              <div className="mochi-service-content">
                <div className="mochi-service-title-row">
                  <ServiceIcon name={service.icon} />
                  <h3>{service.title}</h3>
                </div>
                <p>{service.description}</p>
                <span className="mochi-service-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* SECTION C — IMAGE ART + ALL TEXT IN CODE */}
      <section className="global-section" id="global-expansion">
        <div className="global-artboard">
          <picture>
            <source
              media="(max-width: 760px)"
              srcSet="/mochi-global-mobile.png"
            />
            <img
              className="global-artwork"
              src="/mochii-sec-c-clean.png"
              alt="Global franchise expansion illustration with digital globe and franchise buildings"
            />
          </picture>

          <div className="global-brand-code">

            <span>MochiSales</span>
          </div>

          <h2 className="global-title-code">
            Scale Your Business into
            <br />
            Multiple Branches,
            <br />
            <span>Franchises &amp; Global Markets.</span>
          </h2>

          <CountryLabel className="country-usa" flag="usa">USA</CountryLabel>
          <CountryLabel className="country-uk" flag="uk">UK</CountryLabel>
          <CountryLabel className="country-india" flag="india">India</CountryLabel>
          <CountryLabel className="country-europe" flag="europe">Europe</CountryLabel>
          <CountryLabel className="country-uae" flag="uae">UAE</CountryLabel>
          <CountryLabel className="country-more" flag="globe">& More Markets</CountryLabel>


          <div className="global-tile-label tile-location">
            <svg viewBox="0 0 100 80" aria-hidden="true">
              <path d="M10 48 28 34 48 42 68 28 90 40 72 57 52 48 30 63Z" />
              <path d="M50 8c-13 0-23 10-23 23 0 17 23 39 23 39s23-22 23-39C73 18 63 8 50 8Z" />
              <circle cx="50" cy="31" r="7" />
            </svg>
            <span>Location Research<br />&amp; Market Entry</span>
          </div>

          <div className="global-tile-label tile-sales">
            <svg viewBox="0 0 100 80" aria-hidden="true">
              <path d="M10 68h82" />
              <rect x="18" y="44" width="13" height="24" rx="2" />
              <rect x="42" y="32" width="13" height="36" rx="2" />
              <rect x="66" y="18" width="13" height="50" rx="2" />
              <path d="m14 34 24-15 20 7 27-19M70 7h15v15" />
            </svg>
            <span>Sales &amp;<br />Lead Generation</span>
          </div>

          <div className="global-tile-label tile-branding">
            <svg viewBox="0 0 100 80" aria-hidden="true">
              <path d="m12 34 55-20v45L12 43Z" />
              <path d="M25 47 34 72h15L40 48M67 29l18-12M70 40h22M67 51l18 12" />
            </svg>
            <span>Branding &amp;<br />Marketing</span>
          </div>

          <div className="global-tile-label tile-operations">
            <svg viewBox="0 0 100 80" aria-hidden="true">
              <rect x="10" y="9" width="80" height="53" rx="5" />
              <path d="M4 70h92l-7-8H11Z" />
              <circle cx="50" cy="35" r="13" />
              <path d="M50 26v18M41 35h18M44 29l12 12M56 29 44 41" />
            </svg>
            <span>Operations,<br />Training &amp; CRM</span>
          </div>




          <a className="global-button-code" href="#contact">
            Expand My Business Globally <span>→</span>
          </a>
        </div>


      </section>

      {/* SECTION D — FOOTER */}
      <footer className="mochi-footer" id="contact">
        <div className="newsletter-wrap">
          <div className="newsletter-icon">
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="10" width="38" height="28" rx="5" />
              <path d="m7 14 17 13 17-13" />
            </svg>
          </div>

          <div className="newsletter-copy">
            <h2>Get Business Growth Insights</h2>
            <p>Subscribe to our newsletter for the latest strategies, tips, and industry updates.</p>
          </div>

          <div className="newsletter-form">
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <span className="newsletter-mail-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="4" width="20" height="16" rx="3" />
                <path d="m3 6 9 7 9-7" />
              </svg>
            </span>
            <input id="newsletter-email" type="email" placeholder="Enter your email address" />
            <button type="button">Subscribe <span>→</span></button>
          </div>
        </div>

        <div className="footer-main">
          <div className="footer-brand-column">
            <a href="#home" className="footer-logo">

              <span>MochiSales</span>
            </a>
            <p>Your all-in-one partner for sales, marketing, technology, talent, and business growth.</p>
            <div className="social-links" aria-label="Social media links">
              <a className="social-youtube" href="#" aria-label="YouTube"><SocialIcon type="youtube" /></a>
              <a className="social-instagram" href="#" aria-label="Instagram"><SocialIcon type="instagram" /></a>
              <a className="social-facebook" href="#" aria-label="Facebook"><SocialIcon type="facebook" /></a>
              <a className="social-linkedin" href="#" aria-label="LinkedIn"><SocialIcon type="linkedin" /></a>
              <a className="social-x" href="#" aria-label="X"><SocialIcon type="x" /></a>
              <a className="social-threads" href="#" aria-label="Threads"><SocialIcon type="threads" /></a>
            </div>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#global-expansion">Business Growth</a>
            <a href="#services">Talent</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-column">
            <h3>Our Solutions</h3>
            <a href="#services">Online Marketing</a>
            <a href="#services">Offline Marketing</a>
            <a href="#services">Sales Team</a>
            <a href="#services">AI Calling</a>
            <a href="#services">UGC Content</a>
            <a href="#services">CRM + Website</a>
            <a href="#services">Business Automation</a>
            <a href="#services">Influencer &amp; Brand Ambassador</a>
          </div>


          <div className="footer-column footer-industries">
            <h3>Growth Across Every Industry</h3>
            <a href="#contact">Startups &amp; Small Businesses</a>
            <a href="#contact">Mid-Sized Companies</a>
            <a href="#contact">Large Enterprises</a>
            <a href="#contact">Global Brands &amp; Corporations</a>
            <a href="#contact">Multi-Location Businesses</a>
            <a href="#contact">Emerging Industries</a>
          </div>


          <div className="footer-column footer-contact">
            <h3>Contact Us</h3>
            <a href="tel:+919244904637"><span>♧</span> +91 92449 04637</a>
            <a href="mailto:hello@mochisales.com"><span>✉</span> hello@mochisales.com</a>
            <p><span>⌖</span> New Delhi, India</p>
            <a href="https://www.mochisales.com"><span>◎</span> www.mochisales.com</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 MochiSales. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#contact">Privacy Policy</a>
            <i />
            <a href="#contact">Terms of Service</a>
            <i />
            <a href="#contact">Refund Policy</a>
            <i />
            <a href="#contact">Cookies Policy</a>
          </div>
        </div>

        <div className="footer-wave" />
      </footer>
    </main>
  );
}
