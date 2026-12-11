import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DemoInvitationView,
  type DemoConfig,
} from "@/components/DemoInvitationView";

const DEMOS: Record<string, DemoConfig> = {
  "royal-udaipur-wedding": {
    slug: "royal-udaipur-wedding",
    badge: "Royal Wedding Sample · Shubh Vivah",
    hostsLine: "With the blessings of the Sharma & Verma families",
    headline: "Aarav & Meera",
    dateLabel: "18 – 20 December 2027",
    locationLabel: "Lake Pichola Palace, Udaipur",
    storyTitle: "Our Celebration in the City of Lakes",
    storyText:
      "We warmly invite our cherished family and friends to celebrate three unforgettable days of music, traditions, laughter, and vows overlooking Lake Pichola.",
    accent: "#B9684B",
    bg: "#F7F3ED",
    targetDateIso: "2027-12-18T16:00:00+05:30",
    categoryName: "Wedding Invitations — Royal Wedding",
    events: [
      {
        name: "Sunlit Haldi & Mehendi",
        date: "18 Dec 2027",
        time: "11:00 AM onwards",
        venue: "Marigold Courtyard",
        attire: "Shades of Mustard, Ivory & Terracotta",
      },
      {
        name: "Royal Sangeet Soirée",
        date: "18 Dec 2027",
        time: "7:30 PM onwards",
        venue: "Darbar Hall",
        attire: "Indo-Western Glam",
      },
      {
        name: "Pheras at Sunset",
        date: "19 Dec 2027",
        time: "4:30 PM onwards",
        venue: "Lakefront Terrace",
        attire: "Traditional Indian Heritage",
      },
      {
        name: "Grand Reception Dinner",
        date: "20 Dec 2027",
        time: "8:00 PM onwards",
        venue: "Palace Lawns",
        attire: "Formal Ethnic / Evening Wear",
      },
    ],
  },
  "marigold-traditional-wedding": {
    slug: "marigold-traditional-wedding",
    badge: "Traditional Indian Wedding Sample",
    hostsLine: "|| Shri Ganeshaya Namah ||",
    headline: "Rohan & Ananya",
    dateLabel: "24 November 2027",
    locationLabel: "Rambagh Heritage Gardens, Jaipur",
    storyTitle: "Together With Our Families",
    storyText:
      "Your presence and blessings mean the world to us as we begin our new chapter together surrounded by sacred rituals and timeless joy.",
    accent: "#C98A2B",
    bg: "#FDF7EE",
    targetDateIso: "2027-11-24T10:30:00+05:30",
    categoryName: "Wedding Invitations — Traditional Indian Wedding",
    events: [
      {
        name: "Ganesh Pooja & Haldi",
        date: "23 Nov 2027",
        time: "10:00 AM",
        venue: "Lotus Mandap",
        attire: "Yellow & Cream Traditional",
      },
      {
        name: "Shubh Vivah & Lunch",
        date: "24 Nov 2027",
        time: "10:30 AM Muhurat",
        venue: "Rambagh Heritage Gardens",
        attire: "Silk Sarees & Kurta Pyjama",
      },
    ],
  },
  "botanical-floral-wedding": {
    slug: "botanical-floral-wedding",
    badge: "Floral Garden Wedding Sample",
    hostsLine: "Request the pleasure of your company",
    headline: "Kabir & Tara",
    dateLabel: "14 February 2027",
    locationLabel: "The Olive Orchard, Alibaug",
    storyTitle: "Under the Palms & Fairy Lights",
    storyText:
      "Join us for an intimate daytime botanical ceremony followed by an acoustic sunset dinner celebrating love, nature, and togetherness.",
    accent: "#6E7F6B",
    bg: "#F7F3ED",
    targetDateIso: "2027-02-14T15:30:00+05:30",
    categoryName: "Wedding Invitations — Floral Wedding",
    events: [
      {
        name: "Garden Ceremony",
        date: "14 Feb 2027",
        time: "4:00 PM",
        venue: "The Olive Orchard Lawn",
        attire: "Pastels, Linen & Florals",
      },
      {
        name: "Starlight Dinner & Toasts",
        date: "14 Feb 2027",
        time: "7:30 PM",
        venue: "Glasshouse Pavilion",
        attire: "Breezy Evening Elegance",
      },
    ],
  },
  "atelier-minimal-wedding": {
    slug: "atelier-minimal-wedding",
    badge: "Minimalist Editorial Wedding Sample",
    hostsLine: "Two lives, one quiet celebration",
    headline: "Dev & Rhea",
    dateLabel: "06 March 2027",
    locationLabel: "Casa Sol, South Goa",
    storyTitle: "An Intimate Coastal Gathering",
    storyText:
      "Simple, sunlit, and surrounded by the people we love most. We cannot wait to share this weekend by the sea with you.",
    accent: "#242424",
    bg: "#F7F3ED",
    targetDateIso: "2027-03-06T17:00:00+05:30",
    categoryName: "Wedding Invitations — Minimalist Wedding",
    events: [
      {
        name: "Sunset Vows",
        date: "06 Mar 2027",
        time: "5:00 PM",
        venue: "Casa Sol Courtyard",
        attire: "Ivory, Sand & Earth Tones",
      },
      {
        name: "Coastal Supper",
        date: "06 Mar 2027",
        time: "8:00 PM",
        venue: "The Long Table",
        attire: "Effortless Resort Chic",
      },
    ],
  },
  "little-star-first-birthday": {
    slug: "little-star-first-birthday",
    badge: "First Birthday Sample Invitation",
    hostsLine: "Our little star is turning ONE!",
    headline: "Vihaan Turns One",
    dateLabel: "12 July 2027",
    locationLabel: "The Garden Conservatory, Pune",
    storyTitle: "Twelve Months of Magic & Giggles",
    storyText:
      "Come celebrate Vihaan's very first trip around the sun with storybook decor, soft play, sweet treats, and warm family hugs!",
    accent: "#D98B6C",
    bg: "#FBF5EC",
    targetDateIso: "2027-07-12T16:30:00+05:30",
    categoryName: "Birthday Invitations — First Birthday",
    events: [
      {
        name: "Welcome & Play Corner",
        date: "12 Jul 2027",
        time: "4:30 PM",
        venue: "Conservatory Lawn",
        attire: "Warm Pastels & Comfy Wear",
      },
      {
        name: "Cake Cutting & High Tea",
        date: "12 Jul 2027",
        time: "6:00 PM",
        venue: "Starlight Pavilion",
        attire: "Bring your biggest smiles!",
      },
    ],
  },
  "royal-princess-birthday": {
    slug: "royal-princess-birthday",
    badge: "Princess Theme Birthday Sample",
    hostsLine: "Hear ye, hear ye! A royal celebration awaits",
    headline: "Myra's Royal 5th",
    dateLabel: "22 August 2027",
    locationLabel: "Blossom Courtyard, Mumbai",
    storyTitle: "An Enchanted Afternoon",
    storyText:
      "Put on your tiaras and capes! Join Princess Myra for crown crafting, a live magic show, castle cake cutting, and joyful games.",
    accent: "#C97A7E",
    bg: "#FDF4F2",
    targetDateIso: "2027-08-22T17:00:00+05:30",
    categoryName: "Birthday Invitations — Princess Theme",
    events: [
      {
        name: "Crown Crafting & Magic Show",
        date: "22 Aug 2027",
        time: "5:00 PM",
        venue: "Enchanted Hall",
        attire: "Royal Pastels / Fairy-Tale Fun",
      },
      {
        name: "Castle Cake & Dinner",
        date: "22 Aug 2027",
        time: "6:45 PM",
        venue: "Blossom Courtyard",
        attire: "Party Ready",
      },
    ],
  },
  "eternal-promise-engagement": {
    slug: "eternal-promise-engagement",
    badge: "Elegant Engagement Sample",
    hostsLine: "Save the Date · Ring Ceremony",
    headline: "Siddharth & Diya",
    dateLabel: "10 October 2027",
    locationLabel: "The Taj Courtyard, Mumbai",
    storyTitle: "She Said Yes!",
    storyText:
      "Join us as we exchange rings and celebrate the beginning of forever with our dearest friends and family.",
    accent: "#A85C46",
    bg: "#F8F2EC",
    targetDateIso: "2027-10-10T19:00:00+05:30",
    categoryName: "Engagement Invitations — Elegant Engagement",
    events: [
      {
        name: "Ring Exchange Ceremony",
        date: "10 Oct 2027",
        time: "7:00 PM",
        venue: "The Grand Ballroom",
        attire: "Cocktail & Festive Ethnic",
      },
      {
        name: "Celebration Dinner & Music",
        date: "10 Oct 2027",
        time: "8:30 PM",
        venue: "Courtyard Terrace",
        attire: "Evening Elegance",
      },
    ],
  },
  "silver-jubilee-25": {
    slug: "silver-jubilee-25",
    badge: "Silver Jubilee Sample · 25 Years",
    hostsLine: "Hosted with love by their children & family",
    headline: "Rajesh & Sunita",
    dateLabel: "05 November 2027",
    locationLabel: "The Heritage Club, Bengaluru",
    storyTitle: "25 Years of Love, Laughter & Grace",
    storyText:
      "Twenty-five beautiful years deserve an unforgettable evening. Join us to toast their journey, share memories, and celebrate together.",
    accent: "#8C929A",
    bg: "#F7F3ED",
    targetDateIso: "2027-11-05T19:30:00+05:30",
    categoryName: "Anniversary Invitations — Silver Jubilee",
    events: [
      {
        name: "Memory Tribute & Toast",
        date: "05 Nov 2027",
        time: "7:30 PM",
        venue: "Silver Oak Hall",
        attire: "Silver, Ivory & Charcoal",
      },
      {
        name: "Gala Dinner & Live Ghazals",
        date: "05 Nov 2027",
        time: "8:30 PM",
        venue: "Club Verandah",
        attire: "Formal Ethnic / Western",
      },
    ],
  },
  "griha-pravesh-warm-home": {
    slug: "griha-pravesh-warm-home",
    badge: "Housewarming Sample · Griha Pravesh",
    hostsLine: "New walls, warm hearts, endless blessings",
    headline: "The Kulkarni Home",
    dateLabel: "19 September 2027",
    locationLabel: "Villa 14, Banyan Grove, Pune",
    storyTitle: "Welcome to Our New Beginning",
    storyText:
      "With gratitude in our hearts, we invite you to bless our new home with your presence at our Griha Pravesh pooja and festive lunch.",
    accent: "#5E7258",
    bg: "#F7F3ED",
    targetDateIso: "2027-09-19T09:30:00+05:30",
    categoryName: "Other Special Occasions — Housewarming",
    events: [
      {
        name: "Griha Pravesh & Satyanarayan Pooja",
        date: "19 Sep 2027",
        time: "9:30 AM",
        venue: "Villa 14, Banyan Grove",
        attire: "Festive Traditional",
      },
      {
        name: "Traditional Festive Lunch",
        date: "19 Sep 2027",
        time: "12:30 PM onwards",
        venue: "Garden Courtyard",
        attire: "Warm & Comfortable",
      },
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const demo = DEMOS[slug];
  if (!demo) return { title: "Demo Not Found" };
  return {
    title: `${demo.headline} — Live Sample Demo`,
    description: demo.storyText,
  };
}

export default async function DemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = DEMOS[slug];
  if (!demo) {
    notFound();
  }
  return <DemoInvitationView demo={demo} />;
}
