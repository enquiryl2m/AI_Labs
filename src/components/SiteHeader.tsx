export function SiteHeader() {
  return (
    <>
    <header>
        <div className="wrap bar">
          <a className="logo" href="#top" aria-label="AI Labs home"><svg width="38" height="33" viewBox="44 109 150 131"
                 aria-hidden="true">
              <defs>
                <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#C66A2B" />
                  <stop offset=".5" stopColor="#D9A15A" />
                  <stop offset="1" stopColor="#4F6F3A" />
                </linearGradient>
              </defs>
              <polygon points="48,236 59,236 92,123 128,123 128,113 84,113" fill="currentColor" style={{ color: "var(--ink)" }} />
              <polygon points="92,225 176,225 176,160 186,160 186,236 92,236" fill="currentColor"
                       style={{ color: "var(--ink)" }} />
              <rect x="168" y="113" width="22" height="22" fill="url(#lg)" />
            </svg><b>AI<br />LABS</b></a>
          <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav"
                  aria-label="Open navigation menu"><span></span><span></span><span></span></button>
          <nav id="main-nav" aria-label="Main"><a href="#why">Why AI Labs</a><a href="#physical-ai">Physical AI</a><a
               href="#products">Products</a><a href="#course">Course</a><a href="#services">Services</a><a
               href="#news">News</a><a href="#team">Team</a><a href="#contact">Contact</a></nav>
          <a className="btn pri" href="https://bookings.cloud.microsoft/book/AILabsIntroductorycall@ai-labs.technology/">Book a
            meeting</a>
        </div>
      </header>
    </>
  )
}
