import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ExternalLink,
  BookOpen,
  Cpu,
  CheckCircle2,
  MonitorPlay,
  Layers,
} from 'lucide-react';
import { PROJECTS_DATA } from '../../data/projects';

function GitHubGlyph({ size = 16 }) {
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

export default function ProjectDetails() {
  const { projectId } = useParams();

  const currentIndex = PROJECTS_DATA.findIndex(
    (item) => item.id === projectId || item.slug === projectId
  );
  const project = currentIndex !== -1 ? PROJECTS_DATA[currentIndex] : null;

  if (!project) {
    return (
      <section className="case-section" aria-labelledby="project-not-found">
        <h2 id="project-not-found" className="case-section-title">
          Project Not Found
        </h2>
        <p className="case-body-text" style={{ marginBottom: '1.25rem' }}>
          The requested project case study does not exist or may have been moved.
        </p>
        <Link to="/projects" className="case-btn-primary">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </section>
    );
  }

  const prevProject = currentIndex > 0 ? PROJECTS_DATA[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS_DATA.length - 1 ? PROJECTS_DATA[currentIndex + 1] : null;

  const {
    name,
    category,
    shortDescription,
    detailedDescription,
    technologies,
    overview,
    technicalImplementation,
    keyFeatures,
    contributions,
    results,
    media,
    githubUrl,
    liveDemoUrl,
    thumbnail,
  } = project;

  return (
    <article className="case-study" aria-labelledby="case-study-title">
      {/* Top Bar: Back Link & Breadcrumbs */}
      <div className="case-topbar">
        <Link to="/projects" className="case-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <nav className="case-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/projects">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to="/projects">Projects</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{name}</span>
        </nav>
      </div>

      {/* 1. Project Header */}
      <header className="case-hero">
        <div className="case-hero-meta">
          <span className="case-category-pill">
            <Layers size={14} aria-hidden="true" />
            <span>{category}</span>
          </span>
        </div>

        <h1 id="case-study-title" className="case-title">
          {name}
        </h1>

        <p className="case-lead">{shortDescription}</p>

        <div className="project-tech-list" aria-label="Technologies used">
          {technologies.map((tech) => (
            <span key={tech} className="project-tech-tag">
              {tech}
            </span>
          ))}
        </div>

        {(githubUrl || liveDemoUrl) && (
          <div className="case-action-bar">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="case-btn-secondary"
              >
                <GitHubGlyph size={16} />
                <span>GitHub Repository</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}

            {liveDemoUrl && (
              <a
                href={liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="case-btn-primary"
              >
                <span>Live Demo</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </header>

      {/* 2. Project Overview */}
      <section className="case-section" aria-labelledby="overview-heading">
        <div className="case-section-header">
          <span className="case-section-icon" aria-hidden="true">
            <BookOpen size={18} />
          </span>
          <h2 id="overview-heading" className="case-section-title">
            Project Overview
          </h2>
        </div>

        <p className="case-body-text" style={{ marginBottom: '1.25rem' }}>
          {detailedDescription}
        </p>

        <div className="case-two-col">
          <div className="case-subblock">
            <h3 className="case-subblock-title">Problem Statement</h3>
            <p className="case-body-text">{overview?.problemStatement}</p>
          </div>

          <div className="case-subblock">
            <h3 className="case-subblock-title">Why This Project Was Developed</h3>
            <p className="case-body-text">{overview?.motivation}</p>
          </div>
        </div>

        {overview?.objectives?.length > 0 && (
          <div className="case-subblock" style={{ marginTop: '1.25rem' }}>
            <h3 className="case-subblock-title">Project Objectives</h3>
            <ul className="case-bullet-list">
              {overview.objectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 3. Technical Implementation */}
      <section className="case-section" aria-labelledby="tech-heading">
        <div className="case-section-header">
          <span className="case-section-icon" aria-hidden="true">
            <Cpu size={18} />
          </span>
          <h2 id="tech-heading" className="case-section-title">
            Technical Implementation
          </h2>
        </div>

        {technicalImplementation?.workflow && (
          <div className="case-workflow-banner">
            <strong style={{ color: 'var(--accent-primary)', display: 'block', marginBottom: '0.25rem' }}>
              Workflow &amp; Architecture
            </strong>
            <span>{technicalImplementation.workflow}</span>
          </div>
        )}

        <div className="case-two-col">
          <div className="case-subblock">
            <h3 className="case-subblock-title">Data Preparation</h3>
            <p className="case-body-text">{technicalImplementation?.dataPreparation}</p>
          </div>

          <div className="case-subblock">
            <h3 className="case-subblock-title">Algorithms &amp; Models</h3>
            <p className="case-body-text">{technicalImplementation?.modelsAndAlgorithms}</p>
          </div>
        </div>
      </section>

      {/* 4. Key Features, Contributions & Verified Results */}
      <section className="case-section" aria-labelledby="features-heading">
        <div className="case-section-header">
          <span className="case-section-icon" aria-hidden="true">
            <CheckCircle2 size={18} />
          </span>
          <h2 id="features-heading" className="case-section-title">
            Key Features &amp; Verified Outcomes
          </h2>
        </div>

        <div className="case-two-col">
          <div className="case-subblock">
            <h3 className="case-subblock-title">Key Capabilities</h3>
            <ul className="case-bullet-list">
              {keyFeatures?.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {contributions?.length > 0 && (
              <div className="case-subblock">
                <h3 className="case-subblock-title">Technical Contributions</h3>
                <ul className="case-bullet-list">
                  {contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {results?.length > 0 && (
              <div className="case-subblock">
                <h3 className="case-subblock-title">Verified Results</h3>
                <ul className="case-bullet-list">
                  {results.map((result) => (
                    <li key={result}>{result}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Visual Demonstration */}
      <section className="case-section" aria-labelledby="visual-heading">
        <div className="case-section-header">
          <span className="case-section-icon" aria-hidden="true">
            <MonitorPlay size={18} />
          </span>
          <h2 id="visual-heading" className="case-section-title">
            Visual Demonstration
          </h2>
        </div>

        {media && media.length > 0 ? (
          <div className="case-media-grid">
            {media.map((item, idx) => (
              <figure key={item.src || idx} className="case-media-card">
                {item.type === 'video' ? (
                  <video controls preload="metadata" src={item.src}>
                    Your browser does not support embedded video playback.
                  </video>
                ) : (
                  <img
                    src={item.src}
                    alt={item.caption || `${name} screenshot ${idx + 1}`}
                    loading="lazy"
                  />
                )}
                {item.caption && (
                  <figcaption className="case-media-caption">{item.caption}</figcaption>
                )}
              </figure>
            ))}
          </div>
        ) : (
          <div
            className="case-visual-fallback"
            style={{ background: thumbnail?.accentGradient || 'var(--bg-surface)' }}
          >
            <span className="project-category-badge">
              {thumbnail?.badge || category}
            </span>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Architecture &amp; Pipeline Walkthrough
            </h3>
            <p className="case-body-text" style={{ color: 'rgba(241, 245, 249, 0.88)' }}>
              {technicalImplementation?.workflow}
            </p>
          </div>
        )}
      </section>

      {/* Previous / Next Project Navigation */}
      {(prevProject || nextProject) && (
        <nav className="case-prev-next" aria-label="Adjacent projects navigation">
          {prevProject ? (
            <Link to={`/projects/${prevProject.id}`} className="case-nav-card">
              <span className="case-nav-dir">
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Previous Project</span>
              </span>
              <span className="case-nav-name">{prevProject.name}</span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link to={`/projects/${nextProject.id}`} className="case-nav-card next">
              <span className="case-nav-dir">
                <span>Next Project</span>
                <ArrowRight size={14} aria-hidden="true" />
              </span>
              <span className="case-nav-name">{nextProject.name}</span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      )}
    </article>
  );
}
