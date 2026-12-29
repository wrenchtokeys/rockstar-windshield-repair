import { BUSINESS, SERVICE_CITIES } from "@/lib/constants";
import { getGoogleRatingSummary } from "@/lib/google-reviews";

export default async function JsonLd() {
  const ratingSummary = await getGoogleRatingSummary();
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `https://${BUSINESS.domain}/#business`,
    name: BUSINESS.name,
    description:
      "Professional mobile windshield chip and crack repair in Little Rock, AR and Central Arkansas. Same-day service, 3-year warranty. We come to you.",
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    url: `https://${BUSINESS.domain}`,
    logo: `https://${BUSINESS.domain}/images/logo.png`,
    image: `https://${BUSINESS.domain}/images/logo.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 34.7465,
      longitude: -92.2896,
    },
    areaServed: SERVICE_CITIES.map((city) => ({
      "@type": "City",
      name: `${city.name}, AR`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Windshield Repair Services",
      itemListElement: [
        {
          "@type": "Offer",
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: 65,
            maxPrice: 85,
            priceCurrency: "USD",
          },
          itemOffered: {
            "@type": "Service",
            name: "Chip & Stone Break Repair",
            description:
              "Professional repair of chips, star breaks, and bullseye damage using resin injection. $65–$85 depending on travel distance; often $0 with comprehensive insurance.",
          },
        },
        {
          "@type": "Offer",
          price: 125,
          priceCurrency: "USD",
          itemOffered: {
            "@type": "Service",
            name: "Crack Repair",
            description:
              "Repair of windshield cracks from 4 to 18 inches using advanced resin technology. Flat $125.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mobile Windshield Service",
            description:
              "We come to your home, office, or fleet yard anywhere in Central Arkansas.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Fleet & Trucking Windshield Repair",
            description:
              "Our specialty: windshield repair for trucking companies and commercial fleets. Priced by number of vehicles, as little as $50 for the first repair, with later repairs on the same windshield discounted until it's replaced. On-site yard service.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Insurance Claims Assistance",
            description:
              "We handle the insurance paperwork. Most repairs covered with zero out-of-pocket cost.",
          },
        },
      ],
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "20:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    priceRange: "$65-$125",
    paymentAccepted: "Cash, Credit Card, Insurance",
    // Sourced live from the Places API — omitted until there's at least one
    // real Google review, so this never publishes a fabricated rating.
    ...(ratingSummary
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: ratingSummary.rating,
            reviewCount: ratingSummary.count,
          },
        }
      : {}),
    // Links Google to your other web presences (GBP, social). Populated from
    // env once those URLs exist; empty entries are filtered out.
    sameAs: [
      BUSINESS.googleProfileUrl,
      BUSINESS.social.facebook,
      BUSINESS.social.instagram,
    ].filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
    />
  );
}
