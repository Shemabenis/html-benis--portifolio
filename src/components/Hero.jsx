import { Fragment } from 'react';
import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';

const codeLines = [
  <span className="c-c">// a little about me</span>,
  <Fragment>
    <span className="c-kw">const</span> <span className="c-key">benis</span> <span className="c-p">= {'{'}</span>
  </Fragment>,
  <Fragment>
    {'  '}<span className="c-key">name</span><span className="c-p">:</span> <span className="c-str">"UWIMANA SHEMA Benis"</span><span className="c-p">,</span>
  </Fragment>,
  <Fragment>
    {'  '}<span className="c-key">role</span><span className="c-p">:</span> <span className="c-str">"Computer Science Student"</span><span className="c-p">,</span>
  </Fragment>,
  <Fragment>
    {'  '}<span className="c-key">focus</span><span className="c-p">:</span> <span className="c-p">[</span><span className="c-str">"Web Development"</span><span className="c-p">,</span> <span className="c-str">"Problem Solving"</span><span className="c-p">],</span>
  </Fragment>,
  <Fragment>
    {'  '}<span className="c-key">currently</span><span className="c-p">:</span> <span className="c-str">"Learning by building"</span><span className="c-p">,</span>
  </Fragment>,
  <Fragment>
    {'  '}<span className="c-key">openTo</span><span className="c-p">:</span> <span className="c-p">[</span><span className="c-str">"Internships"</span><span className="c-p">,</span> <span className="c-str">"Collaboration"</span><span className="c-p">]</span>
  </Fragment>,
  <span className="c-p">{'};'}</span>,
  '',
  <Fragment>
    <span className="c-kw">while</span> <span className="c-p">(</span><span className="c-key">benis</span><span className="c-p">.</span><span className="c-key">isLearning</span><span className="c-p">)</span> <span className="c-p">{'{'}</span>
  </Fragment>,
  <Fragment>
    {'  '}<span className="c-key">benis</span><span className="c-p">.</span><span className="c-fn">build</span><span className="c-p">();</span>
  </Fragment>,
  <Fragment>
    {'  '}<span className="c-key">benis</span><span className="c-p">.</span><span className="c-fn">grow</span><span className="c-p">();</span>
  </Fragment>,
  <span className="c-p">{'}'}</span>,
];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow hero-glow-a" aria-hidden="true" />
      <div className="hero-glow hero-glow-b" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content">
          <Reveal as="p" className="eyebrow">
            <span className="status-dot" aria-hidden="true" />Computer Science Student
          </Reveal>
          <Reveal as="h1" delay=".06s">
            Turning curiosity into <span className="grad-text">clean, useful code.</span>
          </Reveal>
          <Reveal as="p" className="hero-lead" delay=".12s">
            I'm <strong>UWIMANA SHEMA Benis</strong> — a Computer Science student who enjoys turning ideas into simple, thoughtful digital experiences. I'm growing my skills in web development, problem-solving, and software design.
          </Reveal>
          <Reveal className="hero-actions" delay=".18s">
            <a className="btn btn-primary" href="#projects">View my projects <Icon name="arrow-right" /></a>
            <a className="btn btn-ghost" href="#contact">Get in touch</a>
          </Reveal>
          <Reveal className="hero-meta" delay=".24s">
            <div><span>Focus</span><strong>Web development</strong></div>
            <div><span>Currently</span><strong>Learning by building</strong></div>
            <div><span>Open to</span><strong>Internships &amp; collaboration</strong></div>
          </Reveal>
        </div>

        <Reveal className="hero-visual" delay=".16s" tilt="hero">
          <div className="code-window" aria-hidden="true">
            <div className="window-bar">
              <span className="window-dots"><span /><span /><span /></span>
              <span className="window-file">benis.js</span>
            </div>
            <pre className="code-body"><code>{codeLines.map((line, index) => (
              <Fragment key={index}>{index > 0 ? '\n' : null}{line}</Fragment>
            ))}</code></pre>
          </div>
          <div className="float-chip chip-1" aria-hidden="true">
            <span className="chip-icon"><Icon name="code" /></span>
            <span><strong>Clean code</strong><small>Readable &amp; simple</small></span>
          </div>
          <div className="float-chip chip-2" aria-hidden="true">
            <span className="chip-icon blue"><Icon name="rocket" /></span>
            <span><strong>Always learning</strong><small>One project at a time</small></span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
