import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold mb-4">DATASYSTEMS</h3>
            <p className="text-sm text-gray-400 leading-relaxed max-w-md">
              Software Development & IT Consulting. Delivering application software and
              support services to businesses and governmental organizations in Kosovo.
            </p>
            <div className="mt-6 space-y-2 text-sm text-gray-400">
              <p>Rr. Agim Ramadani, Prishtina, 10000, Kosovo</p>
              <p>
                <a href="mailto:info@datasystems-group.com" className="hover:text-accent transition-colors">
                  info@datasystems-group.com
                </a>
              </p>
              <p>
                <a href="tel:+38138223767" className="hover:text-accent transition-colors">
                  +381 38 22 37 67
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-gray-300 hover:text-accent transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-gray-300 hover:text-accent transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-sm text-gray-300 hover:text-accent transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-gray-300 hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services#software" className="text-sm text-gray-300 hover:text-accent transition-colors">
                  Custom Software
                </Link>
              </li>
              <li>
                <Link href="/services#infrastructure" className="text-sm text-gray-300 hover:text-accent transition-colors">
                  IT Infrastructure
                </Link>
              </li>
              <li>
                <Link href="/services#managed" className="text-sm text-gray-300 hover:text-accent transition-colors">
                  Managed Services
                </Link>
              </li>
              <li>
                <Link href="/services#maintenance" className="text-sm text-gray-300 hover:text-accent transition-colors">
                  Device Maintenance
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-light mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-500">
              &copy; {currentYear} DATASYSTEMS LLC. All rights reserved.
            </p>
            <p className="text-sm text-gray-500">
              Prishtina, Kosovo
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
