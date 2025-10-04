// components/HowItWorks.jsx

import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import howItWorksImg from '../assets/images/img-how-it-works.png';

export default function HowItWorks() {
  const [currentImage, setCurrentImage] = useState(howItWorksImg);

  const steps = [
    {
      id: 1,
      text: "Download Application",
      image: howItWorksImg
    },
    {
      id: 2,
      text: "Register Your Account", 
      image: howItWorksImg
    },
    {
      id: 3,
      text: "Done, let's continue the work.",
      image: howItWorksImg
    }
  ];

  const handleStepHover = (image) => {
    setCurrentImage(image);
  };

  const handleStepLeave = () => {
    setCurrentImage(howItWorksImg);
  };

  return (
    <section className="howitworks-section py-5" id="how-it-works">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="text-center mb-4 mb-md-0">
            <img 
              src={currentImage} 
              alt="How It Works" 
              className="img-fluid howitworks-img" 
            />
          </Col>
          <Col md={6}>
            <span className="howitworks-label">How It Works?</span>
            <h2 className="howitworks-title">Few Easy Steps and Done</h2>
            <p className="howitworks-desc">
              Praesent pretium, dui varius posuere facilisis, justo massa gravida ante, vitae ornare velit ipsum rhoncus nibh. Vestibulum volutpat justo lectus.
            </p>
            <div className="howitworks-stepper">
              {steps.map((step, index) => (
                <React.Fragment key={step.id}>
                  <div 
                    className="howitworks-step"
                    onMouseEnter={() => handleStepHover(step.image)}
                    onMouseLeave={handleStepLeave}
                  >
                    <div className="howitworks-step-circle">{step.id}</div>
                    <div className="howitworks-step-text">{step.text}</div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="howitworks-step-line"></div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}