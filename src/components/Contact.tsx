import { Phone, Mail, MapPin, Clock, CalendarDays, Send } from "lucide-react";
import { CONTACT_INFO, SITE_INFO, REGISTRATION_URL } from "../data/siteConfig";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  /*
   * 📧 CONTACT FORM BEHAVIOR:
   * When the user clicks "Send Message", this opens their default
   * email client (Gmail, Outlook, Apple Mail, etc.) with a pre-filled
   * email addressed to worshipsystemsconference@gmail.com.
   *
   * The subject line includes the sender's name, and the body includes
   * their name, email, and message so you can easily reply.
   *
   * If you want to use a different form handler (e.g., Formspree,
   * Netlify Forms, or a custom API), replace the handleSubmit function.
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `WSC Winnipeg Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-blue-950 via-blue-900 to-blue-950 overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-sky-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-white/10 border border-white/20 text-sky-300 text-sm font-semibold rounded-full mb-4">
            Get In Touch Or Volunteer With Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Contact <span className="text-sky-300">Us</span>
          </h2>
          <p className="text-blue-200/80 text-lg max-w-2xl mx-auto">
            Have questions about the conference? We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">
              Reach Out Anytime
            </h3>
            <p className="text-blue-200/70 mb-8 leading-relaxed">
              Whether you have questions about registration, want to bring your
              whole team, or just want to learn more about the{" "}
              {SITE_INFO.conferenceName}, don't hesitate to reach out.
            </p>

            <div className="space-y-6">
              {/* Phone */}
              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-sky-500/20 flex items-center justify-center group-hover:bg-sky-500/30 transition-colors">
                  <Phone size={20} className="text-sky-400" />
                </div>
                <div>
                  <div className="text-sm text-blue-300/60 font-medium">
                    Phone
                  </div>
                  <div className="text-white font-semibold group-hover:text-sky-300 transition-colors">
                    {CONTACT_INFO.phone}
                  </div>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <Mail size={20} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-sm text-blue-300/60 font-medium">
                    Email
                  </div>
                  <div className="text-white font-semibold group-hover:text-blue-300 transition-colors">
                    {CONTACT_INFO.email}
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                  <MapPin size={20} className="text-indigo-400" />
                </div>
                <div>
                  <div className="text-sm text-blue-300/60 font-medium">
                    Location
                  </div>
                  <div className="text-white font-semibold">
                    {SITE_INFO.location}
                  </div>
                </div>
              </div>

              {/* Date & Time */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center">
                  <CalendarDays size={20} className="text-violet-400" />
                </div>
                <div>
                  <div className="text-sm text-blue-300/60 font-medium">
                    Date & Time
                  </div>
                  <div className="text-white font-semibold">
                    {SITE_INFO.date}
                  </div>
                  <div className="text-blue-200/60 text-sm flex items-center gap-1">
                    <Clock size={12} />
                    {SITE_INFO.time}
                  </div>
                </div>
              </div>
            </div>

            {/* Register CTA */}
            <div className="mt-10 p-6 bg-white/5 border border-white/10 rounded-2xl">
              <h4 className="text-white font-bold mb-2">
                Ready to Join?
              </h4>
              <p className="text-blue-200/60 text-sm mb-4">
                Secure your spot at the conference today.
              </p>
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-sky-400 to-blue-500 text-white font-bold rounded-full shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 text-sm"
              >
                Register on Eventbrite
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form
              onSubmit={handleSubmit}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8"
            >
              <h3 className="text-xl font-bold text-white mb-6">
                For inquiry or volunteering, Send us a message 
              </h3>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-blue-200/80 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-sky-400/50 focus:border-sky-400/50 transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-blue-200/80 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-sky-400/50 focus:border-sky-400/50 transition-all"
                    placeholder="john@church.org"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-blue-200/80 mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-sky-400/50 focus:border-sky-400/50 transition-all resize-none"
                    placeholder="Tell us how we can help..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-sky-400 to-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Send size={18} />
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
