import PageHero from '@/components/PageHero';
import Card from '@/components/Card';
import Link from 'next/link';

export const metadata = {
  title: 'About',
  description: 'DATASYSTEMS LLC is a Kosovo-based IT solution provider specializing in software development and IT consulting.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        subtitle="About Us"
        title="Software and IT for Organizations That Can't Afford Failure"
        description="DATASYSTEMS is an IT solution provider based in Prishtina, Kosovo. We specialize in software development and IT consulting—delivering application software and support services to businesses and governmental organizations."
        primaryCta={{ label: 'Discuss Your Project', href: '/contact' }}
        secondaryCta={{ label: 'View Our Work', href: '/projects' }}
      />

      {/* What We Do */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="label-text mb-3">What We Do</p>
            <h2 className="heading-secondary">Software Development and IT Services</h2>
            <p className="text-body max-w-2xl mx-auto">
              We build custom applications, manage IT infrastructure, and provide ongoing support—with particular depth in regulated environments.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card title="Custom Software">
              <p>Application design and delivery for complex workflows. Case management, EHR, financial systems.</p>
            </Card>
            <Card title="IT Infrastructure">
              <p>WAN/LAN design, 24/7 monitoring, virtualization (VMware, Zero Client, Private Cloud).</p>
            </Card>
            <Card title="Managed Services">
              <p>Help desk outsourcing, user management, SLA-based maintenance for critical systems.</p>
            </Card>
            <Card title="Device Maintenance">
              <p>Support for ATMs, POS terminals, TCRs, kiosks, and other self-service devices.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Focus - Security */}
      <section className="bg-primary text-white section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-accent-light text-sm font-semibold uppercase tracking-wider mb-3">Our Focus</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Security, Data Protection, and Privacy</h2>
              <p className="text-gray-300 leading-relaxed">
                Our primary specialization is security, data protection, and privacy. Every system we build is designed with these principles at the core—because our clients operate in environments where data integrity and confidentiality are mandatory.
              </p>
            </div>
            <div className="space-y-4">
              {[
                { title: 'Secure by Design', desc: 'Architecture built with security as a foundation, not an afterthought.' },
                { title: 'Data Protection', desc: 'Proper handling of sensitive information in healthcare, banking, and government.' },
                { title: 'Privacy First', desc: 'Systems designed with user privacy as a core requirement.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Where We Work */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="label-text mb-3">Who We Work With</p>
            <h2 className="heading-secondary">Serving Regulated Industries</h2>
            <p className="text-body max-w-2xl mx-auto">
              We work with organizations where reliability, security, and data integrity are mandatory.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ds-borderGray rounded-lg overflow-hidden border border-ds-borderGray">
            {[
              { name: 'Government', desc: 'Ministries, municipalities, public institutions' },
              { name: 'Healthcare', desc: 'Hospitals, clinics, health networks' },
              { name: 'Banking', desc: 'Banks, financial institutions, payment systems' },
            ].map((sector, i) => (
              <div key={i} className="bg-white p-8 text-center">
                <h3 className="text-xl font-semibold text-primary mb-2">{sector.name}</h3>
                <p className="text-sm text-ds-textMuted">{sector.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="bg-ds-lightGray section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="label-text mb-3">Our Process</p>
            <h2 className="heading-secondary">How We Deliver</h2>
            <p className="text-body max-w-2xl mx-auto">
              A structured approach designed to reduce risk and keep you informed at every stage.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: 1, title: 'Discover', desc: 'Requirements gathering, stakeholder interviews, technical assessment.' },
              { num: 2, title: 'Design', desc: 'System architecture, workflows, integration planning.' },
              { num: 3, title: 'Build', desc: 'Iterative development with regular checkpoints.' },
              { num: 4, title: 'Operate', desc: 'Deployment, training, SLA-backed maintenance.' },
            ].map((step) => (
              <div key={step.num} className="flex gap-4">
                <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {step.num}
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-1">{step.title}</h3>
                  <p className="text-sm text-ds-textGray">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Direction */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <p className="label-text mb-3 text-center">Our Direction</p>
            <h2 className="heading-secondary text-center">Where We&apos;re Headed</h2>
            <div className="space-y-6 text-body mt-8">
              <p>
                We&apos;re building toward regional leadership in software development, system design and integration, IT outsourcing, and data security. Our goal is to be the standard for quality and reliability in the markets we serve.
              </p>
              <p>
                We invest in people and capability. We train and employ skilled professionals in Kosovo, building local expertise that serves local industries and creates products and services with export potential.
              </p>
              <p>
                Our ambition extends beyond Kosovo. We&apos;re building the team, the track record, and the capabilities to serve clients across the region.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white section-padding">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2">Ready to Work Together?</h2>
              <p className="text-gray-300">Tell us about your project. We respond within one business day.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-secondary text-center">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="mt-10 pt-10 border-t border-primary-light grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="text-gray-500 uppercase tracking-wider text-xs mb-2">Email</p>
              <a href="mailto:info@datasystems-group.com" className="text-gray-300 hover:text-accent transition-colors">
                info@datasystems-group.com
              </a>
            </div>
            <div>
              <p className="text-gray-500 uppercase tracking-wider text-xs mb-2">Phone</p>
              <a href="tel:+38138223767" className="text-gray-300 hover:text-accent transition-colors">
                +381 38 22 37 67
              </a>
            </div>
            <div>
              <p className="text-gray-500 uppercase tracking-wider text-xs mb-2">Location</p>
              <p className="text-gray-300">Prishtina, Kosovo</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
