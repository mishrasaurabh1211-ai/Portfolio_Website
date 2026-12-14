import { Mail, Linkedin, Github } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';

export default function ProfileHeader({ profile = PROFILE_DATA }) {
  const emailAddress = profile.email || profile.contact?.email || 'saurabhmishrads@gmail.com';
  const linkedin = profile.socials?.find((s) => s.id === 'linkedin');
  const github = profile.socials?.find((s) => s.id === 'github');

  return (
    <header className="hero-profile">
      <div className="hero-avatar-ring">
        <img
          src={profile.avatar?.src || '/images/profile.jpg'}
          alt={profile.avatar?.alt || profile.fullName}
          className="hero-avatar"
        />
      </div>

      <h1 className="hero-name">{profile.fullName}</h1>
      <p className="hero-title">{profile.title}</p>

      <div className="hero-bio-card">
        <span className="hero-bio-label">About Me</span>
        {profile.aboutParagraphs?.length ? (
          <div className="hero-bio-paragraphs">
            {profile.aboutParagraphs.map((paragraph, index) => (
              <p key={index} className="hero-bio">
                {paragraph}
              </p>
            ))}
            {profile.careerGoal && (
              <p className="hero-bio hero-bio-goal">
                <strong>{profile.careerGoal}</strong>
              </p>
            )}
          </div>
        ) : (
          <p className="hero-bio">{profile.shortBio}</p>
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
            <Linkedin size={16} aria-hidden="true" />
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
            <Github size={16} aria-hidden="true" />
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
