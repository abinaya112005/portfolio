import { Container, Form, Button } from "react-bootstrap";

export default function Contact() {
  return (
    <section id="contact" className="py-5 bg-dark text-dark">
      <Container>
        <h1 className="text-center mb-4">Contact Me</h1>

        <Form className="mx-auto" style={{ maxWidth: "500px" }}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control type="text" placeholder="Enter your name" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" placeholder="Enter your email" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Message</Form.Label>
            <Form.Control as="textarea" rows={3} />
          </Form.Group>

          <Button type="submit" variant="dark" className="w-100">
            Send
          </Button>
        </Form>
      </Container>
    </section>
  );
}
