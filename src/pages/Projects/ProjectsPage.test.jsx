import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import ProjectsPage from './ProjectsPage';
import { PROJECTS_DATA } from '../../data/projects';

function renderProjectsPage() {
  return render(
    <MemoryRouter initialEntries={['/projects']}>
      <ProjectsPage />
    </MemoryRouter>
  );
}

describe('Phase 2 — Projects Section', () => {
  it('renders all four initial projects', () => {
    renderProjectsPage();
    PROJECTS_DATA.forEach((project) => {
      expect(screen.getAllByText(project.name).length).toBeGreaterThan(0);
    });
  });

  it('filters projects accurately when selecting category buttons', () => {
    renderProjectsPage();

    fireEvent.click(screen.getByRole('button', { name: 'Computer Vision' }));
    expect(screen.getAllByText('Edge AI Pothole Detection').length).toBeGreaterThan(0);
    expect(screen.queryByText('DataBuddy')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'All Projects' }));
    expect(screen.getAllByText('DataBuddy').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Bengali LLM Evaluation').length).toBeGreaterThan(0);
  });

  it('renders the verified GitHub repository URL for DataBuddy', () => {
    renderProjectsPage();
    const githubLinks = screen.getAllByRole('link', { name: /GitHub/i });
    const databuddyLink = githubLinks.find(
      (link) => link.getAttribute('href') === 'https://github.com/mishrasaurabh1211-ai/databuddy'
    );
    expect(databuddyLink).toBeDefined();
    expect(databuddyLink).toHaveAttribute('target', '_blank');
  });

  it('links Explore Project buttons to dedicated dynamic routes', () => {
    renderProjectsPage();
    const exploreLink = screen.getByRole('link', { name: /Explore Project: Flipkart CSAT Prediction/i });
    expect(exploreLink).toHaveAttribute('href', '/projects/flipkart-csat-prediction');
  });
});
