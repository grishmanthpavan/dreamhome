import React from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import SendEnquiry from "./SendEnquiry";


const Contact = () => {
  return (
    <Container className="my-5">
      <Row>
        {/* Contact Form */}
        <Col md={6}>
          <h2 className="fw-bold mb-4">Contact Us</h2>
       <SendEnquiry />
        </Col>

        {/* Store Information */}
        <Col md={6} className="mt-5 mt-md-0">
          <Card className="shadow-sm p-4">
            <h4 className="fw-bold mb-3">Our Office</h4>
            <p>
              <strong>Address:</strong> 123 Hyderabad, Telangana, India
            </p>
            <p>
              <strong>Phone:</strong> +91 98765 43210
            </p>
            <p>
              <strong>Email:</strong> support@dreamhome.com
            </p>
            <p>
              We’re here to help you with any questions related to houses,
              bookings, or house advice!
            </p>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact;
