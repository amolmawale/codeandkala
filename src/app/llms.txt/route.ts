import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export function GET() {
  const baseUrl = getSiteUrl();
  const body = `# Code & कला (Code & Kala)

> Creative digital agency in Mumbai, India. Code & कला designs bespoke digital invitation websites, custom business and portfolio websites, and brand identities.

## Services

- [Website Development](${baseUrl}/services/website-development): Custom business websites, portfolio websites, landing pages, and personal websites.
- [Digital Invitations](${baseUrl}/digital-invitations): Wedding, birthday, engagement, anniversary, and special occasion invitation websites.
- [Graphic Design & Branding](${baseUrl}/portfolio?type=branding): Logo design, brand identity, social graphics, and stationery.

## Invitation categories

- [Wedding Invitations](${baseUrl}/digital-invitations/wedding)
- [Birthday Invitations](${baseUrl}/digital-invitations/birthday)
- [Engagement Invitations](${baseUrl}/digital-invitations/engagement)
- [Anniversary Invitations](${baseUrl}/digital-invitations/anniversary)
- [Other Special Occasions](${baseUrl}/digital-invitations/special-occasions)

## Live invitation demos

- [Wedding invitation live demo](https://weddinginvitationdemo1.vercel.app/)
- [Royal palace wedding live demo](https://weddinginvitationdemo2.vercel.app/)
- [Floral wedding live demo](https://floralwedding1.vercel.app/)
- [Minimalist wedding live demo](https://minimalistwedding1.vercel.app/)
- [5th birthday invitation live demo](https://birthdayinvitation5yearsdemo1.vercel.app/)

## Pages

- [Home](${baseUrl}/)
- [Portfolio](${baseUrl}/portfolio)
- [About](${baseUrl}/about)
- [Contact](${baseUrl}/contact)
- [Privacy Policy](${baseUrl}/privacy-policy)
- [Terms and Conditions](${baseUrl}/terms-and-conditions)

## Contact

- Email: codeandkala@gmail.com
- WhatsApp: +91 98504 65360
- Location: Mumbai, India
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
