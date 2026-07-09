import { REGISTRATION_URL } from "../data/siteConfig";
import { SPEAKERS } from "../data/Headshots/index";


export default function Speakers() {
  return (
    <section
      id="speakers"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-white via-blue-50/30 to-white overflow-hidden"
    >
      {/* Decorative */}
      <div className="absolute top-10 right-0 w-72 h-72 bg-sky-100/40 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full mb-4">
            Learn From The Best
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-950 mb-4">
            Our <span className="text-blue-600">Speakers</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Five impactful speakers bringing their unique expertise in worship
            technology to help your church thrive.
          </p>
        </div>

        {/* Speaker Cards
            ────────────────────────────────────────
            📸 HOW TO CHANGE SPEAKER PHOTOS:
            Open src/data/siteConfig.ts and find the SPEAKERS array.
            Replace the "image" URL for each speaker with your own photo URL.
            For local photos, place them in /public/images/speakers/ and use:
              image: "/images/speakers/speaker-name.jpg"
            ──────────────────────────────────────── */}
        <div className="flex flex-wrap justify-center gap-8">
          {SPEAKERS.map((speaker, i) => (
            <div
              key={i}
              className="group text-center w-full sm:w-[calc(50%-1rem)] lg:w-[calc(20%-1.6rem)] min-w-[200px]"
            >
              {/* Photo */}
              <div className="relative mx-auto w-40 h-40 mb-5">
                <div className="absolute -inset-2 bg-gradient-to-br from-sky-300 to-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md" />
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  className="relative w-full h-full rounded-full object-cover border-4 border-white shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                />
              </div>

              {/* Info */}
              <h3 className="text-lg font-bold text-blue-950 mb-1">
                {speaker.name}
              </h3>
              <p className="text-blue-600 text-sm font-semibold mb-2">
                {speaker.role}
              </p>
              {speaker.organization && (
                <p className="text-gray-500 text-xs mb-2">
                  {speaker.organization}
                </p>
              )}
              <p className="text-gray-600 text-sm leading-relaxed">
                {speaker.bio}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a
            href={REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-full shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300"
          >
            Secure Your Spot
          </a>
        </div>
      </div>
    </section>
  );
}
