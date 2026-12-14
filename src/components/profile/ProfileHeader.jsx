import { Mail } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';

function LinkedInIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="16"
      height="16"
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

export default function ProfileHeader({ profile = PROFILE_DATA }) {
  const emailAddress = profile.email || profile.contact?.email || 'saurabhmishrads@gmail.com';
  const linkedin = profile.socials?.find((s) => s.id === 'linkedin');
  const github = profile.socials?.find((s) => s.id === 'github');

  return (
    <header className="hero-profile" aria-label="Profile overview">
      <div className="hero-avatar-wrapper">
        <img
          src={profile.avatar?.src || '/images/profile.jpg'}
          alt={profile.avatar?.alt || profile.fullName}
          className="hero-avatar-img"
        />
      </div>

      <h1 className="hero-name">{profile.fullName.toUpperCase()}</h1>
      <p className="hero-subtitle">{profile.title}</p>

      <div className="hero-about-box">
        <span className="hero-about-label">About Me</span>
        {profile.aboutParagraphs?.length ? (
          <div className="hero-about-paragraphs">
            {profile.aboutParagraphs.map((paragraph, index) => (
              <p key={index} className="hero-about-text">
                {paragraph}
              </p>
            ))}
            {profile.careerGoal && (
              <p className="hero-about-text hero-about-goal">
                <strong>{profile.careerGoal}</strong>
              </p>
            )}
          </div>
        ) : (
          <p className="hero-about-text">{profile.shortBio}</p>
        )}
      </div>

      <div className="hero-social-row">
        {linkedin && (
          <a
            href={linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social-link"
          >
            <LinkedInIcon />
            <span>LinkedIn</span>
          </a>
        )}
        {github && (
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social-link"
          >
            <GitHubIcon />
            <span>GitHub</span>
          </a>
        )}
        <a href={`mailto:${emailAddress}`} className="hero-social-link">
          <Mail size={16} aria-hidden="true" />
          <span>{emailAddress}</span>
        </a>
      </div>
    </header>
  );
}
