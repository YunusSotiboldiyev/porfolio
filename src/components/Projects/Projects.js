import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import exclusive from "../../Assets/projects/exclusive.png";
import miro from "../../Assets/projects/miro.png";
import shop from "../../Assets/projects/clothshop.png";
import metablog from "../../Assets/projects/blog.png";
import inteo from "../../Assets/projects/home.png";
import california from "../../Assets/projects/phone.png";
import myride from "../../Assets/projects/myride.png";
import localhostImg from "../../Assets/projects/localhost.png";
import yardsale from "../../Assets/projects/yardsale.png";
import nefters from "../../Assets/projects/nfters.png";
// import calculator from "../../Assets/projects/calculator.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works</strong>
        </h1>
        <p style={{ color: "white" }}>
          These are some of my featured projects crafted in 2025.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>

          {/* 1 — Exclusive Shop */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={exclusive}
              title="Exclusive Shop — Modern Online Store"
              description="Exclusive Shop is a fully responsive and modern eCommerce platform with product browsing, category filtering, cart management, and flash-sale countdowns. Built with Next.js and optimized for real-world shopping experiences with smooth UI and fast navigation."
              ghLink="https://github.com/YunusSotiboldiyev/Exclusive"
              demoLink="https://exclusive-zyia.vercel.app/"
            />
          </Col>

          {/* 2 — Mirocom */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={miro}
              title="Mirocom — Modern IT Company Landing Clone"
              description="A beautifully designed landing page inspired by Miro's official website. Includes smooth animations, dark mode, responsive layout, and visually appealing sections tailored for tech agencies and IT companies."
              ghLink="https://github.com/YunusSotiboldiyev/miro"
              demoLink="https://mirocom.vercel.app/"
            />
          </Col>

          {/* 3 — Shop */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={shop}
              title="Shop — Full Online Shopping Platform"
              description="A complete online store built with Next.js including categories, product details, search functionality, cart features, and responsive UI. Perfect as a foundation for real eCommerce websites."
              ghLink="https://github.com/YunusSotiboldiyev/shop-next/tree/main"
              demoLink="https://shop-next-dq1h.vercel.app/"
            />
          </Col>

          {/* 4 — Metablog */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={metablog}
              title="Metablog — Modern Blogging Platform"
              description="A stylish and user-friendly blog UI featuring dark/light theme switching, elegant article layout, polished typography, and a clean reading experience built with reusable components."
              ghLink="https://github.com/YunusSotiboldiyev/next-theme"
              demoLink="https://next-theme-navy.vercel.app/"
            />
          </Col>

          {/* 5 — Inteo Real Estate */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={inteo}
              title="Inteo Real Estate — House Selling Website"
              description="A real estate advertisement website showcasing houses, premium listings, and property highlights. Designed with clean UI, smooth layout, and well-structured property sections tailored for home buyers."
            ghLink="https://github.com/YunusSotiboldiyev/Amaliy-nextjs22.02" demoLink="https://amaliy-nextjs22-02.vercel.app/"
            />
          </Col>

          {/* 6 — California Electronics */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={california}
              title="California Electronics — Gadget & Tech Store"
              description="A modern eCommerce-style website for selling electronics and gadgets. Includes promotional sections, product listings, and a clean, responsive shopping design optimized for tech stores."
             ghLink="https://github.com/YunusSotiboldiyev/next-app" demoLink="https://next-app-tau-opal.vercel.app/"
            />
          </Col>

          {/* 7 — MyRide Taxi Service */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={myride}
              title="MyRide — Online Taxi Ordering Service"
              description="A professional and mobile-friendly taxi ordering service website. Includes service descriptions, pricing sections, and fast UI blocks designed for ride-hailing platforms."
            ghLink="https://github.com/YunusSotiboldiyev/nextjs-amaliy" demoLink="https://nextjs-amaliy.vercel.app/"
            />
          </Col>

          {/* 8 — LocalHost Home Sale/Rent */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={localhostImg}
              title="LocalHost — House Sale & Rental Platform"
              description="A clean and structured platform for selling and renting houses. Features modern property cards, service descriptions, and intuitive layouts for real estate businesses."
              
              demoLink="https://amaliy-vite.vercel.app/"
            />
          </Col>

          {/* 9 — Yard Sale Shop */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={yardsale}
              title="Yard Sale Shop — Online Marketplace"
              description="A marketplace-style UI built using an external API (now expired). Demonstrates API integration, dynamic product rendering, and flexible card-based layouts used in online commercial platforms."
              ghLink="https://github.com/YunusSotiboldiyev/my-reactjs" demoLink="https://my-reactjs-topaz.vercel.app/"
            />
          </Col>

          {/* 10 — Dangerous (removed) */}

          {/* 11 — Nefters Website */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={nefters}
              title="Nefters — Modern Digital Website"
              description="A sleek, creative, and fully responsive website built for digital branding. Features structured content blocks, strong visuals, and smooth UI components ideal for agencies."
             ghLink="https://github.com/YunusSotiboldiyev/my-js-project/tree/main/amaliy%20loyiha" demoLink="https://my-js-project-t3et.vercel.app/"
            />
          </Col>

          {/* 12 — Calculator JS */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={null}
              title="Calculator JS — Minimal JavaScript Calculator"
              description="A clean, lightweight calculator built using pure JavaScript. Includes essential operations, responsive layout, and demonstrates DOM manipulation with organized UI components."
              ghLink="https://github.com/YunusSotiboldiyev/calculator-js/tree/main/amaliy%20topshiriq"
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
