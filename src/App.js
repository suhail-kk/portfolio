import React, { useEffect, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { Projects } from "./constants/projects";
import ProjectCover from "./components/ProjectCover";
import Photography from "./components/Photography";

const email = "suhailkotta2001@gmail.com";
const resume =
  "https://drive.google.com/file/d/1T1uP6zdUngsQCrJDHmwGOeGnNnCHk6Gt/view?usp=sharing";
const socials = [
  ["GitHub", "https://github.com/suhail-kk"],
  ["LinkedIn", "https://www.linkedin.com/in/suhail-kk-8451b420a"],
  ["Instagram", "https://instagram.com/_suhail_kk__"],
];
const services = [
  [
    "⌘",
    "Frontend development",
    "Expressive interfaces. Thoughtful interactions. Responsive experiences built with React and Next.js.",
  ],
  [
    "↗",
    "Full-stack applications",
    "From the first screen to the database. Connected products built with Node.js, SQL and MongoDB.",
  ],
  [
    "◎",
    "APIs & integrations",
    "Connecting the moving parts with REST APIs, third-party services and seamless data flows.",
  ],
  [
    "✳",
    "Mobile experiences",
    "Useful, intuitive applications that bring ideas to life on the web and Android.",
  ],
];
function Star({ className = "" }) {
  return (
    <span aria-hidden="true" className={`star ${className}`}>
      ✳
    </span>
  );
}
function ArrowLink({ href, children, dark = false, ...props }) {
  return (
    <a className={`pill ${dark ? "pill-dark" : ""}`} href={href} {...props}>
      {children}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
function Eye() {
  return (
    <svg
      className="eye-doodle"
      viewBox="0 0 180 130"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 77Q88-8 170 77Q90 155 10 77Z"
        stroke="currentColor"
        strokeWidth="6"
      />
      <circle cx="90" cy="76" r="25" fill="currentColor" />
      <circle cx="98" cy="68" r="7" fill="var(--cream)" />
      <path
        d="M38 30 25 13M67 18 63 2M101 18 106 2M134 30 146 11"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [articles, setArticles] = useState([]);
  const [articleStatus, setArticleStatus] = useState("loading");
  const [formState, handleSubmit] = useForm("xbjerkdw");
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    let timeout;
    let started = false;
    let observer;
    const load = () => {
      if (started) return;
      started = true;
      observer?.disconnect();
      timeout = window.setTimeout(() => controller.abort(), 8000);
      fetch("https://dev.to/api/articles?tag=softwaredevelopment&per_page=3", {
        signal: controller.signal,
      })
        .then((res) => {
          if (!res.ok) throw new Error("Articles unavailable");
          return res.json();
        })
        .then((data) => {
          if (!Array.isArray(data)) throw new Error("Invalid article feed");
          if (active) {
            setArticles(data);
            setArticleStatus("ready");
          }
        })
        .catch(() => {
          if (active) setArticleStatus("error");
        })
        .finally(() => window.clearTimeout(timeout));
    };
    const reading = document.getElementById("reading");
    if (typeof IntersectionObserver === "undefined" || !reading) load();
    else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) load();
        },
        { rootMargin: "600px" },
      );
      observer.observe(reading);
    }
    return () => {
      active = false;
      observer?.disconnect();
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const motionPreference = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    );
    const animations = new Map();
    let lastScrollY = window.scrollY;
    let observer;
    const elements = [
      ...document.querySelectorAll(
        ".portfolio section, .footer, .portfolio h1, .portfolio h2, .portfolio h3, .portfolio p, .portfolio img, .project-cover, .service, .project, .article, .experience-list article, .contact-form, .hero-copy .pill, .scribble, .small-scribble, .yellow-underline, .signature, .round-stamp",
      ),
    ].filter((element) => !element.closest(".hero"));

    const reset = () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      elements.forEach((element) => {
        delete element.dataset.inView;
        delete element.dataset.motion;
      });
    };
    const observe = () => {
      reset();
      if (motionPreference?.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          const direction = window.scrollY < lastScrollY ? -1 : 1;
          lastScrollY = window.scrollY;
          entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
            if (!isIntersecting) {
              const animation = animations.get(target);
              // A reveal can briefly move its own bounds out of view. Let it
              // settle before resetting, so it never retriggers itself.
              if (animation?.playState === "running") {
                animation.finished
                  .then(() => {
                    const bounds = target.getBoundingClientRect();
                    if (
                      bounds.bottom <= 0 ||
                      bounds.top >= window.innerHeight
                    ) {
                      delete target.dataset.inView;
                      animations.delete(target);
                    }
                  })
                  .catch(() => {});
              } else {
                delete target.dataset.inView;
                animations.delete(target);
              }
              return;
            }
            if (intersectionRatio < 0.08 || target.dataset.inView) return;
            target.dataset.inView = "true";
            const isSection = target.matches("section, footer");
            const isImage = target.matches("img, .project-cover");
            const isHeading = target.matches("h1, h2, h3");
            const isStroke = target.matches(
              ".scribble, .small-scribble, .yellow-underline",
            );
            const startFrame = {
              opacity: isSection ? 0.65 : 0,
              translate: `0 ${direction * (isSection ? 12 : isImage ? 22 : 24)}px`,
            };
            const endFrame = { opacity: 1, translate: "0 0" };
            if (isImage) {
              startFrame.clipPath =
                direction > 0 ? "inset(12% 0 0 0)" : "inset(0 0 12% 0)";
              endFrame.clipPath = "inset(0 0 0 0)";
            }
            if (isHeading) {
              startFrame.rotate = `${direction * 0.6}deg`;
              endFrame.rotate = "0deg";
            }
            if (isStroke) {
              startFrame.scale = "0 1";
              endFrame.scale = "1 1";
            }
            const animation = target.animate?.([startFrame, endFrame], {
              duration: isImage ? 1100 : isHeading ? 900 : 750,
              delay: isSection ? 0 : Number(target.dataset.revealDelay || 0),
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "backwards",
            });
            if (animation) animations.set(target, animation);
          });
        },
        { threshold: [0, 0.08] },
      );
      elements.forEach((element) => {
        element.dataset.motion = "true";
        const siblings = element.parentElement
          ? [...element.parentElement.children]
          : [];
        element.dataset.revealDelay = String(
          (siblings.indexOf(element) % 4) * 85,
        );
        observer.observe(element);
      });
    };
    observe();
    motionPreference?.addEventListener?.("change", observe);
    return () => {
      reset();
      motionPreference?.removeEventListener?.("change", observe);
    };
  }, [showAll, articleStatus]);

  const navigation = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Expertise", "#expertise"],
    ["Projects", "#projects"],
    ["Photography", "#photography"],
    ["Reading", "#reading"],
  ];
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header" id="home">
        <a className="wordmark" href="#home" aria-label="Suhail KK home">
          SUHAIL KK
          <Star />
        </a>
        <button
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close −" : "Menu +"}
        </button>
        <nav
          id="main-navigation"
          className={menuOpen ? "navigation open" : "navigation"}
          aria-label="Main navigation"
        >
          {navigation.map(([name, href]) => (
            <a key={name} href={href} onClick={() => setMenuOpen(false)}>
              {name}
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>
        <ArrowLink href="#contact" className="pill header-cta">
          Let's work together
        </ArrowLink>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Full-stack developer & creative thinker</p>
            <h1 id="hero-title">
              SUHAIL
              <br />
              <span>
                KK<span className="name-dot">.</span>
              </span>
            </h1>
            <div className="scribble" />
            <p className="hero-description">
              I turn complex ideas into digital
              <br className="desktop-break" /> experiences that feel simple.
              <br />
              Built with purpose. Made to matter.
            </p>
            <ArrowLink href="#projects">Explore my work</ArrowLink>
          </div>
          <div className="hero-art">
            <div className="paint-block" />
            <div className="portrait-frame">
              <img
                src="/assets/images/optimized/portrait-960.webp"
                srcSet="/assets/images/optimized/portrait-480.webp 480w, /assets/images/optimized/portrait-960.webp 960w"
                sizes="(max-width: 760px) 62vw, 40vw"
                width="1122"
                height="1402"
                alt="Suhail KK, Software Engineer 2 at Bayer and full-stack developer"
                fetchpriority="high"
                decoding="async"
              />
            </div>
            <Eye />
            <div className="code-stamp">
              CREATIVE MIND
              <br />
              <strong>〈/〉</strong>
              <br />
              DEVELOPER AT HEART
            </div>
            <div className="dot-grid" aria-hidden="true" />
            <span className="photo-note">
              a little curiosity.
              <br />a lot of possibility.
            </span>
          </div>
          <div className="hero-bottom">
            <span>Independent spirit. Collaborative by nature.</span>
            <a href="#about">Scroll to discover ↓</a>
          </div>
        </section>
        <section className="about" id="about" aria-labelledby="about-title">
          <div className="about-image">
            <img
              src="/assets/images/optimized/workspace-960.webp"
              srcSet="/assets/images/optimized/workspace-480.webp 480w, /assets/images/optimized/workspace-960.webp 736w"
              sizes="(max-width: 760px) 100vw, 44vw"
              width="736"
              height="1051"
              alt="A workspace for building digital projects"
              loading="lazy"
              decoding="async"
            />
            <span className="image-label">
              THE SPACE WHERE IDEAS BECOME REAL.
            </span>
            <Star />
          </div>
          <div className="about-copy">
            <p className="eyebrow">A little about me</p>
            <h2 id="about-title">
              Built with logic.
              <br />
              Made with <em>feeling.</em>
            </h2>
            <div className="small-scribble" />
            <p>
              I'm Suhail KK, a Software Engineer 2 at Bayer, based in India.
              With a background in full-stack development and experience as a
              Lead Engineer at HCLTech, I build web and mobile applications that
              pair thoughtful interfaces with dependable technology.
            </p>
            <p>
              From social platforms and marketplaces to smarter everyday tools,
              I love turning challenging ideas into useful products. I'm also
              exploring AI-powered applications and how AI can simplify
              workflows and create more intuitive digital experiences.
            </p>
            <a
              className="text-link"
              href={resume}
              target="_blank"
              rel="noreferrer"
            >
              View my résumé <span>↗</span>
            </a>
            <span className="signature">Suhail kk.</span>
            <div className="round-stamp">
              BASED IN INDIA
              <br />
              <span>◎</span>
              <br />
              BUILDING FOR EVERYWHERE
            </div>
          </div>
        </section>
        <section
          className="expertise"
          id="expertise"
          aria-labelledby="expertise-title"
        >
          <div className="section-intro">
            <p className="eyebrow">My expertise</p>
            <h2 id="expertise-title">
              What I bring
              <br />
              to the table
              <span className="yellow-underline" />
            </h2>
          </div>
          {services.map(([icon, title, description]) => (
            <article className="service" key={title}>
              <span className="service-icon" aria-hidden="true">
                {icon}
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </section>
        <section
          className="projects section-grid"
          id="projects"
          aria-labelledby="projects-title"
        >
          <div className="section-intro">
            <p className="eyebrow">Ideas, brought to life</p>
            <h2 id="projects-title">
              Selected
              <br />
              <span className="underlined">work.</span>
            </h2>
            <p>A few things I've helped build.</p>
            <button
              className="pill"
              onClick={() => setShowAll(!showAll)}
              aria-expanded={showAll}
              aria-controls="project-list"
            >
              {showAll ? "Show selected" : "All projects"}
              <span aria-hidden="true">{showAll ? "−" : "↗"}</span>
            </button>
          </div>
          <div id="project-list" className="project-list">
            {(showAll ? Projects : Projects.slice(0, 3)).map((project, i) => (
              <article
                className={`project project-${i % 3}`}
                key={project.title}
              >
                <a
                  className="project-image project-image-illustrated"
                  href={/^https?:/.test(project.url) ? project.url : "#contact"}
                  target={/^https?:/.test(project.url) ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={`${project.title}: ${/^https?:/.test(project.url) ? "view project" : "get in touch to learn more"}`}
                >
                  <span className="project-number" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")} / PROJECT
                  </span>
                  <ProjectCover project={project} />
                  <span className="project-open" aria-hidden="true">
                    ↗
                  </span>
                </a>
                <div className="project-heading">
                  <h3>{project.title}</h3>
                  <span aria-hidden="true">↗</span>
                </div>
                <p className="project-tech">{project.languages}</p>
                <p className="project-description">{project.description}</p>
              </article>
            ))}
          </div>
        </section>
        <Photography />
        <section
          className="experience"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="section-intro">
            <p className="eyebrow">The journey so far</p>
            <h2 id="experience-title">
              Always building.
              <br />
              <em>Always learning.</em>
            </h2>
            <Star />
          </div>
          <div className="experience-list">
            <article>
              <span className="experience-date">
                <time dateTime="2025-12-01">DECEMBER 1, 2025</time> — PRESENT
              </span>
              <h3>Software Engineer 2</h3>
              <p className="company">BAYER</p>
            </article>
            <article>
              <span className="experience-date">
                <time dateTime="2025-04-02">APRIL 2</time> —{" "}
                <time dateTime="2025-11-30">NOVEMBER 30, 2025</time>
              </span>
              <h3>Lead Engineer</h3>
              <p className="company">HCLTECH</p>
            </article>
            <article>
              <span className="experience-date">FROM SEPTEMBER 2022</span>
              <h3>Full-stack developer</h3>
              <p className="company">ANJ AMERICA</p>
            </article>
            <article>
              <span className="experience-date">MAY — SEPTEMBER 2022</span>
              <h3>Web developer intern</h3>
              <p className="company">ANJ AMERICA</p>
            </article>
          </div>
        </section>
        <section
          className="reading section-grid"
          id="reading"
          aria-labelledby="reading-title"
        >
          <div className="section-intro">
            <p className="eyebrow">On my radar</p>
            <h2 id="reading-title">
              Good ideas.
              <br />
              Fresh <span className="underlined">perspectives.</span>
            </h2>
            <p>
              From the developer community.
              <br />A little reading to keep growing.
            </p>
            <ArrowLink
              href="https://dev.to/t/softwaredevelopment"
              target="_blank"
              rel="noreferrer"
            >
              Explore articles
            </ArrowLink>
          </div>
          <div className="article-list" aria-live="polite">
            {articleStatus === "loading" ? (
              <>
                <span className="sr-only" role="status">
                  Gathering some good reads…
                </span>
                {[0, 1, 2].map((index) => (
                  <div
                    className="article-skeleton"
                    key={index}
                    aria-hidden="true"
                  >
                    <div className="skeleton-cover" />
                    <div className="skeleton-line" />
                    <div className="skeleton-line short" />
                  </div>
                ))}
              </>
            ) : articles.length ? (
              articles.map((article, i) => (
                <a
                  className="article"
                  key={article.id}
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className={`article-cover article-cover-${i}`}>
                    <span>
                      KEEP
                      <br />
                      GETTING
                      <br />
                      <em>CURIOUS.</em>
                    </span>
                    <Star />
                    {article.cover_image && (
                      <img
                        src={article.cover_image}
                        alt=""
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    )}
                  </div>
                  <p className="eyebrow">
                    {article.tag_list?.[0] || "Development"}
                  </p>
                  <h3>
                    {article.title} <span>↗</span>
                  </h3>
                  <p className="article-meta">
                    {article.user.name} · {article.reading_time_minutes} min
                    read
                  </p>
                </a>
              ))
            ) : (
              <div className="reading-fallback">
                <Star />
                <h3>
                  Stay curious.
                  <br />
                  Keep creating.
                </h3>
                <p>
                  The article feed is unavailable right now. Explore the
                  developer community for your next good read.
                </p>
                <a
                  className="text-link"
                  href="https://dev.to/t/softwaredevelopment"
                  target="_blank"
                  rel="noreferrer"
                >
                  Read on DEV Community ↗
                </a>
              </div>
            )}
          </div>
        </section>
        <section
          className="contact"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact-copy">
            <p className="eyebrow">Let's make something good</p>
            <h2 id="contact-title">
              Have a project
              <br />
              <span className="underlined">in mind?</span>
            </h2>
            <p>
              I'd love to hear what you're thinking.
              <br />
              Let's turn that idea into something real.
            </p>
            <a className="contact-email" href={`mailto:${email}`}>
              {email} ↗
            </a>
            <Star />
          </div>
          <div className="contact-form">
            {formState.succeeded ? (
              <div className="form-success" role="status">
                <Star />
                <h3>Message received.</h3>
                <p>Thanks for reaching out. I'll be in touch soon.</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                method="POST"
                action="https://formspree.io/f/xbjerkdw"
              >
                <div className="form-row">
                  <label>
                    Your name
                    <input
                      name="name"
                      autoComplete="name"
                      placeholder="What's your name?"
                      required
                    />
                  </label>
                  <label>
                    Your email
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                    />
                  </label>
                </div>
                <label>
                  What are you thinking?
                  <textarea
                    name="message"
                    placeholder="A little about your project…"
                    rows="3"
                    required
                  />
                </label>
                <ValidationError errors={formState.errors} />
                <button
                  className="pill pill-dark"
                  type="submit"
                  disabled={formState.submitting}
                >
                  {formState.submitting ? "Sending…" : "Send a message"}
                  <span aria-hidden="true">↗</span>
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="footer-top">
          <div>
            <a className="wordmark" href="#home">
              SUHAIL KK
              <Star />
            </a>
            <p>
              Thoughtful code. Purposeful experiences.
              <br />A little personality in every pixel.
            </p>
            <div className="social-links">
              {socials.map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noreferrer">
                  {name} ↗
                </a>
              ))}
            </div>
          </div>
          <div className="footer-nav">
            <p className="eyebrow">Find your way</p>
            {navigation.map(([name, href]) => (
              <a key={name} href={href}>
                {name}
              </a>
            ))}
          </div>
          <div>
            <p className="eyebrow">Say hello</p>
            <a href={`mailto:${email}`}>{email}</a>
            <p>
              Based in India.
              <br />
              Open to conversations everywhere.
            </p>
            <a href={resume} target="_blank" rel="noreferrer">
              Résumé ↗
            </a>
          </div>
          <div className="footer-seal">
            IDEAS INTO
            <br />
            <Star />
            <br />
            REAL THINGS.
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Suhail KK</span>
          <span>Built with intention. And a bit of caffeine.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
export default App;
