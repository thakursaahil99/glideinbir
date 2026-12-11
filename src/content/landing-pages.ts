// Landing pages for the searches people actually type ("bir billing
// paragliding price", "paragliding near manali", "paragliding in himachal"…).
// Each one answers its own search with its own copy and links into the
// bookable pages, instead of repeating /paragliding or /bir-billing.
//
// Everything here must stay true: Glideinbir flies at Bir Billing only, so
// the Manali / Delhi / Dharamshala pages say so and explain how to get to Bir.
// Prices are never written here; the page reads them live from the catalogue.

export type LandingSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LandingListing = "flights" | "courses" | "adventures" | "routes";

export type LandingPage = {
  slug: string;
  /** <title>; the site template appends the brand. */
  metaTitle: string;
  metaDescription: string;
  /** Short label for breadcrumbs and the links between landing pages. */
  label: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  highlights: string[];
  intro: string[];
  /** Live catalogue blocks, shown in this order after the intro. */
  listings: LandingListing[];
  /** Shows a full price table of flights and courses. */
  priceTable?: boolean;
  sections: LandingSection[];
  faqs: { question: string; answer: string }[];
};

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: "bir-billing-paragliding-price",
    metaTitle: "Bir Billing Paragliding Price 2026: Tandem Flight & Course Fees",
    metaDescription:
      "Current Bir Billing paragliding prices: joy ride, classic and cross-country tandem flights, plus P1–P4 course fees. Live prices, what is included, and online booking.",
    label: "Paragliding price",
    eyebrow: "Prices · Bir Billing",
    h1: "Bir Billing paragliding price",
    subtitle:
      "Every flight and course we sell, with its current price, flight time and what is included. These numbers come straight from the booking system.",
    heroImage: "/stock/fly-tandem.webp",
    heroAlt: "A tandem paraglider over the Bir valley",
    highlights: ["Live prices", "GoPro add-on available", "Pay online, slot held instantly"],
    intro: [
      "The price of a paragliding flight in Bir Billing mostly depends on how long you stay in the air. A short joy ride is the cheapest; a classic flight gives you longer over the valley; a cross-country flight is the longest and costs the most.",
      "The table below is the live price list. It changes only when the catalogue changes, so what you see here is what you pay at checkout.",
    ],
    listings: ["flights", "courses"],
    priceTable: true,
    sections: [
      {
        heading: "What decides the price",
        bullets: [
          "Flight time: joy ride, classic and cross-country flights differ mainly in minutes in the air.",
          "Season and weather: the price does not change by day, but a flight only goes when conditions are safe.",
          "Extras: GoPro video and photos, or pickup, where a package offers them.",
          "Courses are priced per course (P1+P2, P3, P4), with equipment included for the duration.",
        ],
      },
      {
        heading: "What is included in a tandem flight",
        paragraphs: [
          "A licensed tandem pilot, a certified two-person wing with a reserve parachute, a harness and helmet, and the briefing at takeoff. Each package page lists exactly what is included and excluded, plus any age and weight limits.",
        ],
      },
      {
        heading: "How to book at this price",
        paragraphs: [
          "Open a package, pick an open slot and pay online. Your seat is held as soon as the payment clears and the confirmation, with the meeting point, reaches you by email.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the price of paragliding in Bir Billing?",
        answer:
          "It depends on the flight. The live price of every tandem flight is in the table on this page: the joy ride is the cheapest and the cross-country flight the most expensive. You pay the price shown at checkout.",
      },
      {
        question: "Is a GoPro video included in the price?",
        answer:
          "It depends on the package. Some include photos and video shot by the pilot; others offer it as an add-on. The package page says which.",
      },
      {
        question: "Do I pay more on weekends or in peak season?",
        answer:
          "No. The price is the same on every day a slot is open. Peak weekends in October and May do sell out, so book a few days ahead.",
      },
      {
        question: "What happens to my payment if the weather cancels my flight?",
        answer:
          "If the pilot calls off a flight for weather, it is moved to another slot or refunded under the cancellation policy.",
      },
    ],
  },
  {
    slug: "paragliding-near-manali",
    metaTitle: "Paragliding Near Manali: Why Fly at Bir Billing Instead",
    metaDescription:
      "Looking for paragliding near Manali? Bir Billing is about 6–7 hours away and offers longer, higher tandem flights from a 2,400 m takeoff. Compare Solang and Bir, and plan the trip.",
    label: "Near Manali",
    eyebrow: "From Manali · Bir Billing",
    h1: "Paragliding near Manali",
    subtitle:
      "Manali's paragliding is short hops at Solang. For a real flight, from a 2,400 m launch with 15–30 minutes in the air, people make the drive to Bir Billing.",
    heroImage: "/stock/fly-billing-site.webp",
    heroAlt: "Paragliders over the Billing takeoff ridge",
    highlights: ["About 6–7 hrs by road", "~1,000 m vertical drop", "15–30 min tandem flights"],
    intro: [
      "Glideinbir flies at Bir Billing, not in Manali. If you are in Manali and want to paraglide, you have two choices: a short tandem hop at Solang Valley, or a proper flight at Bir Billing, India's best-known paragliding site.",
      "This page compares the two honestly and shows how to fit Bir Billing into a Manali trip.",
    ],
    listings: ["flights"],
    sections: [
      {
        heading: "Solang Valley or Bir Billing?",
        bullets: [
          "Solang (Manali): short flights from low slopes, usually a few minutes in the air. Good if you only want a taste.",
          "Bir Billing: takeoff at about 2,400 m and landing at about 1,400 m, a drop of roughly 1,000 m. Tandem flights last 15–30 minutes, and cross-country flights an hour or more.",
          "Bir Billing hosted India's first Paragliding World Cup in 2015 and flies more than 200 days a year outside the monsoon.",
        ],
      },
      {
        heading: "Getting from Manali to Bir",
        paragraphs: [
          "Bir is roughly 200 km from Manali by road, through Kullu and Mandi, and the drive usually takes 6–7 hours. A taxi is the easiest way; buses run to Baijnath, a short taxi ride from Bir.",
          "Most travellers stay one or two nights in Bir: fly in the morning, then visit the monasteries and cafés, or camp under the Dhauladhar.",
        ],
      },
      {
        heading: "A simple Manali and Bir plan",
        bullets: [
          "Day 1: drive Manali to Bir, check in near the landing field.",
          "Day 2: tandem flight in the morning, monasteries and cafés in the afternoon.",
          "Day 3: a trek or camping, or head on to Dharamshala (about 2.5 hours) or back to Delhi by overnight Volvo.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is there paragliding in Manali?",
        answer:
          "Yes, at Solang Valley, but the flights are short. For longer, higher flights most people go to Bir Billing, about 6–7 hours from Manali by road.",
      },
      {
        question: "Which is better for paragliding, Manali or Bir Billing?",
        answer:
          "Bir Billing, if you want a real flight. Its takeoff is at about 2,400 m with a 1,000 m drop to the landing field, so tandem flights last 15–30 minutes instead of a few minutes.",
      },
      {
        question: "How far is Bir Billing from Manali?",
        answer:
          "Roughly 200 km by road via Kullu and Mandi, about 6–7 hours by taxi.",
      },
      {
        question: "Does Glideinbir fly in Manali?",
        answer: "No. All Glideinbir flights take off from Billing and land in Bir.",
      },
    ],
  },
  {
    slug: "paragliding-in-himachal",
    metaTitle: "Paragliding in Himachal Pradesh: Bir Billing, the Best Site",
    metaDescription:
      "Paragliding in Himachal Pradesh, explained: why Bir Billing is the state's top site, the season, flight types, courses and prices, and how it compares with Solang and Dharamshala.",
    label: "Himachal Pradesh",
    eyebrow: "Himachal Pradesh",
    h1: "Paragliding in Himachal Pradesh",
    subtitle:
      "Himachal has several flying sites, and Bir Billing in Kangra district is the one pilots travel the world for.",
    heroImage: "/stock/fly-bir-hp.webp",
    heroAlt: "A paraglider above the Kangra valley in Himachal Pradesh",
    highlights: ["Season mid-Sep to June", "Tandem, courses, cross-country", "Kangra district"],
    intro: [
      "Himachal Pradesh is India's paragliding state. Solang near Manali, Dobhi near Kullu and Indrunag above Dharamshala all fly, but Bir Billing is the one with a long, stable ridge, a 1,000 m vertical drop and more than 200 flyable days a year.",
      "That is why Glideinbir runs every flight, course and trip from Bir Billing.",
    ],
    listings: ["flights", "courses"],
    sections: [
      {
        heading: "Why Bir Billing is Himachal's best site",
        bullets: [
          "Takeoff at Billing, about 2,400 m; landing beside Bir village, about 1,400 m.",
          "Hosted India's first Paragliding World Cup in 2015.",
          "Beginner-friendly for tandem flights and good enough for record cross-country flights.",
        ],
      },
      {
        heading: "When to paraglide in Himachal",
        paragraphs: [
          "Flying runs from about mid-September to the end of June. It is suspended in the monsoon, roughly 1 July to 15 September. October–November and March–May are the most reliable months.",
        ],
      },
      {
        heading: "Learn to fly",
        paragraphs: [
          "Bir Billing is also where most Indian pilots learn. A P1+P2 beginner course takes about 5–8 days; P3 and P4 build towards thermalling and cross-country flying.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where is the best paragliding in Himachal Pradesh?",
        answer:
          "Bir Billing in Kangra district. It has a 2,400 m takeoff, a 1,000 m drop to the landing field, more than 200 flyable days a year, and it hosted India's first Paragliding World Cup in 2015.",
      },
      {
        question: "When is paragliding season in Himachal?",
        answer:
          "About mid-September to the end of June. Flying stops for the monsoon, roughly 1 July to 15 September.",
      },
      {
        question: "Can beginners paraglide in Himachal?",
        answer:
          "Yes. A tandem flight needs no training: a licensed pilot flies the wing. If you want to fly solo, start with a P1+P2 course.",
      },
    ],
  },
  {
    slug: "paragliding-near-delhi",
    metaTitle: "Paragliding Near Delhi: A Weekend Trip to Bir Billing",
    metaDescription:
      "The best paragliding near Delhi is a weekend away at Bir Billing: an overnight Volvo, a morning tandem flight, and back. Routes, timings, prices and a 3-day plan.",
    label: "Near Delhi",
    eyebrow: "From Delhi · Bir Billing",
    h1: "Paragliding near Delhi",
    subtitle:
      "Bir Billing is an overnight bus ride from Delhi. Leave on Friday night, fly on Saturday morning and be back for Monday.",
    heroImage: "/stock/fly-bir.webp",
    heroAlt: "A paraglider over Bir in the morning light",
    highlights: ["Overnight Volvo from Delhi", "About 520 km", "Book bus and flight together"],
    intro: [
      "There is no serious paragliding right next to Delhi. The trip Delhi people make is to Bir Billing in Himachal, about 520 km away, done comfortably over a weekend on an overnight Volvo.",
      "You can book the bus or a taxi, your flight and a stay in one checkout on Glideinbir.",
    ],
    listings: ["routes", "flights"],
    sections: [
      {
        heading: "Getting from Delhi to Bir",
        bullets: [
          "Overnight Volvo AC sleeper from Delhi to Bir: about 12–13 hours.",
          "Private taxi: the same road, with your own timings.",
          "By air: fly to Gaggal (Kangra) airport, then about 2 hours by taxi.",
        ],
      },
      {
        heading: "A Delhi weekend plan",
        bullets: [
          "Friday night: overnight Volvo from Delhi.",
          "Saturday: arrive, rest, fly in the morning or afternoon slot.",
          "Sunday: monasteries, a short trek or camping, then the evening Volvo back.",
          "Monday morning: back in Delhi.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where can I go paragliding near Delhi?",
        answer:
          "The best option is Bir Billing in Himachal Pradesh, about 520 km from Delhi and an easy weekend trip on an overnight Volvo.",
      },
      {
        question: "How do I reach Bir Billing from Delhi?",
        answer:
          "Take an overnight Volvo AC sleeper (about 12–13 hours), a private taxi, or fly to Gaggal (Kangra) airport and take a 2-hour taxi.",
      },
      {
        question: "Can I do Bir Billing paragliding in a weekend from Delhi?",
        answer:
          "Yes. Leave Friday night, fly on Saturday, and take the Sunday evening bus back to reach Delhi on Monday morning.",
      },
    ],
  },
  {
    slug: "paragliding-near-dharamshala",
    metaTitle: "Paragliding Near Dharamshala & McLeodganj: Bir Billing Day Trip",
    metaDescription:
      "Paragliding near Dharamshala and McLeodganj: Bir Billing is about 70 km away, an easy day trip. Flight options, prices, timings and how to get there.",
    label: "Near Dharamshala",
    eyebrow: "From Dharamshala · Bir Billing",
    h1: "Paragliding near Dharamshala",
    subtitle:
      "Bir Billing is the closest major flying site to Dharamshala and McLeodganj: close enough for a day trip, good enough to stay longer.",
    heroImage: "/stock/fly-bir-billing.webp",
    heroAlt: "A tandem paraglider above the Bir Billing valley",
    highlights: ["About 70 km away", "Day trip possible", "Taxi from Dharamshala"],
    intro: [
      "If you are staying in Dharamshala or McLeodganj, Bir Billing is the place to fly. It is about 70 km away, roughly 2–2.5 hours by road, and Gaggal (Kangra) airport sits on the way.",
    ],
    listings: ["flights", "routes"],
    sections: [
      {
        heading: "Doing it as a day trip",
        bullets: [
          "Leave Dharamshala early so you reach Bir for a morning slot, when the air is calmest.",
          "After the flight, see the Tibetan monasteries and cafés in Bir.",
          "Drive back in the afternoon, or stay the night and camp under the Dhauladhar.",
        ],
      },
      {
        heading: "Indrunag or Bir Billing?",
        paragraphs: [
          "Indrunag, above Dharamshala, also has tandem flights. Bir Billing is the bigger site, with a higher takeoff, a longer flight and the option of cross-country flights.",
        ],
      },
    ],
    faqs: [
      {
        question: "How far is Bir Billing from Dharamshala?",
        answer: "About 70 km, roughly 2–2.5 hours by road.",
      },
      {
        question: "Can I go paragliding in Bir Billing as a day trip from Dharamshala?",
        answer:
          "Yes. Leave early to reach Bir for a morning slot, fly, and drive back the same afternoon.",
      },
      {
        question: "Is there paragliding near McLeodganj?",
        answer:
          "Yes, at Bir Billing, about 2.5 hours from McLeodganj by road. It is the main paragliding site in the Kangra valley.",
      },
    ],
  },
  {
    slug: "things-to-do-in-bir",
    metaTitle: "Things to Do in Bir Billing: Paragliding, Treks, Camping & More",
    metaDescription:
      "The best things to do in Bir Billing: tandem paragliding, bungee jumping, sky cycling, the Triund and Rajgundha treks, camping, monasteries and cafés. Book online.",
    label: "Things to do",
    eyebrow: "Bir Billing",
    h1: "Things to do in Bir Billing",
    subtitle:
      "Paragliding is why people come. Treks, camping, bungee jumping and the monasteries are why they stay an extra day.",
    heroImage: "/stock/bir-valley.webp",
    heroAlt: "The green Bir valley under the Dhauladhar range",
    highlights: ["Paragliding", "Treks & camping", "Bungee & sky cycling"],
    intro: [
      "Bir is small, but there is plenty to fill two or three days around your flight. These are the activities you can book on Glideinbir, with live prices.",
    ],
    listings: ["flights", "adventures"],
    sections: [
      {
        heading: "Beyond the activities",
        bullets: [
          "The Tibetan colony and its monasteries, a short walk from the landing field.",
          "Cafés around the landing field, where you can watch the wings come in.",
          "Tea gardens on the way into Bir.",
          "Sunset at the landing field as the last pilots come down.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is there to do in Bir Billing besides paragliding?",
        answer:
          "Treks such as Rajgundha and Bara Bhangal, camping, bungee jumping, sky cycling, the Tibetan monasteries and the cafés around the landing field.",
      },
      {
        question: "How many days do I need in Bir Billing?",
        answer:
          "Two to three days is ideal: one for the flight, the rest for a trek or camping and the monasteries. It also leaves a spare day if weather moves your flight.",
      },
    ],
  },
];

export function getLandingPage(slug: string): LandingPage | undefined {
  return LANDING_PAGES.find((p) => p.slug === slug);
}
