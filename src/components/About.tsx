import { CheckCircle } from "lucide-react";
import { SITE_INFO, IMAGES } from "../data/siteConfig";

const highlights = [
  "Hands-on workshops with industry professionals",
  "Five expert speakers in worship technology",
  "Covers Audio, Video, Lighting & Production",
  "Networking with churches across Winnipeg",
  "Practical takeaways you can implement immediately",
  "For all experience levels — beginners to pros",
];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full mb-4">
              About The Conference
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-950 mb-6 leading-tight">
              Equip Your Church with{" "}
              <span className="text-blue-600">Better Technology</span>
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              The <strong>{SITE_INFO.conferenceName}</strong> is designed for
              worship and media volunteers who serve in churches across
              Winnipeg. Whether you handle audio, video, lighting, or
              production — this event is for you!
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Join us on <strong>{SITE_INFO.date}</strong> from{" "}
              <strong>{SITE_INFO.time}</strong> for an afternoon packed with
              expert sessions, hands-on learning, and real community. Our goal
              is to raise the excellence level for everyone — whether you're
              just getting started or have years of experience.
            </p>

            {/* Highlights checklist */}
            <div className="grid sm:grid-cols-2 gap-3">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle
                    size={20}
                    className="text-blue-500 mt-0.5 flex-shrink-0"
                  />
                  <span className="text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-sky-200/50 to-blue-300/50 rounded-3xl blur-2xl" />
            {/* 📸 About section image — change in siteConfig.ts → IMAGES.aboutImage */}
            <img
              src={IMAGES.aboutImage}
              alt="Conference attendees in a large auditorium"
              className="relative rounded-2xl shadow-2xl shadow-blue-200/50 w-full object-cover aspect-[4/3]"
            />
            {/* Floating accent card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 border border-blue-100">
              <div className="text-3xl font-extrabold text-blue-600">
                Aug 8
              </div>
              <div className="text-sm text-gray-500 font-medium">
                {SITE_INFO.date}
              </div>
              <div className="text-sm text-gray-500">
                {SITE_INFO.time}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
