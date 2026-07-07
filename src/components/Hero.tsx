import { CalendarDays, MapPin, Clock, ArrowRight } from "lucide-react";
import { SITE_INFO, REGISTRATION_URL, IMAGES, STATS } from "../data/siteConfig";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800" />

      {/* 📸 Hero background image — change in siteConfig.ts → IMAGES.heroBackground */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url('${IMAGES.heroBackground}')` }}
      />

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/50 via-transparent to-blue-950/80" />

      {/* Decorative blurred circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-sky-400/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/15 rounded-full blur-[150px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[200px]" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center py-32">
        {/* Badge */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sky-300 text-sm font-medium mb-8">
          <CalendarDays size={16} />
          <span>{SITE_INFO.date}</span>
          <span className="w-1 h-1 rounded-full bg-sky-400" />
          <Clock size={16} />
          <span>{SITE_INFO.time}</span>
          <span className="w-1 h-1 rounded-full bg-sky-400" />
          <MapPin size={16} />
          <span>{SITE_INFO.location}</span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
          <span className="block">Worship Systems</span>
          <span className="block bg-gradient-to-r from-sky-300 via-blue-300 to-sky-200 bg-clip-text text-transparent">
            Conference
          </span>
          <span className="block text-2xl sm:text-3xl md:text-4xl font-semibold text-white/80 mt-2">
            Winnipeg {SITE_INFO.year}
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-blue-100/90 max-w-2xl mx-auto mb-10 leading-relaxed">
          {SITE_INFO.tagline}. An afternoon of keynotes, workshops, and hands-on
          learning for worship and media volunteers.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href={REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-sky-400 to-blue-500 text-white font-bold text-lg rounded-full shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1 transition-all duration-300"
          >
            Register on Eventbrite
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a
            href="#about"
            className="px-8 py-4 border-2 border-white/30 text-white font-semibold text-lg rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300"
          >
            Learn More
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {STATS.map((stat, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-4 py-5"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-blue-200/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
