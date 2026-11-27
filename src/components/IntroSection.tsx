export function IntroSection() {
  return (
    <>
    <section className="hero band">
      <div className="wrap hgrid">
        <div>
          <p className="kick">For education and industry</p>
          <h1>We set up skill development labs for physical AI.</h1>
          <p className="lead">For colleges and universities, polytechnics and ITIs, training institutes and companies. In an AI Labs lab, students and working professionals learn how physical AI systems work, study real use cases, and build new physical AI systems for new applications. We supply the lab, the course and the trainer development, and certify what every learner can build.</p>
          <div className="ctas"><a className="btn pri" href="#products">See our products</a><a className="btn" href="#contact">Talk to us</a></div>
          <div className="lsb" aria-label="What students do in the lab"><span><i style={{ background: "#C66A2B" }}></i>Learn</span><span><i style={{ background: "#D9A15A" }}></i>Study use cases</span><span><i style={{ background: "#4F6F3A" }}></i>Build new applications</span></div>
        </div>
        <figure className="bench" style={{ margin: "0" }}>
          <div style={{ position: "relative" }}>
            <div className="scene" data-scene="safety" data-at="1800" data-label="Animated demo: an edge AI camera checking safety gear"></div>
            <span className="live">On the edge device · live</span><span className="chip">Safety gear check</span>
          </div>
          <div className="kit"><span>IP camera</span><span>Network switch</span><span>Edge AI device</span><span>Interface</span></div>
        </figure>
      </div>
    </section>
    
    <div className="strip">
      <div className="wrap">
        <div><b>Lab hardware</b><small>Cameras, edge AI devices, networking</small></div>
        <div><b>Course and textbook</b><small>Building Physical AI Systems</small></div>
        <div><b>Trainer development</b><small>Your faculty or trainers learn to run the lab</small></div>
        <div><b>Certification</b><small>Practical assessment at every level</small></div>
      </div>
    </div>
    </>
  )
}
