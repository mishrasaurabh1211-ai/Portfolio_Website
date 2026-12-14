import React from 'react';
import { Briefcase, GraduationCap, Calendar, ExternalLink } from 'lucide-react';
import { EXPERIENCE_DATA } from '../../data/experience';
import { EDUCATION_DATA } from '../../data/education';

export default function Experience() {
  return (
    <div className="experience-page-stack">
      {/* Experience Section */}
      <section className="timeline-block" aria-labelledby="experience-heading">
        <div className="timeline-block-header">
          <Briefcase size={20} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
          <h2 id="experience-heading" className="timeline-block-title">
            Experience
          </h2>
        </div>

        <div className="vertical-timeline" aria-label="Experience timeline">
          {EXPERIENCE_DATA.map((item) => (
            <article key={item.id} className="timeline-entry">
              <span className="timeline-node" aria-hidden="true" />

              <div className="timeline-top-row">
                <div>
                  <h3 className="timeline-role">{item.role}</h3>
                  <p className="timeline-org">{item.organization}</p>
                </div>

                <span className="timeline-date-badge">
                  <Calendar size={14} aria-hidden="true" />
                  <span>{item.period}</span>
                </span>
              </div>

              {item.researchArea && (
                <div className="timeline-research-area">
                  <strong style={{ color: 'var(--text-primary)' }}>Research Area: </strong>
                  <span>{item.researchArea}</span>
                </div>
              )}

              {item.responsibilities?.length > 0 && (
                <ul className="timeline-list" aria-label="Responsibilities and contributions">
                  {item.responsibilities.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}

              {item.technologies?.length > 0 && (
                <div className="project-tech-list" style={{ marginTop: '1rem', marginBottom: 0 }}>
                  {item.technologies.map((tech) => (
                    <span key={tech} className="project-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {item.certificateUrl && (
                <div style={{ marginTop: '1rem' }}>
                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="case-btn-secondary"
                  >
                    <span>View Internship Certificate</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Education Subsection */}
      <section className="timeline-block" aria-labelledby="education-heading">
        <div className="timeline-block-header">
          <GraduationCap size={20} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
          <h2 id="education-heading" className="timeline-block-title">
            Education
          </h2>
        </div>

        <div className="vertical-timeline" aria-label="Education timeline">
          {EDUCATION_DATA.map((edu) => (
            <article key={edu.id} className="timeline-entry">
              <span className="timeline-node" aria-hidden="true" />

              <div className="timeline-top-row">
                <div>
                  <h3 className="timeline-role">{edu.degree}</h3>
                  <p className="timeline-org">{edu.institution}</p>
                </div>

                <span className="timeline-date-badge">
                  <Calendar size={14} aria-hidden="true" />
                  <span>{edu.period}</span>
                </span>
              </div>

              {edu.highlights?.length > 0 && (
                <ul className="timeline-list">
                  {edu.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
