import React from "react";
import { Col, Row } from "react-bootstrap";
import { CgCPlusPlus } from "react-icons/cg";
import { SiC ,SiHtml5, SiCss3, SiMysql  } from 'react-icons/si';

import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiMongodb,
  DiGit,
  DiJava,
} from "react-icons/di";
import {
  SiRedis,
  SiFirebase,
 
} from "react-icons/si";


function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
       <Col xs={4} md={2} className="tech-icons" title="C language">
        <SiC />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="Java">
      <DiJava />
       </Col>
      <Col xs={4} md={2} className="tech-icons" title="HTML5">
      <SiHtml5 />
       </Col>
      <Col xs={4} md={2} className="tech-icons" title="CSS3">
      <SiCss3 />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="JavaScript">
        <DiJavascript1 />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="React.Js">
        <DiReact />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="SQL Database">
        <SiMysql  />
      </Col>
      
     
      

    </Row>
  );
}

export default Techstack;
