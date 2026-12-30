import Reveal from './Reveal.jsx';

const TIMELINE = [
  {
    label: 'Now',
    title: 'Computer Science student',
    text: 'Building strong foundations in programming, algorithms, data, and software design through my studies.',
  },
  {
    label: 'Ongoing',
    title: 'Learning by doing',
    text: 'Turning what I learn into small web projects and improving them one iteration at a time.',
    delay: '.08s',
  },
  {
    label: 'Next',
    title: 'Real-world experience',
    text: 'Looking for internships, open-source work, and team projects where I can contribute and grow.',
    delay: '.16s',
  },
];

export default function Journey() {
  return (
    <section className="section section-alt journey" id="journey">
      <div className="container journey-grid">
        <Reveal className="section-head">
          <p className="kicker">04 — Journey</p>
          <h2>Growing, one step <span className="grad-text">at a time.</span></h2>
          <p className="section-note">I don't have it all figured out yet, and that's part of the fun. Here is where I am and where I'm heading.</p>
        </Reveal>
        <ol className="timeline">
          {TIMELINE.map((item) => (
            <Reveal
              as="li"
              key={item.title}
              className="timeline-item"
              delay={item.delay}
            >
              <span className="timeline-label">{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
