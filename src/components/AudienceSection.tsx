export function AudienceSection() {
  return (
    <>
    <section className="band">
          <div className="wrap">
            <p className="kick">Who it is for</p>
            <h2>Built for education and industry.</h2>
            <div className="who">
              <div>
                <h3>Engineering colleges</h3>
                <p>An AI Lab-in-a-Box with faculty development and industry-linked projects.</p>
              </div>
              <div>
                <h3>Polytechnics and ITIs</h3>
                <p>Hands-on modules to install, operate and maintain AI systems in the field.</p>
              </div>
              <div>
                <h3>Training institutes</h3>
                <p>Add physical AI to existing technical programmes with the Mobile AI Lab.</p>
              </div>
              <div>
                <h3>Companies</h3>
                <p>An in-house lab or workshops to upskill engineering teams, plus applied projects and AI Data Services.
                </p>
              </div>
            </div>
            <p className="kick" style={{ margin: "40px 0 0" }}>India's technical education system, at a glance</p>
            <div className="stats" style={{ marginTop: "12px" }}>
              <div><b>14,682</b><small>Industrial Training Institutes</small></div>
              <div><b>3,708</b><small>Engineering institutions</small></div>
              <div><b>3,566</b><small>Polytechnics</small></div>
              <div><b>39.2 lakh</b><small>Engineering students</small></div>
            </div>
            <p className="src">Sources: Lok Sabha Unstarred Question No. 6, 1 December 2025 (ITIs); Ministry of Education, AISHE
              2020-21 (engineering institutions and students); AICTE 2024-25 via Careers360 (polytechnics).</p>
          </div>
        </section>
    </>
  )
}
