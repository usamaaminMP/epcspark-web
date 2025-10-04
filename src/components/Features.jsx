// components/Features.jsx

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useTheme } from "../context/ThemeContext";
import "./features.css";

export default function Features() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  const features = [
    {
      icon: "bi bi-graph-up-arrow",
      title: "AI-Driven Heat Loss Prediction & Grant Eligibility Guidance",
      shortTitle: "AI Heat Loss Prediction",
      description: "Advanced AI algorithms for accurate predictions and recommendations.",
      bullets: [
        "AI Heat Loss Analysis",
        "Grant Eligibility Guidance", 
        "Improvement Recommendations",
        "Energy Efficiency Scoring"
      ]
    },
    {
      icon: "bi bi-robot",
      title: "EPC AI Chatbot Assistant",
      shortTitle: "EPC AI Chatbot",
      description: "Get instant help and guidance throughout your assessment process.",
      bullets: [
        "24/7 AI Assistance",
        "Regulation Guidance",
        "Calculation Support",
        "Best Practice Tips"
      ]
    },
    {
      icon: "bi bi-file-earmark-text",
      title: "Next Generation EPCs, Powered by EPC AI",
      shortTitle: "AI-Powered EPCs",
      description: "Generate professional EPC reports with cutting-edge AI technology.",
      bullets: [
        "AI-Powered Report Generation",
        "Compliance Checking",
        "Professional Templates",
        "Instant PDF Export"
      ]
    },
    {
      icon: "bi bi-kanban",
      title: "Business Dashboard",
      shortTitle: "Business Dashboard",
      description: "Manage your entire assessment business in one place.",
      bullets: [
        "Bookings & Scheduling",
        "To-Do Reminders & Task Management",
        "Invoicing & Payment Tracking",
        "Client & Property List Management",
        "Integrated Client Contact Info & Notes"
      ]
    },
    {
      icon: "bi bi-pencil-square",
      title: "Drawing Tool",
      shortTitle: "Drawing Tool",
      description: "Create accurate floor plans with our intuitive drawing tools.",
      bullets: [
        "Intuitive Drawing Interface",
        "Accurate Measurements",
        "Professional Floor Plans",
        "Easy-to-Use Tools"
      ]
    },
    {
      icon: "bi bi-clipboard-data",
      title: "EPC Site Notes Module",
      shortTitle: "Site Notes Module",
      description: "Streamlined site assessment and documentation process.",
      bullets: [
        "Comprehensive Data Capture",
        "Photo Documentation",
        "Voice-to-Text Notes",
        "Site Assessment Tools"
      ]
    }
  ];

  const whyChooseFeatures = [
    {
      icon: "bi bi-clock",
      title: "Minimize administrative time and eliminate duplicate data entry"
    },
    {
      icon: "bi bi-shield-check",
      title: "Maintain compliance with evolving regulations"
    },
    {
      icon: "bi bi-lightbulb",
      title: "Enable your clients with grant eligibility insights"
    },
    {
      icon: "bi bi-award",
      title: "Enhance the quality and precision of your EPCs"
    },
    {
      icon: "bi bi-graph-up",
      title: "Provide higher-value recommendations with confidence"
    }
  ];

  return (
    <section className="features-section py-5" id="features">
      <Container>
        {/* Section Header */}
        <div className="text-center mb-5">
          <div className="features-badge mb-3">
            <span className="badge bg-primary px-3 py-2 rounded-pill fs-5">FEATURES</span>
          </div>
          <h2 className={`display-4 fw-bold ${isDark ? 'text-white' : 'text-dark'} mb-3`}>
            Powerful Tools for EPC Professionals
          </h2>
          <p className={`fs-5 ${isDark ? 'text-white-50' : 'text-muted'}`}>
            Everything you need to streamline your energy assessment workflow
          </p>
        </div>

        {/* Features Grid */}
        <Row className="g-4 mb-5">
          {features.map((feature, index) => (
            <Col lg={4} md={6} key={index}>
              <div className={`feature-card ${isDark ? 'feature-card-dark' : 'feature-card-light'} h-100`}>
                {/* Icon Above Card */}
                <div className="feature-icon-above mb-3">
                  <div className={`feature-icon ${isDark ? 'feature-icon-dark' : 'feature-icon-light'}`}>
                    <i className={`${feature.icon} fs-1`}></i>
                  </div>
                </div>

                {/* Title Inside Card */}
                <h3 className={`feature-title ${isDark ? 'text-white' : 'text-dark'} mb-3 text-center`}>
                  {feature.shortTitle}
                </h3>

                {/* Description */}
                <p className={`feature-description ${isDark ? 'text-white-50' : 'text-muted'} mb-4 text-center`}>
                  {feature.description}
                </p>

                {/* Bullet Points */}
                <ul className="feature-bullets list-unstyled">
                  {feature.bullets.map((bullet, bulletIndex) => (
                    <li key={bulletIndex} className="feature-bullet-item mb-2">
                      <i className="bi bi-check-circle-fill text-primary me-2"></i>
                      <span className={`${isDark ? 'text-white' : 'text-dark'}`}>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Col>
          ))}
        </Row>

        {/* Why Choose EPC Spark Section */}
        <div className="why-choose-section mt-5 pt-5">
          <div className="text-center mb-5">
            <h2 className={`display-4 fw-bold ${isDark ? 'text-white' : 'text-dark'} mb-3`}>
              Why Choose EPC Spark?
            </h2>
            <p className={`fs-5 ${isDark ? 'text-white-50' : 'text-muted'}`}>
              Discover the advantages that set us apart from traditional EPC solutions
            </p>
          </div>

          <Row className="g-4">
            {whyChooseFeatures.map((feature, index) => (
              <Col lg={4} md={6} key={index}>
                <div className={`why-choose-card ${isDark ? 'why-choose-card-dark' : 'why-choose-card-light'} h-100`}>
                  <div className="why-choose-icon-wrapper mb-3">
                    <div className={`why-choose-icon ${isDark ? 'why-choose-icon-dark' : 'why-choose-icon-light'}`}>
                      <i className={`${feature.icon} fs-2`}></i>
                    </div>
                  </div>
                  <p className={`why-choose-text ${isDark ? 'text-white' : 'text-dark'} mb-0 text-center`}>
                    {feature.title}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </Container>
    </section>
  );
}