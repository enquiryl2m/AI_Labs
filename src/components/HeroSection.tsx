import { Eyebrow } from './Brand'

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <Eyebrow>Applied edge AI education</Eyebrow>
        <h1>Building India’s edge AI workforce.</h1>
        <p>
          AI Labs designs and delivers applied edge AI education for academic institutions,
          training institutes and industry, from foundational literacy to systems-level
          engineering.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#programmes">Explore programmes</a>
          <a className="button button-outline" href="#contact">Partner with us</a>
        </div>
      </div>
      <div className="hero-art">
        <img
          className="hero-illustration"
          src="/assets/edge-ai-workbench.gif"
          alt="Edge AI hardware monitoring a rail system"
          fetchPriority="high"
        />
      </div>
    </section>
  )
}
