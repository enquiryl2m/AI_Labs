export function CourseSection() {
  return (
    <>
    <section id="course" className="band" style={{ background: "var(--bg2)" }}>
          <div className="wrap">
            <p className="kick">Inside the course</p>
            <h2>Building Physical AI Systems: learn by building one.</h2>
            <p className="lead">Learners take one real use case from an empty bench to a self-contained device that watches a
              camera, makes a decision and shows the result on screen. Each stage adds one layer and ends with a lab whose
              output the next stage needs.</p>
            <div className="stages">
              <div className="stg">
                <div className="hd" style={{ background: "#C66A2B" }}><small>STAGE 1</small><b>See</b></div>
                <ul>
                  <li>Introduction to physical AI</li>
                  <li>Choosing the camera, lens and exposure by experiment</li>
                  <li>Software to control the camera and capture images</li>
                </ul>
                <div className="out"><em>Learners finish with</em><span>A justified camera setup and a dataset of real
                    images</span></div>
              </div>
              <div className="stg">
                <div className="hd" style={{ background: "#B8823F" }}><small>STAGE 2</small><b>Learn</b></div>
                <ul>
                  <li>Labelling data to build a training set</li>
                  <li>Training an object detection model</li>
                  <li>Building software with an AI coding assistant</li>
                </ul>
                <div className="out"><em>Learners finish with</em><span>A labelled dataset and a trained model with measured
                    accuracy</span></div>
              </div>
              <div className="stg">
                <div className="hd" style={{ background: "#4F6F3A" }}><small>STAGE 3</small><b>Deploy</b></div>
                <ul>
                  <li>Edge devices and machine learning accelerators</li>
                  <li>Connecting to and working with the edge AI device</li>
                  <li>Optimising and deploying the model on the device</li>
                </ul>
                <div className="out"><em>Learners finish with</em><span>Their model running on the device against a live
                    camera</span></div>
              </div>
              <div className="stg">
                <div className="hd" style={{ background: "#1E2A4F" }}><small>STAGE 4</small><b>Ship</b></div>
                <ul>
                  <li>Writing requirements and building the user interface</li>
                  <li>Making the system start and run on its own</li>
                  <li>Acceptance test and handover</li>
                </ul>
                <div className="out"><em>Learners finish with</em><span>A working device that runs with the laptop
                    unplugged</span></div>
              </div>
            </div>
            <div className="cap">
              <div className="c1">
                <h3 style={{ color: "#FAF8F3" }}>Capstone: a physical AI system for a new application</h3>
                <p>Learners then repeat the whole method on an application of their own choosing: problem statement, optics,
                  data, training, deployment, interface and standalone operation. They present it as a live demonstration
                  and answer questions, the way an engineer hands over real equipment.</p>
              </div>
              <div className="c2">
                <h3>Who it is for</h3>
                <p>Engineering students, new engineers and working professionals who can write basic Python. No prior
                  experience with cameras, deep learning or embedded devices is needed.</p>
                <div className="kitl"><span>IP camera</span><span>Network switch</span><span>Laptop</span><span>Edge AI device
                    with an ML accelerator</span><span>AI coding assistant</span></div>
              </div>
            </div>
    
            <div className="lvls">
              <p className="kick">Certification</p>
              <h2 style={{ fontSize: "clamp(24px,2.8vw,32px)" }}>One path, five levels, one assessment framework.</h2>
              <div className="ladder">
                <div className="rung" style={{ "--c": "#A9BC8C" }}><span className="n">Level 1</span>
                  <h3>AI Foundations</h3>
                  <p className="au">Post-secondary students</p>
                  <p>Core AI concepts, data annotation and model behaviour. Delivered online.</p>
                </div>
                <div className="rung" style={{ "--c": "#4F6F3A" }}><span className="n">Level 2</span>
                  <h3>AI Operations</h3>
                  <p className="au">ITI trainees</p>
                  <p>Installing, operating and maintaining edge AI devices in the field.</p>
                </div>
                <div className="rung" style={{ "--c": "#D9A15A" }}><span className="n">Level 3</span>
                  <h3>Applied AI</h3>
                  <p className="au">Technical training institutes</p>
                  <p>Deploying and evaluating AI-based inspection and monitoring systems.</p>
                </div>
                <div className="rung" style={{ "--c": "#C66A2B" }}><span className="n">Level 4</span>
                  <h3>AI Development</h3>
                  <p className="au">Engineering colleges</p>
                  <p>Training, optimising and deploying models on edge hardware, completed through a capstone.</p>
                </div>
                <div className="rung" style={{ "--c": "#1E2A4F" }}><span className="n">Level 5</span>
                  <h3>AI Systems Integration</h3>
                  <p className="au">Specialist engineers</p>
                  <p>Integrating edge AI with industrial control, communication and signalling systems.</p>
                </div>
              </div>
            </div>
    
            <div className="apart">
              <div><b>Hands-on from the first module</b>
                <p>Learners work on real edge AI hardware at every level that involves building.</p>
              </div>
              <div><b>Grounded in real operations</b>
                <p>Projects are built around real operational problems, using anonymised data from industry partners.</p>
              </div>
              <div><b>Designed with each institution</b>
                <p>Content, duration and delivery are shaped around your learners and existing programmes.</p>
              </div>
              <div><b>Certified through practice</b>
                <p>Every level ends with a practical assessment of what the learner can build, deploy or maintain.</p>
              </div>
            </div>
          </div>
        </section>
    </>
  )
}
