import { SITE, NAV_LINKS } from "@/lib/constants";
import { ExternalLink, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-max section-padding !pb-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-h3-mobile md:text-h3 mb-4">
              {SITE.name}
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Strategic mortgage solutions backed by an MBA in Finance, $1B+ funded, and a commitment to putting your financial goals first.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-body-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-gold transition-colors text-body-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-body-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-body-sm">
              <li>
                <a
                  href={`tel:${SITE.phone}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-gold transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-gold transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                {SITE.address}
              </li>
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-gold transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8">
          <p className="text-body-sm text-gray-500 mb-2">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="text-body-sm text-gray-600 leading-relaxed">
            {SITE.brokerageDisclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
