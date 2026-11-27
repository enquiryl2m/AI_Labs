import { projects } from '../data/content'
import { Eyebrow } from './Brand'

export function DeliverySection() {
  return (
    <section className="delivery-band" id="delivery">
      <div className="section">
        <Eyebrow>Delivery models</Eyebrow>
        <h2>On campus, or on the move.</h2>
        <div className="delivery-grid">
          <article className="delivery-card">
            <img
              src="/assets/ai-classroom.gif"
              alt="Students learning about AI in a hands-on classroom"
              loading="lazy"
            />
            <div>
              <h3>AI Lab-in-a-Box</h3>
              <p>
                A permanent on-campus laboratory comprising edge AI hardware, a full
                curriculum, faculty development and industry-linked projects.
              </p>
            </div>
          </article>
          <article className="delivery-card">
            <img
              src="/assets/mobile-ai-lab.gif"
              alt="Portable AI lab equipment travelling between locations"
              loading="lazy"
            />
            <div>
              <h3>Mobile AI Lab</h3>
              <p>
                A portable laboratory that travels to institutions. It is operational within
                a day and supports intensive on-site two-week modules, with continued practice
                through our online platform.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export function ProjectsSection() {
  return (
    <section className="section project-section">
      <div>
        <Eyebrow>Applied projects</Eyebrow>
        <h2>Modelled on real operational needs.</h2>
      </div>
      <ul className="project-list">
        {projects.map((project) => <li key={project}>{project}</li>)}
      </ul>
    </section>
  )
}

export function ServicesSection() {
  return (
    <section className="section services-card">
      <div>
        <Eyebrow>From training to employment</Eyebrow>
        <h2>AI Labs Data Services</h2>
      </div>
      <p>
        Through AI Labs Data Services, certified learners undertake paid data and model
        development work for industry partners. This gives graduates a direct pathway into
        applied AI roles, and gives partners access to a pre-qualified talent pipeline.
      </p>
    </section>
  )
}
