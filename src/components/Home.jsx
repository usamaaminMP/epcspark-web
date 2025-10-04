// components/Home.jsx

import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useScrollReveal } from "../hooks/useScrollReveal";
import HeroTriad from "./HeroTriad";

export default function Home() {
  const navigate = useNavigate();
  
  // Scroll reveal hooks
  const heroRef = useScrollReveal({ threshold: 0.1 });
  const descriptionRef = useScrollReveal({ delay: 400 });
  const buttonsRef = useScrollReveal({ delay: 600 });

  return (
    <section className="hero-section d-flex align-items-center scroll-reveal" ref={heroRef} id="home">
      {/* AIWave Decorative Orbs */}
      <div className="aurora-orb"></div>
      <div className="aurora-orb"></div>
      <div className="aurora-orb"></div>
      
      <div className="hero-bg" />
      <Container>
        <Row className="align-items-center justify-content-center text-center">
          <Col lg={10}>
            <HeroTriad />
            <p className="hero-description mb-4 fade-in scroll-reveal" ref={descriptionRef} style={{ marginTop: '0.25rem' }}>
              Comprehensive AI-Enhanced Platform for Domestic Energy Assessors. EPC
              Spark optimizes every aspect with intelligent tools for floor planning,
              documentation, and business operations.
            </p>
            <div className="scale-in scroll-reveal" ref={buttonsRef}>
              <Button 
                variant="success" 
                size="lg" 
                className="btn-aiwave-primary"
              >
                <i className="bi bi-download me-2 animate-float"></i>
                Download
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
      
      {/* Scroll indicator */}
      <div className="scroll-indicator" data-parallax="0.3">
        <div className="scroll-arrow animate-float">
          <i className="bi bi-chevron-down icon-aiwave"></i>
        </div>
      </div>
    </section>
  );
}
