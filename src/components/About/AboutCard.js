import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Jitendra Singh Chouhan </span>
            from <span className="purple"> Ujjain, (M.p).</span>
            <br />
            Recently , I completed my degree in  B.C.A from MCU University. 
            <br />
            <br/>
            My journey in tech began with a deep curiosity for how things work under the hood. Over time, I’ve developed hands-on experience in building uer-friendly applications using technologies like HTML, CSS, JavaScript, React.js.
            <br />
            <br />
            I’m always ready to take on new challenges and grow as a developer.
            <br />
            <br/>
            Currently, I'm looking for opportunities where I can contribute, grow, and continue learning as a developer.
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
          </ul>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
