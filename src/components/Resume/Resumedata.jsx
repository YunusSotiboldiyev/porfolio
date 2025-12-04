import React from "react";
import Card from "react-bootstrap/Card";
import "./resume.css";

function Resumedata() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>

            <span className="purple">Frontend Developer</span>{" "}
            <span>
              I am a Frontend Developer specializing in React.js and Next.js.
              I have worked on multiple real-world projects, including e-commerce
              platforms, category systems, cart features, mega menus, search
              systems, brand filtering, and API-based dashboards.
            </span>
            <br /><br />

            <span className="purple">Freelancer — Upwork & Fiverr</span>{" "}
            <span>
              I have delivered professional, production-ready websites for
              clients globally. I focus on modern UI/UX, fast performance,
              Tailwind CSS, animations, and clean reusable components.
            </span>
            <br /><br />

            <span className="purple">Next.js Developer</span>{" "}
            <span>
              I built several projects such as “Exclusive” and “Ingame”, working
              with dynamic routing, global state management, mega menus,
              category APIs, product filtering, countdown timers, and
              multilingual support (RU/UZ).
            </span>
            <br /><br />

            <span className="purple">API Integration Experience</span>{" "}
            <span>
              Successfully integrated complex REST APIs including:
              product search APIs, category APIs, contact form APIs, cart APIs,
              and admin dashboards. I also optimized data fetching and UI
              rendering for maximum performance.
            </span>
            <br /><br />

            <span className="purple">E-commerce Components</span>{" "}
            <span>
              Built reusable components like product cards, flash sale sections,
              add-to-cart buttons, global cart context, and responsive mega
              menus. All components were optimized for real-world store logic.
            </span>
            <br /><br />

            <span className="purple">Teamwork & Personal Projects</span>{" "}
            <span>
              Besides freelancing, I work on long-term personal projects that
              improve my frontend architecture skills. I focus on clean folder
              structure, scalable UI, and modern best practices in React &
              Next.js.
            </span>

          </p>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default Resumedata;
