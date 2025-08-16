import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";


import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import bitsOfCode from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="iTask-Your Task Planner"
              description="A To-Do List web app built with React.js, allowing users to add, complete, and delete tasks with ease. It features real-time state updates, a clean UI, and mobile-friendly design — perfect for managing daily tasks efficiently.."
              
              demoLink="https://itask-pearl.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="Music Player"
              description="A dynamic Spotify Clone built using only HTML, CSS, and JavaScript — no React or backend. It detects local music folders and lists songs in real-time using DOM manipulation, offering a interactive music player interface, loaded with features like play, pause, next/previous track, and a responsive seekbar for music control "
              
              demoLink="http://127.0.0.1:3001/index.html"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Simon Says-style game"
              description="A Simon Says-style memory game built with pure JavaScript, HTML, and CSS. It generates random color sequences, listens for user input through button clicks, and checks correctness in real-time — with visual feedback and scoring system"
              
              demoLink=""              
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
