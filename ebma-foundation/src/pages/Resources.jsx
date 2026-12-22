import React, { useRef, useState } from 'react';
import { FileText, ShieldCheck, IndianRupee, Download, CheckCircle2 } from 'lucide-react';
import { ANNUAL_REPORTS, STATUTORY_DOCUMENTS, FINANCIAL_REPORTS } from '../data/resourcesData';
import { usePageAnimations } from '../utils/usePageAnimations';

export default function Resources({ onOpenDonate }) {
  const [downloadedId, setDownloadedId] = useState('');
  const resourcesRef = useRef(null);

  usePageAnimations(resourcesRef, {
    revealSelector: '.res-reveal',
    batchSelector: '.res-card',
  });

  const handleDownloadNotice = (id, title) => {
    setDownloadedId(id);
    const content = `${title}\nEBMA Foundation — Transparency & Resource Record\nGenerated for preview purposes.`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div ref={resourcesRef}>
      <section className="page-header">
        <div className="container">
          <span className="kicker">
            <span className="kicker-dot" /> Transparency &amp; Library
          </span>
          <h1>Annual, Financial &amp; Statutory Documents</h1>
          <p>
            Open records of stewardship, legal registrations, and financial reports for donors
            and CSR partners.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          {/* Annual Reports */}
          <div style={{ marginBottom: 48 }}>
            <div className="res-reveal" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <FileText size={22} color="var(--aqua-deep)" />
              <h2 style={{ fontSize: '1.85rem' }}>Annual Reports</h2>
            </div>
            <div className="grid-3">
              {ANNUAL_REPORTS.map((rep) => (
                <div key={rep.id} className="surface-card res-card" style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--aqua-deep)' }}>
                    {rep.year} • {rep.pages}
                  </span>
                  <h3 style={{ fontSize: '1.25rem', margin: '8px 0' }}>{rep.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginBottom: 18, flex: 1 }}>
                    {rep.summary}
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => handleDownloadNotice(rep.id, rep.title)}
                  >
                    {downloadedId === rep.id ? (
                      <>
                        <CheckCircle2 size={15} color="var(--aqua-deep)" /> Summary Saved
                      </>
                    ) : (
                      <>
                        <Download size={15} /> Download Report
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Financial Reports */}
          <div style={{ marginBottom: 48 }}>
            <div className="res-reveal" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <IndianRupee size={22} color="var(--aqua-deep)" />
              <h2 style={{ fontSize: '1.85rem' }}>Financial Reports</h2>
            </div>
            <div className="surface-card res-card">
              {FINANCIAL_REPORTS.map((r) => (
                <div key={r.id} className="fin-row">
                  <div>
                    <h3 style={{ fontSize: '1.12rem' }}>{r.title}</h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>{r.detail}</p>
                  </div>
                  <a
                    className="btn btn-outline"
                    href={r.file || `mailto:reza@ebmafoundation.org?subject=${encodeURIComponent('Request: ' + r.title)}`}
                    download={r.file ? true : undefined}
                  >
                    <Download size={15} /> {r.file ? 'Download PDF' : 'Request by email'}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Statutory Documents */}
          <div className="section-cream statutory-box res-reveal">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <ShieldCheck size={22} color="var(--aqua-deep)" />
              <h2 style={{ fontSize: '1.85rem' }}>Statutory Documents &amp; Registrations</h2>
            </div>
            <div className="grid-2">
              {STATUTORY_DOCUMENTS.map((doc) => (
                <div key={doc.id} className="surface-card statutory-card res-card">
                  <div>
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: 'var(--aqua-deep)',
                        background: 'var(--aqua-wash)',
                        padding: '3px 9px',
                        borderRadius: 999,
                        marginBottom: 8,
                      }}
                    >
                      {doc.code}
                    </span>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: 6 }}>{doc.title}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>{doc.detail}</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-aqua"
                    style={{ flexShrink: 0, padding: '9px 14px', fontSize: '0.82rem' }}
                    onClick={() => handleDownloadNotice(doc.id, doc.title)}
                  >
                    <Download size={14} /> Record
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div
            className="surface-card res-reveal"
            style={{
              marginTop: 44,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.35rem' }}>Need audited copies for CSR due diligence?</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                Reach out to our coordination desk for verified PDFs and board disclosures.
              </p>
            </div>
            <button type="button" className="btn btn-coral" onClick={() => onOpenDonate(2500)}>
              Support Cleft Programs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
