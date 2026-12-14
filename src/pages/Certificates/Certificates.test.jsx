import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Certificates from './Certificates';

const SAMPLE_CERTIFICATES = [
  {
    id: 'cert-ml',
    title: 'Applied Machine Learning',
    issuer: 'Test Institute',
    completionDate: 'May 2026',
    category: 'Machine Learning',
    assetUrl: '/certificates/ml.png',
    assetType: 'image',
    verificationUrl: 'https://example.com/verify/ml',
    description: 'Supervised and unsupervised ML workflows.',
  },
  {
    id: 'cert-py',
    title: 'Python Scientific Computing',
    issuer: 'Python Academy',
    completionDate: 'March 2026',
    category: 'Python',
    assetUrl: '/certificates/py.pdf',
    assetType: 'pdf',
    verificationUrl: null,
    description: 'NumPy, Pandas, and data structures.',
  },
];

describe('Phase 5 — Certificates Section', () => {
  it('renders an attractive empty state when no certificates are configured', () => {
    render(<Certificates certificates={[]} />);
    expect(screen.getByRole('heading', { name: /No Certificates Published Yet/i })).toBeInTheDocument();
  });

  it('filters certificates by category and shows category empty state when none match', () => {
    render(<Certificates certificates={SAMPLE_CERTIFICATES} />);

    fireEvent.click(screen.getByRole('button', { name: 'Python' }));
    expect(screen.getAllByText('Python Scientific Computing').length).toBeGreaterThan(0);
    expect(screen.queryByText('Applied Machine Learning')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Deep Learning' }));
    expect(screen.getByRole('heading', { name: /No Certificates in "Deep Learning"/i })).toBeInTheDocument();
  });

  it('opens the modal viewer with image/PDF support, download option, and verification link', () => {
    render(<Certificates certificates={SAMPLE_CERTIFICATES} />);

    const viewButtons = screen.getAllByRole('button', { name: /View Certificate/i });
    fireEvent.click(viewButtons[0]);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Verify Credential/i })).toHaveAttribute(
      'href',
      'https://example.com/verify/ml'
    );
    expect(screen.getByRole('link', { name: /Download Applied Machine Learning/i })).toHaveAttribute(
      'download'
    );

    fireEvent.click(screen.getByRole('button', { name: /Close certificate viewer/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
