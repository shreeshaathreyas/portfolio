import React from 'react';
import { useParams, Link } from 'react-router-dom';
import profileData from '../data/profile';

export default function ProjectDetail(){
  const { id } = useParams();
  const all = profileData.jobs.flatMap(j => j.projects.map(p => ({...p, company: j.company}))).concat(profileData.projects.map(p=>({...p, company: ''})));
  const project = all.find(p => (p.id === id) || (p.title && p.title.toLowerCase().includes(id)));
  if(!project) return (
    <div className="page">
      <h2>Project not found</h2>
      <Link to="/projects">Back to projects</Link>
    </div>
  );

  return (
    <div className="page project-detail">
      <header className="page-header">
        <h1 className="text-section-title">{project.title}</h1>
        {project.company && <p className="text-muted">{project.company}</p>}
      </header>

      <div className="card">
        {project.technologies && <p className="text-muted">Technologies: {project.technologies.join(' · ')}</p>}
        {project.bullets && (
          <div>
            <h3>Key contributions</h3>
            <ul>
              {project.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        )}
        {project.description && <p>{project.description}</p>}
        {project.link && <p><a href={project.link} target="_blank" rel="noreferrer">View repository</a></p>}
      </div>

      <div style={{marginTop:20}}><Link to="/projects">← Back to projects</Link></div>
    </div>
  );
}
