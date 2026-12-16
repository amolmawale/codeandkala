import fs from "fs";
import path from "path";

const outDir = path.join(process.cwd(), "public", "artwork");
fs.mkdirSync(outDir, { recursive: true });

function wrapSvg(content: string, bg = "#F7F3ED") {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560" fill="none">
  <rect width="800" height="560" fill="${bg}"/>
  ${content}
</svg>`;
}

const mandalaCorner = (cx: number, cy: number, r: number, color = "#B9684B", opacity = 0.14) => `
  <g transform="translate(${cx},${cy})" opacity="${opacity}" stroke="${color}" stroke-width="1.2">
    <circle r="${r}" />
    <circle r="${r * 0.72}" stroke-dasharray="4 6" />
    <circle r="${r * 0.45}" />
    ${Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 * Math.PI) / 180;
      const x2 = Math.cos(a) * r;
      const y2 = Math.sin(a) * r;
      return `<line x1="0" y1="0" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />`;
    }).join("")}
  </g>
`;

const files: Record<string, string> = {
  "service-web.svg": wrapSvg(`
    ${mandalaCorner(710, 80, 140, "#B9684B", 0.14)}
    ${mandalaCorner(90, 490, 120, "#242424", 0.08)}
    <!-- Desktop browser frame -->
    <rect x="90" y="75" width="520" height="360" rx="18" fill="#FFFFFF" stroke="#242424" stroke-opacity="0.12" stroke-width="1.5"/>
    <rect x="90" y="75" width="520" height="42" rx="18" fill="#242424"/>
    <rect x="90" y="100" width="520" height="17" fill="#242424"/>
    <circle cx="118" cy="96" r="5" fill="#B9684B"/>
    <circle cx="136" cy="96" r="5" fill="#F7F3ED" fill-opacity="0.5"/>
    <circle cx="154" cy="96" r="5" fill="#F7F3ED" fill-opacity="0.3"/>
    <rect x="230" y="88" width="220" height="16" rx="8" fill="#FFFFFF" fill-opacity="0.12"/>
    <!-- Website content inside -->
    <rect x="128" y="148" width="110" height="10" rx="5" fill="#B9684B" fill-opacity="0.25"/>
    <rect x="128" y="172" width="240" height="22" rx="6" fill="#242424"/>
    <rect x="128" y="204" width="190" height="16" rx="5" fill="#242424" fill-opacity="0.75"/>
    <rect x="128" y="236" width="215" height="9" rx="4.5" fill="#242424" fill-opacity="0.28"/>
    <rect x="128" y="254" width="175" height="9" rx="4.5" fill="#242424" fill-opacity="0.22"/>
    <rect x="128" y="284" width="120" height="34" rx="17" fill="#B9684B"/>
    <rect x="260" y="284" width="96" height="34" rx="17" stroke="#242424" stroke-opacity="0.25" stroke-width="1.5"/>
    <!-- Right visual block -->
    <rect x="392" y="148" width="184" height="220" rx="14" fill="#F7F3ED"/>
    <path d="M484 190 C520 190 546 218 546 258 L546 340 L422 340 L422 258 C422 218 448 190 484 190 Z" fill="#B9684B" fill-opacity="0.2" stroke="#B9684B" stroke-width="1.5"/>
    <circle cx="484" cy="246" r="24" fill="#B9684B" fill-opacity="0.35"/>
    <!-- Floating mobile preview -->
    <rect x="548" y="210" width="168" height="288" rx="24" fill="#242424"/>
    <rect x="558" y="222" width="148" height="264" rx="16" fill="#F7F3ED"/>
    <rect x="606" y="232" width="52" height="6" rx="3" fill="#242424" fill-opacity="0.25"/>
    <rect x="576" y="258" width="112" height="72" rx="10" fill="#B9684B" fill-opacity="0.2"/>
    <rect x="576" y="346" width="92" height="10" rx="5" fill="#242424"/>
    <rect x="576" y="366" width="112" height="7" rx="3.5" fill="#242424" fill-opacity="0.3"/>
    <rect x="576" y="382" width="84" height="7" rx="3.5" fill="#242424" fill-opacity="0.25"/>
    <rect x="576" y="410" width="112" height="30" rx="15" fill="#B9684B"/>
  `),

  "service-invitations.svg": wrapSvg(`
    ${mandalaCorner(400, 280, 220, "#B9684B", 0.14)}
    <!-- Back invitation card -->
    <g transform="rotate(-7 290 290)">
      <rect x="170" y="105" width="230" height="350" rx="20" fill="#FFFFFF" stroke="#B9684B" stroke-opacity="0.35" stroke-width="1.5"/>
      <path d="M285 150 C335 150 365 186 365 236 L365 415 L205 415 L205 236 C205 186 235 150 285 150 Z" stroke="#B9684B" stroke-opacity="0.4" stroke-width="1.2"/>
      <text x="285" y="245" text-anchor="middle" fill="#B9684B" font-family="Georgia, serif" font-size="13" letter-spacing="3">SAVE THE DATE</text>
      <text x="285" y="290" text-anchor="middle" fill="#242424" font-family="Georgia, serif" font-size="28">A &amp; M</text>
      <line x1="245" y1="312" x2="325" y2="312" stroke="#B9684B" stroke-width="1"/>
      <text x="285" y="342" text-anchor="middle" fill="#242424" fill-opacity="0.65" font-family="sans-serif" font-size="11">DECEMBER 2026</text>
    </g>
    <!-- Foreground phone digital invite -->
    <rect x="372" y="76" width="246" height="412" rx="32" fill="#242424"/>
    <rect x="384" y="90" width="222" height="384" rx="24" fill="#F7F3ED"/>
    <rect x="466" y="102" width="58" height="6" rx="3" fill="#242424" fill-opacity="0.22"/>
    <path d="M495 130 C548 130 582 170 582 225 L582 325 L408 325 L408 225 C408 170 442 130 495 130 Z" fill="#FFFFFF" stroke="#B9684B" stroke-width="1.5"/>
    <circle cx="495" cy="176" r="18" fill="#B9684B" fill-opacity="0.18"/>
    <text x="495" y="181" text-anchor="middle" fill="#B9684B" font-family="Georgia, serif" font-size="14">✦</text>
    <text x="495" y="220" text-anchor="middle" fill="#B9684B" font-family="sans-serif" font-size="9.5" letter-spacing="2.5">DIGITAL INVITATION</text>
    <text x="495" y="256" text-anchor="middle" fill="#242424" font-family="Georgia, serif" font-size="24">Aarav &amp; Meera</text>
    <text x="495" y="284" text-anchor="middle" fill="#242424" fill-opacity="0.6" font-family="sans-serif" font-size="10">Udaipur · 18–20 Dec</text>
    <!-- Countdown pills -->
    <rect x="414" y="346" width="36" height="42" rx="8" fill="#FFFFFF" stroke="#242424" stroke-opacity="0.1"/>
    <rect x="458" y="346" width="36" height="42" rx="8" fill="#FFFFFF" stroke="#242424" stroke-opacity="0.1"/>
    <rect x="502" y="346" width="36" height="42" rx="8" fill="#FFFFFF" stroke="#242424" stroke-opacity="0.1"/>
    <rect x="546" y="346" width="36" height="42" rx="8" fill="#FFFFFF" stroke="#242424" stroke-opacity="0.1"/>
    <rect x="425" y="408" width="140" height="36" rx="18" fill="#B9684B"/>
    <text x="495" y="430" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="11" font-weight="600">RSVP NOW</text>
  `),

  "service-branding.svg": wrapSvg(`
    ${mandalaCorner(120, 110, 140, "#B9684B", 0.14)}
    <!-- Brand board -->
    <rect x="115" y="85" width="310" height="220" rx="18" fill="#242424"/>
    <circle cx="270" cy="180" r="46" stroke="#B9684B" stroke-width="1.8"/>
    <circle cx="270" cy="180" r="34" stroke="#F7F3ED" stroke-opacity="0.35" stroke-dasharray="3 4"/>
    <text x="270" y="191" text-anchor="middle" fill="#F7F3ED" font-family="Georgia, serif" font-size="32">C&amp;K</text>
    <text x="270" y="264" text-anchor="middle" fill="#F7F3ED" fill-opacity="0.65" font-family="sans-serif" font-size="10" letter-spacing="4">BRAND IDENTITY</text>
    <!-- Color swatch strip -->
    <rect x="455" y="85" width="230" height="220" rx="18" fill="#FFFFFF" stroke="#242424" stroke-opacity="0.1"/>
    <rect x="480" y="112" width="180" height="34" rx="8" fill="#242424"/>
    <rect x="480" y="156" width="180" height="34" rx="8" fill="#B9684B"/>
    <rect x="480" y="200" width="180" height="34" rx="8" fill="#F7F3ED" stroke="#242424" stroke-opacity="0.1"/>
    <rect x="480" y="244" width="180" height="34" rx="8" fill="#E5D4C3"/>
    <!-- Business card mockup -->
    <rect x="165" y="335" width="290" height="150" rx="14" fill="#FFFFFF" stroke="#242424" stroke-opacity="0.12"/>
    <text x="195" y="382" fill="#242424" font-family="Georgia, 'Noto Sans Devanagari', serif" font-size="22">Code &amp; कला</text>
    <text x="195" y="406" fill="#B9684B" font-family="sans-serif" font-size="10" letter-spacing="2">CREATIVE DIGITAL AGENCY</text>
    <line x1="195" y1="426" x2="310" y2="426" stroke="#242424" stroke-opacity="0.15"/>
    <text x="195" y="452" fill="#242424" fill-opacity="0.55" font-family="sans-serif" font-size="10">hello@codeandkala.com</text>
    <!-- Typography card -->
    <rect x="480" y="335" width="205" height="150" rx="14" fill="#B9684B"/>
    <text x="510" y="410" fill="#FFFFFF" font-family="Georgia, serif" font-size="64">Aa</text>
    <text x="510" y="448" fill="#F7F3ED" fill-opacity="0.85" font-family="sans-serif" font-size="11" letter-spacing="1.5">SERIF &amp; SANS</text>
  `),
};

function escXml(s: string) {
  return s.replace(/&(?!amp;|lt;|gt;|quot;|apos;|#)/g, "&amp;");
}

function makeCategoryCard(
  title: string,
  subtitle: string,
  accent: string,
  bg: string,
  motif: string
) {
  return wrapSvg(`
    ${mandalaCorner(680, 95, 165, accent, 0.16)}
    ${mandalaCorner(115, 470, 140, accent, 0.12)}
    <rect x="165" y="58" width="470" height="444" rx="28" fill="#FFFFFF" stroke="${accent}" stroke-opacity="0.28" stroke-width="1.5"/>
    <path d="M400 100 C515 100 585 168 585 270 L585 462 L215 462 L215 270 C215 168 285 100 400 100 Z" fill="${bg}" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.5"/>
    ${motif}
    <text x="400" y="346" text-anchor="middle" fill="${accent}" font-family="sans-serif" font-size="12" letter-spacing="3.5">${escXml(subtitle.toUpperCase())}</text>
    <text x="400" y="394" text-anchor="middle" fill="#242424" font-family="Georgia, serif" font-size="34">${escXml(title)}</text>
    <line x1="335" y1="416" x2="465" y2="416" stroke="${accent}" stroke-width="1.2"/>
  `, bg);
}

files["cat-wedding.svg"] = makeCategoryCard(
  "Wedding Invitations",
  "Royal · Floral · Traditional · Minimal",
  "#B9684B",
  "#F7F3ED",
  `<circle cx="400" cy="222" r="56" stroke="#B9684B" stroke-width="1.5" fill="#FFFFFF"/>
   <circle cx="400" cy="222" r="42" stroke="#D4A857" stroke-width="1" stroke-dasharray="3 4"/>
   <text x="400" y="232" text-anchor="middle" fill="#B9684B" font-family="Georgia, serif" font-size="30">A &amp; M</text>`
);

files["cat-birthday.svg"] = makeCategoryCard(
  "Birthday Invitations",
  "First Birthday · Kids · Princess · Milestone",
  "#C47D55",
  "#FBF5EC",
  `<circle cx="350" cy="212" r="34" fill="#B9684B" fill-opacity="0.22" stroke="#B9684B" stroke-width="1.4"/>
   <circle cx="410" cy="196" r="40" fill="#E8B86D" fill-opacity="0.3" stroke="#C47D55" stroke-width="1.4"/>
   <circle cx="458" cy="226" r="28" fill="#242424" fill-opacity="0.1" stroke="#242424" stroke-opacity="0.3"/>
   <line x1="350" y1="246" x2="375" y2="294" stroke="#B9684B" stroke-width="1.2"/>
   <line x1="410" y1="236" x2="404" y2="294" stroke="#C47D55" stroke-width="1.2"/>
   <line x1="458" y1="254" x2="430" y2="294" stroke="#242424" stroke-opacity="0.35" stroke-width="1.2"/>`
);

files["cat-engagement.svg"] = makeCategoryCard(
  "Engagement Invitations",
  "Ring Ceremony · Save The Date",
  "#A85C46",
  "#F8F2EC",
  `<circle cx="378" cy="222" r="42" stroke="#B9684B" stroke-width="2.2"/>
   <circle cx="422" cy="222" r="42" stroke="#242424" stroke-opacity="0.7" stroke-width="2.2"/>
   <polygon points="400,152 412,168 400,180 388,168" fill="#B9684B" fill-opacity="0.35" stroke="#B9684B" stroke-width="1.2"/>`
);

files["cat-anniversary.svg"] = makeCategoryCard(
  "Anniversary Invitations",
  "Romantic · Silver & Golden Jubilee",
  "#9A6B4C",
  "#F7F3ED",
  `<circle cx="400" cy="220" r="54" fill="#FFFFFF" stroke="#9A6B4C" stroke-width="1.5"/>
   <text x="400" y="232" text-anchor="middle" fill="#242424" font-family="Georgia, serif" font-size="38">25</text>
   <text x="400" y="254" text-anchor="middle" fill="#9A6B4C" font-family="sans-serif" font-size="9" letter-spacing="3">YEARS</text>`
);

files["cat-special.svg"] = makeCategoryCard(
  "Special Occasions",
  "Baby Shower · Housewarming · Festivals",
  "#8B5E4B",
  "#F7F3ED",
  `<path d="M310 218 Q400 264 490 218" stroke="#8B5E4B" stroke-width="2" fill="none"/>
   <circle cx="342" cy="238" r="10" fill="#B9684B" fill-opacity="0.45"/>
   <circle cx="400" cy="252" r="12" fill="#D4A857" fill-opacity="0.55"/>
   <circle cx="458" cy="238" r="10" fill="#B9684B" fill-opacity="0.45"/>
   <text x="400" y="194" text-anchor="middle" fill="#8B5E4B" font-family="Georgia, serif" font-size="28">✦ ❖ ✦</text>`
);

function makeDemoInvite(
  label: string,
  headline: string,
  sub: string,
  bg: string,
  cardBg: string,
  accent: string,
  darkText = "#242424"
) {
  return wrapSvg(`
    ${mandalaCorner(110, 100, 150, accent, 0.16)}
    ${mandalaCorner(700, 470, 160, accent, 0.14)}
    <!-- Desktop preview card -->
    <rect x="72" y="64" width="468" height="432" rx="22" fill="${cardBg}" stroke="${accent}" stroke-opacity="0.28" stroke-width="1.5"/>
    <path d="M306 106 C398 106 458 158 458 242 L458 452 L154 452 L154 242 C154 158 214 106 306 106 Z" fill="${bg}" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.4"/>
    <text x="306" y="196" text-anchor="middle" fill="${accent}" font-family="sans-serif" font-size="11" letter-spacing="3">${escXml(label.toUpperCase())}</text>
    <text x="306" y="252" text-anchor="middle" fill="${darkText}" font-family="Georgia, serif" font-size="32">${escXml(headline)}</text>
    <line x1="250" y1="276" x2="362" y2="276" stroke="${accent}" stroke-width="1.2"/>
    <text x="306" y="308" text-anchor="middle" fill="${darkText}" fill-opacity="0.7" font-family="sans-serif" font-size="13">${escXml(sub)}</text>
    <rect x="234" y="346" width="144" height="40" rx="20" fill="${accent}"/>
    <text x="306" y="371" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="12" font-weight="600">VIEW ITINERARY</text>
    <!-- Mobile companion -->
    <rect x="520" y="138" width="210" height="358" rx="28" fill="#242424"/>
    <rect x="532" y="152" width="186" height="330" rx="20" fill="${cardBg}"/>
    <rect x="598" y="164" width="54" height="5" rx="2.5" fill="#242424" fill-opacity="0.2"/>
    <text x="625" y="220" text-anchor="middle" fill="${accent}" font-family="sans-serif" font-size="9" letter-spacing="2">MOBILE READY</text>
    <text x="625" y="254" text-anchor="middle" fill="${darkText}" font-family="Georgia, serif" font-size="20">${escXml(headline)}</text>
    <rect x="556" y="286" width="138" height="56" rx="10" fill="${bg}"/>
    <rect x="556" y="356" width="138" height="42" rx="10" fill="${bg}"/>
    <rect x="564" y="418" width="122" height="34" rx="17" fill="${accent}"/>
    <text x="625" y="439" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="10.5" font-weight="600">RSVP</text>
  `, bg);
}

files["demo-royal-wedding.svg"] = makeDemoInvite("Royal Wedding Sample", "Aarav & Meera", "Udaipur · 18–20 December", "#F7F3ED", "#FFFFFF", "#B9684B");
files["demo-traditional-wedding.svg"] = makeDemoInvite("Traditional Indian Sample", "Rohan & Ananya", "Jaipur · Shubh Vivah", "#FDF7EE", "#FFFFFF", "#C98A2B");
files["demo-floral-wedding.svg"] = makeDemoInvite("Floral Garden Sample", "Kabir & Tara", "Alibaug · Botanical Vows", "#F7F3ED", "#FFFFFF", "#6E7F6B");
files["demo-minimal-wedding.svg"] = makeDemoInvite("Minimalist Wedding Sample", "Dev & Rhea", "Goa · Editorial Edition", "#F7F3ED", "#FFFFFF", "#242424");
files["demo-first-birthday.svg"] = makeDemoInvite("First Birthday Sample", "Vihaan Turns One", "Little Star Celebration", "#FBF5EC", "#FFFFFF", "#D98B6C");
files["demo-princess-birthday.svg"] = makeDemoInvite("Princess Theme Sample", "Myra's Royal 5th", "Enchanted Castle Party", "#FDF4F2", "#FFFFFF", "#C97A7E");
files["demo-adult-birthday.svg"] = makeDemoInvite("Milestone 30th Sample", "Nikhil's 30th", "Velvet & Gold Soirée", "#242424", "#2F2D2B", "#D9B382", "#F7F3ED");
files["demo-engagement.svg"] = makeDemoInvite("Engagement Sample", "Siddharth & Diya", "Ring Ceremony · Save The Date", "#F7F3ED", "#FFFFFF", "#A85C46");
files["demo-anniversary.svg"] = makeDemoInvite("Silver Jubilee Sample", "Rajesh & Sunita", "25 Years of Togetherness", "#F7F3ED", "#FFFFFF", "#8C929A");
files["demo-housewarming.svg"] = makeDemoInvite("Griha Pravesh Sample", "The Kulkarni Home", "Housewarming & Pooja", "#F7F3ED", "#FFFFFF", "#5E7258");
files["demo-baby-shower.svg"] = makeDemoInvite("Baby Shower Sample", "Oh Baby!", "Botanical Brunch Celebration", "#F7F3ED", "#FFFFFF", "#C98D73");

files["portfolio-web-ceramics.svg"] = wrapSvg(`
  ${mandalaCorner(700, 90, 130, "#B9684B", 0.14)}
  <rect x="86" y="70" width="628" height="420" rx="20" fill="#FFFFFF" stroke="#242424" stroke-opacity="0.12" stroke-width="1.5"/>
  <rect x="86" y="70" width="628" height="44" rx="20" fill="#242424"/>
  <rect x="86" y="96" width="628" height="18" fill="#242424"/>
  <text x="122" y="98" fill="#F7F3ED" font-family="Georgia, serif" font-size="14" letter-spacing="2">MITTI STUDIO</text>
  <text x="126" y="182" fill="#B9684B" font-family="sans-serif" font-size="11" letter-spacing="3">HANDCRAFTED STONEWARE</text>
  <text x="126" y="226" fill="#242424" font-family="Georgia, serif" font-size="34">Earth, Fire &amp; Form.</text>
  <rect x="126" y="252" width="230" height="9" rx="4.5" fill="#242424" fill-opacity="0.25"/>
  <rect x="126" y="272" width="188" height="9" rx="4.5" fill="#242424" fill-opacity="0.18"/>
  <rect x="126" y="308" width="144" height="40" rx="20" fill="#B9684B"/>
  <text x="198" y="333" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="12">EXPLORE COLLECTION</text>
  <rect x="424" y="148" width="248" height="304" rx="16" fill="#F7F3ED"/>
  <ellipse cx="548" cy="368" rx="68" ry="18" fill="#242424" fill-opacity="0.08"/>
  <path d="M510 250 C492 290 498 352 548 356 C598 352 604 290 586 250 Z" fill="#B9684B" fill-opacity="0.82"/>
  <ellipse cx="548" cy="250" rx="38" ry="10" fill="#8C4932"/>
`);

files["portfolio-web-arch.svg"] = wrapSvg(`
  <rect x="86" y="70" width="628" height="420" rx="20" fill="#FFFFFF" stroke="#242424" stroke-opacity="0.12" stroke-width="1.5"/>
  <rect x="86" y="70" width="628" height="44" rx="20" fill="#F7F3ED"/>
  <text x="122" y="98" fill="#242424" font-family="sans-serif" font-size="12" font-weight="600" letter-spacing="3">STUDIO VASTU</text>
  <rect x="122" y="144" width="256" height="310" rx="12" fill="#242424"/>
  <path d="M250 186 L342 260 L342 420 L158 420 L158 260 Z" stroke="#F7F3ED" stroke-opacity="0.45" stroke-width="1.5"/>
  <line x1="250" y1="186" x2="250" y2="420" stroke="#B9684B" stroke-width="1.5"/>
  <text x="412" y="210" fill="#B9684B" font-family="sans-serif" font-size="10.5" letter-spacing="3">ARCHITECTURE PORTFOLIO</text>
  <text x="412" y="256" fill="#242424" font-family="Georgia, serif" font-size="30">Quiet Spaces,</text>
  <text x="412" y="294" fill="#242424" font-family="Georgia, serif" font-size="30">Timeless Light.</text>
  <rect x="412" y="328" width="248" height="8" rx="4" fill="#242424" fill-opacity="0.22"/>
  <rect x="412" y="346" width="202" height="8" rx="4" fill="#242424" fill-opacity="0.16"/>
  <rect x="412" y="388" width="136" height="38" rx="19" fill="#242424"/>
  <text x="480" y="411" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="11">VIEW PROJECTS</text>
`);

files["portfolio-brand-kesar.svg"] = wrapSvg(`
  ${mandalaCorner(690, 470, 150, "#B9684B", 0.14)}
  <rect x="92" y="84" width="290" height="392" rx="20" fill="#242424"/>
  <circle cx="237" cy="240" r="64" stroke="#D9A760" stroke-width="1.5"/>
  <text x="237" y="254" text-anchor="middle" fill="#F7F3ED" font-family="Georgia, serif" font-size="42">K</text>
  <text x="237" y="344" text-anchor="middle" fill="#F7F3ED" font-family="Georgia, serif" font-size="22" letter-spacing="3">KESAR &amp; CLAY</text>
  <text x="237" y="370" text-anchor="middle" fill="#D9A760" font-family="sans-serif" font-size="10" letter-spacing="3">BOTANICAL SKINCARE</text>
  <rect x="412" y="84" width="296" height="184" rx="18" fill="#FFFFFF" stroke="#242424" stroke-opacity="0.1"/>
  <rect x="440" y="114" width="54" height="124" rx="10" fill="#B9684B"/>
  <rect x="506" y="114" width="54" height="124" rx="10" fill="#D9A760"/>
  <rect x="572" y="114" width="54" height="124" rx="10" fill="#242424"/>
  <rect x="638" y="114" width="44" height="124" rx="10" fill="#F7F3ED" stroke="#242424" stroke-opacity="0.12"/>
  <rect x="412" y="292" width="296" height="184" rx="18" fill="#B9684B"/>
  <text x="444" y="366" fill="#FFFFFF" font-family="Georgia, serif" font-size="28">Identity Suite</text>
  <text x="444" y="400" fill="#F7F3ED" fill-opacity="0.85" font-family="sans-serif" font-size="12">Logo · Packaging · Social Kit</text>
`);

files["portfolio-brand-stationery.svg"] = wrapSvg(`
  <rect x="112" y="92" width="330" height="206" rx="16" fill="#242424"/>
  <text x="150" y="168" fill="#F7F3ED" font-family="Georgia, serif" font-size="30">Atelier Kala</text>
  <text x="150" y="198" fill="#B9684B" font-family="sans-serif" font-size="11" letter-spacing="3">MONOGRAM &amp; PRINT SUITE</text>
  <line x1="150" y1="226" x2="290" y2="226" stroke="#F7F3ED" stroke-opacity="0.25"/>
  <rect x="358" y="236" width="330" height="206" rx="16" fill="#FFFFFF" stroke="#B9684B" stroke-opacity="0.4" stroke-width="1.5"/>
  <circle cx="523" cy="316" r="36" stroke="#B9684B" stroke-width="1.5"/>
  <text x="523" y="326" text-anchor="middle" fill="#242424" font-family="Georgia, serif" font-size="24">AK</text>
  <text x="523" y="388" text-anchor="middle" fill="#242424" fill-opacity="0.65" font-family="sans-serif" font-size="11" letter-spacing="2.5">STATIONERY &amp; COLLATERAL</text>
`);

for (const [name, svg] of Object.entries(files)) {
  fs.writeFileSync(path.join(outDir, name), svg, "utf8");
}

console.log(`Generated ${Object.keys(files).length} bespoke Code & कला SVG artworks.`);
