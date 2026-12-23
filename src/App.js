import React, { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import "./App.css";
import portrait from "./assets/portrait.webp";
import theatreDemo from "./assets/TheatreDemo.mp4";
import wikiDemo from "./assets/HallowcrestWikiDemo.mp4";
import pyGuideDemo from "./assets/PyGuideAIDemo.mp4";
import swipeBitesDemo from "./assets/SwipeBitesDemo.mp4";
import resume from "./assets/Resume.pdf";

const projects = [
  {
    title: "SwipeBites",
    summary: "Swipe on restaurants until the whole group agrees",
    video: swipeBitesDemo,
    startAt: 72, // open on the swiping; the profile setup before it is still scrubbable
    stack: "Kotlin, Compose Multiplatform, Ktor, WebSockets, Supabase",
    description: [
      "Friends join a lobby, set their dietary restrictions, and swipe through restaurants in Kitchener-Waterloo. When everyone says yes to the same place, it's a match.",
      "I built it with three other Waterloo students. My parts were the live group sessions, Google sign-in, profiles and location.",
    ],
    links: [["SwipeBites on GitHub", "https://github.com/ArcticCodeMonkeys/SwipeBites"]],
  },
  {
    title: "Theatre",
    summary: "An online table for Ruin, the role-playing game I designed",
    video: theatreDemo,
    stack: "TypeScript, React, Express, Socket.IO, SQL.js",
    description: [
      "Everyone shares one map, where you move tokens and aim spells on the grid. When you get attacked, the game stops and asks how you want to react.",
      "The server owns the game state, so players can't drift out of sync.",
    ],
    links: [["Theatre on GitHub", "https://github.com/ArcticCodeMonkeys/Theatre"]],
  },
  {
    title: "Hallowcrest Wiki",
    summary: "A campaign wiki that hides its own spoilers",
    video: wikiDemo,
    stack: "Python, Obsidian, Quartz",
    description: [
      "Hallowcrest is a fantasy tabletop world with its own factions, cities, people and history. The notes live in Obsidian, and players read them as a linked website.",
      "Only entries marked for release get published. Inside those, a censoring tool blocks out whatever the players haven't discovered yet.",
    ],
    links: [["Read the wiki", "https://arcticcodemonkeys.github.io/Hallowcrest-Wiki/Locations/Cities/Hallowcrest"]],
  },
  {
    title: "PyGuide AI",
    summary: "Python practice with a tutor that gives hints",
    video: pyGuideDemo,
    stack: "JavaScript, OpenAI API, Judge0",
    description: [
      "Pick a question, write your answer in the browser, and run it against test cases. If you're stuck, ask the chatbot for a hint.",
      "Solving questions earns points toward new levels, and levels unlock new guides. One of them is a goose.",
    ],
    links: [["PyGuide on GitHub", "https://github.com/ArcticCodeMonkeys/PyGuide.ai"]],
  },
];

const jobs = [
  {
    company: "Digital Extremes",
    role: "Gameplay Programmer (Co-op)",
    dates: "Starting Jan 2027",
    points: ["I'm joining for a four-month co-op, January to April 2027."],
  },
  {
    company: "CIBC",
    role: "Backend Developer",
    dates: "Sep 2025 – May 2026",
    points: [
      "Built a store-and-forward system for payment APIs that serve millions of clients. It saves requests to a PostgreSQL queue and replays them, at up to 600 transactions per second.",
      "Wrote Go libraries that internal payment services use for retries, failover, throttling and async work.",
      "Made the stress tests, mock clients and monitoring used to find slow spots and check behaviour under traffic spikes.",
    ],
  },
  {
    company: "Tuq",
    role: "Software Developer",
    dates: "Jan 2025 – May 2025",
    points: [
      "Built configurable forms, question flows and subscription management for a pharmacy platform.",
      "Added an AI chatbot to a mental wellness app on iOS and Android, with chat history, voice input and text-to-speech.",
    ],
  },
  {
    company: "Electrolux",
    role: "Sales & Marketing Data Engineer",
    dates: "Jun 2024 – Aug 2024",
    points: [
      "Automated a product email campaign: Python filled in each email from a database, and a VBA script sent them out by the thousand.",
    ],
  },
];

const skills = [
  ["Languages", "Go, C, C++, C#, Java, Python, TypeScript, JavaScript, Kotlin, SQL, Bash"],
  ["Frameworks and backend", "React, Node.js, Ktor, REST, WebSockets, OAuth2, JWT"],
  ["Data and infrastructure", "PostgreSQL, SQLite, Supabase, Docker, OpenShift, Splunk"],
];

function ThemeToggle() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);
  const next = theme === "dark" ? "light" : "dark";

  const toggle = (event) => {
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Storage can be blocked; the toggle still works for this visit.
      }
      flushSync(() => setTheme(next));
    };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || still) {
      apply();
      return;
    }

    // The new theme opens as a circle from the button.
    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(() => {});
  };

  return (
    <button className="theme-toggle" type="button" onClick={toggle} aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {theme === "dark"
          ? <><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>
          : <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />}
      </svg>
    </button>
  );
}

function ProjectVideo({ src, title, startAt = 0 }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video ref={videoRef} src={src} controls muted loop playsInline preload="metadata" onLoadedMetadata={(event) => { event.currentTarget.currentTime = startAt; }} aria-label={`${title} demo`} />
  );
}

function App() {
  return (
    <>
      <header className="nav shell">
        <nav>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <ThemeToggle />
      </header>

      <main>
        <section className="hero shell" id="top">
          <h1><span>Carter</span> <span>Reid</span></h1>
          <img src={portrait} alt="Carter, with brown hair, in a black quarter-zip" width="1100" height="1318" />
          <div className="hero-lead">
            <p>I built payment backends at CIBC. Next up: gameplay at Digital Extremes.</p>
            <a className="button" href="#projects">Watch the project demos</a>
          </div>
          <div className="hero-more">
            <p>I study computer science at the University of Waterloo. On my own time I design a tabletop role-playing game called Ruin and build the software to play it online.</p>
            <a className="link" href={resume} download="Resume_Carter.pdf">Download my resume (PDF)</a>
          </div>
        </section>

        <section className="section shell" id="projects">
          <h2>Projects</h2>
          {projects.map((project) => (
            <article className="project" key={project.title}>
              <div className="project-text">
                <h3>{project.title}</h3>
                <p className="summary">{project.summary}</p>
                {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <p className="quiet">{project.stack}</p>
                <p className="project-links">
                  {project.links.map(([label, url]) => <a href={url} key={url} target="_blank" rel="noreferrer">{label}</a>)}
                </p>
              </div>
              <ProjectVideo src={project.video} title={project.title} startAt={project.startAt} />
            </article>
          ))}
        </section>

        <section className="section shell" id="experience">
          <h2>Experience</h2>
          {jobs.map((job) => (
            <article className="row" key={job.company}>
              <div>
                <h3>{job.company}</h3>
                <p className="quiet">{job.role}<br />{job.dates}</p>
              </div>
              <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
          <article className="row">
            <h3>What I work with</h3>
            <dl>
              {skills.map(([group, items]) => <div key={group}><dt>{group}</dt><dd>{items}</dd></div>)}
            </dl>
          </article>
        </section>
      </main>

      <footer className="contact" id="contact">
        <div className="shell">
          <h2>Contact</h2>
          <a className="email" href="mailto:carterreid11@gmail.com">carterreid11@gmail.com</a>
          <ul>
            <li><a href="mailto:cereid@uwaterloo.ca">cereid@uwaterloo.ca</a></li>
            <li><a href="tel:+16139156675">(613) 915-6675</a></li>
            <li><a href="https://www.linkedin.com/in/carter-reid-a98443254/" target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href="https://github.com/ArcticCodeMonkeys" target="_blank" rel="noreferrer">GitHub</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}

export default App;
