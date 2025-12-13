import { useState } from "react";
import { Container, Form } from "react-bootstrap";

export default function Contact() {
  const [required, setRequired] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function msgRequired(e) {
    e.preventDefault(); 

    // Basic validation
    if (!name || !email || !message) {
      setRequired("All fields are required!");
      return;
    }

    // Simple email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setRequired("Please enter a valid email address!");
      return;
    }

    setRequired(""); // clear any previous error

    // Open Gmail compose window
    const subject = encodeURIComponent(`Message from ${name}`);
    const body = encodeURIComponent(message + `\n\nFrom: ${name} <${email}>`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=your-email@gmail.com&su=${subject}&body=${body}`;

    window.open(gmailUrl, "_blank"); // open Gmail in a new tab
  }

  return (
    <section id="contact" className="py-5 bg-dark text-light">
      <Container>
        <h1 className="text-center mb-4">Contact Me</h1>

        <Form className="mx-auto" style={{ maxWidth: "500px" }}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control 
              type="text" 
              placeholder="Enter your name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Message</Form.Label>
            <Form.Control 
              as="textarea" 
              rows={3} 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </Form.Group>

          <a
            href="#"
            className="btn btn-dark w-100"
            onClick={msgRequired}
          >
            Send
          </a>

          <p style={{ color: "red", marginTop: "10px", textAlign: "center" }}>
            {required && required}
          </p>
        </Form>
      </Container>
    </section>
  );  
}
