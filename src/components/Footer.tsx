import { SITE_INFO, CONTACT_INFO, NAV_LINKS, REGISTRATION_URL } from "../data/siteConfig";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-xl font-bold text-white mb-3">
              {SITE_INFO.shortName}
            </h3>
            <p className="text-blue-300/60 text-sm leading-relaxed mb-4">
              {SITE_INFO.tagline}. Join us in {SITE_INFO.location} for an
              unforgettable conference experience.
            </p>
            <p className="text-blue-300/60 text-sm">
              {SITE_INFO.date} · {SITE_INFO.time}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-blue-300/60 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="text-blue-300/60 hover:text-white text-sm transition-colors"
                >
                  📞 {CONTACT_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-blue-300/60 hover:text-white text-sm transition-colors"
                >
                  ✉️ {CONTACT_INFO.email}
                </a>
              </li>
              <li className="text-blue-300/60 text-sm">
                📍 {SITE_INFO.location}
              </li>
            </ul>
          </div>

          {/* Register */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Register
            </h4>
            <p className="text-blue-300/60 text-sm mb-4">
              Don't miss out — secure your spot today!
            </p>
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-sky-400 to-blue-500 text-white text-sm font-bold rounded-full shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all"
            >
              Register Now
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-blue-300/40 text-sm">
            © {currentYear} {SITE_INFO.conferenceName}. All rights reserved.
          </p>
          <p className="text-blue-300/30 text-xs">
            Empowering churches through technology
          </p>
        </div>
      </div>
    </footer>
  );
}
