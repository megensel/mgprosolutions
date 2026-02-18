'use client';
import { Mail, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';
import { scrollToSection } from '@/utils/scrollTo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div>
              <img
                src="/images/logo-white.png"
                alt="MG Professional Solutions"
                className="h-12 w-auto"
              />
            </div>
            <p className="text-sm text-gray-400">
              Transforming small businesses with AI-powered solutions and enterprise technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'Services', 'About', 'Benefits', 'Contact'].map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>AI Technologies</li>
              <li>Process Automation</li>
              <li>Web Development</li>
              <li>IT Services</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-sm text-gray-400">
                <Mail size={16} />
                <span>info@mgprosolutions.com</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-gray-400">
                <MapPin size={16} className="mt-1" />
                <span>Mid Michigan</span>
              </li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a
                href="https://linkedin.com/company/mgprosolutions"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://twitter.com/mgprosolutions"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://facebook.com/mgprosolutions"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>
            &copy; {currentYear} MG Professional Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
