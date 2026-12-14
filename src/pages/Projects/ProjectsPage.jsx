import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowUpRight, Sparkles } from 'lucide-react';
import { PROJECTS_DATA, PROJECT_CATEGORIES } from '../../data/projects';
import { PROFILE_DATA } from '../../data/profile';
import MasterDetailSplit from '../../components/common/MasterDetailSplit';
import ProjectCard from '../../components/projects/ProjectCard';

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS_DATA[0]?.id || null);

  const availableCategories = useMemo(() => {
    const dataCategories = new Set(PROJECTS_DATA.map((p) => p.category));
    return PROJECT_CATEGORIES.filter(
      (cat) => cat === 'All Projects' || dataCategories.has(cat)
    );
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Projects') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const activeSelectedId = useMemo(() => {
    if (filteredProjects.some((p) => p.id === selectedProjectId)) {
      return selectedProjectId;
    }
    return filteredProjects[0]?.id || null;
  }, [filteredProjects, selectedProjectId]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    const nextList =
      category === 'All Projects'
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((p) => p.category === category);
    if (nextList.length > 0) {
      setSelectedProjectId(nextList[0].id);
    }
  };

  return (
    <div className="projects-section" aria-labelledby="projects-heading">
      <div className="projects-toolbar">
        <div className="projects-header-row">
          <div>
            <p className="projects-eyebrow">Welcome to my portfolio</p>
            <h2 id="projects-heading" className="projects-heading">
              Featured Data Science &amp; AI Projects
            </h2>
            <p className="projects-intro">
              Explore selected work in data science, machine learning, NLP, and edge computer
              vision by {PROFILE_DATA.fullName}.
            </p>
          </div>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter projects by category">
          {availableCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`filter-pill${isActive ? ' active' : ''}`}
                aria-pressed={isActive}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <MasterDetailSplit
        sectionTitle="Projects"
        items={filteredProjects}
        selectedId={activeSelectedId}
        onSelect={setSelectedProjectId}
        renderListItem={(project) => (
          <div>
            <div className="project-list-item-title">{project.name}</div>
            <div className="project-list-item-cat">{project.category}</div>
          </div>
        )}
        renderDetail={(project) => (
          <>
            <div className="project-detail-header">
              <div>
                <h3 className="project-detail-title">{project.name}</h3>
                <span style={{ fontSize: '0.82rem', color: 'var(--accent-primary)' }}>
                  {project.category}
                </span>
              </div>

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-action"
                >
                  <span>GitHub Repository</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              ) : (
                <span className="btn-secondary-action btn-disabled-action">
                  GitHub Link Pending
                </span>
              )}
            </div>

            <div className="split-detail-scroll">
              <div className="project-detail-meta">
                {project.technologies.map((tech) => (
                  <span key={tech} className="project-tech-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <h4 className="project-detail-subtitle">About / Overview</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                {project.detailedDescription}
              </p>

              {project.keyFeatures?.length > 0 && (
                <>
                  <h4 className="project-detail-subtitle">Key Capabilities</h4>
                  <ul className="project-detail-features">
                    {project.keyFeatures.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className="project-detail-footer">
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                <Sparkles size={14} style={{ display: 'inline', marginRight: '0.35rem', verticalAlign: '-2px' }} />
                Full technical case study available
              </span>

              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-action"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                )}

                <Link
                  to={`/projects/${project.id}`}
                  className="btn-primary-action"
                  style={{ flex: 'initial' }}
                >
                  <span>Explore Project</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </>
        )}
      />

      <div className="projects-grid" aria-label="Project cards grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
