import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { faqs } from "../../data/faqs.js";
import { useTheme } from "../../context/ThemeContext";
import "./faq-anim.css";

export default function FaqSectionBootstrap() {
  const [open, setOpen] = useState(null);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  return (
    <section aria-labelledby="faq-heading" className={`faq-section ${isDark ? 'faq-section-dark' : 'faq-section-light'}`}>
      <div className="container py-5">
        <div className="row g-4 align-items-start">
          {/* Left: Title */}
          <div className="col-12 col-lg-5">
            <h2 id="faq-heading" className={`display-5 fw-semibold ${isDark ? 'text-white' : 'text-dark'}`}>
              Frequently Asked <br className="d-none d-md-inline" /> Questions
            </h2>
          </div>

          {/* Right: Accordion */}
          <div className="col-12 col-lg-7">
            <div className="list-group list-group-flush bg-transparent">
              {faqs.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={i} className={`list-group-item px-0 border-0 border-bottom ${isDark ? 'border-secondary' : 'border-light'} bg-transparent`}>
                    <button
                      className={`w-100 d-flex align-items-center justify-content-between py-3 btn btn-link text-start text-decoration-none bg-transparent border-0 ${isDark ? 'text-white' : 'text-dark'}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      style={{ 
                        backgroundColor: 'transparent',
                        border: 'none',
                        outline: 'none'
                      }}
                    >
                      <span className={`fs-5 ${isDark ? 'text-white' : 'text-dark'}`}>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`ms-3 d-inline-flex align-items-center justify-content-center ${isDark ? 'text-white' : 'text-dark'}`}
                        style={{
                          width: 24,
                          height: 24,
                          transition: "transform .25s cubic-bezier(.22,1,.36,1)",
                          transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                          border: isDark ? "1px solid rgba(255,255,255,0.3)" : "1px solid rgba(0,0,0,0.3)",
                          borderRadius: "50%",
                          color: isDark ? "white" : "black",
                          fontSize: "16px",
                          fontWeight: "bold"
                        }}
                      >
                        {isOpen ? "×" : "+"}
                      </span>
                    </button>

                    <div 
                      id={`faq-panel-${i}`} 
                      className={`pb-3 ${isOpen ? 'faqFade-enter-active' : 'faqFade-exit'}`}
                      style={{
                        overflow: 'hidden',
                        transition: 'all .2s ease',
                        maxHeight: isOpen ? '200px' : '0px',
                        opacity: isOpen ? 1 : 0,
                        transform: isOpen ? 'translateY(0)' : 'translateY(6px)'
                      }}
                    >
                      <p className={`mb-0 ${isDark ? 'text-white-50' : 'text-muted'}`}>{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 