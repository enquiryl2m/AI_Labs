export function PhysicalAiSection() {
  return (
    <>
    <section id="physical-ai" className="band" style={{ background: "var(--bg2)" }}>
          <div className="wrap">
            <p className="kick">What is physical AI</p>
            <h2>AI connected to hardware that senses the real world and acts in it.</h2>
            <p className="lead">Most AI lives in software: it takes text or images that already exist and returns more of the
              same. Physical AI is connected to cameras, sensors and machines. It senses a real event, interprets it with a
              trained model, and produces an action that matters to someone. That makes it harder: light changes, objects
              move, power and bandwidth are limited, and an answer that arrives two seconds late may be useless.</p>
            <div className="pa-grid">
              <div className="pa-box">
                <h3>Every physical AI system runs one loop</h3>
                <p className="sub">The time around the loop is the system's latency, and every stage has a budget.</p>
                <div className="loop">
                  <div className="nd" style={{ "--c": "#C66A2B", "--d": "0s" }}><b><i></i>Sense</b>
                    <p>A camera or sensor turns the real world into data.</p>
                  </div><span className="ar" aria-hidden="true">&rarr;</span>
                  <div className="nd" style={{ "--c": "#D9A15A", "--d": "1.5s" }}><b><i></i>Think</b>
                    <p>A trained model turns that data into a decision.</p>
                  </div><span className="ar" aria-hidden="true">&rarr;</span>
                  <div className="nd" style={{ "--c": "#4F6F3A", "--d": "3s" }}><b><i></i>Act</b>
                    <p>The decision becomes an alert, a record, a display or a signal to a machine.</p>
                  </div>
                </div>
                <p className="loopnote">The thinking happens <b>at the edge</b>, on a small computer beside the sensor, not in
                  the cloud:</p>
                <div className="edge3">
                  <div><b>Fast</b>Responds in milliseconds</div>
                  <div><b>Independent</b>Keeps working without a network</div>
                  <div><b>Efficient</b>Runs within tight power limits</div>
                </div>
              </div>
              <div className="pa-box">
                <h3>The four layers of a physical AI system</h3>
                <p className="sub">Students learn all four, because each depends on the one below it.</p>
                <div className="layers">
                  <div className="ly" style={{ background: "#1E2A4F" }}><b>Hardware</b><span>Sensors, optics, lighting, compute,
                      network and power</span></div>
                  <div className="ly" style={{ background: "#4F6F3A" }}><b>Software</b><span>Image capture, pipelines, storage and the
                      user interface</span></div>
                  <div className="ly" style={{ background: "#B8823F" }}><b>AI</b><span>Data, labels, models and optimisation for the
                      device</span></div>
                  <div className="ly" style={{ background: "#C66A2B" }}><b>Interaction</b><span>What the system perceives, what it
                      does, and how quickly</span></div>
                </div>
                <p className="lynote">No model can recover detail the lens did not capture, and no interface can fix a result
                  the model got wrong. That is why our course starts with hardware and data, not code.</p>
              </div>
            </div>
          </div>
        </section>
    </>
  )
}
