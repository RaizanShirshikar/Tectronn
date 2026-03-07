import React, { useState } from 'react';
import './Policies.css';

// ── Icons ───────────────────────────────────────────────────────────────────
const IconShield    = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z"/></svg>;
const IconAward     = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12"/></svg>;
const IconClipboard = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>;
const IconGlobe     = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>;
const IconDownload  = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
const IconInfo      = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>;
const IconEye       = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;

// ── Data ─────────────────────────────────────────────────────────────────────
// Each doc has either:
//   langs: null          → single Download button  → uses `enFile` directly
//   langs: ['EN','AR']   → two buttons             → uses `enFile` and `arFile`
// ─────────────────────────────────────────────────────────────────────────────
const sections = [
  {
    id: 'quality',
    icon: <IconAward />,
    label: 'Quality Management',
    title: 'ISO 9001:2015 Certified',
    description:
      'TECTRON Co. operates under a structured Quality Management System aligned with ISO 9001:2015, ensuring consistency, compliance, and continual improvement across procurement, supply, installation, commissioning, and technical service.',
    highlight: true,
    docs: [
      {
        name: 'ISO 9001:2015 Certificate (2024–2027)',
        enFile: 'ISO_9001_2015_Certificate_TECTRON_2024-2027.pdf',
        note: 'Issuing body, certificate number, validity dates, and scope are as stated on the certificate.',
        langs: null, // single download button
      },
    ],
  },
  {
    id: 'governance',
    icon: <IconShield />,
    label: 'Management Commitment',
    title: 'Corporate Governance & Ethics',
    description:
      "The following policies define TECTRON Co.'s top management commitments, governance principles, and ethical standards across all business operations.",
    highlight: false,
    docs: [
      {
        name: 'Quality Policy',
        enFile: 'Quality_Policy_TECTRON.pdf',
        arFile: 'Quality_Policy_TECTRON_AR.pdf',
        langs: ['EN', 'AR'],
      },
      {
        name: 'Health, Safety & Environment (HSE) Policy',
        enFile: 'HSE_Policy_TECTRON.pdf',
        arFile: 'HSE_Policy_TECTRON_AR.pdf',
        langs: ['EN', 'AR'],
      },
      {
        name: 'Code of Conduct & Business Ethics',
        enFile: 'Code_of_Conduct_TECTRON.pdf',
        arFile: 'Code_of_Conduct_TECTRON_AR.pdf',
        langs: ['EN', 'AR'],
      },
    ],
  },
  {
    id: 'procurement',
    icon: <IconClipboard />,
    label: 'Procurement & Compliance',
    title: 'Vendor & Business Compliance',
    description:
      'TECTRON Co. conducts its business in compliance with applicable Kuwait laws, regulations, and procurement requirements — including those of relevant government and regulatory authorities. All supplies and services are provided subject to contractual terms, manufacturer authorization, and applicable approvals.',
    highlight: false,
    docs: [
      {
        name: 'Procurement & Vendor Compliance Statement',
        enFile: 'Procurement_Vendor_Compliance_Statement_TECTRON.pdf',
        arFile: 'Procurement_Vendor_Compliance_Statement_TECTRON_AR.pdf',
        langs: ['EN', 'AR'],
      },
    ],
  },
  {
    id: 'legal',
    icon: <IconGlobe />,
    label: 'Website Legal',
    title: 'Legal Policies & Website Terms',
    description:
      'The following legal documents govern the use of this website and the handling of information provided through it.',
    highlight: false,
    docs: [
      {
        name: 'Privacy Policy',
        enFile: 'Privacy_Policy_TECTRON_2024.pdf',
        arFile: 'Privacy_Policy_TECTRON_AR_2024.pdf',
        langs: ['EN', 'AR'],
      },
      {
        name: 'Terms of Use',
        enFile: 'Terms_of_Use_TECTRON_2024.pdf',
        arFile: 'Terms_of_Use_TECTRON_AR_2024.pdf',
        langs: ['EN', 'AR'],
      },
      {
        name: 'Website Disclaimer',
        enFile: 'Website_Disclaimer_TECTRON_2024.pdf',
        arFile: 'Website_Disclaimer_TECTRON_AR_2024.pdf',
        langs: ['EN', 'AR'],
      },
    ],
  },
];

// ── DocRow ───────────────────────────────────────────────────────────────────
const DocRow = ({ doc }) => (
  <div className="doc-row">
    <div className="doc-row__left">
      <span className="doc-row__icon"><IconDownload /></span>
      <div>
        <p className="doc-row__name">{doc.name}</p>
        {doc.note && <p className="doc-row__note">{doc.note}</p>}
      </div>
    </div>

    <div className="doc-row__actions">
      {doc.langs ? (
        // Two buttons: EN and AR — each points to its own exact file
        <>
          <a
            href={`/documents/${doc.enFile}`}
            className="doc-btn"
            download
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconDownload />
            EN
          </a>
          <a
            href={`/documents/${doc.arFile}`}
            className="doc-btn"
            download
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconDownload />
            AR
          </a>
        </>
      ) : (
        // Single download button
        <a
          href={`/documents/${doc.enFile}`}
          className="doc-btn doc-btn--single"
          download
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconDownload />
          Download
        </a>
      )}
    </div>
  </div>
);

// ── SectionCard ──────────────────────────────────────────────────────────────
const SectionCard = ({ section, index }) => (
  <section
    className={`policy-section ${section.highlight ? 'policy-section--highlight' : ''}`}
    style={{ '--i': index }}
    id={section.id}
  >
    <div className="policy-section__head">
      <div className="policy-section__icon-wrap">{section.icon}</div>
      <div>
        <span className="policy-section__label">{section.label}</span>
        <h2 className="policy-section__title">{section.title}</h2>
      </div>
    </div>
    <p className="policy-section__desc">{section.description}</p>
    <div className="policy-section__docs">
      {section.docs.map((doc, i) => <DocRow key={i} doc={doc} />)}
    </div>
  </section>
);

// ── Page ─────────────────────────────────────────────────────────────────────
const Policies = () => {
  const [activeId, setActiveId] = useState(null);

  const scrollTo = (id) => {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="policies-page">
      <div className="policies-bg-grid" aria-hidden="true" />

      {/* ── Hero ── */}
      <header className="policies-hero">
        <div className="policies-hero__inner">
          <span className="policies-hero__eyebrow">Corporate Transparency</span>
          <h1 className="policies-hero__title">
            Quality &amp; Policies
          </h1>
          <p className="policies-hero__sub">
            TECTRON ELECTRONIC APPLIANCES Co., W.L.L. is committed to conducting its
            business in accordance with applicable laws, regulatory requirements, and
            recognized quality, governance, and ethical practices.
          </p>

         
        </div>
      </header>

      {/* ── Main ── */}
      <main className="policies-main">
        <div className="policies-container">
          <div className="policies-stack">
            {sections.map((s, i) => (
              <SectionCard key={s.id} section={s} index={i} />
            ))}
          </div>

          {/* ── Notices ── */}
          <div className="notices-grid">
            <div className="notice-card notice-card--info">
              <span className="notice-card__icon"><IconInfo /></span>
              <div>
                <p className="notice-card__title">General Notice</p>
                <p className="notice-card__text">
                  Information provided on this page is for general informational and
                  business-to-business purposes only and does not constitute a binding
                  offer or contractual commitment unless expressly stated.
                </p>
              </div>
            </div>
            <div className="notice-card notice-card--access">
              <span className="notice-card__icon"><IconEye /></span>
              <div>
                <p className="notice-card__title">Accessibility Statement</p>
                <p className="notice-card__text">
                  For transparency and ease of review, certain legal and policy documents
                  are available both on this page and through the website footer — ensuring
                  access by website users, auditors, and institutional stakeholders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Policies;