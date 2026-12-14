import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import Resume from './Resume';

describe('Phase 4A — Resume Section', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders Download Resume and Open in New Tab links pointing to /resume/resume.pdf', async () => {
    vi.spyOn(window, 'fetch').mockResolvedValue({
      ok: true,
      headers: { get: () => 'application/pdf' },
    });

    render(<Resume />);

    const downloadLink = screen.getByRole('link', { name: /Download Resume/i });
    expect(downloadLink).toHaveAttribute('href', '/resume/resume.pdf');
    expect(downloadLink).toHaveAttribute('download');

    const newTabLink = screen.getByRole('link', { name: /Open Resume in New Tab/i });
    expect(newTabLink).toHaveAttribute('href', '/resume/resume.pdf');
    expect(newTabLink).toHaveAttribute('target', '_blank');

    await waitFor(() => {
      expect(screen.getByTitle(/Saurabh Mishra Resume PDF/i)).toBeInTheDocument();
    });
  });

  it('displays a graceful fallback when resume.pdf is missing', async () => {
    vi.spyOn(window, 'fetch').mockResolvedValue({
      ok: false,
      headers: { get: () => 'text/html' },
    });

    render(<Resume />);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Resume PDF Not Found/i })).toBeInTheDocument();
    });
  });
});
