import { apiBaseUrl } from '../api'

export function NewsSection() {
  return (
    <>
    <section id="news" className="band" style={{ background: "var(--bg2)" }}>
          <div className="wrap">
            <div className="nhead">
              <div>
                <p className="kick">AI news</p>
                <h2>What is happening in AI, in India and around the world.</h2>
              </div>
              <div className="ntabs" role="tablist" aria-label="Filter news">
                <button role="tab" aria-selected="true" data-f="all">All</button>
                <button role="tab" aria-selected="false" data-f="in">India</button>
                <button role="tab" aria-selected="false" data-f="world">World</button>
              </div>
            </div>
            <div className="ngrid" id="newsGrid" aria-live="polite">
              <p style={{ color: "var(--muted)" }}>Loading the latest AI news…</p>
            </div>
            <div className="nmore"><span id="newsNote">Headlines update automatically from public news sources. Each links to
                the original article.</span><button type="button" id="newsMore" hidden>Show more</button></div>
    
            <div className="nl" id="newsletter">
              <div>
                <h3>The AI Labs newsletter</h3>
                <p>A short monthly update: physical AI news from India and the world, what learners are building in our
                  labs, and upcoming programmes and events.</p>
              </div>
              <form id="nlForm" action={`${apiBaseUrl}/api/subscribe`} method="post" noValidate>
                <input type="text" name="name" placeholder="Your name" autoComplete="name" aria-label="Your name" />
                <input type="email" name="email" placeholder="Email address" autoComplete="email" required
                       aria-label="Email address" />
                <button type="submit">Subscribe</button>
                <span className="hp" aria-hidden="true"><input type="text" name="website" tabIndex={-1}
                         autoComplete="off" /></span>
                <input type="hidden" name="ts" defaultValue="" />
                <label className="ok"><input type="checkbox" name="consent" value="1" required />I agree to receive emails from AI
                  Labs. I can unsubscribe at any time, and my details will not be shared.</label>
                <p className="msg" id="nlMsg" role="status"></p>
              </form>
            </div>
          </div>
        </section>
    </>
  )
}
