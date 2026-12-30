import Reveal from './Reveal.jsx';

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal className="section-head">
          <p className="kicker">03 — Projects</p>
          <h2>Things I'm <span className="grad-text">building.</span></h2>
          <p className="section-note">Each project is a chance to learn something new. Here is what I have been working on.</p>
        </Reveal>
        <div className="projects-grid single">
          <Reveal as="article" className="project-card" tilt="project">
            <div className="project-visual has-image">
              <img
                className="project-image"
                src={`${import.meta.env.BASE_URL}images/project-rwanda-booking.jpg`}
                alt="Screenshot of the RwandaBooking homepage"
                loading="lazy"
              />
            </div>
            <div className="project-body">
              <div className="project-top"><span className="project-type">Web app</span><span className="project-status complete">Completed</span></div>
              <h3>RwandaBooking</h3>
              <p>A travel booking website for Rwanda. Visitors can search stays, flights, car rentals, and attractions. It includes sign-in, host and traveler dashboards, and an English/Kinyarwanda language switch.</p>
              <ul className="tags"><li>HTML</li><li>CSS</li><li>JavaScript</li><li>Supabase</li></ul>
              <p className="project-more"><a className="text-link" href="https://shemabenis.github.io/rwanda-booking/" target="_blank" rel="noopener noreferrer">Visit live site ↗</a></p>
            </div>
          </Reveal>
        </div>
        <Reveal as="p" className="projects-foot">
          Want to see more? Visit my <a className="text-link" href="https://github.com/Shemabenis" target="_blank" rel="noopener noreferrer">GitHub</a> or get in touch for details about these projects.
        </Reveal>
      </div>
    </section>
  );
}
