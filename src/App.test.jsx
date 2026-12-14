import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import App from './App';
import { PROFILE_DATA } from './data/profile';

function renderWithRouter(initialEntries = ['/']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <App />
    </MemoryRouter>
  );
}

describe('Phase 1 — Centered Hero Profile & Navigation Layout', () => {
  it('renders centralized profile information, About box, and contact links', async () => {
    renderWithRouter(['/']);
    const header = await screen.findByRole('banner', { name: /Profile overview/i });
    expect(within(header).getByRole('heading', { name: new RegExp(`^${PROFILE_DATA.fullName}$`, 'i') })).toBeInTheDocument();
    expect(within(header).getByText(PROFILE_DATA.aboutParagraphs[0])).toBeInTheDocument();
    expect(within(header).getByRole('link', { name: /LinkedIn/i })).toBeInTheDocument();
    expect(within(header).getByRole('link', { name: /GitHub/i })).toBeInTheDocument();
  });

  it('defaults the home route to the Projects tab', async () => {
    renderWithRouter(['/']);
    expect(
      await screen.findByRole('heading', { name: /Featured Data Science & AI Projects/i })
    ).toBeInTheDocument();
    const nav = screen.getByRole('navigation', { name: /Primary portfolio navigation/i });
    expect(within(nav).getByRole('link', { name: /Projects/i })).toHaveClass('active');
  });

  it('navigates across all four main tabs and updates active state', async () => {
    renderWithRouter(['/projects']);
    const nav = await screen.findByRole('navigation', { name: /Primary portfolio navigation/i });

    const resumeTab = within(nav).getByRole('link', { name: /Resume/i });
    fireEvent.click(resumeTab);
    expect(await screen.findByRole('heading', { name: /My Resume/i })).toBeInTheDocument();
    expect(resumeTab).toHaveClass('active');

    const certificateTab = within(nav).getByRole('link', { name: /Certificate/i });
    fireEvent.click(certificateTab);
    expect(await screen.findByRole('heading', { name: /Certificates & Credentials/i })).toBeInTheDocument();
    expect(certificateTab).toHaveClass('active');

    const experienceTab = within(nav).getByRole('link', { name: /Experience/i });
    fireEvent.click(experienceTab);
    expect(await screen.findByRole('heading', { name: 'Experience' })).toBeInTheDocument();
    expect(experienceTab).toHaveClass('active');
  });
});
