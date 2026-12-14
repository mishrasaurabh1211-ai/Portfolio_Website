import React, { useState, useMemo, useEffect } from 'react';
import {
  Award,
  ExternalLink,
  Download,
  Eye,
  FileText,
  Calendar,
  Building2,
  X,
} from 'lucide-react';
import { CERTIFICATES_DATA, CERTIFICATE_CATEGORIES } from '../../data/certificates';
import MasterDetailSplit from '../../components/common/MasterDetailSplit';

function detectAssetType(cert) {
  if (cert.assetType) return cert.assetType;
  if (cert.assetUrl && cert.assetUrl.toLowerCase().endsWith('.pdf')) return 'pdf';
  return 'image';
}

export default function Certificates({ certificates = CERTIFICATES_DATA }) {
  const [selectedCategory, setSelectedCategory] = useState('All Certificates');
  const [selectedCertId, setSelectedCertId] = useState(certificates[0]?.id || null);
  const [modalCert, setModalCert] = useState(null);

  useEffect(() => {
    if (!modalCert) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setModalCert(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalCert]);

  const filteredCertificates = useMemo(() => {
    if (selectedCategory === 'All Certificates') return certificates;
    return certificates.filter((cert) => cert.category === selectedCategory);
  }, [certificates, selectedCategory]);

  const activeCertId = useMemo(() => {
    if (filteredCertificates.some((c) => c.id === selectedCertId)) {
      return selectedCertId;
    }
    return filteredCertificates[0]?.id || null;
  }, [filteredCertificates, selectedCertId]);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    const next =
      category === 'All Certificates'
        ? certificates
        : certificates.filter((c) => c.category === category);
    setSelectedCertId(next[0]?.id || null);
  };

  return (
    <section className="certificates-section" aria-labelledby="certificates-heading">
      {/* Header & Category Filter Bar */}
      <div className="certificates-toolbar">
        <div>
          <h2 id="certificates-heading" className="certificates-heading">
            Certificates &amp; Credentials
          </h2>
          <p className="certificates-intro">
            Verified technical certifications, specialized coursework, and academic credentials.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter certificates by category">
          {CERTIFICATE_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`filter-pill${isActive ? ' active' : ''}`}
                aria-pressed={isActive}
                onClick={() => handleCategorySelect(category)}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty State vs. Master-Detail + Card Gallery */}
      {filteredCertificates.length === 0 ? (
        <div className="cert-empty-state" role="status">
          <div className="cert-empty-icon" aria-hidden="true">
            <Award size={28} />
          </div>
          <h3 className="cert-empty-title">
            {certificates.length === 0
              ? 'No Certificates Published Yet'
              : `No Certificates in "${selectedCategory}"`}
          </h3>
          <p className="cert-empty-text">
            {certificates.length === 0
              ? 'Verified course certificates and credential previews will appear here once added to the centralized certificate catalog.'
              : 'There are currently no verified certificates listed under this category. Select "All Certificates" to view available credentials.'}
          </p>
          {certificates.length === 0 && (
            <div className="cert-empty-hint">
              Configure verified entries in <code>src/data/certificates.js</code> and place image or
              PDF files in <code>public/certificates/</code>.
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Wireframe Master-Detail Split Viewer */}
          <MasterDetailSplit
            sectionTitle="Certificates"
            items={filteredCertificates}
            selectedId={activeCertId}
            onSelect={setSelectedCertId}
            renderListItem={(cert) => (
              <div>
                <div className="project-list-item-title">{cert.title}</div>
                <div className="project-list-item-cat">{cert.issuer}</div>
              </div>
            )}
            renderDetail={(cert) => {
              const type = detectAssetType(cert);
              return (
                <>
                  <div className="project-detail-header">
                    <div>
                      <h3 className="project-detail-title">{cert.title}</h3>
                      <span style={{ fontSize: '0.84rem', color: 'var(--accent-primary)' }}>
                        {cert.issuer} • {cert.completionDate}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary-action"
                        >
                          <span>Verify</span>
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>
                      )}

                      <button
                        type="button"
                        className="btn-primary-action"
                        style={{ flex: 'initial' }}
                        onClick={() => setModalCert(cert)}
                      >
                        <Eye size={15} aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>
                    </div>
                  </div>

                  <div className="split-detail-scroll">
                    <div className="cert-viewer-media-box">
                      {cert.assetUrl ? (
                        type === 'pdf' ? (
                          <iframe
                            src={cert.assetUrl}
                            title={`${cert.title} PDF preview`}
                            className="cert-viewer-pdf"
                          />
                        ) : (
                          <img
                            src={cert.assetUrl}
                            alt={`${cert.title} certificate`}
                            className="cert-viewer-img"
                            loading="lazy"
                          />
                        )
                      ) : (
                        <div className="cert-card-pdf-badge">
                          <Award size={32} />
                          <span>Preview asset pending</span>
                        </div>
                      )}
                    </div>

                    <div className="cert-about-panel">
                      <h4 className="project-detail-subtitle" style={{ marginTop: 0 }}>
                        About Certificate
                      </h4>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                        {cert.description ||
                          `Issued by ${cert.issuer} (${cert.completionDate}) in ${cert.category}.`}
                      </p>
                    </div>
                  </div>
                </>
              );
            }}
          />

          {/* Responsive Certificate Card Grid */}
          <div className="certificates-grid" aria-label="Certificates gallery">
            {filteredCertificates.map((cert) => {
              const type = detectAssetType(cert);
              return (
                <article key={cert.id} className="cert-card" aria-label={cert.title}>
                  <div className="cert-card-preview">
                    {cert.assetUrl && type === 'image' ? (
                      <img
                        src={cert.assetUrl}
                        alt={`${cert.title} preview`}
                        loading="lazy"
                      />
                    ) : (
                      <div className="cert-card-pdf-badge">
                        {type === 'pdf' ? <FileText size={30} /> : <Award size={30} />}
                        <span>{type === 'pdf' ? 'PDF Credential' : cert.category}</span>
                      </div>
                    )}
                  </div>

                  <div className="cert-card-body">
                    <span className="project-category-badge">{cert.category}</span>
                    <h3 className="cert-card-title">{cert.title}</h3>

                    <div className="cert-card-meta">
                      <span>
                        <Building2
                          size={14}
                          style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: '-2px' }}
                        />
                        {cert.issuer}
                      </span>
                      <span>
                        <Calendar
                          size={14}
                          style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: '-2px' }}
                        />
                        {cert.completionDate}
                      </span>
                    </div>

                    <div className="cert-card-actions">
                      <button
                        type="button"
                        className="btn-primary-action"
                        onClick={() => setModalCert(cert)}
                      >
                        <Eye size={15} aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>

                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary-action"
                          aria-label={`Verify ${cert.title}`}
                        >
                          <ExternalLink size={15} aria-hidden="true" />
                          <span>Verify</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      {/* Full-Size Certificate Viewer Modal */}
      {modalCert && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalCert(null);
          }}
        >
          <div className="cert-modal-dialog">
            <div className="cert-modal-header">
              <div>
                <span className="project-category-badge">{modalCert.category}</span>
                <h3
                  id="cert-modal-title"
                  style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '0.45rem' }}
                >
                  {modalCert.title}
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  {modalCert.issuer} • {modalCert.completionDate}
                </p>
              </div>

              <button
                type="button"
                className="btn-secondary-action"
                onClick={() => setModalCert(null)}
                aria-label="Close certificate viewer"
              >
                <X size={16} aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <div className="cert-modal-body">
              <div className="cert-modal-media">
                {modalCert.assetUrl ? (
                  detectAssetType(modalCert) === 'pdf' ? (
                    <iframe
                      src={modalCert.assetUrl}
                      title={`${modalCert.title} full PDF`}
                      className="cert-viewer-pdf"
                    />
                  ) : (
                    <img
                      src={modalCert.assetUrl}
                      alt={`${modalCert.title} full view`}
                      className="cert-viewer-img"
                    />
                  )
                ) : (
                  <div className="cert-card-pdf-badge">
                    <Award size={36} />
                    <span>Certificate file not yet uploaded</span>
                  </div>
                )}
              </div>

              {modalCert.description && (
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {modalCert.description}
                </p>
              )}
            </div>

            <div className="cert-modal-footer">
              {modalCert.assetUrl && (
                <a
                  href={modalCert.assetUrl}
                  download
                  className="case-btn-secondary"
                  aria-label={`Download ${modalCert.title}`}
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Download Certificate</span>
                </a>
              )}

              {modalCert.verificationUrl && (
                <a
                  href={modalCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-btn-primary"
                >
                  <span>Verify Credential</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
