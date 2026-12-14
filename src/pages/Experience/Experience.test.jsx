import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Experience from './Experience';

describe('Phase 4B & 4C — Experience & Education Timelines', () => {
  it('renders all three verified Experience entries', () => {
    render(<Experience />);

    expect(screen.getByRole('heading', { name: 'Research Intern' })).toBeInTheDocument();
    expect(screen.getByText('Data Science Lab, University of Calcutta')).toBeInTheDocument();
    expect(screen.getByText('September 2026 – November 2026 (Expected)')).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Data Science Intern' })).toBeInTheDocument();
    expect(screen.getByText('Digital Ipsum')).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'AI/ML & Data Science Intern' })).toBeInTheDocument();
    expect(screen.getByText('Innovexis Pvt. Ltd.')).toBeInTheDocument();
  });

  it('renders centralized Education entries with verified institutions and 2027 completion', () => {
    render(<Experience />);

    expect(screen.getByRole('heading', { name: 'Education' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /M\.Sc\. in Data Science/i })).toBeInTheDocument();
    expect(screen.getByText(/St\. Xavier's College \(Autonomous\), Kolkata/i)).toBeInTheDocument();
    expect(screen.getByText('2025 – 2027 (Expected)')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /B\.Sc\. \(Honours\) in Mathematics/i })).toBeInTheDocument();
  });
});
