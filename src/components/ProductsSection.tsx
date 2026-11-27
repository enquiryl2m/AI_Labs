export function ProductsSection() {
  return (
    <>
    <section id="products" className="band">
          <div className="wrap">
            <p className="kick">Our products</p>
            <h2>Three ways to bring physical AI to your institution or company.</h2>
            <div className="cards">
              <article className="card">
                <div className="pic">
                  <div data-scene="axle" data-at="7600"></div>
                </div>
                <div className="txt">
                  <span className="tag">Permanent lab</span>
                  <h3>AI Lab-in-a-Box</h3>
                  <p style={{ color: "var(--body)" }}>A complete physical AI lab installed at your institution or workplace, ready
                    for learners to use all year.</p>
                  <ul>
                    <li>Hardware kit for every team: IP camera, network switch, edge AI device</li>
                    <li>Curriculum, textbook and online learner platform</li>
                    <li>Faculty and trainer development, with ongoing support</li>
                  </ul>
                  <a className="btn" href="#contact">Enquire</a>
                </div>
              </article>
              <article className="card">
                <div className="pic">
                  <div data-scene="crossing" data-at="1000"></div>
                </div>
                <div className="txt">
                  <span className="tag">Lab that comes to you</span>
                  <h3>Mobile AI Lab</h3>
                  <p style={{ color: "var(--body)" }}>A portable lab we bring to your institution or company, set up on site in a
                    day.</p>
                  <ul>
                    <li>Intensive hands-on modules of one to two weeks</li>
                    <li>Ideal for a pilot, a first batch or upskilling a team</li>
                    <li>Continued practice on our online platform</li>
                  </ul>
                  <a className="btn" href="#contact">Enquire</a>
                </div>
              </article>
              <article className="card">
                <div className="pic">
                  <div data-scene="track" data-at="1300"></div>
                </div>
                <div className="txt">
                  <span className="tag">Course</span>
                  <h3>Building Physical AI Systems</h3>
                  <p style={{ color: "var(--body)" }}>Our core course and textbook: learn the components, study a use case, and
                    build a physical AI system for a new application.</p>
                  <ul>
                    <li>Four stages: see, learn, deploy, ship</li>
                    <li>Every learner builds two working systems</li>
                    <li>Assessed like real equipment, not like homework</li>
                  </ul>
                  <a className="btn" href="#course">See the course</a>
                </div>
              </article>
            </div>
          </div>
        </section>
    </>
  )
}
