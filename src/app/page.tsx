import Link from 'next/link';
import Card from '@/components/Card';

export const metadata = {
  title: 'Home',
  description: 'DATASYSTEMS - Software Development & IT Consulting for government, healthcare, and banking in Kosovo.',
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary-dark to-primary-light text-white">
        <div className="container-custom section-padding">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Software and IT for Organizations That Can&apos;t Afford Failure
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              We deliver application software and IT support services to businesses and governmental organizations across Kosovo—with a core focus on security, data protection, and privacy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-secondary text-center">
                Discuss Your Project
              </Link>
              <Link href="/projects" className="btn-outline text-center">
                View Our Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="label-text mb-3">Who We Serve</p>
            <h2 className="heading-secondary">Serving Regulated Industries</h2>
            <p className="text-body max-w-2xl mx-auto">
              We work with organizations where reliability, security, and data integrity are mandatory.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card hover={true}>
              <div className="text-center">
                <div className="w-14 h-14 bg-ds-lightGray rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">Government</h3>
                <p className="text-sm">
                  Ministries, municipalities, and public institutions across Kosovo.
                </p>
              </div>
            </Card>
            <Card hover={true}>
              <div className="text-center">
                <div className="w-14 h-14 bg-ds-lightGray rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">Healthcare</h3>
                <p className="text-sm">
                  Hospitals, clinics, and health networks requiring reliable systems.
                </p>
              </div>
            </Card>
            <Card hover={true}>
              <div className="text-center">
                <div className="w-14 h-14 bg-ds-lightGray rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">Banking</h3>
                <p className="text-sm">
                  Banks, financial institutions, and payment systems.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-ds-lightGray section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="label-text mb-3">What We Do</p>
            <h2 className="heading-secondary">Our Services</h2>
            <p className="text-body max-w-2xl mx-auto">
              Software development, IT infrastructure, and managed services—with particular depth in healthcare and banking.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card title="Custom Software">
              <p>
                Application design and delivery for complex workflows. Case management, EHR, financial systems.
              </p>
            </Card>
            <Card title="IT Infrastructure">
              <p>
                WAN/LAN design, 24/7 monitoring, virtualization (VMware, Zero Client, Private Cloud).
              </p>
            </Card>
            <Card title="Managed Services">
              <p>
                Help desk outsourcing, user management, SLA-based maintenance for critical systems.
              </p>
            </Card>
            <Card title="Device Maintenance">
              <p>
                Support for ATMs, POS terminals, TCRs, kiosks, and other self-service devices.
              </p>
            </Card>
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Projects Preview */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="label-text mb-3">Our Work</p>
            <h2 className="heading-secondary">Selected Projects</h2>
            <p className="text-body max-w-2xl mx-auto">
              Systems we&apos;ve delivered across government, healthcare, and financial services.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Kosovo Health Information System', sector: 'Healthcare' },
              { name: 'Bank Card System', sector: 'Banking' },
              { name: 'Property Tax Management', sector: 'Government' },
              { name: 'Case Management System', sector: 'Government' },
              { name: 'Customer ID & Verification', sector: 'Banking' },
              { name: 'Dental Clinic EHR', sector: 'Healthcare' },
            ].map((project, index) => (
              <div
                key={index}
                className="bg-ds-lightGray border border-ds-borderGray rounded-lg p-5 hover:shadow-md transition-shadow"
              >
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                  {project.sector}
                </span>
                <h3 className="text-base font-semibold text-primary mt-2">{project.name}</h3>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/projects" className="btn-primary">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Discuss Your Project?</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Tell us what you need. We respond within one business day.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-secondary text-center">
              Contact Us
            </Link>
            <Link href="/about" className="bg-transparent border-2 border-accent hover:bg-accent text-accent hover:text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 text-center">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
