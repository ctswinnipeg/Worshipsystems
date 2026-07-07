/* ============================================
   WORSHIP SYSTEMS CONFERENCE WINNIPEG
   ============================================
   
   🔧 MAIN APP FILE
   
   This file assembles all sections of the website.
   Each section is a separate component for easy editing.
   
   📝 HOW TO EDIT CONTENT:
   - All text, images, links, and data are in:
     → src/data/siteConfig.ts
   
   📸 HOW TO CHANGE IMAGES:
   - Open src/data/siteConfig.ts
   - Find the IMAGES object
   - Replace URLs with your own image URLs
   - For local images: put them in /public/images/ and use "/images/filename.jpg"
   
   🎟️ HOW TO UPDATE EVENTBRITE LINK:
   - Open src/data/siteConfig.ts
   - Find REGISTRATION_URL
   - Replace with your Eventbrite event URL
   
   📞 HOW TO UPDATE CONTACT INFO:
   - Open src/data/siteConfig.ts
   - Find CONTACT_INFO
   - Update phone number and email
   
   ============================================ */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Topics from "./components/Topics";
import Schedule from "./components/Schedule";
import Speakers from "./components/Speakers";
import RegisterBanner from "./components/RegisterBanner";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation — sticky header */}
      <Navbar />

      {/* Hero Section — Main landing area with background image */}
      <Hero />

      {/* About — What the conference is about */}
      <About />

      {/* Topics — Conference tracks and sessions */}
      <Topics />

      {/* Schedule — Day-by-day conference agenda */}
      <Schedule />

      {/* Speakers — Featured speakers grid */}
      <Speakers />

      {/* Register Banner — Mid-page CTA to Eventbrite */}
      <RegisterBanner />

      {/* FAQ — Frequently asked questions accordion */}
      <FAQ />

      {/* Contact — Phone, email, and contact form */}
      <Contact />

      {/* Footer — Links and copyright */}
      <Footer />
    </div>
  );
}
