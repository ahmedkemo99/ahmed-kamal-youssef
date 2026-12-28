import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ExternalLink } from 'lucide-react';
import FrontEndCertificate from '../assets/FrontEnd.webp';
import BackEndCertificate from '../assets/BackEnd.webp';

const CERTIFICATES = [
  {
    title: 'Agents & Agentic AI Fundamentals',
    issuer: 'Intel',
    date: 'Issued Dec 2026 · Expires Jun 2028',
    detail: 'Credly badge',
    image: 'https://images.credly.com/images/528f2824-e38f-445a-affe-52ba63b9d164/blob',
    file: 'https://www.credly.com/badges/73a32673-d2a4-41d4-bc8f-80e34caebf2e',
    alt: 'Intel Agents and Agentic AI Fundamentals Credly badge',
  },
  {
    title: 'Artificial Intelligence (AI)',
    issuer: 'NTI / Huawei Egyptian Talent Academy Track',
    date: '20 Sep – 6 Oct 2026',
    detail: '80 hours · Score: 95%',
    image: '/certificates/nti-ai-course.webp',
    file: '/certificates/nti-ai-course.pdf',
    alt: 'NTI and Huawei Egyptian Talent Academy Artificial Intelligence course certificate',
  },
  {
    title: 'HCIA-AI V4.0 Course',
    issuer: 'Huawei ICT Academy',
    date: 'Issued 4 Oct 2026',
    detail: 'Course completion certificate',
    note: 'Confirms course completion; it does not represent passing the Huawei certification exam.',
    image: '/certificates/hcia-ai-v4-course.webp',
    file: '/certificates/hcia-ai-v4-course.png',
    alt: 'Huawei ICT Academy HCIA-AI V4.0 Course completion certificate',
  },
  {
    title: 'Front End',
    issuer: 'Black Horse Courses',
    date: '29/10/2025',
    image: FrontEndCertificate,
    alt: 'Front End course certificate from Black Horse Courses',
  },
  {
    title: 'Back End',
    issuer: 'Black Horse Courses',
    date: '29/10/2025',
    image: BackEndCertificate,
    alt: 'Back End course certificate from Black Horse Courses',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="wrap">
        <div className="section-head">
          <p className="section-eyebrow">Learning &amp; Achievements</p>
          <h2>Certifications</h2>
          <p className="section-sub">
            Selected course completions and professional learning milestones.
          </p>
        </div>

        <div className="certs-grid">
          {CERTIFICATES.map((certificate, index) => (
            <motion.article
              key={certificate.title}
              className="card cert-card"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: (index % 2) * 0.1, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <a
                href={certificate.file || certificate.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${certificate.title} certificate`}
                className="cert-image"
              >
                <img src={certificate.image} alt={certificate.alt} loading="lazy" decoding="async" />
                <span className="cert-view">
                  View certificate <ExternalLink size={12} />
                </span>
              </a>

              <div className="cert-body">
                <h3>{certificate.title}</h3>
                <p className="cert-issuer">{certificate.issuer}</p>
                <div className="cert-meta">
                  <span><Clock size={14} />{certificate.date}</span>
                  {certificate.detail && <span>{certificate.detail}</span>}
                </div>
                {certificate.note && <p className="cert-note">{certificate.note}</p>}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
