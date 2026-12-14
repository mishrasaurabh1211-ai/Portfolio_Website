import React, { useState } from 'react';
import { Mail, Check } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';

function LinkedInIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function ProfileHeader() {
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);
  const { fullName, title, shortBio, avatar, contact, socials } = PROFILE_DATA;

  const linkedin = socials.find((s) => s.id === 'linkedin');
  const github = socials.find((s) => s.id === 'github');

  const handleCopyEmail = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(contact.email.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <header className="hero-profile" aria-label="Profile overview">
      <div className="hero-avatar-wrapper">
        {!imgError && avatar.src ? (
          <img
            src={avatar.src}
            alt={avatar.alt}
            className="hero-avatar-img"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="hero-avatar-fallback" aria-label={fullName}>
            {avatar.initials}
          </div>
        )}
      </div>

      <h1 className="hero-name">{fullName.toUpperCase()}</h1>
      <p className="hero-subtitle">{title}</p>

      <div className="hero-about-box">
        <span className="hero-about-label">About</span>
        <p className="hero-about-text">{shortBio}</p>
      </div>

      <div className="hero-social-row" aria-label="Contact links">
        {linkedin && (
          <a
            href={linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social-link"
          >
            <LinkedInIcon size={16} />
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
            <GitHubIcon size={16} />
            <span>GitHub</span>
          </a>
        )}

        {contact.email.isPlaceholder ? (
          <span className="hero-social-link hero-social-placeholder" title={contact.email.display}>
            <Mail size={16} />
            <span>Email</span>
          </span>
        ) : (
          <a
            href={`mailto:${contact.email.value}`}
            onClick={handleCopyEmail}
            className="hero-social-link"
            title="Click to email or copy address"
          >
            {copied ? <Check size={16} /> : <Mail size={16} />}
            <span>{copied ? 'Copied!' : contact.email.display}</span>
          </a>
        )}
      </div>
    </header>
  );
}
