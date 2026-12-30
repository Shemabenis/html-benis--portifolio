import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';

const INFO_CARDS = [
  {
    icon: 'grad',
    title: 'Education',
    text: 'BSc Computer Science (in progress). Building strong foundations in programming, algorithms, and software design.',
  },
  {
    icon: 'target',
    title: 'Focus',
    text: 'Web development and problem-solving. Turning ideas into simple, usable interfaces.',
    delay: '.07s',
  },
  {
    icon: 'rocket',
    title: 'Mindset',
    text: 'Curious, consistent, and collaborative. Always learning and open to feedback.',
    delay: '.14s',
  },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div className="about-main">
          <Reveal className="section-head">
            <p className="kicker">01 — About me</p>
            <h2>A student who learns by <span className="grad-text">building.</span></h2>
          </Reveal>
          <div className="about-copy">
            <Reveal as="p">
              I'm Benis, a Computer Science student with a growing love for software development. I like taking a problem, breaking it into small pieces, and turning it into something people can <strong>actually use</strong>.
            </Reveal>
            <Reveal as="p" delay=".06s">
              Whether I'm practicing a new web technique, working through an algorithm, or polishing a project, I care about clear thinking, clean design, and code that is easy to understand.
            </Reveal>
            <Reveal as="p" delay=".12s">
              Right now, I'm focused on strengthening my web development skills, building a portfolio I'm proud of, and looking for opportunities to learn from real teams and real projects.
            </Reveal>
            <Reveal as="p" className="about-sign" delay=".18s">— Benis</Reveal>
          </div>
        </div>
        <div className="about-cards">
          <Reveal as="figure" className="about-photo" tilt="card">
            <img
              src={`${import.meta.env.BASE_URL}images/profile.jpg`}
              alt="Photo of UWIMANA SHEMA Benis"
              loading="lazy"
            />
          </Reveal>
          {INFO_CARDS.map((card) => (
            <Reveal
              as="article"
              key={card.title}
              className="info-card"
              delay={card.delay}
              tilt="card"
            >
              <span className="info-icon"><Icon name={card.icon} /></span>
              <div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
