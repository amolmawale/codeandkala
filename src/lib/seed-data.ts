import type { SiteSettings } from "./types";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brand_name: "Code & कला",
  tagline: "Where Creativity Meets Technology.",
  hero_headline: "Turning Your Ideas Into Digital Experiences.",
  hero_subheadline:
    "We create beautiful websites, personalised digital invitations, and creative brand designs that make your ideas stand out.",
  hero_badge: "Creative Digital Agency · Websites, Invitations & Brand Craft",
  about_headline:
    "Where soulful artistry meets modern engineering for moments and brands that matter.",
  about_body:
    "Code & कला is a creative digital agency born from the union of Code (clean, responsive technology) and कला (timeless artistic craft). We partner with families, hosts, founders, and growing businesses to design meaningful digital invitations, bespoke websites, and memorable brand identities.",
  announcement_banner:
    "Now accepting bookings for bespoke Wedding & Celebration Digital Invitations and Brand Websites.",
  contact_email: "codeandkala@gmail.com",
  whatsapp_number: "919850465360",
  whatsapp_display: "+91 98504 65360",
  location: "Mumbai,India · Serving Clients Worldwide",
  working_hours: "Mon – Sat, 10:00 AM – 7:00 PM IST",
  instagram_url: "https://www.instagram.com/codeandkala?lqvp=MWtzOGd0ZG03ZG94MQ%3D%3D&utm_source=qr",
  behance_url: "https://www.behance.net/codeandkala",
  pinterest_url: "https://www.pinterest.com/codeandkala/",
  linkedin_url: "",
  youtube_url: "",
};

export const INITIAL_SERVICES = [
  {
    slug: "website-development",
    title: "Website Development",
    tagline: "Fast, responsive, conversion-ready websites built to elevate your presence.",
    description:
      "We design and engineer custom websites tailored to your brand story—combining refined visual typography, smooth micro-interactions, SEO foundations, and rock-solid performance across mobile, tablet, and desktop.",
    features: [
      "Business Websites",
      "Portfolio Websites",
      "Landing Pages",
      "Personal Websites",
    ],
    icon_name: "Code2",
    href: "/services/website-development",
    image_url: "/artwork/service-web.svg",
    sort_order: 1,
    is_active: true,
  },
  {
    slug: "digital-invitations",
    title: "Digital Invitation Websites",
    tagline: "Interactive, shareable celebration websites crafted for life's finest milestones.",
    description:
      "Move beyond static PDFs. Our bespoke digital invitation websites feature live countdowns, multi-event itineraries, Google Maps venue directions, RSVP forms, photo galleries, and effortless WhatsApp sharing.",
    features: [
      "Wedding Invitations",
      "Birthday Invitations",
      "Engagement Invitations",
      "Anniversary Invitations",
      "Save the Date Websites",
      "Special Occasion Invitations",
    ],
    icon_name: "Sparkles",
    href: "/digital-invitations",
    image_url: "/artwork/service-invitations.svg",
    sort_order: 2,
    is_active: true,
  },
  {
    slug: "graphic-design-branding",
    title: "Graphic Design & Branding",
    tagline: "Distinctive visual identities and collateral that leave a lasting impression.",
    description:
      "From thoughtful logo marks and cohesive brand systems to social media templates and print-ready stationery, we craft visual identities rooted in clarity, warmth, and cultural sophistication.",
    features: [
      "Logo Design",
      "Brand Identity",
      "Social Media Graphics",
      "Business Cards",
      "Brochures and Promotional Designs",
    ],
    icon_name: "Palette",
    href: "/portfolio?type=branding",
    image_url: "/artwork/service-branding.svg",
    sort_order: 3,
    is_active: true,
  },
];

export const INITIAL_CATEGORIES = [
  {
    slug: "wedding",
    name: "Wedding Invitations",
    short_description:
      "Heritage Indian, royal palace, botanical floral, and editorial minimalist wedding websites with full ceremony itineraries & RSVP.",
    description:
      "Celebrate your union with a bespoke digital wedding invitation website. Share your love story, Haldi-Mehendi-Sangeet-Wedding schedules, dress codes, venue maps, travel tips, and interactive RSVPs in one effortless link.",
    subcategories: [
      "Traditional Indian Wedding",
      "Royal Wedding",
      "Floral Wedding",
      "Minimalist Wedding",
      "Modern Wedding",
      "Luxury Wedding",
    ],
    image_url: "/artwork/cat-wedding.svg",
    accent_color: "#B9684B",
    sort_order: 1,
    is_featured: true,
  },
  {
    slug: "birthday",
    name: "Birthday Invitations",
    short_description:
      "Playful kids themes, magical first birthdays, princess & superhero worlds, and chic minimalist adult birthday sites.",
    description:
      "Make every birthday feel unforgettable before the party even begins. Whether it's a whimsical first birthday, a superhero adventure, or an intimate milestone dinner, we craft joyful interactive invitation websites.",
    subcategories: [
      "Kids Birthday",
      "First Birthday",
      "Princess Theme",
      "Superhero Theme",
      "Minimal Birthday",
      "Adult Birthday",
    ],
    image_url: "/artwork/cat-birthday.svg",
    accent_color: "#C47D55",
    sort_order: 2,
    is_featured: true,
  },
  {
    slug: "engagement",
    name: "Engagement Invitations",
    short_description:
      "Romantic ring-ceremony and Save-the-Date websites in elegant, floral, traditional, and modern aesthetics.",
    description:
      "Announce your 'Yes' with grace. Our engagement invitation websites pair editorial photography, couple timelines, countdown timers, and one-tap RSVP confirmations designed for seamless mobile viewing.",
    subcategories: [
      "Elegant Engagement",
      "Floral Engagement",
      "Traditional Engagement",
      "Modern Engagement",
    ],
    image_url: "/artwork/cat-engagement.svg",
    accent_color: "#A85C46",
    sort_order: 3,
    is_featured: true,
  },
  {
    slug: "anniversary",
    name: "Anniversary Invitations",
    short_description:
      "Timeless digital tributes for romantic milestones, wedding anniversaries, Silver Jubilees, and Golden Jubilees.",
    description:
      "Honour years of togetherness with a memory-rich anniversary invitation website—complete with milestone photo timelines, family blessings, event details, and warm guest wishes.",
    subcategories: [
      "Romantic Anniversary",
      "Wedding Anniversary",
      "Silver Jubilee",
      "Golden Jubilee",
    ],
    image_url: "/artwork/cat-anniversary.svg",
    accent_color: "#9A6B4C",
    sort_order: 4,
    is_featured: true,
  },
  {
    slug: "special-occasions",
    name: "Other Special Occasions",
    short_description:
      "Custom digital invitations for Baby Showers, Housewarmings, Naming Ceremonies, Graduations, and Festive Gatherings.",
    description:
      "Every meaningful gathering deserves a warm welcome. From Griha Pravesh and Namkaran ceremonies to baby showers, graduations, Diwali soirées, and fully custom celebrations, we design invitations to match your occasion.",
    subcategories: [
      "Baby Shower",
      "Housewarming",
      "Naming Ceremony",
      "Graduation",
      "Festival Celebrations",
      "Custom Invitations",
    ],
    image_url: "/artwork/cat-special.svg",
    accent_color: "#8B5E4B",
    sort_order: 5,
    is_featured: true,
  },
];

/** Sample portfolio rows that were seeded without a deployed live demo. */
export const UNDEPLOYED_SAMPLE_SLUGS = [
  "royal-udaipur-wedding",
  "marigold-traditional-wedding",
  "botanical-floral-wedding",
  "atelier-minimal-wedding",
  "little-star-first-birthday",
  "royal-princess-birthday",
  "soiree-thirty-birthday",
  "eternal-promise-engagement",
  "silver-jubilee-25",
  "griha-pravesh-warm-home",
  "blooming-baby-shower",
  "mitti-ceramics-studio",
  "aarav-architect-portfolio",
  "kesar-botanicals-branding",
  "kala-stationery-suite",
] as const;

export const INITIAL_PORTFOLIO_ITEMS = [
  {
    slug: "wedding-invitation-live-demo",
    title: "Wedding Invitation — Live Showcase",
    type: "invitation" as const,
    category_slug: "wedding",
    category_label: "Wedding Invitations",
    subcategory: "Traditional Indian Wedding",
    short_description:
      "Complete interactive digital wedding invitation website with live countdown, ceremony schedule, venue map, and mobile-first experience.",
    description:
      "A live interactive wedding invitation website sample crafted by Code & कला. Explore the full live experience including event details, smooth animations, and effortless WhatsApp sharing.",
    image_url: "/artwork/demo-royal-wedding.svg",
    demo_url: "https://weddinginvitationdemo1.vercel.app/",
    is_sample: true,
    is_featured: true,
    tags: ["Live Demo", "Wedding", "Mobile-First", "Interactive"],
    palette: ["#F7F3ED", "#B9684B", "#D4A857", "#242424"],
    sort_order: 0,
  },
  {
    slug: "royal-palace-wedding-live-demo",
    title: "Royal Palace Wedding — Live Showcase",
    type: "invitation" as const,
    category_slug: "wedding",
    category_label: "Wedding Invitations",
    subcategory: "Royal Wedding",
    short_description:
      "Royal Udaipur wedding invitation website with family blessings, multi-day ceremony schedule, venue details, countdown, and mobile-first sharing.",
    description:
      "A live interactive royal palace wedding invitation website sample crafted by Code & कला. Explore the full Udaipur celebration experience including Mehendi, Sangeet, Haldi, Shubh Vivah, reception details, and effortless WhatsApp sharing.",
    image_url: "/artwork/demo-royal-palace-wedding.svg",
    demo_url: "https://weddinginvitationdemo2.vercel.app/",
    is_sample: true,
    is_featured: true,
    tags: ["Live Demo", "Royal Wedding", "Udaipur", "Interactive"],
    palette: ["#F7F3ED", "#8B3A3A", "#D4A857", "#242424"],
    sort_order: 1,
  },
  {
    slug: "floral-wedding-live-demo",
    title: "Floral Wedding — Live Showcase",
    type: "invitation" as const,
    category_slug: "wedding",
    category_label: "Wedding Invitations",
    subcategory: "Floral Wedding",
    short_description:
      "Botanical wedding invitation website for Amelia & James, with a sealed envelope opening, garden timeline, venue details, and guest wishes.",
    description:
      "A live interactive floral wedding invitation website sample crafted by Code & कला. Open the Amelia & James invitation for The Willow & Rose Estate, including the couple story, ceremony timeline, dress notes, and effortless sharing.",
    image_url: "/artwork/demo-floral-wedding.svg",
    demo_url: "https://floralwedding1.vercel.app/",
    is_sample: true,
    is_featured: true,
    tags: ["Live Demo", "Floral Wedding", "Garden Wedding", "Interactive"],
    palette: ["#F8EDE8", "#C45C7A", "#8BAA7A", "#242424"],
    sort_order: 2,
  },
  {
    slug: "minimalist-wedding-live-demo",
    title: "Minimalist Wedding — Live Showcase",
    type: "invitation" as const,
    category_slug: "wedding",
    category_label: "Wedding Invitations",
    subcategory: "Minimalist Wedding",
    short_description:
      "Editorial minimalist wedding invitation website for Tara & Kabir, with a three-day Udaipur celebration, venue details, RSVP, and guest wishes.",
    description:
      "A live interactive minimalist wedding invitation website sample crafted by Code & कला. Explore the Tara & Kabir invitation for Amrit Bagh Palace, including Haldi, Mehendi, Sangeet, ceremony, reception, and effortless sharing.",
    image_url: "/artwork/demo-minimalist-wedding.svg",
    demo_url: "https://minimalistwedding1.vercel.app/",
    is_sample: true,
    is_featured: true,
    tags: ["Live Demo", "Minimalist Wedding", "Udaipur", "Interactive"],
    palette: ["#F7F4EE", "#3F4A34", "#C4B89A", "#242424"],
    sort_order: 3,
  },
  {
    slug: "5-year-baby-birthday-invitation",
    title: "5th Birthday Celebration — Live Showcase",
    type: "invitation" as const,
    category_slug: "birthday",
    category_label: "Birthday Invitations",
    subcategory: "Kids Birthday",
    short_description:
      "Joyful 5-year baby birthday digital invitation website with playful theme, party schedule, countdown, and easy guest sharing.",
    description:
      "A live interactive 5th birthday invitation website sample crafted by Code & कला. Designed for mobile viewing and effortless WhatsApp sharing with family and friends.",
    image_url: "/artwork/demo-first-birthday.svg",
    demo_url: "https://birthdayinvitation5yearsdemo1.vercel.app/",
    is_sample: true,
    is_featured: true,
    tags: ["Live Demo", "5th Birthday", "Kids Birthday", "Interactive"],
    palette: ["#FBF5EC", "#D98B6C", "#E8B86D", "#242424"],
    sort_order: 4,
  },
];
