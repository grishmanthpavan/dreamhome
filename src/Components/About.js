import React from "react";
import { Container, Row, Col, Card, Button, Image  } from "react-bootstrap";
import aboutImg from './assets/about.jpg'
import { Link } from "react-router-dom";

const About = () => {
  return (
   <div className="py-5 bg-light align-items-center">
        <h1 className="text-center mb-4 fw-bolder p-5 shadow text-primary">
            About Our DreamHome 
          </h1>
      <Container >
        <Card className="shadow-lg border-0 rounded-3 p-4">
          <p className="text-muted text-center mb-5">
            Welcome to <span className="fw-bold text-success">DreamHome</span>, 
            your trusted platform for finding and purchasing your perfect home. 
            We simplify the journey of buying a house by connecting you directly 
            with verified sellers and providing a secure booking process.
          </p>

          <Row className="align-items-center">
          {/* Image Section */}
          <Col md={6} className="mb-2 mb-0">
            <Image
              src={aboutImg}
              alt="About House Purchase"
              fluid
              rounded
              className="shadow"
            />
          </Col>



            <Col md={6}>
              <Card className="h-100  bg-opacity-10 bg-success border-0  rounded-3 p-4">
                <Card.Body>
                  <Card.Title className="fw-bolder ">
                    Why Choose Us?
                  </Card.Title>
                  <ul className="text-muted ps-3 fw-semibold">
                    <li>Verified property listings</li>
                    <li>Secure and easy booking process</li>
                    <li>Dedicated customer support</li>
                    <li>Transparent pricing</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <div className="text-center mt-5">
            <h2 className="fw-bold mb-3">Start Your Journey Today</h2>
            <p className="text-muted mb-4">
              Browse houses, book your favorite, and move into your dream home 
              with confidence.
            </p>
           <Link to={`/house`}>
            <Button variant="primary" size="lg">
              Explore Houses
            </Button>
           </Link>
          </div>
        </Card>
      
      </Container>
    </div>

  );
};

export default About;
