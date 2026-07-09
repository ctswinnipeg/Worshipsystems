import { Clock, Mic2, Users, Coffee } from "lucide-react";
import { SCHEDULE, SITE_INFO } from "../data/siteConfig";

const typeStyles = {
  keynote: {
    icon: Mic2,
    iconColor: "text-sky-400",
    badge: "bg-sky-400/20 text-sky-300",
    badgeText: "Keynote",
  },
  session: {
    icon: Users,
    iconColor: "text-blue-300",
    badge: "bg-blue-400/20 text-blue-300",
    badgeText: "Session",
  },
  break: {
    icon: Coffee,
    iconColor: "text-white/50",
    badge: "bg-white/10 text-white/50",
    badgeText: "Break",
  },
};

export default function Schedule() {
  return (
    <section
      id="schedule"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-blue-950 via-blue-900 to-blue-950 overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-sky-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-[150px]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-white/10 border border-white/20 text-sky-300 text-sm font-semibold rounded-full mb-4">
            Plan Your Experience
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Schedule <span className="text-sky-300"> Comming Soon</span> {/* HERE YOU CAN UPDATE THE NAME BACK TO Conference schedual. "Schedual" cahnge it with "Conference" and COming soon change back to "Schedual"*/}
          </h2>
          <p className="text-blue-200/80 text-lg max-w-2xl mx-auto">
            One power-packed afternoon of learning, networking, and inspiration.
          </p>
        </div>

        {/* Date & Time badge */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
            <span className="text-white font-bold">{SITE_INFO.date}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
            <span className="text-sky-300 font-semibold">{SITE_INFO.time}</span>
          </div>
        </div>

        
        {/* CHECK YOUR EMAIL FOR THIS PORTION OF THE CODE IF YOU WANT TO ADD SXHEDUAL DETAILS TO YOUR EVENT. PASTE IT HERE AND EDDIT CHANGES*/}

        
      </div>
    </section>
  );
}
