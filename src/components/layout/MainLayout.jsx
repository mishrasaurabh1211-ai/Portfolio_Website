import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import ProfileHeader from '../profile/ProfileHeader';
import NavigationTabs from '../navigation/NavigationTabs';
import { PROFILE_DATA } from '../../data/profile';
import { PROJECTS_DATA } from '../../data/projects';
import { THEME } from '../../config/theme';

export default function MainLayout() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const path = location.pathname;
    let pageTitle = `${PROFILE_DATA.fullName} | ${PROFILE_DATA.title}`;

    if (path.startsWith('/projects/')) {
      const slug = path.replace('/projects/', '');
      const project = PROJECTS_DATA.find((p) => p.id === slug || p.slug === slug);
      if (project) {
        pageTitle = `${project.name} — ${PROFILE_DATA.fullName}`;
      }
    } else if (path === '/projects') {
      pageTitle = `Projects — ${PROFILE_DATA.fullName}`;
    } else if (path === '/resume') {
      pageTitle = `Resume — ${PROFILE_DATA.fullName}`;
    } else if (path === '/certificates') {
      pageTitle = `Certificates — ${PROFILE_DATA.fullName}`;
    } else if (path === '/experience') {
      pageTitle = `Experience & Education — ${PROFILE_DATA.fullName}`;
    }

    document.title = pageTitle;
  }, [location.pathname]);

  const motionProps = prefersReducedMotion
    ? { initial: false, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        initial: THEME.animation.fadeSlide.initial,
        animate: THEME.animation.fadeSlide.animate,
        exit: THEME.animation.fadeSlide.exit,
        transition: THEME.animation.fadeSlide.transition,
      };

  return (
    <div className="centered-shell">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <div className="centered-container">
        <ProfileHeader />
        <NavigationTabs />

        <main id="main-content" className="centered-content" tabIndex={-1}>
          <AnimatePresence mode="wait">
            <motion.div key={location.pathname} {...motionProps}>
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
