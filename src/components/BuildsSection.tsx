export function BuildsSection() {
  return (
    <>
    <section id="builds" className="band dark">
          <div className="wrap">
            <p className="kick">What learners build</p>
            <h2>Real systems that see, decide and act.</h2>
            <p className="lead">Each system runs on its own edge AI device, with a camera and a simple interface, the way it
              would in a factory, a station or a workshop.</p>
            <div className="tiles" id="tiles">
              <div className="tile">
                <div data-scene="axle" data-at="7600" data-label="Animated demo: Object counting"></div><span
                      className="chip">Object counting</span>
              </div>
              <div className="tile">
                <div data-scene="track" data-at="1300" data-label="Animated demo: Defect inspection"></div><span
                      className="chip">Defect inspection</span>
              </div>
              <div className="tile">
                <div data-scene="crossing" data-at="1000" data-label="Animated demo: Vehicle detection"></div><span
                      className="chip">Vehicle detection</span>
              </div>
              <div className="tile">
                <div data-scene="safety" data-at="1800" data-label="Animated demo: Safety gear check"></div><span
                      className="chip">Safety gear check</span>
              </div>
              <div className="tile">
                <div data-scene="relay" data-at="1800" data-label="Animated demo: Panel monitoring"></div><span
                      className="chip">Panel monitoring</span>
              </div>
              <div className="tile">
                <div data-scene="crowd" data-at="2400" data-label="Animated demo: Crowd safety"></div><span
                      className="chip">Crowd safety</span>
              </div>
            </div>
            <div className="leads">
              <h3>Today's lab project is the foundation of tomorrow's robot.</h3>
              <p>Teaching a machine to see, decide and act on its own hardware is the core skill of physical AI. The same
                foundations carry learners from a single camera on a lab bench to:</p>
              <div className="dom"><span>Robotics</span><span>Drones</span><span>Industrial automation</span><span>Smart
                  infrastructure</span><span>Mobility</span><span>Healthcare devices</span></div>
              <p style={{ marginTop: "12px" }}>And applications nobody has built yet.</p>
            </div>
          </div>
        </section>
    </>
  )
}
