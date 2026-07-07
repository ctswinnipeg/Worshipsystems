/* ============================================
   WORSHIP SYSTEMS CONFERENCE WINNIPEG
   ============================================
   
   🔧 SITE CONFIGURATION FILE
   
   This file contains ALL editable content for the website.
   To update the site, simply change the values below.
   
   ============================================ */

/* ──────────────────────────────────────────────
   📌 GENERAL SITE INFO
   Change the conference name, dates, location, etc.
   ────────────────────────────────────────────── */
export const SITE_INFO = {
  conferenceName: "Worship Systems Conference Winnipeg",
  shortName: "WSC Winnipeg",
  tagline: "Empowering Churches Through Technology",
  description:
    "Join us for the premier worship technology conference in Winnipeg. Learn, connect, and grow with fellow worship leaders and tech professionals.",
  date: "August 8, 2026", // 📅 Update the event date here
  time: "12:00 PM – 5:00 PM", // ⏰ Update the event time here
  location: "Winnipeg, MB, Canada", // 📍 Update the venue/city here
  venue: "TBD – Venue to be announced", // 🏛️ Update venue name here
  year: "2026",
};

/* ──────────────────────────────────────────────
   🔗 REGISTRATION / EVENTBRITE LINK
   Replace this URL with your actual Eventbrite link
   ────────────────────────────────────────────── */
export const REGISTRATION_URL =
  "https://www.eventbrite.ca/e/worship-systems-conference-winnipeg-2026-tickets-1991739238679";

/* ──────────────────────────────────────────────
   📞 CONTACT INFORMATION
   Update phone, email, and social links
   ────────────────────────────────────────────── */
export const CONTACT_INFO = {
  phone: "431-336-1978",
  phoneRaw: "4313361978", // For tel: link (no dashes)
  email: "worshipsystems@gmail.com",
  // 🌐 Add social media links below (leave empty string "" to hide)
  socials: {
    facebook: "",
    instagram: "",
    twitter: "",
    youtube: "",
  },
};

/* ──────────────────────────────────────────────
   📸 PHOTOS / IMAGES
   
   HOW TO CHANGE IMAGES:
   1. Replace the URL strings below with your own image URLs
   2. For local images: place them in the /public/images/ folder
      and reference them as "/images/your-photo.jpg"
   3. For external images: paste the full URL
   
   RECOMMENDED IMAGE SIZES:
   - Hero background: 1920x1080 or larger (landscape)
   - Speaker photos: 400x400 (square, for circular crop)
   - About section: 1200x800 (landscape)
   - Gallery photos: 800x600 (landscape)
   ────────────────────────────────────────────── */
export const IMAGES = {
  // 🖼️ HERO SECTION — Main background image at top of page
  heroBackground:
    "https://images.pexels.com/photos/36425621/pexels-photo-36425621.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",

  // 🖼️ ABOUT SECTION — Image shown in the "About" area
  aboutImage:
    "https://images.pexels.com/photos/20173227/pexels-photo-20173227.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",

  // 🖼️ SECONDARY IMAGE — Used in the registration banner section
  secondaryImage:
    "https://images.pexels.com/photos/12044265/pexels-photo-12044265.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
};

/* ──────────────────────────────────────────────
   📋 NAVIGATION LINKS
   Update section IDs if you rename sections
   ────────────────────────────────────────────── */
export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Topics", href: "#topics" },
  { label: "Schedule", href: "#schedule" },
  { label: "Speakers", href: "#speakers" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

/* ──────────────────────────────────────────────
   🎯 CONFERENCE TOPICS / TRACKS
   These match the four key areas mentioned in the FAQ:
   Audio, Video, Lighting, and Production
   ────────────────────────────────────────────── */
export const TOPICS = [
  {
    icon: "🎵", // Emoji icon (or replace with Lucide icon name)
    title: "Audio",
    description:
      "Mixing, EQ, signal flow, in-ear monitoring, speaker placement, and creating immersive worship audio experiences for your congregation.",
  },
  {
    icon: "📺",
    title: "Video",
    description:
      "Cameras, live switching, streaming workflows, multi-camera setups, and online service delivery for maximum engagement and outreach.",
  },
  {
    icon: "💡",
    title: "Lighting",
    description:
      "Stage design, DMX control, LED walls, creative visual elements, and how to design compelling lighting environments that enhance worship.",
  },
  {
    icon: "🎬",
    title: "Production",
    description:
      "Service planning, team coordination, production workflows, cue sheets, and the art of running a seamless worship service from start to finish.",
  },
];

/* ──────────────────────────────────────────────
   📅 CONFERENCE SCHEDULE
   Single-day event: August 8, 2026 — 12:00 PM to 5:00 PM
   ────────────────────────────────────────────── */
export const SCHEDULE = [
  {
    time: "12:00 PM",
    title: "Registration & Welcome",
    description: "Check in, grab your badge, and connect with fellow attendees before we kick things off.",
    type: "break" as const,
  },
  {
    time: "12:30 PM",
    title: "Opening Keynote",
    description:
      "An inspiring look at where worship technology is headed and how your church can raise its level of excellence.",
    type: "keynote" as const,
  },
  {
    time: "1:15 PM",
    title: "Session Block A — Audio & Video",
    description:
      "Audio: Mixing, EQ, and signal flow essentials. Video: Cameras, live switching, and streaming best practices.",
    type: "session" as const,
  },
  {
    time: "2:15 PM",
    title: "Break & Networking",
    description: "Take a breather, connect with speakers and fellow attendees, and explore resources.",
    type: "break" as const,
  },
  {
    time: "2:45 PM",
    title: "Session Block B — Lighting & Production",
    description:
      "Lighting: Stage design and DMX control. Production: Service planning and team coordination.",
    type: "session" as const,
  },
  {
    time: "3:45 PM",
    title: "Panel Discussion: Building Your Tech Team",
    description:
      "Hear from all five speakers on recruiting, training, and empowering tech volunteers at your church.",
    type: "keynote" as const,
  },
  {
    time: "4:30 PM",
    title: "Closing Remarks & Send-Off",
    description:
      "Key takeaways, next steps, and building a lasting network of resources for your worship tech journey.",
    type: "break" as const,
  },
];

/* ──────────────────────────────────────────────
   🎤 SPEAKERS
   
   HOW TO UPDATE SPEAKER PHOTOS:
   - Replace the "image" URL with your speaker's photo
   - For best results, use square images (400x400 px)
   - For local images, place in /public/images/speakers/
     and use "/images/speakers/speaker-name.jpg"
   ────────────────────────────────────────────── */
export const SPEAKERS = [
  {
    name: "Joshua Alonge",
    role: "Worship Technology Expert",
    organization: "", // 📝 Add organization if known
    // 📸 Replace this URL with Joshua Alonge's actual photo
    image:
      "D:\Headshots/joshua.jpg",
    bio: "Bringing unique expertise in worship technology to help churches elevate their production quality.",
  },
  {
    name: "Wole Adebari",
    role: "Worship Technology Expert",
    organization: "", // 📝 Add organization if known
    // 📸 Replace this URL with Wole Adebari's actual photo
    image:
      "D:\Headshots/wole.jpg",
    bio: "Passionate about equipping church tech teams with the knowledge and skills they need to serve with excellence.",
  },
  {
    name: "Kunle Oluwasanmi",
    role: "Worship Technology Expert",
    organization: "", // 📝 Add organization if known
    // 📸 Replace this URL with Kunle Oluwasanmi's actual photo
    image:
      "D:\Headshots/kunle.jpg",
    bio: "Sharing practical insights on worship systems, helping churches create impactful worship experiences.",
  },
  {
    name: "Sola Oluyemi",
    role: "Worship Technology Expert",
    organization: "", // 📝 Add organization if known
    // 📸 Replace this URL with Sola Oluyemi's actual photo
    image:
      "D:\Headshots/sola.jpg",
    bio: "Dedicated to raising the standard of worship technology in churches across Winnipeg and beyond.",
  },
  {
    name: "Beston Uche",
    role: "FOH Engineer and Host of Worship Systems Conference",
    organization: "", // 📝 Add organization if known
    // 📸 Replace this URL with Beston Uche's actual photo
    image:
      "D:\Headshots/beston.jpg",
    bio: "Committed to empowering worship and media volunteers with practical, hands-on knowledge they can apply immediately.",
  },
];

/* ──────────────────────────────────────────────
   ❓ FAQ SECTION
   Add or remove questions as needed
   ────────────────────────────────────────────── */
export const FAQ_ITEMS = [
  {
    question: "Who is this event for?",
    answer:
      "The Worship Systems Conference is designed for worship and media volunteers who serve in churches across Winnipeg. Whether you handle audio, video, lighting, or production — this event is for you!",
  },
  {
    question: "Can I bring my team?",
    answer:
      "Absolutely! We encourage you to bring your entire tech volunteer team. The more people who attend, the greater the impact on your church's production quality.",
  },
  {
    question: "Is there a cost to attend?",
    answer:
      "Yes, registration is done through Eventbrite. Visit our registration page for the latest information on pricing and availability.",
  },
  {
    question: "What topics will be covered?",
    answer:
      "The summit covers four key areas: Audio (mixing, EQ, signal flow), Video (cameras, live switching, streaming), Lighting (stage design, DMX), and Production (service planning, team coordination).",
  },
  {
    question: "How many speakers will there be?",
    answer:
      "We have five impactful speakers lined up: Joshua Alonge, Wole Adebari, Kunle Oluwasanmi, Sola Oluyemi, and Beston Uche. They are all bringing their unique expertise in worship technology.",
  },
  {
    question: "Will there be resources after the event?",
    answer:
      "Yes! One of the key goals of the summit is to build a lasting network of resources for all attendees, including video content and human resources that you can tap into long after the event.",
  },
  {
    question: "Do I need to be experienced to attend?",
    answer:
      "Not at all! The summit is designed for volunteers at all levels — whether you're just getting started or have years of experience. Our goal is to raise the excellence level for everyone.",
  },
];

/* ──────────────────────────────────────────────
   📊 STATS / HIGHLIGHTS
   Numbers shown on the landing page
   ────────────────────────────────────────────── */
export const STATS = [
  { value: "1", label: "Day" },
  { value: "5", label: "Speakers" },
  { value: "4", label: "Key Topics" },
  { value: "5hrs", label: "Of Learning" },
];
