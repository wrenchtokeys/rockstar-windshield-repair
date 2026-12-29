// Town landing pages (/windshield-repair/[town]). Each entry needs copy that is
// genuinely about that town: near-identical pages with the name swapped are
// what Google treats as doorway pages. Only add towns we really drive to.

export interface Town {
  slug: string;
  name: string;
  county: string;
  // Meta description, about 150 characters.
  description: string;
  intro: string[];
  // Where we usually meet people in this town.
  meetUs: string[];
  question: { q: string; a: string };
}

export const TOWNS: Town[] = [
  {
    slug: "benton-ar",
    name: "Benton",
    county: "Saline County",
    description:
      "Rock chip or crack in Benton, AR? We come to your driveway or job. Chips $65 to $85, cracks $125, often $0 with insurance. Text a photo for a quote.",
    intro: [
      "If you drive I-30 every day, you already know how Benton windshields get chipped. A truck throws a rock, you hear the pop, and now there's a star in the glass.",
      "Text us a photo of it. We'll tell you if it can be fixed and what it costs, then come to you and fix it in about 30 minutes.",
    ],
    meetUs: [
      "Your driveway, before or after work",
      "The parking lot at your job",
      "Shop yards and job sites around Saline County",
    ],
    question: {
      q: "Do I have to drive to Little Rock?",
      a: "No. We're fully mobile, so we come to you in Benton. All you need is a spot where we can get to the windshield.",
    },
  },
  {
    slug: "bryant-ar",
    name: "Bryant",
    county: "Saline County",
    description:
      "Mobile windshield chip and crack repair in Bryant, AR. We come to your home or work, most repairs take about 30 minutes. Text a photo for a quick quote.",
    intro: [
      "Commuting from Bryant into Little Rock means a lot of miles behind gravel trucks. Most chips can be repaired, as long as you don't wait too long.",
      "We'll meet you at home or in the lot at work. You don't have to give up a morning sitting in a waiting room.",
    ],
    meetUs: [
      "At home, while you get on with your day",
      "At work, whether that's in Bryant or in Little Rock",
      "On weekends, if the week is too full",
    ],
    question: {
      q: "I live in Bryant but work in Little Rock. Where do you meet me?",
      a: "Whichever is easier. We cover both, so pick the place your car will be parked for about half an hour.",
    },
  },
  {
    slug: "sheridan-ar",
    name: "Sheridan",
    county: "Grant County",
    description:
      "Windshield chip repair in Sheridan, AR without the drive to town. We come to your home, shop or yard in Grant County. Text a photo for a quote.",
    intro: [
      "A chip shouldn't cost you a trip to Little Rock and back. We come out to Sheridan and the rest of Grant County and fix it where the truck is parked.",
      "Pickup, work truck or the family car. If it has a chip or a crack under 18 inches, send us a photo and we'll tell you straight whether it can be saved.",
    ],
    meetUs: [
      "At the house, even if it's a ways out",
      "At your shop, yard or job site",
      "In town, wherever you're parked for the day",
    ],
    question: {
      q: "Do you charge more to come out to Sheridan?",
      a: "Chip repairs run $65 to $85 depending on how far we drive, and that's the whole price. Crack repairs are $125 no matter where you are. You'll know the number before we head your way.",
    },
  },
  {
    slug: "east-end-ar",
    name: "East End",
    county: "Saline County",
    description:
      "Mobile windshield repair in East End, AR. Chips and cracks fixed at your home or job site, just south of Little Rock. Text a photo and get a price.",
    intro: [
      "We're in East End regularly, so getting a chip looked at out here is easy. Text a photo, get a price, and pick a time.",
      "The repair takes about 30 minutes and you can drive as soon as it's done. If the glass can't be saved, we'll tell you that too, and we won't charge you for the look.",
    ],
    meetUs: [
      "Your driveway or your shop",
      "A job site between here and Little Rock",
      "Your work lot, if the car's there all day",
    ],
    question: {
      q: "Can you fix a work truck and my car in the same visit?",
      a: "Yes. Send photos of both and we'll price both before we come out.",
    },
  },
  {
    slug: "north-little-rock-ar",
    name: "North Little Rock",
    county: "Pulaski County",
    description:
      "Windshield chip and crack repair in North Little Rock, AR. We come to Park Hill, Lakewood, the McCain area and your work lot. Text a photo for a quote.",
    intro: [
      "Park Hill, Lakewood, the McCain Mall area, the warehouses and truck yards: if your vehicle is parked in North Little Rock, we'll come to it.",
      "We only do repairs. That means nobody is going to talk you into a new windshield when a $65 to $85 chip repair would do.",
    ],
    meetUs: [
      "Home, anywhere from Park Hill to Lakewood",
      "Office and warehouse parking lots",
      "Truck yards and terminals, several trucks in one visit",
    ],
    question: {
      q: "Do you work on trucks in North Little Rock yards?",
      a: "Yes. Most of our work is fleets. We come to the yard, check the glass and repair what needs it without the trucks leaving.",
    },
  },
  {
    slug: "jacksonville-ar",
    name: "Jacksonville",
    county: "Pulaski County",
    description:
      "Windshield chip and crack repair in Jacksonville, AR. We come to your home or work, about 30 minutes for most repairs. Text a photo for a quote.",
    intro: [
      "The highway between Jacksonville and Little Rock is a good place to pick up a rock chip. If you got one on the drive, text us a photo when you're parked.",
      "We'll tell you if it can be repaired and what it costs. Then we come to you, at home or at work, and fix it there.",
    ],
    meetUs: [
      "At home in Jacksonville",
      "In the lot where you work",
      "At your shop or yard, if it's more than one vehicle",
    ],
    question: {
      q: "How far past Jacksonville do you go?",
      a: "Jacksonville is as far as we go in that direction. Close by and not sure? Text us where you are and we'll tell you.",
    },
  },
];

export function getTown(slug: string): Town | undefined {
  return TOWNS.find((t) => t.slug === slug);
}

export function getTownByName(name: string): Town | undefined {
  return TOWNS.find((t) => t.name === name);
}
