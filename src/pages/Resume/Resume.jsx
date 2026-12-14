import React, { useState, useEffect } from 'react';
import { Download, ExternalLink, AlertCircle, Loader2 } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';

export default function Resume() {
  const pdfPath = PROFILE_DATA.resume?.pdfPath || '/resume/resume.pdf';
  const fileName = PROFILE_DATA.resume?.fileName || 'Saurabh_Mishra_Resume.pdf';

  const [pdfStatus, setPdfStatus] = useState('checking'); // 'checking' | 'available' | 'missing'

  useEffect(() => {
    let isMounted = true;

    async function verifyResumeAsset() {
      if (typeof window === 'undefined' || typeof window.fetch !== 'function') {
        if (isMounted) setPdfStatus('available');
        return;
      }

      try {
        // Use HEAD so the browser checks existence without downloading the 9.7MB PDF twice
        const response = await fetch(pdfPath, { method: 'HEAD' });
        const contentType = response.headers?.get('content-type') || '';

        if (response.ok && !contentType.includes('text/html')) {
          if (isMounted) setPdfStatus('available');
        } else if (isMounted) {
          setPdfStatus('missing');
        }
      } catch {
        if (isMounted) setPdfStatus('missing');
      }
    }

    verifyResumeAsset();
    return () => {
      isMounted = false;
    };
  }, [pdfPath]);

  return (
    <section className="resume-section" aria-labelledby="resume-heading">
      <div className="resume-header-card">
        <div>
          <h2 id="resume-heading" className="resume-heading">
            My Resume
          </h2>
          <p className="resume-subtext">
            Curriculum Vitae — {PROFILE_DATA.fullName} ({PROFILE_DATA.title})
          </p>
        </div>

        <div className="resume-actions">
          <a
            href={pdfPath}
            download={fileName}
            className="case-btn-primary"
            aria-label="Download Resume"
          >
            <Download size={16} aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <a
            href={pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="case-btn-secondary"
            aria-label="Open Resume in New Tab"
          >
            <ExternalLink size={16} aria-hidden="true" />
            <span>Open in New Tab</span>
          </a>
        </div>
      </div>

      <div className="resume-viewer-shell">
        {pdfStatus === 'checking' && (
          <div className="resume-fallback-box" role="status">
            <Loader2 size={24} style={{ color: 'var(--accent-primary)' }} />
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Loading resume preview...
            </p>
          </div>
        )}

        {pdfStatus === 'missing' && (
          <div className="resume-fallback-box" role="status">
            <div className="resume-fallback-icon" aria-hidden="true">
              <AlertCircle size={24} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Resume PDF Not Found
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '520px' }}>
              Place your compiled PDF resume at <code>public/resume/resume.pdf</code> to preview it
              directly here.
            </p>
          </div>
        )}

        {pdfStatus === 'available' && (
          <div className="resume-iframe-wrapper">
            <iframe
              src={pdfPath}
              title={`${PROFILE_DATA.fullName} Resume PDF`}
              className="resume-iframe"
            />
          </div>
        )}
      </div>
    </section>
  );
}
