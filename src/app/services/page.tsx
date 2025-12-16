import PageHero from '@/components/PageHero';
import Link from 'next/link';

export const metadata = {
  title: 'Services',
  description: 'Custom software development, IT infrastructure, managed services, and device maintenance for government, healthcare, and banking.',
};

const services = [
  {
    id: 'software',
    title: 'Custom Software Development',
    description: 'End-to-end application software design and delivery for organizations with complex processes.',
    features: [
      'Business process analysis and requirements documentation',
      'Custom application design and development',
      'System integration with existing infrastructure',
      'Deployment and go-live support',
      'Ongoing maintenance and enhancements',
    ],
    applications: [
      'Case management and workflow systems',
      'Electronic health records (EHR)',
      'Financial and accounting platforms',
      'Citizen service portals',
      'Management information systems (MIS)',
    ],
  },
  {
    id: 'infrastructure',
    title: 'IT Infrastructure & Network Services',
    description: 'Design, implementation, and 24/7 monitoring of network infrastructure and virtualized environments.',
    features: [
      'WAN/LAN design and implementation',
      '24/7 network monitoring and maintenance',
      'Virtualization solutions (VMware, PC over IP, Zero Client)',
      'Private cloud design and management',
      'Infrastructure troubleshooting and optimization',
    ],
    applications: [],
  },
  {
    id: 'managed',
    title: 'Managed Services & Help Desk',
    description: 'Outsourced IT operations including help desk support, user management, and SLA-based maintenance.',
    features: [
      'Help desk outsourcing',
      'User management outsourcing',
      'Application managed services',
      'SLA-based maintenance contracts',
      'Escalation handling and incident resolution',
    ],
    applications: [],
  },
  {
    id: 'maintenance',
    title: 'Device & Hardware Maintenance',
    description: 'Maintenance services for self-service banking hardware and point-of-sale infrastructure.',
    features: [
      'ATM maintenance',
      'POS terminal support',
      'TCR (Teller Cash Recycler) maintenance',
      'Kiosk and self-service device servicing',
      'Preventive maintenance and break-fix response',
    ],
    applications: [],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        subtitle="Our Services"
        title="Software and IT Services for High-Stakes Environments"
        description="We provide software development and IT services to businesses and governmental organizations—with particular experience in healthcare, banking, and public sector environments."
      />

      {/* Services List */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`section-padding ${index % 2 === 0 ? 'bg-white' : 'bg-ds-lightGray'}`}
        >
          <div className="container-custom">
            <div className="max-w-4xl">
              <h2 className="heading-secondary">{service.title}</h2>
              <p className="text-body mb-8">{service.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-4">What we deliver</h3>
                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-ds-textGray text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {service.applications.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-4">What we build</h3>
                    <ul className="space-y-3">
                      {service.applications.map((app, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          <span className="text-ds-textGray text-sm">{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="bg-primary text-white section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Tell us about your project. We&apos;ll get back to you within one business day.
          </p>
          <Link href="/contact" className="btn-secondary">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
