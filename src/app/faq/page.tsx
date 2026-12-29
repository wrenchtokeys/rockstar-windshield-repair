import type { Metadata } from "next";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Breadcrumbs from "@/components/common/Breadcrumbs";

export const metadata: Metadata = createMetadata(
  "Windshield Repair FAQ",
  "Common questions about windshield repair in Little Rock, AR. Insurance coverage, repair time, crack limits, mobile service, and more.",
  "/faq"
);

const faqs = [
  {
    question: "Does insurance cover windshield repair?",
    answer:
      "Usually, yes. If you carry comprehensive coverage, most insurers waive the deductible for a repair, so in most cases you pay nothing out of pocket. Arkansas doesn't require insurers to do that, so we check your coverage before we start. We handle the paperwork for you.",
  },
  {
    question: "How long does a windshield repair take?",
    answer:
      "Most chip and crack repairs take 15 to 30 minutes. The resin needs about 10 minutes to cure after injection. Since we come to you, there's no driving to a shop, no waiting room, and no wasted time. You can go right back to what you were doing.",
  },
  {
    question: "Can you fix a long crack in my windshield?",
    answer:
      "We can repair cracks from 4 up to 18 inches long using advanced resin injection — a flat $125. If the crack is longer, in your direct line of sight, or at the edge of the windshield where structural integrity is a concern, we'll honestly tell you and recommend a full replacement. We'd rather do the right thing than take your money for a repair that won't hold.",
  },
  {
    question: "Do you come to my location?",
    answer:
      "Yes — we're 100% mobile. We come to your home, office, parking lot, fleet yard, or wherever your vehicle is in the Little Rock metro area and Central Arkansas. Our mobile unit has everything we need to do the repair on-site. No towing, no extra trips.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve Little Rock, North Little Rock, East End, Sheridan, Benton, Bryant, Sherwood, Maumelle, Jacksonville and Hot Springs. Somewhere in between, or not sure? Text us where you are and we'll tell you.",
  },
  {
    question: "How much does windshield repair cost?",
    answer:
      "Chip repairs run $65–$85 depending on how far we travel to you. Crack repairs (4–18 inches) are a flat $125. Fleet pricing goes by how many vehicles you have, with the first repair on a windshield as little as $50. Later repairs on that same windshield are discounted, until the glass gets replaced. But here's the thing: if you have comprehensive insurance, your repair is almost always covered at zero cost to you. We'll check your coverage before we start so there are no surprises.",
  },
  {
    question: "Should I repair or replace my windshield?",
    answer:
      "Repair is always better if the damage qualifies — it's faster, cheaper, and keeps your original factory seal intact. Chips and cracks up to 18 inches can usually be repaired. If the damage is too large, too deep, or in a critical area, we'll tell you straight and recommend replacement. We never push unnecessary services — we're repair-only, so we have no replacement to sell you.",
  },
  {
    question: "Will the repair be visible?",
    answer:
      "With modern resin technology, most repairs are nearly invisible once cured. You might see a faint mark if you look closely, but it won't obstruct your view. The goal is to restore structural integrity and stop the damage from spreading. Cosmetically, most customers are surprised how clean the repair looks.",
  },
  {
    question: "Do you work on classic and collector cars?",
    answer:
      "We do — and repair is often the smartest option for them. Replacement glass for older and collector vehicles can be expensive, hard to source, or impossible to match, so saving the original windshield is exactly what we specialize in. We work carefully around trim and original seals, we're fully insured, and if we don't believe a repair will do your glass justice, we'll tell you before we ever touch it.",
  },
  {
    question: "Can I drive right after the repair?",
    answer:
      "Yes — you can drive immediately after the repair is complete. The resin cures during the repair process, so your windshield is ready to go when we're done. We do recommend avoiding car washes for 24 hours and keeping the repair area dry if possible.",
  },
  {
    question: "Do you work on fleet vehicles and commercial trucks?",
    answer:
      "It's our specialty — most of our work is trucking companies and commercial fleets across Central Arkansas. Fleet pricing goes by how many vehicles you have, with the first repair on a windshield as little as $50. Later repairs on that same windshield are discounted, until the glass gets replaced. Fleets get priority scheduling, and we can do multiple vehicles in one visit at your yard or facility. Fleet managers love us because there's zero vehicle downtime — we come to you and repairs take under 30 minutes per vehicle. We can even set up routine lot checks at no charge: if we walk your yard and find nothing to fix, the visit is free — you only ever pay for repairs we actually make. And we take after-hours emergency calls, especially for established fleets — if a truck catches a chip on a tight schedule, we'll meet it wherever it is and get it back on the road. Fleet accounts always come first on our schedule. Reach out for a personalized fleet quote.",
  },
  {
    question: "What if my chip spreads into a crack before I can get it repaired?",
    answer:
      "Call us as soon as possible. Temperature changes, rough roads, and even closing your car door can cause a chip to spread. The sooner we repair it, the better the result. A $65 chip repair today can save you a $400+ windshield replacement next week. Don't wait.",
  },
  {
    question: "Is Rockstar Windshield Repair insured?",
    answer:
      "Yes — we carry full liability insurance on every job. That means if anything happens to your vehicle while we're working on it, you're covered. You should never let anyone touch your windshield who can't show proof of insurance.",
  },
  {
    question: "Do you offer a warranty on repairs?",
    answer:
      "Every repair comes with a 3-year warranty. If a repaired chip or crack fails within that period, we'll fix it again at no charge. And if the damage ends up needing a full replacement down the road, we'll deduct the cost of your original repair from the price of a new windshield through our replacement partner — a family-owned glass shop we know and trust. You never lose what you paid.",
  },
];

// Built from the visible questions so the schema can never say something the
// page doesn't.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function FAQPage() {
  return (
    <div className="bg-zinc-950 py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Breadcrumbs items={[{ label: "FAQ", href: "/faq" }]} />
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading
          as="h1"
          subtitle="Everything you need to know about windshield repair."
        >
          Frequently Asked Questions
        </SectionHeading>

        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-6"
            >
              <h2 className="font-heading text-lg font-bold text-white">
                {faq.question}
              </h2>
              <p className="mt-3 leading-relaxed text-zinc-300">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        {/* Internal links — point readers from FAQ answers to the pages that
            go deeper, and give crawlers clean topical links. */}
        <div className="mt-12 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="font-heading text-lg font-bold uppercase tracking-wider text-white">
            Learn More
          </h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            <li>
              <Link
                href="/services"
                className="text-sm text-blue-500 transition-colors hover:text-blue-400"
              >
                Services &amp; pricing &rarr;
              </Link>
            </li>
            <li>
              <Link
                href="/service-area"
                className="text-sm text-blue-500 transition-colors hover:text-blue-400"
              >
                Areas we serve &rarr;
              </Link>
            </li>
            <li>
              <Link
                href="/blog/does-insurance-cover-windshield-repair-in-arkansas"
                className="text-sm text-blue-500 transition-colors hover:text-blue-400"
              >
                Does insurance cover windshield repair in Arkansas? &rarr;
              </Link>
            </li>
            <li>
              <Link
                href="/blog/can-a-windshield-chip-be-repaired-repair-vs-replace"
                className="text-sm text-blue-500 transition-colors hover:text-blue-400"
              >
                Repair vs. replace: which do you need? &rarr;
              </Link>
            </li>
          </ul>
        </div>

        <div className="mt-12 text-center">
          <p className="mb-4 text-zinc-400">
            Have a question we didn&apos;t cover?
          </p>
          <Button href="/contact">Ask Us Directly</Button>
        </div>
      </div>
    </div>
  );
}
