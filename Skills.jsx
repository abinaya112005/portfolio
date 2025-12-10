import reactlogo from './assets/React-icon.svg.png';
import htmllogo from './assets/htmlloo.png';
import csslogo from'./assets/css3.png';
import bootstraplogo from './assets/bootstrapimg.png';
import jslogo from './assets/javascript.png';
import rblogo from './assets/reactbootstrap.png';
import mysqllogo from './assets/mysql.png';
import mongologo from './assets/mongodb.png';
import javalogo from './assets/java.png';
import springlogo from './assets/springboot.png';

import { Container, Row, Col, Card } from "react-bootstrap";

const skillsData = [
  {
    title: "HTML",
    img:htmllogo
  },
  {
    title: "CSS",
    img: csslogo
  },
  {
    title: "Bootstrap",
    img: bootstraplogo
  },
  {
    title:"Javascript",
    img:jslogo
  },
  {
    title:"React Js",
    img:reactlogo
  },
  {
    title:"React Bootstrap",
    img:rblogo
  },
  {
    title:"MySql",
    img:mysqllogo
  },
  {
    title:"MongoDB",
    img:mongologo
  },
  {
    title:"Java",
    img:javalogo
  },
  {
    title:"Springboot",
    img:springlogo
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-5">
      <Container>
        <h1 className="text-center mb-4">Skills</h1>
        <Row>
          {skillsData.map((skills, i) => (
            <Col md={2} className="mb-4" key={i}>
              <Card>
                <Card.Img variant="top" src={skills.img} className='skillimg' />
                <Card.Body>
                  <Card.Title>{skills.title}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
