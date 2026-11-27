import { partners, principles, programmes } from '../data/content'
import { Eyebrow } from './Brand'

export function AboutSection() {
  return (
    <section className="section about-section" id="about">
      <div className="about-grid">
        <div>
          <Eyebrow>About AI Labs</Eyebrow>
          <h2>Industry-grade AI capability across India’s education and skilling ecosystem.</h2>
        </div>
        <div className="about-copy">
          <p>
            AI Labs partners with colleges, universities, training institutes and industry to
            establish hands-on AI laboratories, deliver structured training across five
            competency levels, and connect certified talent to applied industry work.
          </p>
          <p>
            Every programme concludes with a standardised practical assessment, so that each
            certification reflects demonstrated, practical capability.
          </p>
        </div>
      </div>
      <div className="stats" aria-label="AI Labs at a glance">
        <div><strong>14,600+</strong><span>Industrial training institutes</span></div>
        <div><strong>~3,700</strong><span>Engineering institutions</span></div>
        <div><strong>~3,500</strong><span>Polytechnics</span></div>
        <div><strong>~39 lakh</strong><span>Engineering students</span></div>
      </div>
    </section>
  )
}

export function InsightSection() {
  return (
    <section className="section insight-card">
      <div>
        <Eyebrow>The case for edge AI</Eyebrow>
        <h2>Intelligence where the work happens.</h2>
      </div>
      <div className="insight-copy">
        <p>
          As the cost of cloud computing rises, AI that runs directly on devices has become
          central to edge-led development and to the infrastructure that underpins India’s
          growth: transport, manufacturing, energy and public services.
        </p>
        <p>
          Demand for engineers who can design, deploy and maintain these systems is growing
          faster than the supply. India’s technical education system is large, but few
          programmes produce graduates ready to build AI. AI Labs exists to close that gap.
        </p>
      </div>
    </section>
  )
}

export function PrinciplesSection() {
  return (
    <section className="section" id="approach">
      <Eyebrow>What sets our programmes apart</Eyebrow>
      <h2>Practical by design, from the first module.</h2>
      <div className="principle-grid">
        {principles.map((principle) => (
          <article className={`principle-card accent-${principle.accent}`} key={principle.title}>
            <span className="card-rule" />
            <h3>{principle.title}</h3>
            <p>{principle.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function ProgrammesSection() {
  return (
    <section className="section" id="programmes">
      <Eyebrow>Programmes</Eyebrow>
      <h2>Five competency levels, one assessment framework.</h2>
      <p className="section-intro">
        Each programme is customised with the partner institution and concludes with a
        standardised practical assessment.
      </p>
      <div className="programme-grid">
        {programmes.map((programme) => (
          <article className={`programme-card accent-${programme.accent}`} key={programme.level}>
            <Eyebrow>{programme.level}</Eyebrow>
            <h3>{programme.title}</h3>
            <p className="programme-detail">{programme.detail}</p>
            <p>{programme.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function PartnersSection() {
  return (
    <section className="section" id="partners">
      <Eyebrow>Who we work with</Eyebrow>
      <h2>Partnerships across the talent pipeline.</h2>
      <div className="partner-grid">
        {partners.map((partner) => (
          <article className="partner-card" key={partner.title}>
            <h3>{partner.title}</h3>
            <p>{partner.text}</p>
            <a href={partner.href}>{partner.link} <span aria-hidden="true">→</span></a>
          </article>
        ))}
      </div>
    </section>
  )
}
