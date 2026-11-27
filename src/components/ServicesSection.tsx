export function ServicesSection() {
  return (
    <>
    <section id="services" className="band">
          <div className="wrap">
            <p className="kick">Our services</p>
            <h2>Everything around the lab, so it gets used.</h2>
            <div className="svc">
              <div><span className="ic" style={{ background: "#C66A2B" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                       stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="6" y="6" width="12" height="12" rx="2" />
                    <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
                  </svg></span>
                <div>
                  <h3>Lab setup and commissioning</h3>
                  <p>We plan the space with you, install and test the hardware, and hand over a lab that runs.</p>
                </div>
              </div>
              <div><span className="ic" style={{ background: "#D9A15A" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                       stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="7" r="3.2" />
                    <path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6" />
                  </svg></span>
                <div>
                  <h3>Faculty and trainer development</h3>
                  <p>We train your faculty or in-house trainers to teach the course and run the lab themselves, with our
                    team on call.</p>
                </div>
              </div>
              <div><span className="ic" style={{ background: "#4F6F3A" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                       stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" />
                    <path d="M4 21V5M9 7h6" />
                  </svg></span>
                <div>
                  <h3>Training and certification</h3>
                  <p>Five levels, each ending in a practical assessment of what the learner can build, deploy or maintain.
                  </p>
                  <div className="lv"><span>AI Foundations</span><span>AI Operations</span><span>Applied AI</span><span>AI
                      Development</span><span>AI Systems Integration</span></div>
                </div>
              </div>
              <div><span className="ic" style={{ background: "#1E2A4F" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                       stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="12" rx="2" />
                    <path d="M8 20h8M12 16v4M7 12l3-3 2 2 4-4" />
                  </svg></span>
                <div>
                  <h3>Industry projects and AI Data Services</h3>
                  <p>Companies bring real problems. Certified learners do paid data and model work, giving graduates a
                    pathway into AI roles.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
    </>
  )
}
