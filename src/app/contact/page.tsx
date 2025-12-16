'use client';

import { useState } from 'react';
import PageHero from '@/components/PageHero';

const projectTypes = [
  'Custom Software Development',
  'IT Infrastructure',
  'Managed Services',
  'Device Maintenance',
  'Other',
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (submitted) {
    return (
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-xl mx-auto text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="heading-secondary">Message Sent</h1>
            <p className="text-body mb-8">
              Thank you for reaching out. We&apos;ll get back to you within one business day.
            </p>
            <a href="/" className="btn-primary">
              Back to Home
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHero
        subtitle="Contact"
        title="Let's Discuss Your Project"
        description="Tell us what you're working on. Whether you have a detailed RFP or just an early idea, we'll get back to you within one business day."
      />

      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">
                      Your name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-ds-borderGray rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="organization" className="block text-sm font-medium text-primary mb-2">
                      Organization *
                    </label>
                    <input
                      type="text"
                      id="organization"
                      name="organization"
                      required
                      value={formData.organization}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-ds-borderGray rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-ds-borderGray rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-primary mb-2">
                      Phone (optional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-ds-borderGray rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-sm font-medium text-primary mb-2">
                    Project type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-ds-borderGray rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-colors bg-white"
                  >
                    <option value="">Select a project type</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">
                    Tell us about your project *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-ds-borderGray rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-colors resize-none"
                    placeholder="What are you trying to accomplish? What's your timeline?"
                  />
                </div>

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:pl-8">
              <div className="sticky top-24">
                <h2 className="heading-tertiary">Alternative contact</h2>
                <p className="text-body mb-8">
                  Prefer email or phone? Reach us directly.
                </p>

                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ds-textMuted mb-2">
                      Email
                    </p>
                    <a
                      href="mailto:info@datasystems-group.com"
                      className="text-lg text-primary hover:text-accent transition-colors"
                    >
                      info@datasystems-group.com
                    </a>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ds-textMuted mb-2">
                      Phone
                    </p>
                    <p className="text-lg text-primary">
                      <a href="tel:+38138223767" className="hover:text-accent transition-colors">
                        +381 38 22 37 67
                      </a>
                    </p>
                    <p className="text-lg text-primary">
                      <a href="tel:+37745434544" className="hover:text-accent transition-colors">
                        +377 45 43 45 44
                      </a>
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ds-textMuted mb-2">
                      Office
                    </p>
                    <p className="text-lg text-primary">
                      Rr. Agim Ramadani<br />
                      Prishtina, 10000<br />
                      Kosovo
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
