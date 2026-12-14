import React, { useState } from 'react';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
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

const SOCIAL_ICONS = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
};

export function ProfileSidebarContent() {
  const [imgError, setImgError] = useState(false);
  const { fullName, title, shortBio, avatar, location, contact, socials } = PROFILE_DATA;

  return (
    <div>
      <div className="profile-header">
        <div className="avatar-wrapper">
          {!imgError && avatar.src ? (
            <img
              src={avatar.src}
              alt={avatar.alt}
              className="avatar-img"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="avatar-fallback" aria-label={fullName}>
              {avatar.initials}
            </div>
          )}
        </div>
        <h1 className="profile-name">{fullName}</h1>
        <span className="profile-title">{title}</span>
        <p className="profile-bio">{shortBio}</p>
      </div>

      <ul className="contact-list" aria-label="Contact information">
        <li className="contact-item">
          <span className="contact-icon" aria-hidden="true">
            <Mail size={16} />
          </span>
          <div className="contact-meta">
            <span className="contact-label">Email</span>
            {contact.email.isPlaceholder ? (
              <span className="contact-placeholder">{contact.email.display}</span>
            ) : (
              <a href={`mailto:${contact.email.value}`} className="contact-value">
                {contact.email.display}
              </a>
            )}
          </div>
        </li>

        <li className="contact-item">
          <span className="contact-icon" aria-hidden="true">
            <Phone size={16} />
          </span>
          <div className="contact-meta">
            <span className="contact-label">Phone</span>
            {contact.phone.isPlaceholder ? (
              <span className="contact-placeholder">{contact.phone.display}</span>
            ) : (
              <a href={`tel:${contact.phone.value}`} className="contact-value">
                {contact.phone.display}
              </a>
            )}
          </div>
        </li>

        <li className="contact-item">
          <span className="contact-icon" aria-hidden="true">
            <MapPin size={16} />
          </span>
          <div className="contact-meta">
            <span className="contact-label">Location</span>
            <span className="contact-value">{location.display}</span>
          </div>
        </li>

        {socials.map((social) => {
          const IconComponent = SOCIAL_ICONS[social.id] || ExternalLink;
          return (
            <li key={social.id} className="contact-item">
              <span className="contact-icon" aria-hidden="true">
                <IconComponent size={16} />
              </span>
              <div className="contact-meta">
                <span className="contact-label">{social.label}</span>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-value"
                >
                  {social.handle}
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function ProfileSidebar() {
  return (
    <aside className="sidebar-desktop" aria-label="Profile sidebar">
      <ProfileSidebarContent />
    </aside>
  );
}
