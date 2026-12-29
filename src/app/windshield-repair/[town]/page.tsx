import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, MessageSquare, Phone } from "lucide-react";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { BUSINESS, PRICING } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";
import { TOWNS, getTown } from "@/lib/towns";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOWNS.map((town) => ({ town: town.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ town: string }>;
}): Promise<Metadata> {
  const town = getTown((await params).town);
  if (!town) return {};
  return createMetadata(
    `Windshield Repair in ${town.name}, AR`,
    town.description,
    `/windshield-repair/${town.slug}`
  );
}

export default async function TownPage({
  params,
}: {
  params: Promise<{ town: string }>;
}) {
  const town = getTown((await params).town);
  if (!town) notFound();

  const url = `https://${BUSINESS.domain}/windshield-repair/${town.slug}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: `Mobile windshield repair in ${town.name}, AR`,
    serviceType: "Windshield chip and crack repair",
    url,
    provider: { "@id": `https://${BUSINESS.domain}/#business` },
    areaServed: {
      "@type": "City",
      name: `${town.name}, AR`,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: `${town.county}, AR`,
      },
    },
  };

  return (
    <div className="bg-zinc-950 py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Breadcrumbs
        items={[
          { label: "Service Area", href: "/service-area" },
          { label: town.name, href: `/windshield-repair/${town.slug}` },
        ]}
      />
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading as="h1" subtitle="We come to you.">
          Windshield Repair in {town.name}, AR
        </SectionHeading>

        <div className="space-y-5 text-lg text-zinc-300">
          {town.intro.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button href={BUSINESS.smsHref}>
            <MessageSquare className="mr-2 h-4 w-4" />
            Text a Photo
          </Button>
          <Button href={BUSINESS.phoneHref} variant="outline">
            <Phone className="mr-2 h-4 w-4" />
            Call {BUSINESS.phone}
          </Button>
        </div>

        <h2 className="mt-14 font-heading text-2xl font-bold uppercase tracking-wider text-white">
          What it costs
        </h2>
        <ul className="mt-5 divide-y divide-zinc-800 rounded-lg border border-zinc-800 bg-zinc-900 px-6 text-zinc-300">
          <li className="flex justify-between gap-4 py-4">
            <span>Chip repair</span>
            <span className="font-bold text-white">
              ${PRICING.chipMin}&ndash;${PRICING.chipMax}
            </span>
          </li>
          <li className="flex justify-between gap-4 py-4">
            <span>
              Crack repair, {PRICING.crackMinInches} to{" "}
              {PRICING.crackMaxInches} inches
            </span>
            <span className="font-bold text-white">${PRICING.crack}</span>
          </li>
          <li className="flex justify-between gap-4 py-4">
            <span>With comprehensive insurance</span>
            <span className="font-bold text-white">Often $0</span>
          </li>
        </ul>
        <p className="mt-3 text-sm text-zinc-400">
          Every repair has a 3-year warranty.{" "}
          <Link
            href="/services"
            className="font-semibold text-blue-500 hover:text-blue-400"
          >
            See all prices
          </Link>
        </p>

        <h2 className="mt-14 font-heading text-2xl font-bold uppercase tracking-wider text-white">
          Where we&apos;ll meet you
        </h2>
        <ul className="mt-5 space-y-3">
          {town.meetUs.map((place) => (
            <li key={place} className="flex items-start gap-3 text-zinc-300">
              <MapPin className="mt-1 h-4 w-4 flex-shrink-0 text-blue-600" />
              {place}
            </li>
          ))}
        </ul>

        <h2 className="mt-14 font-heading text-2xl font-bold uppercase tracking-wider text-white">
          {town.question.q}
        </h2>
        <p className="mt-4 text-zinc-300">{town.question.a}</p>

        <p className="mt-14 text-zinc-400">
          Got a few trucks?{" "}
          <Link
            href="/fleet-windshield-repair"
            className="font-semibold text-blue-500 hover:text-blue-400"
          >
            See fleet service
          </Link>
          . Want to see our work first?{" "}
          <Link
            href="/gallery"
            className="font-semibold text-blue-500 hover:text-blue-400"
          >
            Look at before and after photos
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
