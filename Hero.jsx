import { Container, Button } from "react-bootstrap";

export default function Hero() {
  return (
    <section id="hero" className="hero-section text-center text-light d-flex">
      <Container>
        <h1>Hi, I'm <span className="highlight">ABINAYA</span></h1>
        <p>Entry‑Level / Junior Full‑Stack Developer (Java + Web)</p>
        <Button className="buttonofhero" variant="dark" href="#skills">View My Skills</Button>
      </Container>
    </section>
  );
}
