import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';

const SKILLS = [
  {
    icon: 'code',
    num: '01',
    title: 'Web development',
    text: 'Building responsive, accessible pages from scratch and bringing ideas to life in the browser.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive design'],
  },
  {
    icon: 'terminal',
    num: '02',
    title: 'Programming',
    text: 'Writing clear code and breaking problems into smaller, manageable steps.',
    tags: ['Python', 'JavaScript', 'Logic building', 'Debugging'],
    delay: '.06s',
  },
  {
    icon: 'layers',
    num: '03',
    title: 'Computer science',
    text: 'Exploring the ideas behind good software and learning to think in clear steps.',
    tags: ['Data structures', 'Algorithms', 'OOP', 'SQL basics'],
    delay: '.12s',
  },
  {
    icon: 'briefcase',
    num: '04',
    title: 'Tools & workflow',
    text: 'Using the everyday tools that turn an idea into a working project.',
    tags: ['Git', 'GitHub', 'VS Code', 'Command line'],
    delay: '.18s',
  },
];

export default function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <Reveal className="section-head center">
          <p className="kicker">02 — Skills &amp; tools</p>
          <h2>What I'm learning <span className="grad-text">and using.</span></h2>
          <p className="section-note">A snapshot of the skills I'm developing through coursework and hands-on projects.</p>
        </Reveal>
        <div className="skills-grid">
          {SKILLS.map((skill) => (
            <Reveal
              as="article"
              key={skill.title}
              className="skill-card"
              delay={skill.delay}
              tilt="card"
            >
              <div className="skill-card-head">
                <span className="skill-icon"><Icon name={skill.icon} /></span>
                <span className="skill-num">{skill.num}</span>
              </div>
              <h3>{skill.title}</h3>
              <p>{skill.text}</p>
              <ul className="tags">
                {skill.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
