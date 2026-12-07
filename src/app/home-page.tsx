"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { translations, type Language } from "./translations";

const languageCodes: Language[] = ["en", "fr", "tn"];

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("en");
  const copy = translations[language];

  useEffect(() => {
    document.documentElement.lang =
      language === "tn" ? "aeb-Latn-TN" : language;
    document.documentElement.dir = "ltr";
    document.title = copy.pageTitle;
  }, [copy.pageTitle, language]);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label={copy.navigation.home}>
          <Image
            className="brand-wordmark"
            src="/afrah-biya-wordmark.png"
            alt=""
            width={580}
            height={140}
            priority
          />
        </a>

        <nav className="main-nav" aria-label={copy.navigation.label}>
          <a href="#how-it-works">{copy.navigation.howItWorks}</a>
          <a href="#for-businesses">{copy.navigation.forBusinesses}</a>
        </nav>

        <div className="header-actions">
          <div
            className="language-switcher"
            role="group"
            aria-label={copy.navigation.chooseLanguage}
          >
            {languageCodes.map((code) => (
              <button
                aria-label={copy.navigation.languageNames[code]}
                aria-pressed={language === code}
                className={language === code ? "language-active" : ""}
                key={code}
                onClick={() => setLanguage(code)}
                title={copy.navigation.languageNames[code]}
                type="button"
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <a className="header-link" href="#how-it-works">
            {copy.navigation.discover} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">
            <Image
              className="brand-icon"
              src="/afrah-biya-mark.png"
              alt=""
              width={330}
              height={320}
            />
            {copy.hero.eyebrow}
          </p>
          <h1>
            {copy.hero.headingBefore}
            <br />
            <span>{copy.hero.headingEmphasis}</span>
          </h1>
          <p className="hero-description">{copy.hero.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#how-it-works">
              {copy.hero.howItWorks} <span aria-hidden="true">→</span>
            </a>
            <a className="text-link" href="#for-businesses">
              {copy.hero.forBusinesses}
            </a>
          </div>
          <p className="hero-note">
            {copy.hero.note} <span aria-hidden="true">♥</span>
          </p>
        </div>

        <div
          className="loyalty-preview"
          aria-label={copy.loyalty.previewLabel}
        >
          <div className="preview-decoration preview-decoration-one" />
          <div className="preview-decoration preview-decoration-two" />
          <div className="loyalty-card">
            <div className="card-topline">
              <span className="shop-avatar" aria-hidden="true">
                S
              </span>
              <span className="shop-label">
                <strong>Switch Coffee Shop</strong>
                <small>{copy.loyalty.shopDescription}</small>
              </span>
              <span className="card-menu" aria-hidden="true">
                ···
              </span>
            </div>

            <div className="card-welcome">
              <p className="card-kicker">{copy.loyalty.kicker}</p>
              <h2>{copy.loyalty.heading}</h2>
              <p>{copy.loyalty.instruction}</p>
            </div>

            <div className="stamps" aria-label={copy.loyalty.stampsLabel}>
              {[0, 1, 2, 3, 4].map((stamp) => (
                <span
                  className={`stamp${stamp < 4 ? " stamp-earned" : ""}`}
                  key={stamp}
                  aria-hidden="true"
                >
                  {stamp < 4 ? "✓" : "☕"}
                </span>
              ))}
            </div>

            <div className="card-progress">
              <span>{copy.loyalty.coffees}</span>
              <span>{copy.loyalty.remaining}</span>
            </div>
            <div
              className="progress-track"
              role="img"
              aria-label={copy.loyalty.progressLabel}
            >
              <span />
            </div>

            <div className="reward-note">
              <span className="reward-sparkle" aria-hidden="true">
                ✦
              </span>
              <span>
                <strong>{copy.loyalty.reward}</strong>
                <small>{copy.loyalty.rewardHint}</small>
              </span>
              <span className="reward-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
          </div>
          <div className="preview-caption">
            <span className="caption-dot" />
            {copy.loyalty.caption}
          </div>
        </div>
      </section>

      <section
        className="promise-strip"
        aria-label={copy.highlights.label}
      >
        <p>{copy.highlights.eyebrow}</p>
        <span>{copy.highlights.account}</span>
        <i aria-hidden="true" />
        <span>{copy.highlights.rewards}</span>
        <i aria-hidden="true" />
        <span>{copy.highlights.businesses}</span>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <p className="eyebrow">{copy.how.eyebrow}</p>
          <h2>{copy.how.heading}</h2>
          <p>{copy.how.description}</p>
        </div>

        <div className="steps-grid">
          {copy.how.steps.map((step, index) => (
            <article className="step-card" key={step.title}>
              <span className="step-number">{`0${index + 1}`}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="business-section" id="for-businesses">
        <div className="business-copy">
          <p className="eyebrow">{copy.businesses.eyebrow}</p>
          <h2>{copy.businesses.heading}</h2>
          <p>{copy.businesses.description}</p>
          <a className="text-link" href="#how-it-works">
            {copy.businesses.link} <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="business-details">
          {copy.businesses.features.map((feature, index) => (
            <div className="detail-row" key={feature.title}>
              <span
                className={`detail-icon ${
                  index === 0
                    ? "detail-icon-purple"
                    : index === 1
                      ? "detail-icon-pink"
                      : "detail-icon-cream"
                }`}
                aria-hidden="true"
              >
                {index === 0 ? "◉" : index === 1 ? "✳" : "♥"}
              </span>
              <span>
                <strong>{feature.title}</strong>
                <small>{feature.description}</small>
              </span>
            </div>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <Image
            className="brand-wordmark"
            src="/afrah-biya-wordmark.png"
            alt=""
            width={580}
            height={140}
          />
        </a>
        <p>{copy.footer.tagline}</p>
        <span className="footer-note">{copy.footer.note}</span>
      </footer>
    </main>
  );
}
