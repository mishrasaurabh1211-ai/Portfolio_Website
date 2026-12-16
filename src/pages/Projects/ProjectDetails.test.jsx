import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import ProjectDetails from './ProjectDetails';

function renderDetailRoute(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/projects" element={<div>Projects List View</div>} />
        <Route path="/projects/:projectId" element={<ProjectDetails />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('Phase 3 — Project Details Case Study Page', () => {
  it('renders full case study sections and verified GitHub link for DataBuddy', () => {
    renderDetailRoute('/projects/databuddy');

    expect(screen.getByRole('heading', { name: 'DataBuddy', level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Project Overview/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Technical Implementation/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Key Features & Verified Outcomes/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Visual Demonstration/i })).toBeInTheDocument();

    const repoLink = screen.getByRole('link', { name: /GitHub Repository/i });
    expect(repoLink).toHaveAttribute('href', 'https://github.com/mishrasaurabh1211-ai/databuddy');
    expect(repoLink).toHaveAttribute('target', '_blank');
  });

  it('renders Live Demo link for DataBuddy and hides it when liveDemoUrl is null', () => {
    const { unmount } = renderDetailRoute('/projects/databuddy');
    const demoLink = screen.getByRole('link', { name: /Live Demo/i });
    expect(demoLink).toBeInTheDocument();
    expect(demoLink).toHaveAttribute(
      'href',
      'https://databuddy-shak53bm2sf9r5zoztqv4j.streamlit.app/'
    );
    unmount();

    renderDetailRoute('/projects/bengali-llm-evaluation');
    expect(screen.queryByRole('link', { name: /Live Demo/i })).not.toBeInTheDocument();
  });

  it('supports Previous/Next project navigation and Back to Projects link', () => {
    renderDetailRoute('/projects/databuddy');

    fireEvent.click(screen.getByRole('link', { name: /Next Project/i }));
    expect(screen.getByRole('heading', { name: 'Bengali LLM Evaluation', level: 1 })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /Back to Projects/i }));
    expect(screen.getByText('Projects List View')).toBeInTheDocument();
  });

  it('renders a graceful fallback when projectId does not exist', () => {
    renderDetailRoute('/projects/unknown-project');
    expect(screen.getByRole('heading', { name: /Project Not Found/i })).toBeInTheDocument();
  });
});
