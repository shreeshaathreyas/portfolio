import { Link } from 'react-router-dom';
import profileData from './data/profile';

export default function App() {
  return (
    <div className="page page-home">
      <section id="home" className="hero section">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Software Engineer · C++ · Networking</p>
            <h1 className="hero-title">Hello, I’m <span className="gradient-text">{profileData.name.split(' ')[0]}</span><br />I build industrial automation and real-time systems.</h1>
            <p className="hero-text">{profileData.summary}</p>
            <div className="hero-actions">
              <Link to="/projects" className="btn btn-primary">View projects</Link>
              <Link to="/#contact" className="btn btn-secondary">Contact me</Link>
            </div>
            <div className="hero-pill-grid">
              <span className="hero-pill">C++ Performance</span>
              <span className="hero-pill">Multithreading</span>
              <span className="hero-pill">Industrial Automation</span>
            </div>
          </div>
          <div className="hero-art">
            <img className="hero-image" src="/assets/hero-illustration.svg" alt="Abstract automation illustration" />
            <div className="hero-outline" />
            <div className="hero-ring" />
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="section-heading">
          <span className="section-overline">About</span>
          <h2 className="section-title">Focused on systems engineering, automation, and embedded software.</h2>
        </div>
        <div className="grid-auto-fit">
          <div className="card">
            <h3 className="card-title">What I do</h3>
            <p>{profileData.summary}</p>
          </div>
          <div className="card highlight-card">
            <h3 className="card-title">Core strengths</h3>
            <ul>
              <li>High-performance C++ development</li>
              <li>Multithreading and synchronization</li>
              <li>Real-time systems and embedded visualization</li>
              <li>Protocol engineering for SECS/GEM and TCP/IP</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="experience" className="section">
        <div className="section-heading">
          <span className="section-overline">Experience</span>
          <h2 className="section-title">My work history in embedded and industrial software.</h2>
        </div>
        <div className="grid-auto-fit">
          {profileData.jobs.map(job => (
            <div key={job.company} className="card experience-card">
              <div className="experience-header">
                <div>
                  <p className="eyebrow">{job.role}</p>
                  <h3 className="card-title">{job.company}</h3>
                </div>
                <div className="experience-meta">
                  <span>{job.period}</span>
                  <span>{job.location}</span>
                </div>
              </div>
              <p className="job-highlight">{job.highlight}</p>
              {job.projects.map(project => (
                <div key={project.title} className="project-block">
                  <h4>{project.title}</h4>
                  <div className="tech-list">{project.technologies.join(' · ')}</div>
                  <ul>
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="section-heading">
          <span className="section-overline">Contact</span>
          <h2 className="section-title">Let’s build something impactful together.</h2>
        </div>
        <div className="card contact-card">
          <div>
            <p className="text-muted">Reach out for product engineering, embedded systems, or industrial automation work.</p>
            <p className="contact-item"><strong>Email:</strong> <a href={`mailto:${profileData.email}`}>{profileData.email}</a></p>
            <p className="contact-item"><strong>LinkedIn:</strong> <a href={profileData.linkedin} target="_blank" rel="noreferrer">View profile</a></p>
            <p className="contact-item"><strong>GitHub:</strong> <a href={profileData.github} target="_blank" rel="noreferrer">View repositories</a></p>
          </div>
        </div>
      </section>
    </div>
  );
}
