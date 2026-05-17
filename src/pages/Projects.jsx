import React from 'react';
import { Link } from 'react-router-dom';
import profileData from '../data/profile';

export default function Projects() {
  const jobProjects = profileData.jobs.flatMap(job => job.projects.map(p => ({ ...p, company: job.company })));
  const gitProjects = (profileData.projects || []).map(p => ({ ...p, company: p.company || '' }));
  const allProjects = [...jobProjects, ...gitProjects];

  return (
    <div className="page page-projects">
      <header className="page-header">
        <h1 className="text-section-title">Projects</h1>
        <p className="text-muted">Featured projects and Git repositories. Click any card to learn more.</p>
      </header>

      <div className="grid-auto-fit">
        {allProjects.map(project => (
          <Link key={project.id || project.title} to={`/projects/${project.id || project.title}`} className="card project-card">
            <div>
              <div className="project-card-title">{project.title}</div>
              <p className="text-muted">{project.technologies ? project.technologies.join(' · ') : project.description}</p>
            </div>
            <div className="project-card-actions">
              {project.link && (
                <button
                  className="project-repo"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    window.open(project.link, '_blank', 'noopener,noreferrer');
                  }}
                >
                  Repo
                </button>
              )}
              <span className="project-link">Learn more →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
