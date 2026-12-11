import type { SiteSettings } from "./types";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brand_name: "CODE & KALA",
  tagline: "Where Creativity Meets Technology.",
  hero_headline: "Turning Your Ideas Into Digital Experiences.",
  hero_subheadline:
    "We create beautiful websites, personalised digital invitations, and creative brand designs that make your ideas stand out.",
  hero_badge: "Creative Digital Agency · Websites, Invitations & Brand Craft",
  about_headline:
    "Where soulful artistry meets modern engineering for moments and brands that matter.",
  about_body:
    "CODE & KALA is a creative digital agency born from the union of Code (clean, responsive technology) and Kala (timeless artistic craft). We partner with families, hosts, founders, and growing businesses to design meaningful digital invitations, bespoke websites, and memorable brand identities.",
  announcement_banner:
    "Now accepting bookings for bespoke Wedding & Celebration Digital Invitations and Brand Websites.",
  contact_email: "codeandkala@gmail.com",
  whatsapp_number: "919850465360",
  whatsapp_display: "+91 98504 65360",
  location: "Mumbai,India · Serving Clients Worldwide",
  working_hours: "Mon – Sat, 10:00 AM – 7:00 PM IST",
  instagram_url: "https://www.instagram.com/codeandkala?lqvp=MWtzOGd0ZG03ZG94MQ%3D%3D&utm_source=qr",
  behance_url: "https://behance.net/codeandkala",
  pinterest_url: "https://pinterest.com/codeandkala",
  linkedin_url: "https://linkedin.com/company/codeandkala",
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

export const INITIAL_PORTFOLIO_ITEMS = [
  // Featured Live Vercel Sample Projects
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
      "A live interactive wedding invitation website sample crafted by CODE & KALA. Explore the full live experience including event details, smooth animations, and effortless WhatsApp sharing.",
    image_url: "/artwork/demo-royal-wedding.svg",
    demo_url: "https://weddinginvitationdemo1.vercel.app/",
    is_sample: true,
    is_featured: true,
    tags: ["Live Demo", "Wedding", "Mobile-First", "Interactive"],
    palette: ["#F7F3ED", "#B9684B", "#D4A857", "#242424"],
    sort_order: 0,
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
      "A live interactive 5th birthday invitation website sample crafted by CODE & KALA. Designed for mobile viewing and effortless WhatsApp sharing with family and friends.",
    image_url: "/artwork/demo-first-birthday.svg",
    demo_url: "https://birthdayinvitation5yearsdemo1.vercel.app/",
    is_sample: true,
    is_featured: true,
    tags: ["Live Demo", "5th Birthday", "Kids Birthday", "Interactive"],
    palette: ["#FBF5EC", "#D98B6C", "#E8B86D", "#242424"],
    sort_order: 0,
  },

  // Wedding Invitation Samples
  {
    slug: "royal-udaipur-wedding",
    title: "Udaipur Heritage Palace",
    type: "invitation" as const,
    category_slug: "wedding",
    category_label: "Wedding Invitations",
    subcategory: "Royal Wedding",
    short_description:
      "Regal Rajasthani jharokha arches, warm gold-terracotta palette, 4-day ceremony itinerary, and live countdown.",
    description:
      "A sample luxury destination wedding invitation website inspired by Udaipur palace architecture. Features animated arches, family welcome note, Haldi, Sangeet, Pheras & Reception schedule, dress-code cards, and interactive RSVP.",
    image_url: "/artwork/demo-royal-wedding.svg",
    demo_url: "/demo/royal-udaipur-wedding",
    is_sample: true,
    is_featured: true,
    tags: ["Royal Wedding", "Multi-Event", "Countdown", "RSVP"],
    palette: ["#F7F3ED", "#B9684B", "#7A2E2E", "#D4A857"],
    sort_order: 1,
  },
  {
    slug: "marigold-traditional-wedding",
    title: "Shubh Vivah Marigold",
    type: "invitation" as const,
    category_slug: "wedding",
    category_label: "Wedding Invitations",
    subcategory: "Traditional Indian Wedding",
    short_description:
      "Sacred mandala motifs, lotus accents, bilingual-ready blessings header, and family host directory.",
    description:
      "A sample traditional Indian wedding invitation website celebrating heritage motifs with contemporary mobile clarity. Includes auspicious Ganesh Vandana header, ceremony timings, venue map links, and WhatsApp share button.",
    image_url: "/artwork/demo-traditional-wedding.svg",
    demo_url: "/demo/marigold-traditional-wedding",
    is_sample: true,
    is_featured: true,
    tags: ["Traditional Indian", "Mandala Art", "Mobile-First"],
    palette: ["#FDF7EE", "#B9684B", "#C98A2B", "#242424"],
    sort_order: 2,
  },
  {
    slug: "botanical-floral-wedding",
    title: "Ivory & Terracotta Botanical",
    type: "invitation" as const,
    category_slug: "wedding",
    category_label: "Wedding Invitations",
    subcategory: "Floral Wedding",
    short_description:
      "Delicate hand-drawn botanicals, editorial serif typography, couple story timeline, and garden venue guide.",
    description:
      "A sample floral wedding invitation crafted for daytime garden and vineyard weddings. Pairs soft ivory negative space with terracotta botanicals, acoustic ambiance notes, and effortless mobile RSVP.",
    image_url: "/artwork/demo-floral-wedding.svg",
    demo_url: "/demo/botanical-floral-wedding",
    is_sample: true,
    is_featured: false,
    tags: ["Floral", "Editorial", "Story Timeline"],
    palette: ["#F7F3ED", "#B9684B", "#6E7F6B", "#242424"],
    sort_order: 3,
  },
  {
    slug: "atelier-minimal-wedding",
    title: "Atelier Minimalist Vows",
    type: "invitation" as const,
    category_slug: "wedding",
    category_label: "Wedding Invitations",
    subcategory: "Minimalist Wedding",
    short_description:
      "Clean architectural grid, refined monochrome-and-ivory typography, and understated luxury presentation.",
    description:
      "A sample minimalist wedding website for modern couples who love editorial magazine layouts. Crisp spacing, curated itinerary, hotel recommendations, and a distraction-free RSVP experience.",
    image_url: "/artwork/demo-minimal-wedding.svg",
    demo_url: "/demo/atelier-minimal-wedding",
    is_sample: true,
    is_featured: false,
    tags: ["Minimalist", "Modern", "Luxury"],
    palette: ["#FFFFFF", "#F7F3ED", "#242424", "#B9684B"],
    sort_order: 4,
  },

  // Birthday Invitation Samples
  {
    slug: "little-star-first-birthday",
    title: "Little Star First Birthday",
    type: "invitation" as const,
    category_slug: "birthday",
    category_label: "Birthday Invitations",
    subcategory: "First Birthday",
    short_description:
      "Storybook warm pastels, 12-month milestone gallery, cake-cutting countdown, and playful RSVP.",
    description:
      "A sample first birthday digital invitation designed for parents celebrating their baby's milestone year. Includes a month-by-month photo strip, party schedule, dress theme, and venue directions.",
    image_url: "/artwork/demo-first-birthday.svg",
    demo_url: "/demo/little-star-first-birthday",
    is_sample: true,
    is_featured: true,
    tags: ["First Birthday", "Kids", "Milestone Gallery"],
    palette: ["#FBF5EC", "#D98B6C", "#E8B86D", "#242424"],
    sort_order: 5,
  },
  {
    slug: "royal-princess-birthday",
    title: "Enchanted Princess Castle",
    type: "invitation" as const,
    category_slug: "birthday",
    category_label: "Birthday Invitations",
    subcategory: "Princess Theme",
    short_description:
      "Whimsical castle illustration, blush-gold palette, fairy-tale party activities, and gift-free note.",
    description:
      "A sample princess-themed birthday invitation website with illustrated castle arches, fun party schedule (magic show, crown crafting, cake ceremony), and instant WhatsApp RSVP.",
    image_url: "/artwork/demo-princess-birthday.svg",
    demo_url: "/demo/royal-princess-birthday",
    is_sample: true,
    is_featured: false,
    tags: ["Princess Theme", "Kids Birthday", "Interactive"],
    palette: ["#FDF4F2", "#C97A7E", "#D4A857", "#242424"],
    sort_order: 6,
  },
  {
    slug: "soiree-thirty-birthday",
    title: "Velvet & Gold Milestone 30th",
    type: "invitation" as const,
    category_slug: "birthday",
    category_label: "Birthday Invitations",
    subcategory: "Adult Birthday",
    short_description:
      "Chic charcoal-and-champagne dinner invitation with cocktail menu preview and dress code.",
    description:
      "A sample adult birthday invitation tailored for milestone dinners, rooftop soirées, and intimate gatherings. Sleek dark typography, music playlist link, and one-tap RSVP.",
    image_url: "/artwork/demo-adult-birthday.svg",
    demo_url: null,
    is_sample: true,
    is_featured: false,
    tags: ["Adult Birthday", "Minimal Birthday", "Evening Soirée"],
    palette: ["#242424", "#F7F3ED", "#B9684B", "#D9B382"],
    sort_order: 7,
  },

  // Engagement Invitation Samples
  {
    slug: "eternal-promise-engagement",
    title: "Eternal Promise Ring Ceremony",
    type: "invitation" as const,
    category_slug: "engagement",
    category_label: "Engagement Invitations",
    subcategory: "Elegant Engagement",
    short_description:
      "Editorial Save-the-Date & engagement website with couple monogram, story cards, and countdown.",
    description:
      "A sample elegant engagement invitation featuring a custom serif monogram, how-we-met timeline, ring ceremony details, and easy guest confirmation.",
    image_url: "/artwork/demo-engagement.svg",
    demo_url: "/demo/eternal-promise-engagement",
    is_sample: true,
    is_featured: true,
    tags: ["Elegant Engagement", "Save the Date", "Monogram"],
    palette: ["#F7F3ED", "#B9684B", "#242424", "#E5D4C3"],
    sort_order: 8,
  },

  // Anniversary Invitation Samples
  {
    slug: "silver-jubilee-25",
    title: "25 Years of Grace — Silver Jubilee",
    type: "invitation" as const,
    category_slug: "anniversary",
    category_label: "Anniversary Invitations",
    subcategory: "Silver Jubilee",
    short_description:
      "Refined silver-and-ivory celebration site with 25-year journey timeline and family blessings wall.",
    description:
      "A sample Silver Jubilee anniversary website designed to celebrate 25 years of togetherness. Includes a decade-by-decade photo journey, dinner itinerary, and guest wishes section.",
    image_url: "/artwork/demo-anniversary.svg",
    demo_url: "/demo/silver-jubilee-25",
    is_sample: true,
    is_featured: true,
    tags: ["Silver Jubilee", "Timeline", "Family Wishes"],
    palette: ["#F7F3ED", "#8C929A", "#B9684B", "#242424"],
    sort_order: 9,
  },

  // Special Occasions Samples
  {
    slug: "griha-pravesh-warm-home",
    title: "Griha Pravesh — New Beginnings",
    type: "invitation" as const,
    category_slug: "special-occasions",
    category_label: "Other Special Occasions",
    subcategory: "Housewarming",
    short_description:
      "Warm terracotta toran artwork, pooja & lunch timings, new home address card, and Google Maps pin.",
    description:
      "A sample housewarming (Griha Pravesh) digital invitation website combining traditional mango-leaf toran illustration with modern address sharing and instant RSVP.",
    image_url: "/artwork/demo-housewarming.svg",
    demo_url: "/demo/griha-pravesh-warm-home",
    is_sample: true,
    is_featured: false,
    tags: ["Housewarming", "Traditional", "Map Directions"],
    palette: ["#F7F3ED", "#B9684B", "#5E7258", "#242424"],
    sort_order: 10,
  },
  {
    slug: "blooming-baby-shower",
    title: "Oh Baby — Botanical Shower",
    type: "invitation" as const,
    category_slug: "special-occasions",
    category_label: "Other Special Occasions",
    subcategory: "Baby Shower",
    short_description:
      "Gentle neutral botanicals, brunch schedule, fun baby-prediction card, and effortless RSVP.",
    description:
      "A sample baby shower digital invitation crafted in warm ivory, sage, and terracotta tones with interactive party details and warm host notes.",
    image_url: "/artwork/demo-baby-shower.svg",
    demo_url: null,
    is_sample: true,
    is_featured: false,
    tags: ["Baby Shower", "Naming Ceremony", "Botanical"],
    palette: ["#F7F3ED", "#C98D73", "#7F917B", "#242424"],
    sort_order: 11,
  },

  // Website Development Samples
  {
    slug: "mitti-ceramics-studio",
    title: "Mitti Studio — Artisan Ceramics Website",
    type: "website" as const,
    category_slug: "business-website",
    category_label: "Website Development",
    subcategory: "Business Website",
    short_description:
      "Editorial e-commerce & studio showcase concept for a handcrafted Indian stoneware studio.",
    description:
      "A sample business website design showcasing editorial product storytelling, workshop booking flow, lookbook grids, and fast responsive performance.",
    image_url: "/artwork/portfolio-web-ceramics.svg",
    demo_url: null,
    is_sample: true,
    is_featured: true,
    tags: ["Business Website", "Editorial UI", "Responsive"],
    palette: ["#F7F3ED", "#B9684B", "#242424", "#D8C8B8"],
    sort_order: 12,
  },
  {
    slug: "aarav-architect-portfolio",
    title: "Studio Vastu — Architecture Portfolio",
    type: "website" as const,
    category_slug: "portfolio-website",
    category_label: "Website Development",
    subcategory: "Portfolio Website",
    short_description:
      "Minimalist spatial portfolio concept featuring full-bleed project case studies and consultation booking.",
    description:
      "A sample architecture & interior design portfolio website built around generous whitespace, crisp typography, filterable project archives, and inquiry capture.",
    image_url: "/artwork/portfolio-web-arch.svg",
    demo_url: null,
    is_sample: true,
    is_featured: false,
    tags: ["Portfolio Website", "Minimalist", "Case Studies"],
    palette: ["#FFFFFF", "#F7F3ED", "#242424", "#B9684B"],
    sort_order: 13,
  },

  // Branding & Graphic Design Samples
  {
    slug: "kesar-botanicals-branding",
    title: "Kesar & Clay — Brand Identity System",
    type: "branding" as const,
    category_slug: "brand-identity",
    category_label: "Graphic Design & Branding",
    subcategory: "Brand Identity",
    short_description:
      "Complete logo suite, packaging typography, colour palette, and social media templates concept.",
    description:
      "A sample brand identity system demonstrating CODE & KALA's approach to logo design, custom monogram marks, tactile stationery, and cohesive digital brand guidelines.",
    image_url: "/artwork/portfolio-brand-kesar.svg",
    demo_url: null,
    is_sample: true,
    is_featured: true,
    tags: ["Logo Design", "Brand Identity", "Packaging"],
    palette: ["#F7F3ED", "#B9684B", "#242424", "#D9A760"],
    sort_order: 14,
  },
  {
    slug: "kala-stationery-suite",
    title: "Atelier Monogram & Stationery Suite",
    type: "branding" as const,
    category_slug: "print-collateral",
    category_label: "Graphic Design & Branding",
    subcategory: "Business Cards & Collateral",
    short_description:
      "Bespoke monogram crest, textured business cards, brochure layout, and social launch kit concept.",
    description:
      "A sample branding & promotional design suite blending fine Indian line-art borders with crisp modern Swiss typography.",
    image_url: "/artwork/portfolio-brand-stationery.svg",
    demo_url: null,
    is_sample: true,
    is_featured: false,
    tags: ["Business Cards", "Brochures", "Social Media"],
    palette: ["#242424", "#F7F3ED", "#B9684B", "#FFFFFF"],
    sort_order: 15,
  },
];
