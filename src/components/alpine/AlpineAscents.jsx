import { useEffect, useRef, useState } from "react";
import HeroSection from "./HeroSection";
import HistorySection from "./HistorySection";
import TypesSection from "./TypesSection";
import TechniquesSection from "./TechniquesSection";
import ShelteringSection from "./ShelteringSection";
import HazardsSection from "./HazardsSection";
import RecordsSection from "./RecordsSection";
import ClubsSection from "./ClubsSection";
import StoriesSection from "./StoriesSection";
import NewsSection from "./NewsSection";
import GallerySection from "./GallerySection";
import GuidelinesSection from "./GuidelinesSection";
import { usePublicJson } from "./usePublicJson";

const navigation = [
  { id: "home", label: "Overview" },
  { id: "history", label: "Origins" },
  { id: "types", label: "Styles" },
  { id: "techniques", label: "Technique" },
  { id: "sheltering", label: "Shelter" },
  { id: "hazards", label: "Hazards" },
  { id: "records", label: "Numbers" },
  { id: "clubs", label: "Clubs" },
  { id: "stories", label: "Stories" },
  { id: "news", label: "Dispatches" },
  { id: "gallery", label: "Gallery" },
  { id: "guidelines", label: "Field guide" },
];

export default function AlpineAscents() {
  const history = usePublicJson("history.json");
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const fadeTimer = useRef(null);

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length === 0) return;

        let current = visibleSections[0];
        for (const entry of visibleSections) {
          if (entry.intersectionRatio > current.intersectionRatio) current = entry;
        }
        if (current.target.id) setActiveSection(current.target.id);
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => {
    if (fadeTimer.current !== null) window.clearTimeout(fadeTimer.current);
  }, []);

  function handleSectionClick(event, sectionId) {
    const target = document.getElementById(sectionId);
    if (!target) return;

    event.preventDefault();
    setActiveSection(sectionId);
    setMenuOpen(false);
    const nav = document.querySelector(".site-nav");
    nav?.classList.add("is-transitioning");
    if (fadeTimer.current !== null) window.clearTimeout(fadeTimer.current);
    fadeTimer.current = window.setTimeout(() => nav?.classList.remove("is-transitioning"), 280);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    target.scrollIntoView({ behavior, block: "start" });
  }

  return (
    <div className="alpine-app">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container-fluid site-header__inner">
          <a className="brand-mark" href="#home" onClick={(event) => handleSectionClick(event, "home")}>
            <span className="brand-mark__icon" aria-hidden="true"><i /><b /></span>
            <span className="brand-mark__name">Alpine <strong>Ascents</strong><small>FIELD GUIDE</small></span>
          </a>

          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="section-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span /><span />
          </button>

          <nav id="section-navigation" className={`site-nav${menuOpen ? " is-open" : ""}`} aria-label="Guide sections">
            {navigation.map((item) => (
              <a
                className="nav-link"
                href={`#${item.id}`}
                key={item.id}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={(event) => handleSectionClick(event, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a className="btn btn-accent site-header__action" href="#guidelines" onClick={(event) => handleSectionClick(event, "guidelines")}>
            Plan a day <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main id="main">
        <HeroSection hero={history.data?.hero} />
        <HistorySection data={history.data} loading={history.loading} error={history.error} />
        <TypesSection />
        <TechniquesSection />
        <ShelteringSection />
        <HazardsSection />
        <RecordsSection />
        <ClubsSection />
        <StoriesSection />
        <NewsSection />
        <GallerySection />
        <GuidelinesSection />
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <a className="brand-mark brand-mark--footer" href="#home" onClick={(event) => handleSectionClick(event, "home")}>
            <span className="brand-mark__icon" aria-hidden="true"><i /><b /></span>
            <span className="brand-mark__name">Alpine <strong>Ascents</strong><small>FIELD GUIDE</small></span>
          </a>
          <p>Go prepared. Come back with a story.</p>
          <a href="#guidelines" onClick={(event) => handleSectionClick(event, "guidelines")}>A guide, not a route report <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </div>
  );
}