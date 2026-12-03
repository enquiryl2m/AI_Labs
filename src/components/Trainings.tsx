import React from "react";
// import "./App.css";

/* ---------- Types ---------- */

// interface NavItem {
//   label: string;
//   active?: boolean;
// }

interface DateCard {
  day: string;
  weekday: string;
  city: string;
  accent: "orange" | "green" | "orange2";
}

interface Topic {
  title: string;
  text: string;
  accent: "orange" | "green";
}

interface AgendaItem {
  time: string;
  title: string;
  detail?: string;
}

interface Speaker {
  name: string;
  role: string;
  bio: string;
  image: string;
}

interface Partner {
  label: string;
  name: string;
  text: string;
}

// interface LinkGroup {
//   title: string;
//   links: string[];
// }

/* ---------- Data ---------- */

// const navItems: NavItem[] = [
//   { label: "Why AI Labs" },
//   { label: "Physical AI" },
//   { label: "Products" },
//   { label: "Course" },
//   { label: "Trainings", active: true },
//   { label: "Services" },
//   { label: "News" },
//   { label: "Team" },
//   { label: "Contact" },
// ];

const cityPills: string[] = [
  "Melbourne \u00b7 Thu 3 Dec",
  "Sydney \u00b7 Mon 7 Dec",
  "Perth \u00b7 Wed 9 Dec",
];

const dateCards: DateCard[] = [
  { day: "3", weekday: "Thursday \u00b7 December 2026", city: "Melbourne", accent: "orange" },
  { day: "7", weekday: "Monday \u00b7 December 2026", city: "Sydney", accent: "green" },
  { day: "9", weekday: "Wednesday \u00b7 December 2026", city: "Perth", accent: "orange2" },
];

const topics: Topic[] = [
  {
    title: "Foundations of AI",
    text: "AI, machine learning and deep learning: data, models, hardware, and where the computing happens.",
    accent: "orange",
  },
  {
    title: "Physical AI in action",
    text: "How a system senses, decides and acts in the real world, on an edge AI device.",
    accent: "orange",
  },
  {
    title: "The railway problem",
    text: "Safety problems physical AI solves, and the benefits for Australian railways.",
    accent: "green",
  },
  {
    title: "Inside MVIS, live",
    text: "A machine vision inspection system, then missing spring detection, open-door detection and axle counting, run live.",
    accent: "green",
  },
];

const agenda: AgendaItem[] = [
  { time: "08:30", title: "Welcome and introductions", detail: "Nikhil Chunduri \u00b7 moderated by Ananya Golla" },
  { time: "08:45", title: "Opening film", detail: "Introduced by Nikhil Chunduri, with the day\u2019s programme" },
  { time: "08:55", title: "Foundations of AI", detail: "Chapters 1 to 6 \u00b7 Chandana Narayan" },
  { time: "10:05", title: "Morning tea" },
  { time: "10:20", title: "Physical AI in action", detail: "Chapters 7 to 9 \u00b7 Yeshas H M, with a live demo" },
  { time: "11:10", title: "Problems physical AI solves in railways", detail: "Chapter 10 \u00b7 Sreenivas Rao Ganapa" },
  { time: "11:30", title: "Benefits to Australian railroads", detail: "Chapter 11 \u00b7 Akshaya Malaviya" },
  { time: "11:50", title: "Lunch" },
  { time: "12:20", title: "Inside MVIS", detail: "Chapters 12 to 14 \u00b7 Yeshas H M" },
  { time: "13:05", title: "Live demo: missing spring detection", detail: "Chapter 15 \u00b7 Nikhil Chunduri" },
  { time: "13:45", title: "Live demo: open door detection", detail: "Chapter 16 \u00b7 Nikhil Chunduri" },
  { time: "14:25", title: "Live demo: axle counting", detail: "Chapter 17 \u00b7 Nikhil Chunduri" },
  { time: "15:05", title: "Q&A, discussion and feedback", detail: "All speakers" },
  { time: "15:35", title: "Close", detail: "Conversations with the speakers" },
];

const speakers: Speaker[] = [
  {
    name: "Santhosh Ganapa",
    role: "Director, L2MRail",
    bio: "Author of the module \u201cAI for Beginners and Use of AI for Railway Safety\u201d: Foundations of AI.",
    image: "/assets/img/speakers/santhosh-ganapa.jpeg",
  },
  {
    name: "Chandana Narayan",
    role: "YCTO, L2MRail",
    bio: "Author of the module \u201cAI for Beginners and Use of AI for Railway Safety\u201d: Foundations of AI.",
    image: "/assets/img/speakers/Chandana.jpeg",
  },
  {
    name: "Yashas H M",
    role: "CTO, L2MRail",
    bio: "Author of Guiding Physical AI Systems, the course book behind the training. Physical AI and MVIS.",
    image: "/assets/img/speakers/yashas-h-m.jpeg",
  },
  {
    name: "Sreenivas Rao Ganapa",
    role: "Co-founder and MD, L2MRail",
    bio: "Former RSSB, signalling officer and Joint Director, RDSO. Railway safety.",
    image: "/assets/img/speakers/rao-sir.png",
  },
  {
    name: "Akshaya Malaviya",
    role: "Co-founder and MD, L2MRail Australia",
    bio: "30+ years of rail delivery in Australia and India. CPEng, FRSS. Australian rail.",
    image: "/assets/img/speakers/akshya-sir.jpeg",
  },
  {
    name: "Nikhil Chunduri",
    role: "Scientist II, L2M Rail",
    bio: "Welcome and introductions, and the live demos on the mobile lab, from capture to the edge device.",
    image: "/assets/img/speakers/Nikhil.jpeg",
  },
  {
    name: "Ananya Golla",
    role: "Executive Director, AI-Labs.technology",
    bio: "Moderator for the day.",
    image: "/assets/img/speakers/Ananya.png",
  },
];

const partners: Partner[] = [
  {
    label: "Managed by",
    name: "AI-Labs",
    text: "A unit of Raw Training and Placement Services Private Limited, Bengaluru.",
  },
  {
    label: "Technical partners",
    name: "L2M Rail Australia and L2M Rail",
    text: "The team behind MVIS, the machine vision inspection system in service on Indian Railways. l2mrail.com.au \u00b7 l2mrail.com",
  },
  {
    label: "Under the guidance of",
    name: "IISc faculty",
    text: "Indian Institute of Science, Bengaluru.",
  },
];

// const footerGroups: LinkGroup[] = [
//   {
//     title: "Quick links",
//     links: ["Why AI Labs", "Physical AI", "Products", "Course", "Trainings", "Services", "Contact"],
//   },
//   { title: "Follow us", links: ["LinkedIn", "Instagram", "Facebook"] },
// ];

/* ---------- Small components ---------- */

// const Logo: React.FC = () => (
//   <a className="logo" href="#top" aria-label="AI Labs home">
//     <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
//       <path d="M3 23L9 3H12L18 23" stroke="#1f2a5a" strokeWidth="1.6" strokeLinejoin="round" />
//       <path d="M6 15H15" stroke="#1f2a5a" strokeWidth="1.6" />
//       <path d="M20 3V23" stroke="#c9773b" strokeWidth="1.6" />
//     </svg>
//     <span className="logo-text">
//       <span>AI</span>
//       <span>LABS</span>
//     </span>
//   </a>
// );

const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="eyebrow">{children}</p>
);

/* ---------- Page ---------- */

const App: React.FC = () => {
  return (
    <div className="page" id="top">
      

      {/* Hero */}
      <section className="hero">
        {/* REPLACE IMAGE: Hero Banner (railway background) */}
        <img
          className="hero-bg"
          src="/assets/img/trainings-hero.jpeg"
          alt=""
        />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="hero-eyebrow">Trainings &middot; Australia &middot; December 2026</p>
          <h1>Training on Physical AI Systems for Railway Safety</h1>
          <p className="hero-lead">
            A one-day, in-person training on how physical AI systems sense, decide and act on the
            railway: from the foundations of AI to a working wagon inspection system, taken apart
            and run live.
          </p>
          <div className="pill-row">
            {cityPills.map((pill) => (
              <span className="pill" key={pill}>
                {pill}
              </span>
            ))}
          </div>
          <div className="hero-buttons">
            <a href="/assets/doc/booklet1.pdf" target="_blank" className="btn btn-orange">
              Participant booklet (PDF)
            </a>
            <a href="/assets/doc/brochure1.pdf" target="_blank" className="btn btn-ghost">
              Event brochure (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Dates */}
      <section className="section section-light">
        <div className="container">
          <Eyebrow>Dates</Eyebrow>
          <h2>Three cities, one programme.</h2>
          <div className="date-grid">
            {dateCards.map((card) => (
              <article className={`date-card accent-${card.accent}`} key={card.city}>
                <div className="date-day">{card.day}</div>
                <div className="date-weekday">{card.weekday}</div>
                <div className="date-city">{card.city}</div>
                <div className="date-time">08:30 to 15:35, local time.</div>
              </article>
            ))}
          </div>
          <p className="note">Venue details are shared with registered participants.</p>
        </div>
      </section>

      {/* Programme */}
      <section className="section section-beige">
        <div className="container programme">
          <div className="programme-left">
            <Eyebrow>Programme</Eyebrow>
            <h2>How the day runs.</h2>
            <p className="lead">
              Seventeen chapters, five speakers and five demonstrations on the mobile lab. No
              coding, mathematics or laptop is needed.
            </p>
            <div className="topic-list">
              {topics.map((topic) => (
                <div className={`topic topic-${topic.accent}`} key={topic.title}>
                  <h3>{topic.title}</h3>
                  <p>{topic.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="programme-right">
            <ul className="agenda">
              {agenda.map((item) => (
                <li className="agenda-row" key={item.time}>
                  <span className="agenda-time">{item.time}</span>
                  <div className="agenda-body">
                    <span className="agenda-title">{item.title}</span>
                    {item.detail && <span className="agenda-detail">{item.detail}</span>}
                  </div>
                </li>
              ))}
            </ul>
            <p className="note">Times are local to each city.</p>
          </div>
        </div>
      </section>

      {/* Speakers */}
      <section className="section section-light">
        <div className="container">
          <Eyebrow>Speakers</Eyebrow>
          <h2>Who takes you through the day.</h2>
          <div className="speaker-grid">
            {speakers.map((s) => (
              <div className="speaker" key={s.name}>
                {/* REPLACE IMAGE: Speaker avatar - {s.name} */}
                <img className="avatar" src={s.image} alt={s.name} />
                <div className="speaker-text">
                  <h3>{s.name}</h3>
                  <p className="speaker-role">{s.role}</p>
                  <p className="speaker-bio">{s.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section className="section section-beige">
        <div className="container">
          <Eyebrow>Downloads</Eyebrow>
          <h2>Event brochure and participant booklet.</h2>

          <div className="download-grid">
            {/* Booklet card */}
            <article className="download-card booklet">
              <div className="download-main">
                {/* REPLACE IMAGE: Participant booklet cover */}
                <img
                  className="cover"
                  src="/assets/img/booklet.png"
                  alt="Participant booklet cover"
                />
                <div className="download-info">
                  <h3>Participant booklet</h3>
                  <p>
                    The full reference text for the day: every chapter explained in detail, with a
                    glossary and cited sources. A4, 37 pages.
                  </p>
                  <div className="download-buttons">
                    <a href="/assets/doc/booklet1.pdf" target="_blank" className="btn btn-navy btn-sm">
                      Open PDF
                    </a>
                    <a href="/assets/doc/booklet1.pdf" target="_blank" className="btn btn-outline btn-sm">
                      Download
                    </a>
                  </div>
                </div>
              </div>
              <div className="qr-box">
                {/* REPLACE IMAGE: QR code for booklet */}
                <img
                  className="qr"
                  src="/assets/img/qr.jpeg"
                  alt="QR code to open the booklet"
                />
                <p>
                  Scan to open the booklet on a phone.
                  <br />
                  <a href="#">ai-labs.technology/booklet1.pdf</a>
                </p>
              </div>
            </article>

            {/* Brochure card */}
            <article className="download-card brochure">
              <div className="download-main">
                {/* REPLACE IMAGE: Event brochure cover */}
                <img
                  className="cover cover-dark"
                  src="/assets/img/brochure.png"
                  alt="Event brochure cover"
                />
                <div className="download-info">
                  <h3>Event brochure</h3>
                  <p>
                    Two pages: what physical AI is, why it matters for railways, what the training
                    covers, the programme and the partners.
                  </p>
                  <div className="download-buttons">
                    <a href="/assets/doc/brochure1.pdf" target="_blank" className="btn btn-navy btn-sm">
                      Open PDF
                    </a>
                    <a href="/assets/doc/brochure1.pdf" target="_blank" className="btn btn-outline btn-sm">
                      Download
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="section section-light">
        <div className="container">
          <Eyebrow>Partners</Eyebrow>
          <h2>The team behind the training.</h2>
          <div className="partner-grid">
            {partners.map((p) => (
              <article className="partner-card" key={p.name}>
                <p className="partner-label">{p.label}</p>
                <h3>{p.name}</h3>
                <p className="partner-text">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Register CTA */}
      <section className="cta-wrap">
        <div className="container">
          <div className="cta">
            <div className="cta-text">
              <p className="cta-eyebrow">Register</p>
              <h2>Join us in Melbourne, Sydney or Perth.</h2>
              <p>
                Register through the LinkedIn event page. For group bookings or questions, email
                operations@ai-labs.technology.
              </p>
            </div>
            <a href="https://www.linkedin.com/company/ai-labs-technology/" className="btn btn-orange cta-btn" target="_blank" rel="noopener noreferrer">
              Register on LinkedIn
            </a>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default App;