import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react';

function GitHubGlyph({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function ProjectCard({ project }) {
  const [imgError, setImgError] = useState(false);
  const { id, name, category, shortDescription, technologies, githubUrl, thumbnail } = project;

  return (
    <article className="project-card" aria-label={name}>
      <div
        className="project-card-thumb"
        style={{ background: thumbnail?.accentGradient || 'var(--bg-surface)' }}
      >
        {!imgError && thumbnail?.src && (
          <img
            src={thumbnail.src}
            alt={`${name} preview`}
            className="project-card-thumb-img"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
        <div className="project-card-thumb-overlay">
          <span className="project-category-badge">{category}</span>
          <span className="project-thumb-caption">
            <Layers size={14} style={{ display: 'inline', marginRight: '0.35rem', verticalAlign: '-2px' }} />
            {thumbnail?.badge || category}
          </span>
        </div>
      </div>

      <div className="project-card-body">
        <h3 className="project-card-title">{name}</h3>
        <p className="project-card-desc">{shortDescription}</p>

        <div className="project-tech-list" aria-label="Technologies used">
          {technologies.map((tech) => (
            <span key={tech} className="project-tech-tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card-actions">
          <Link
            to={`/projects/${id}`}
            className="btn-primary-action"
            aria-label={`Explore Project: ${name}`}
          >
            <span>Explore Project</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>

          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-action"
              aria-label={`${name} GitHub repository`}
            >
              <GitHubGlyph size={15} />
              <span>GitHub</span>
            </a>
          ) : (
            <span
              className="btn-secondary-action btn-disabled-action"
              title="Repository link not yet public"
              aria-label={`${name} GitHub repository pending`}
            >
              <FolderGit2 size={15} aria-hidden="true" />
              <span>Repo Pending</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
