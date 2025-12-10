import { Container, Row, Col } from "react-bootstrap";

export default function About() {
  return (
    <section id="about" className="py-5">
      <Container>
        <h1 className="text-center mb-4">About Me</h1>
        <div>

        <Row className="align-items-center">
          <Col md={4} className="text-center">
            <img 
              src="/src/assets/abin3.jpg" 
              alt="Profile" 
              className="aboutimg"
            />
          </Col>
          <Col md={8}>
            <h4>
             I am a motivated and passionate web developer, skilled in frontend (React, HTML, CSS, JavaScript) and backend (Java). As a fresher, I’m eager to learn and build modern, responsive web applications, and contribute to real‑world projects while improving my skills.
            </h4>
          </Col>
        </Row>
        </div>
      </Container>
    </section>
  );
}
