import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { SERVICES } from "@/lib/services-data";
import { BUSINESS, PRICING } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import { CheckCircle, BadgeDollarSign, Truck } from "lucide-react";

export const metadata: Metadata = createMetadata(
  "Windshield Repair Services & Prices",
  "Fleet & trucking windshield repair specialists in Little Rock, AR — volume pricing from $50 down to $25 per repair, done at your yard. Chip repair ($65–$85) and crack repair ($125) for everyday drivers, often $0 with insurance.",
  "/services"
);

export default function ServicesPage() {
  return (
    <div className="bg-zinc-950 py-20">
      <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          as="h1"
          subtitle="Fleet and trucking specialists — with the same expert repair for everyday drivers."
        >
          Windshield Repair Services &amp; Prices
        </SectionHeading>

        {/* Fleet specialization banner */}
        <div
          id="fleet"
          className="mb-12 scroll-mt-24 rounded-lg border border-blue-600/40 bg-gradient-to-r from-blue-600/15 to-blue-600/5 p-8 md:flex md:items-center md:justify-between md:gap-8"
        >
          <div>
            <p className="font-heading text-sm uppercase tracking-[0.3em] text-blue-400">
              Our Specialty
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold uppercase tracking-wider text-white">
              Fleets &amp; Trucking Companies
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-300">
              The vast majority of our work is commercial fleets — making sure
              trucks are done right is what we do. We come to your yard, repair
              multiple units in one visit, and run routine lot checks at no
              charge — if there&apos;s nothing to fix, the visit costs you
              nothing. And when a truck is on a time crunch, we take
              after-hours emergency calls — especially for established
              fleets — and we&apos;ll meet it wherever it is and get it
              rolling. Fleet customers always come
              first on our schedule.
            </p>
          </div>
          <div className="mt-6 flex-shrink-0 md:mt-0">
            <Button href="/contact?service=Fleet+%26+Trucking">
              Get a Fleet Quote
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <Card key={service.slug}>
              <service.icon className="h-8 w-8 text-blue-600" />
              <h3 className="mt-4 font-heading text-xl font-bold uppercase tracking-wider text-white">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                {service.description}
              </p>
              <ul className="mt-4 space-y-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-zinc-300"
                  >
                    <CheckCircle className="h-4 w-4 flex-shrink-0 text-blue-600" />
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Pricing */}
        <div className="mt-20">
          <SectionHeading subtitle="No surprises — know what your repair costs before you ever pick up the phone.">
            Straightforward Pricing
          </SectionHeading>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Fleet */}
            <div className="rounded-lg border border-blue-600/40 bg-zinc-900 p-8">
              <div className="flex items-center gap-3">
                <Truck className="h-8 w-8 text-blue-600" />
                <h3 className="font-heading text-xl font-bold uppercase tracking-wider text-white">
                  Fleet &amp; Trucking
                </h3>
              </div>
              <p className="mt-6 text-zinc-300">
                Qualifying fleets get volume pricing that beats retail from the
                very first repair — starting at{" "}
                <span className="font-heading text-2xl font-bold text-white">
                  ${PRICING.fleetLadder[0]}
                </span>{" "}
                and dropping to as low as{" "}
                <span className="font-heading text-2xl font-bold text-white">
                  ${PRICING.fleetLadder[PRICING.fleetLadder.length - 1]}
                </span>{" "}
                per repair.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Volume discounts that grow with each repair per unit",
                  `Up to ${PRICING.fleetMaxRepairsPerUnit} repairs per windshield before we recommend replacement`,
                  "We come to your yard — zero vehicle downtime",
                  "Free routine lot checks — you only pay for repairs we make",
                  "After-hours emergency calls for established fleets",
                  "Fleet accounts come first — priority scheduling, one point of contact",
                ].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-zinc-300"
                  >
                    <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-600" />
                    {feature}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-zinc-400">
                Exact pricing depends on fleet size and location — tell us about
                your fleet and we&apos;ll put real numbers on it.
              </p>
              <div className="mt-6">
                <Button href="/contact?service=Fleet+%26+Trucking">
                  Get a Personalized Fleet Quote
                </Button>
              </div>
            </div>

            {/* Everyday drivers */}
            <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-8">
              <div className="flex items-center gap-3">
                <BadgeDollarSign className="h-8 w-8 text-blue-600" />
                <h3 className="font-heading text-xl font-bold uppercase tracking-wider text-white">
                  Everyday Drivers
                </h3>
              </div>
              <ul className="mt-6 space-y-4">
                <li className="flex items-baseline justify-between gap-4 border-b border-zinc-800 pb-4">
                  <span className="text-zinc-300">Chip repair</span>
                  <span className="whitespace-nowrap font-heading text-2xl font-bold text-white">
                    ${PRICING.chipMin}&ndash;${PRICING.chipMax}
                  </span>
                </li>
                <li className="flex items-baseline justify-between gap-4 border-b border-zinc-800 pb-4">
                  <span className="text-zinc-300">
                    Crack repair ({PRICING.crackMinInches}&ndash;
                    {PRICING.crackMaxInches} inches)
                  </span>
                  <span className="whitespace-nowrap font-heading text-2xl font-bold text-white">
                    ${PRICING.crack}
                  </span>
                </li>
              </ul>
              <p className="mt-4 text-sm text-zinc-400">
                Chip pricing varies with travel distance — we come to you
                anywhere in Central Arkansas.
              </p>
              <div className="mt-6 rounded-lg border border-blue-600/30 bg-blue-600/10 p-4">
                <p className="text-sm text-zinc-200">
                  <span className="font-bold text-white">
                    Have comprehensive coverage?
                  </span>{" "}
                  Most repairs are <span className="font-bold">$0 out of pocket</span>{" "}
                  — most insurers waive the deductible for a repair, and we handle
                  the paperwork.
                </p>
              </div>
            </div>
          </div>

          {/* Repair-credit guarantee */}
          <div className="mt-6 rounded-lg border border-blue-600/40 bg-blue-600/5 p-8 text-center">
            <h3 className="font-heading text-xl font-bold uppercase tracking-wider text-white">
              You Never Lose What You Paid
            </h3>
            <p className="mx-auto mt-3 max-w-3xl text-zinc-300">
              Every repair is backed by our <strong>3-year warranty</strong>.
              And if your windshield ever ends up needing a full replacement
              anyway, we deduct <strong>every dollar you paid for the repair</strong>{" "}
              from the price of a new windshield through our replacement
              partner — a family-owned glass shop we know and trust. Trying
              repair first never costs you extra.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="mb-4 text-zinc-400">
            Not sure what your damage counts as? Text us a photo — we&apos;ll
            tell you the price before we ever book anything.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href={BUSINESS.smsHref}>Text a Photo</Button>
            <Button href="/contact" variant="outline">
              Get a Free Quote
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
