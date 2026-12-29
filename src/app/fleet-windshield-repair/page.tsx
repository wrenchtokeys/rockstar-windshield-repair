import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, MessageSquare, Phone } from "lucide-react";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { BUSINESS, PRICING } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";

const PATH = "/fleet-windshield-repair";
const QUOTE_HREF = "/contact?service=Fleet+%26+Trucking";

export const metadata: Metadata = createMetadata(
  "Fleet Windshield Repair in Little Rock, AR",
  "Chipped windshields on your trucks? We come to your yard around Little Rock, check the glass and fix it on the spot. Free lot checks, repairs from $50.",
  PATH
);

const points = [
  "We come to your yard and fix several trucks in one visit",
  "Lot checks are free. You only pay for the repairs we make",
  `Priced by how many vehicles you have, as little as $${PRICING.fleetFrom} for the first repair on a windshield`,
  "Later repairs on that same windshield are discounted, until the glass gets replaced",
  `After ${PRICING.fleetMaxRepairsPerUnit} repairs on one windshield, we'll tell you to replace it`,
  "After-hours calls for established fleets",
  "Fully insured, with a 3-year warranty on every repair",
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `https://${BUSINESS.domain}${PATH}#service`,
  name: "Fleet windshield repair",
  serviceType: "Commercial truck and fleet windshield repair",
  url: `https://${BUSINESS.domain}${PATH}`,
  provider: { "@id": `https://${BUSINESS.domain}/#business` },
  areaServed: { "@type": "City", name: "Little Rock, AR" },
  audience: { "@type": "BusinessAudience", name: "Fleet managers" },
};

export default function FleetPage() {
  return (
    <div className="bg-zinc-950 py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Breadcrumbs items={[{ label: "Fleets", href: PATH }]} />
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading
          as="h1"
          subtitle="Your trucks stay in the yard. We come to them."
        >
          Fleet Windshield Repair in Little Rock
        </SectionHeading>

        <div className="space-y-5 text-lg text-zinc-300">
          <p>
            Most of our work is trucks. We walk your lot, find the chips and fix
            them before they turn into cracks, about 30 minutes each, while the
            truck sits where it&apos;s parked.
          </p>
          <p>
            You deal with one person, Drake, who owns the business and does the
            repairs.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button href={QUOTE_HREF}>Get a Fleet Quote</Button>
          <Button href={BUSINESS.phoneHref} variant="outline">
            <Phone className="mr-2 h-4 w-4" />
            Call {BUSINESS.phone}
          </Button>
        </div>

        <ul className="mt-14 space-y-4">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-zinc-300">
              <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-blue-600" />
              {point}
            </li>
          ))}
        </ul>

        <figure className="mt-14">
          <div className="grid grid-cols-2 gap-2 overflow-hidden rounded-lg">
            <Image
              src="/images/gallery/before-6.jpeg"
              alt="Star break in a fleet truck windshield before repair"
              width={800}
              height={600}
              className="h-full w-full object-cover"
            />
            <Image
              src="/images/gallery/after-6.jpeg"
              alt="The same fleet truck windshield after repair"
              width={800}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm text-zinc-400">
            Star break on a fleet truck, fixed in the yard between routes.
          </figcaption>
        </figure>

        <h2 className="mt-14 font-heading text-2xl font-bold uppercase tracking-wider text-white">
          Getting started
        </h2>
        <p className="mt-4 text-zinc-300">
          Text us how many trucks you have, where they park and when they&apos;re
          in the yard. If you already know which ones are chipped, send the truck
          numbers and photos too.
        </p>
        <div className="mt-6">
          <Button href={BUSINESS.smsHref} variant="outline">
            <MessageSquare className="mr-2 h-4 w-4" />
            Text Us
          </Button>
        </div>

        <p className="mt-14 text-zinc-400">
          Worried about inspections? Read{" "}
          <Link
            href="/blog/dot-windshield-rules-what-truck-drivers-need-to-know"
            className="font-semibold text-blue-500 hover:text-blue-400"
          >
            what DOT rules say about windshield damage
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
