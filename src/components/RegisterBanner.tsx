import { ArrowRight } from "lucide-react";
import { REGISTRATION_URL, SITE_INFO, IMAGES } from "../data/siteConfig";

export default function RegisterBanner() {
  return (
    <section className="relative py-20 sm:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500" />
      {/* 📸 Banner background — change in siteConfig.ts → IMAGES.secondaryImage */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: `url('${IMAGES.secondaryImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 via-blue-500/60 to-sky-500/80" />

      {/* Content */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5">
          Ready to Transform Your{" "}
          <span className="text-blue-100">Worship Tech?</span>
        </h2>
        <p className="text-white/90 text-lg sm:text-xl mb-4 max-w-2xl mx-auto">
          Join us on {SITE_INFO.date} from {SITE_INFO.time} in{" "}
          {SITE_INFO.location} for an afternoon of learning, connection, and
          inspiration.
        </p>
        <p className="text-white/70 text-base mb-10 max-w-xl mx-auto">
          Bring your whole tech team — the more people who attend, the greater
          the impact on your church's production quality!
        </p>
        <a
          href={REGISTRATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 px-10 py-5 bg-white text-blue-700 font-extrabold text-lg rounded-full shadow-2xl hover:shadow-white/30 hover:-translate-y-1 transition-all duration-300"
        >
          Register on Eventbrite
          <ArrowRight
            size={22}
            className="group-hover:translate-x-1 transition-transform"
          />
        </a>
      </div>
    </section>
  );
}
