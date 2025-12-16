import PageHero from '@/components/PageHero';
import Link from 'next/link';

export const metadata = {
  title: 'Projects',
  description: 'Case studies and projects in government, healthcare, and banking IT across Kosovo.',
};

const projects = [
  {
    title: 'Kosovo Health Information System',
    sector: 'Healthcare / Government',
    description: 'A health information system supporting healthcare operations across Kosovo. Manages clinical and administrative data for healthcare providers and supports health sector reporting.',
    scope: ['Software Development', 'Integration', 'Support'],
  },
  {
    title: 'Bank Card System',
    sector: 'Banking',
    description: 'Card management system for banking operations. Handles card issuance, transaction processing workflows, and integration with banking infrastructure.',
    scope: ['Software Development', 'Integration'],
  },
  {
    title: 'Customer Identification and Signature Verification',
    sector: 'Banking',
    description: 'System for verifying customer identity and authenticating signatures within banking workflows. Designed for security and compliance requirements.',
    scope: ['Software Development'],
  },
  {
    title: 'Property Tax Management System',
    sector: 'Government',
    description: 'Management system for property tax administration. Supports assessment, billing, collection tracking, and reporting for municipal tax operations.',
    scope: ['Software Development', 'Integration'],
  },
  {
    title: 'Ombudsman Case Management System',
    sector: 'Government',
    description: 'Case management application for ombudsman institution. Tracks complaints, manages case workflows, and supports reporting on outcomes.',
    scope: ['Software Development'],
  },
  {
    title: 'MIS for Finance, Accounting, and HR',
    sector: 'Enterprise / Government',
    description: 'Management information system covering finance, accounting, and human resources functions. Consolidates operational data and supports organizational reporting.',
    scope: ['Software Development', 'Integration'],
  },
  {
    title: 'Vital Statistics / Labor Force Survey',
    sector: 'Government',
    description: 'Systems supporting vital statistics registration and labor force survey data collection. Designed for large-scale data capture, validation, and statistical reporting.',
    scope: ['Software Development'],
  },
  {
    title: 'Dental Clinic EHR System',
    sector: 'Healthcare',
    description: 'Electronic health records system for dental clinic operations. Manages patient records, clinical documentation, appointment scheduling, and billing.',
    scope: ['Software Development'],
  },
  {
    title: 'Full IT Outsourcing',
    sector: 'Enterprise',
    description: 'Comprehensive IT outsourcing covering hardware, software, and services. End-to-end management of client IT operations under a managed services model.',
    scope: ['Managed Services', 'Infrastructure', 'Support'],
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        subtitle="Our Work"
        title="Projects That Run at Scale"
        description="We've delivered software and IT services across government, healthcare, and financial services. Each project involved custom development, integration, and in most cases, ongoing support."
      />

      {/* Projects Grid */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white border border-ds-borderGray rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                  {project.sector}
                </span>
                <h3 className="text-lg font-semibold text-primary mt-2 mb-3">
                  {project.title}
                </h3>
                <p className="text-sm text-ds-textGray mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.scope.map((item, i) => (
                    <span
                      key={i}
                      className="text-xs bg-ds-lightGray text-ds-textMuted px-2 py-1 rounded"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ds-lightGray section-padding">
        <div className="container-custom text-center">
          <h2 className="heading-secondary">Have a Similar Project?</h2>
          <p className="text-body max-w-2xl mx-auto mb-8">
            Let&apos;s discuss your requirements and how we can help.
          </p>
          <Link href="/contact" className="btn-primary">
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
