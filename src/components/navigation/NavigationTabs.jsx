import React from 'react';
import { NavLink } from 'react-router-dom';
import { FolderGit2, FileText, Award, Briefcase } from 'lucide-react';
import { NAV_TABS } from '../../config/navigation';

const TAB_ICONS = {
  projects: FolderGit2,
  resume: FileText,
  certificates: Award,
  experience: Briefcase,
};

export default function NavigationTabs() {
  return (
    <nav className="hero-tabs-grid" aria-label="Primary portfolio navigation">
      {NAV_TABS.map((tab) => {
        const Icon = TAB_ICONS[tab.id];
        return (
          <NavLink
            key={tab.id}
            to={tab.path}
            className={({ isActive }) =>
              `hero-tab-card${isActive ? ' active' : ''}`
            }
          >
            {Icon && <Icon size={18} aria-hidden="true" />}
            <span>{tab.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
