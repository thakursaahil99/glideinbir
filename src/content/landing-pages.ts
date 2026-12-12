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
  /** Shows the live wind / temperature readout from the Billing takeoff. */
  liveWeather?: boolean;
  /** Limits the adventures listing to these category slugs (e.g. "camping"). */
  adventureCategories?: string[];
  /** Content language when not English, e.g. "hi" for the Hindi guide. */
  lang?: string;
  sections: LandingSection[];
  faqs: { question: string; answer: string }[];
};

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: "bir-billing-paragliding-price",
    metaTitle: "Bir Billing Paragliding Price 2026: Tandem Flight & Course Fees",
    metaDescription:
      "Bir Billing paragliding prices: joy ride, classic and cross-country tandem flights plus P1–P4 course fees. Live prices, what's included, online booking.",
    label: "Paragliding price",
    eyebrow: "Prices · Bir Billing",
    h1: "Bir Billing paragliding price",
    subtitle:
      "Every flight and course we sell, with its current price, flight time and what is included. These numbers come straight from the booking system.",
    heroImage: "/stock/fly-tandem.webp",
    heroAlt: "A tandem paraglider over the Bir valley",
    highlights: ["Live prices", "GoPro add-on available", "Book in minutes on WhatsApp"],
    intro: [
      "The price of a paragliding flight in Bir Billing mostly depends on how long you stay in the air. A short joy ride is the cheapest; a classic flight gives you longer over the valley; a cross-country flight is the longest and costs the most.",
      "The table below is the live price list. It changes only when the catalogue changes, so what you see here is what you pay.",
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
          "Open a package, pick an open slot and tap Pay now. WhatsApp opens with your booking details; once payment is received we confirm your seat and email the meeting point.",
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
    metaTitle: "Paragliding in Manali: Solang, Marhi & Dobhi vs Bir Billing",
    metaDescription:
      "Paragliding in Manali explained: Solang Valley, Marhi and Dobhi compared with Bir Billing — flight time, season and travel. Plan the better flight from Manali.",
    label: "Manali",
    eyebrow: "Manali · Kullu · Bir Billing",
    h1: "Paragliding in Manali",
    subtitle:
      "Manali flies at Solang, Marhi and Dobhi. For the biggest flight in Himachal — a 2,400 m launch and a 1,000 m drop — many people add a day at Bir Billing.",
    heroImage: "/stock/fly-billing-site.webp",
    heroAlt: "Paragliders over the Billing takeoff ridge",
    highlights: ["About 6–7 hrs by road", "~1,000 m vertical drop", "15–30 min tandem flights"],
    intro: [
      "Glideinbir flies at Bir Billing, not in Manali. If you are in Manali and want to paraglide, you can fly locally at Solang Valley, Marhi or Dobhi — or make the trip to Bir Billing, India's best-known paragliding site.",
      "This page compares them honestly and shows how to fit Bir Billing into a Manali trip.",
    ],
    listings: ["flights"],
    sections: [
      {
        heading: "Paragliding sites around Manali",
        bullets: [
          "Solang Valley: the main Manali site, about 30 minutes from town. Tandem flights are usually around 10–25 minutes depending on the takeoff and wind.",
          "Marhi: higher, on the road to Rohtang, with longer flights; seasonal, and a Rohtang permit is needed to reach it.",
          "Dobhi (near Kullu): flights over the Beas river valley.",
        ],
      },
      {
        heading: "Manali or Bir Billing?",
        bullets: [
          "Manali (Solang): easy if you are already there and want a shorter flight with snow-peak views.",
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
          "Yes — mainly at Solang Valley, plus Marhi (seasonal, Rohtang permit needed) and Dobhi near Kullu. For the biggest flights in Himachal many people also go to Bir Billing, about 6–7 hours from Manali by road.",
      },
      {
        question: "Which is better for paragliding, Manali or Bir Billing?",
        answer:
          "For a bigger flight, Bir Billing. Its takeoff is at about 2,400 m with a 1,000 m drop to the landing field, so tandem flights last 15–30 minutes and cross-country flights an hour or more. Solang is the easier choice if you are already in Manali.",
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
      {
        question: "When is paragliding open in Manali?",
        answer:
          "Solang usually flies in spring and autumn (roughly April–June and September–November); Marhi is a summer site. Paragliding in Himachal stops for the monsoon, about July to mid-September.",
      },
    ],
  },
  {
    slug: "paragliding-in-himachal",
    metaTitle: "Paragliding in Himachal Pradesh: Best Places & Bir Billing",
    metaDescription:
      "Paragliding in Himachal Pradesh: why Bir Billing is the top site, the season, flights, courses and prices, and how it compares with Solang and Dharamshala.",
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
        heading: "Paragliding places in Himachal",
        bullets: [
          "Bir Billing (Kangra): the state's — and India's — best-known site. Long tandem flights, courses and cross-country.",
          "Solang Valley and Marhi (Manali): popular with Manali visitors; shorter flights at Solang, longer at Marhi in summer.",
          "Dobhi (Kullu): flights over the Beas valley.",
          "Indrunag (Dharamshala): a local site above Dharamshala.",
        ],
      },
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
        question: "Which is better, Bir Billing or Solang Valley?",
        answer:
          "Bir Billing for a longer, higher flight and for learning to fly; Solang if you are already in Manali and want a shorter flight.",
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
      "The best paragliding near Delhi is a weekend at Bir Billing: an overnight Volvo, a morning tandem flight, and back. Routes, timings, prices, 3-day plan.",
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
      "Best things to do in Bir Billing: tandem paragliding, bungee, sky cycling, Triund and Rajgundha treks, camping, monasteries and cafés. Book online.",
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
  {
    slug: "bir-billing-weather",
    metaTitle: "Bir Billing Weather Today: Live Wind & Paragliding Conditions",
    metaDescription:
      "Live weather at the Billing takeoff: wind speed, temperature and sky, plus the month-by-month flying season for Bir Billing paragliding. Check before you go.",
    label: "Weather",
    eyebrow: "Live · Billing takeoff",
    h1: "Bir Billing weather today",
    subtitle:
      "Live wind, temperature and sky at the Billing takeoff, and what the season looks like month by month.",
    heroImage: "/stock/bir-dhauladhar-layers.webp",
    heroAlt: "Layers of the Dhauladhar range above the Bir valley",
    highlights: ["Updated through the day", "Takeoff ~2,400 m", "Landing ~1,400 m"],
    liveWeather: true,
    intro: [
      "The readout above comes from the takeoff at Billing, not from the town, because that is the air your pilot actually flies in. It refreshes through the day.",
      "Paragliding needs light, steady wind and no storm nearby. If the reading says flying looks poor, flights may be paused or moved to a calmer hour; your pilot makes the final call on the day.",
    ],
    listings: ["flights"],
    sections: [
      {
        heading: "Bir Billing weather by season",
        bullets: [
          "Mid-September to November: clear skies and gentle thermals. The most reliable flying of the year.",
          "December to February: crisp, stable air and sharp mountain views. Cold at takeoff, so dress in layers.",
          "March to June: long days and strong thermals, great for cross-country flights and occasionally bumpy for a first tandem.",
          "July to mid-September: monsoon. Flying is suspended; hotels and treks stay open.",
        ],
      },
      {
        heading: "Temperature at takeoff vs the landing field",
        paragraphs: [
          "Billing sits about 1,000 m above Bir, so it is usually several degrees colder and windier at the top. Even on a warm day in Bir, carry a jacket for the takeoff and the flight.",
        ],
      },
      {
        heading: "What happens if the weather turns",
        paragraphs: [
          "Flights only go when it is safe. If wind, rain or cloud closes the sky, your slot is moved to the next flyable window. Keep a spare day in your plan, especially in spring when afternoons can build up.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I paraglide in Bir Billing today?",
        answer:
          "Check the live readout at the top of this page: it shows the current wind, temperature and sky at Billing. Flights run when your pilot judges the conditions safe, which on most days outside the monsoon means the morning and early afternoon.",
      },
      {
        question: "Which month has the best weather for paragliding in Bir Billing?",
        answer:
          "October and November are the most reliable, with clear skies and gentle air. March to May is also excellent and better for long cross-country flights.",
      },
      {
        question: "Does it snow in Bir Billing?",
        answer:
          "Snow is uncommon down in Bir village, but the ridge above Billing and the Dhauladhar peaks often turn white in winter. Takeoff can be very cold from December to February.",
      },
      {
        question: "Is paragliding open during the monsoon?",
        answer:
          "No. Flying is suspended for roughly July to mid-September. Stays, cafés and many treks remain open.",
      },
    ],
  },
  {
    slug: "bir-billing-tour-package",
    metaTitle: "Bir Billing Tour Package from Delhi: Flight, Stay & Volvo",
    metaDescription:
      "Plan a Bir Billing trip from Delhi or Chandigarh: Volvo or taxi, a stay near the landing field, a tandem flight and a trek or camp — all booked in one place.",
    label: "Tour package",
    eyebrow: "Plan the trip",
    h1: "Bir Billing tour package",
    subtitle:
      "Build your own Bir Billing trip — the bus or taxi in, a room near the landing field, your flight and a trek — instead of a fixed bundle.",
    heroImage: "/stock/ride-volvo.webp",
    heroAlt: "An overnight Volvo bus on the road to Bir",
    highlights: ["Delhi · Chandigarh · Kangra", "Flight + stay + travel", "2–3 day plans"],
    intro: [
      "Most Bir Billing packages bundle the same things: travel to Bir, two nights' stay and a tandem flight. Here you pick each part yourself, see its real price, and book it all together — so you never pay for something you don't want.",
      "Below are the buses and taxis, the flights and the treks and camps you can add. Prices are live from our booking system.",
    ],
    listings: ["routes", "flights", "adventures"],
    sections: [
      {
        heading: "A simple 3-day plan from Delhi",
        bullets: [
          "Night 0: overnight Volvo from Delhi (about 12–13 hours) to Bir or Baijnath.",
          "Day 1: check in near the landing field, walk the Tibetan colony and monasteries, sunset at the landing site.",
          "Day 2: morning tandem flight from Billing; afternoon café hopping or a short waterfall walk.",
          "Day 3: a spare morning in case weather moved your flight, then the evening bus back.",
        ],
      },
      {
        heading: "Make it longer",
        paragraphs: [
          "Add a night of camping under the Dhauladhar, the Rajgundha trek over the ridge, or a paragliding course if one flight is not enough. Everything goes into the same booking.",
        ],
      },
      {
        heading: "What a package usually leaves out",
        bullets: [
          "Meals beyond breakfast — Bir has plenty of cafés.",
          "The GoPro video of your flight, usually an add-on.",
          "A spare day for weather; we strongly recommend keeping one.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does a Bir Billing trip cost?",
        answer:
          "It depends on how you travel and where you stay. Add up the bus or taxi, your room and your flight from the live prices on this page; there are no hidden extras added at the end.",
      },
      {
        question: "How many days are enough for Bir Billing?",
        answer:
          "Two to three days in Bir, plus travel. Three days gives you a spare morning if weather moves your flight.",
      },
      {
        question: "Can I book a Bir Billing package from Chandigarh?",
        answer:
          "Yes. Chandigarh is about 8 hours by road (roughly 285 km via Una). Book a taxi from the travel options here and add your stay and flight.",
      },
    ],
  },
  {
    slug: "paragliding-course-in-india",
    metaTitle: "Paragliding Course in India: Learn Paragliding at Bir Billing",
    metaDescription:
      "Learn paragliding in India at Bir Billing, the country's top school site. P1–P4 courses for Indian and international students, gear included. Live fees.",
    label: "Paragliding course",
    eyebrow: "Learn to fly · India",
    h1: "Paragliding course in India",
    subtitle:
      "Bir Billing is where most Indian pilots learn: a long season, gentle mornings and a big, forgiving ridge.",
    heroImage: "/stock/school-launch.webp",
    heroAlt: "A student pilot launching a paraglider at Bir Billing",
    highlights: ["P1 to P4 levels", "Equipment included", "Small batches"],
    intro: [
      "A paragliding course takes you from zero to flying your own wing. You start with ground handling on a gentle slope, move to short hops under radio guidance, and finish with real flights from the Billing ridge.",
      "Below are the courses we run right now, with live fees, duration and the next batch dates on each course page.",
    ],
    listings: ["courses"],
    sections: [
      {
        heading: "The levels, simply",
        bullets: [
          "P1 – Beginner: ground handling, inflating and steering the wing, first hops.",
          "P2 – Novice pilot: first flights from the hill with an instructor on the radio.",
          "P3 – Intermediate: thermalling and staying up longer, flying more independently.",
          "P4 – Advanced: cross-country flying and making your own decisions in the air.",
        ],
      },
      {
        heading: "Why learn at Bir Billing",
        paragraphs: [
          "The site flies 200+ days a year outside the monsoon and has calm mornings for students, a large landing field and a full ladder of training slopes. It hosted India's first Paragliding World Cup in 2015.",
        ],
      },
      {
        heading: "Choosing a paragliding school in India",
        bullets: [
          "Train where the air is forgiving: Bir Billing has calm mornings, gentle training slopes and a large landing field.",
          "Ask who your instructor is — every Glideinbir course names its instructor before you book.",
          "Check what is included: training wing, harness, helmet and radio should be part of the fee.",
          "Small batches mean more flights per student.",
        ],
      },
      {
        heading: "For international students",
        paragraphs: [
          "Courses are taught in English, and many students travel from abroad for a two-week course in the Himalayas. Fly into Delhi, then take an overnight Volvo or a taxi to Bir, or fly on to Kangra (Gaggal) airport, about 70 km away. October–November and March–May are the best months to book.",
        ],
      },
      {
        heading: "Who can join",
        bullets: [
          "Anyone in reasonable health — ask us about age limits for younger students.",
          "No prior experience for P1–P2.",
          "Training wing, harness, helmet and radio are provided for the course.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does it take to learn paragliding?",
        answer:
          "A beginner P1–P2 course usually takes about a week. Going on to P3 takes roughly two weeks more, depending on the weather.",
      },
      {
        question: "What is the fee for a paragliding course in India?",
        answer:
          "Our current course fees are listed above, straight from the booking system. Equipment is included; stay and food are usually separate.",
      },
      {
        question: "Can I fly solo after the course?",
        answer:
          "After P2 you can fly on your own in suitable conditions at a site you know, ideally still under a school's supervision. P3 and P4 build the skills to fly independently and cross-country.",
      },
      {
        question: "Where is the best place to learn paragliding in India?",
        answer:
          "Bir Billing in Himachal Pradesh. Its long season, calm mornings and big landing field make it the place most Indian pilots learn.",
      },
      {
        question: "Can foreigners do a paragliding course in India?",
        answer:
          "Yes. Courses are taught in English and many students come from abroad. Bring travel insurance that covers paragliding.",
      },
      {
        question: "When is the best time to do a paragliding course?",
        answer:
          "October–November and March–May. Mornings are calm, which is ideal for students.",
      },
    ],
  },
  {
    slug: "camping-in-bir-billing",
    metaTitle: "Camping in Bir Billing: Camps, Cottages & Machaan Stays",
    metaDescription:
      "Camping in Bir Billing under the Dhauladhar: tent camps, machaan treehouse stays, cottages and the Rajgundha camp. Live prices and dates — book online.",
    label: "Camping",
    eyebrow: "Stay out under the stars",
    h1: "Camping in Bir Billing",
    subtitle:
      "Tents in the pines, machaan treehouse stays and wooden cottages, from a night near the landing field to a camp over the ridge.",
    heroImage: "/stock/camp-himalaya.webp",
    heroAlt: "Tents pitched below snow-capped Himalayan peaks",
    highlights: ["Tent & dome camps", "Machaan & cottages", "Bonfire nights"],
    intro: [
      "Bir is one of the easiest places in Himachal to camp: you can sleep under the stars and still be a short drive from the landing field for a morning flight.",
      "Here are the camps and cottages you can book with us, with live prices and dates.",
    ],
    listings: ["adventures", "flights"],
    adventureCategories: ["camping", "cottages-stays"],
    sections: [
      {
        heading: "What to pack for a camp night",
        bullets: [
          "Warm layers — nights are cold for most of the year, and freezing in winter.",
          "A torch or headlamp and a power bank.",
          "Comfortable shoes for the walk in; some camps are a short hike from the road.",
        ],
      },
      {
        heading: "Pair it with your flight",
        paragraphs: [
          "Camp the night before or after your tandem flight. The flight is in the morning, so a camp near Bir lets you sleep in and still make your slot.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is camping in Bir Billing safe?",
        answer:
          "Yes, at organised camps with staff on site. Book a listed camp rather than pitching on your own, especially in winter.",
      },
      {
        question: "When is the best time to camp in Bir?",
        answer:
          "October to November and March to June. Winter camping is possible but cold; the monsoon months are wet.",
      },
      {
        question: "Do camps include food?",
        answer:
          "It varies by camp. Each listing shows exactly what is included, including meals.",
      },
    ],
  },
  {
    slug: "paragliding-near-chandigarh",
    metaTitle: "Paragliding Near Chandigarh: Bir Billing Weekend Trip",
    metaDescription:
      "The best paragliding near Chandigarh is Bir Billing, about 8 hours away. How to get there by taxi or bus, tandem flight prices and a weekend plan.",
    label: "Near Chandigarh",
    eyebrow: "From Chandigarh & Punjab",
    h1: "Paragliding near Chandigarh",
    subtitle:
      "Bir Billing is the closest world-class paragliding site to Chandigarh — an easy weekend away by road.",
    heroImage: "/stock/fly-bir-billing.webp",
    heroAlt: "A tandem paraglider over the Bir Billing valley",
    highlights: ["≈ 285 km by road", "≈ 8 hours", "Tandem from Billing"],
    intro: [
      "For a proper tandem flight, most people from Chandigarh, Mohali and Punjab head to Bir Billing — roughly 8 hours by road via Una, Amb and Jawalamukhi.",
      "Leave early on Friday or take an overnight trip, fly on Saturday morning, and you are home on Sunday.",
    ],
    listings: ["flights", "routes"],
    sections: [
      {
        heading: "Getting from Chandigarh to Bir",
        bullets: [
          "Taxi: the most flexible option — about 8 hours, door to door.",
          "Bus: services run towards Baijnath, a short taxi ride from Bir.",
          "Self-drive: the hill roads are good; allow extra time in winter and the monsoon.",
        ],
      },
      {
        heading: "A weekend plan",
        bullets: [
          "Friday: drive up and stay near the landing field.",
          "Saturday: morning tandem flight, afternoon at the monasteries and cafés.",
          "Sunday: spare morning for the flight if weather moved it, then drive back.",
        ],
      },
    ],
    faqs: [
      {
        question: "How far is Bir Billing from Chandigarh?",
        answer: "About 285 km, roughly 8 hours by road.",
      },
      {
        question: "Where is the nearest good paragliding site to Chandigarh?",
        answer:
          "Bir Billing in Himachal Pradesh — an established site with a long season outside the monsoon, about 8 hours by road.",
      },
      {
        question: "Can I do Bir Billing from Chandigarh in two days?",
        answer:
          "Yes, but it is tight. Three days gives a spare morning in case the weather moves your flight.",
      },
    ],
  },
  {
    slug: "paragliding-in-india",
    metaTitle: "Paragliding in India: Cost, Season & the Best Place to Fly",
    metaDescription:
      "Paragliding in India for Indian and international travellers: tandem flight cost, best season and where to fly. Bir Billing, the World Cup site, explained.",
    label: "Paragliding in India",
    eyebrow: "India's paragliding capital",
    h1: "Paragliding in India",
    subtitle:
      "India has several paragliding sites. Bir Billing in Himachal Pradesh is the one pilots from around the world travel to.",
    heroImage: "/stock/fly-world-cup.webp",
    heroAlt: "Paragliders in the air above Bir Billing",
    highlights: ["World Cup site, 2015", "~1,000 m vertical", "200+ flyable days"],
    intro: [
      "You can paraglide in several parts of India — the Western Ghats near Pune, the Kullu valley near Manali, and the Himalayan ridges of Himachal. For a long, scenic tandem flight or for learning to fly, Bir Billing is the standout.",
      "Takeoff at Billing sits at about 2,400 m and the landing field at Bir is roughly 1,000 m below, which gives flights that last long enough to actually enjoy the view.",
    ],
    listings: ["flights", "courses"],
    sections: [
      {
        heading: "Why Bir Billing stands out",
        bullets: [
          "A big vertical drop and a long, stable ridge — longer, smoother flights.",
          "200+ flyable days a year outside the monsoon.",
          "Hosted India's first Paragliding World Cup in 2015.",
          "A full town around it: stays, cafés, monasteries, treks and camping.",
        ],
      },
      {
        heading: "When to go",
        paragraphs: [
          "October–November and March–May are the best months. Flying stops for the monsoon from roughly July to mid-September.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which is the best place for paragliding in India?",
        answer:
          "Bir Billing in Himachal Pradesh is widely regarded as the best, thanks to its height, stable conditions and long season. It is also the most popular place in India to learn.",
      },
      {
        question: "How much does paragliding cost in India?",
        answer:
          "At Bir Billing, our live tandem prices are listed above. Longer flights cost more; video is usually an add-on.",
      },
      {
        question: "Do I need training for a tandem flight?",
        answer:
          "No. A licensed pilot flies the wing; you get a short briefing, run a few steps and sit back.",
      },
      {
        question: "Can foreign tourists go paragliding in India?",
        answer:
          "Yes. Tandem flights and courses at Bir Billing are open to everyone and run in English. Fly into Delhi, then travel to Bir by overnight bus, taxi or a flight to Kangra (Gaggal) airport.",
      },
      {
        question: "Is paragliding in India safe?",
        answer:
          "Choose an established site and a licensed pilot, and fly only when the pilot says conditions are right. Flights at Bir Billing are paused whenever the weather is not suitable.",
      },
    ],
  },
  {
    slug: "best-paragliding-places-in-india",
    metaTitle: "Best Places for Paragliding in India: Top 6 Sites Compared",
    metaDescription:
      "The best paragliding spots in India compared: Bir Billing, Solang Valley (Manali), Kamshet, Nainital, Gangtok and Vagamon — flight, season and who each suits.",
    label: "Best places in India",
    eyebrow: "India · Top paragliding sites",
    h1: "Best places for paragliding in India",
    subtitle:
      "Six well-known paragliding spots across India, compared honestly — and why Bir Billing tops almost every list.",
    heroImage: "/stock/fly-capital.webp",
    heroAlt: "Paragliders over the Bir Billing valley, India's paragliding capital",
    highlights: ["6 sites compared", "Himalayas to the Western Ghats", "Best spot: Bir Billing"],
    intro: [
      "India has paragliding from the Himalayas to the Western Ghats. The right spot depends on where you are travelling, when, and whether you want a short tandem ride, a long scenic flight or a course.",
      "Here are the best-known sites and what each is good for. Glideinbir flies at Bir Billing only, so live flights and prices below are from there.",
    ],
    listings: ["flights"],
    sections: [
      {
        heading: "1. Bir Billing, Himachal Pradesh — the best overall",
        paragraphs: [
          "Takeoff at about 2,400 m, landing about 1,000 m below at Bir, and more than 200 flyable days a year outside the monsoon. It hosted India's first Paragliding World Cup in 2015 and is where most Indian pilots learn. Best for long tandem flights, courses and cross-country.",
        ],
      },
      {
        heading: "2. Solang Valley, Manali (Himachal Pradesh)",
        paragraphs: [
          "The easiest choice if you are already in Manali: shorter tandem flights with snow-peak views, plus Marhi higher up in summer. Best for a quick flight during a Manali holiday.",
        ],
      },
      {
        heading: "3. Kamshet, Maharashtra",
        paragraphs: [
          "The Western Ghats site closest to Pune and Mumbai, known for its training schools. Best for a weekend from Mumbai or Pune, mainly in the cooler months.",
        ],
      },
      {
        heading: "4. Nainital, Uttarakhand",
        paragraphs: [
          "Short tandem flights around Nainital and Bhimtal with lake views. Best as an add-on to a Kumaon hills trip.",
        ],
      },
      {
        heading: "5. Gangtok, Sikkim",
        paragraphs: [
          "Flights above Gangtok with views towards Kanchenjunga on clear days. Best for travellers in the North-East.",
        ],
      },
      {
        heading: "6. Vagamon, Kerala",
        paragraphs: [
          "South India's best-known spot, over rolling tea-country hills, with a shorter season early in the year. Best for travellers in Kerala.",
        ],
      },
      {
        heading: "So which is the best paragliding spot in India?",
        paragraphs: [
          "For the biggest, longest flight — and for learning to fly — Bir Billing. Its height, stable ridge and long season are why pilots from around the world come here. The other sites are great if you are already nearby.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which is the No. 1 paragliding site in India?",
        answer:
          "Bir Billing in Himachal Pradesh. It is often called India's paragliding capital and hosted the country's first Paragliding World Cup in 2015.",
      },
      {
        question: "Which is better: Bir Billing, Manali or Kamshet?",
        answer:
          "Bir Billing for long, high flights and courses; Solang (Manali) if you are already in Manali; Kamshet if you are coming from Mumbai or Pune.",
      },
      {
        question: "What is the best time for paragliding in India?",
        answer:
          "In the Himalayas, October–November and March–May. Most Indian sites pause for the monsoon, roughly July to mid-September.",
      },
      {
        question: "Where can I learn paragliding in India?",
        answer:
          "Bir Billing is the most popular place to learn, with P1 to P4 courses. Kamshet also has training schools.",
      },
    ],
  },
  {
    slug: "paragliding-in-india-for-foreigners",
    metaTitle: "Paragliding in India for Foreigners: Fly the Himalayas at Bir",
    metaDescription:
      "For international visitors: paragliding in the Indian Himalayas at Bir Billing — getting there from Delhi, the season, tandem flights, courses, own wing.",
    label: "For international visitors",
    eyebrow: "International visitors · Himalayas",
    h1: "Paragliding in India for foreigners",
    subtitle:
      "Fly the Himalayas at Bir Billing — the site international pilots travel to every autumn and spring.",
    heroImage: "/stock/bir-dhauladhar.webp",
    heroAlt: "The snow-capped Dhauladhar range above Bir Billing",
    highlights: ["English-speaking pilots", "Tandem, courses & XC", "Oct–Nov · Mar–May"],
    intro: [
      "Bir Billing, in the Himalayan foothills of Himachal Pradesh, is India's most famous paragliding site and a regular stop for pilots from around the world. You can take a tandem flight with no experience, do a full course, or bring your own wing for cross-country flying.",
      "This page covers what international visitors usually ask: getting there, the season, booking and what to bring.",
    ],
    listings: ["flights", "courses"],
    sections: [
      {
        heading: "Getting to Bir from abroad",
        bullets: [
          "Fly into Delhi (DEL), India's main international gateway.",
          "Overnight Volvo bus from Delhi to Bir or Baijnath: about 12–13 hours.",
          "Or fly Delhi to Kangra (Gaggal) airport, about 70 km and 2 hours by taxi from Bir.",
          "We can book the bus or taxi in the same booking as your flight and stay.",
        ],
      },
      {
        heading: "When to come",
        paragraphs: [
          "October–November is the classic season, with clear skies and stable air. March–May brings longer days and stronger thermals for cross-country. Flying stops for the monsoon, roughly July to mid-September.",
        ],
      },
      {
        heading: "Flying your own wing",
        bullets: [
          "Bring your pilot licence (an IPPI card is widely used to show your level) and insurance that covers paragliding, including rescue.",
          "Local authorities set rules for pilots flying at Billing and these change from time to time — message us before your trip and we will point you to the current requirements.",
        ],
      },
      {
        heading: "Booking and payment",
        paragraphs: [
          "Pick a flight or course and tap Pay now: WhatsApp opens with your booking details, so you can talk to our team in Bir directly — easy from any country.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can foreigners go paragliding in India?",
        answer:
          "Yes. Tandem flights and courses at Bir Billing are open to international visitors, and our pilots and instructors speak English.",
      },
      {
        question: "Do I need a permit to paraglide in India as a tourist?",
        answer:
          "Not for a tandem flight — your licensed pilot flies. Solo pilots flying their own wing should carry their licence and insurance and check the current local rules with us before the trip.",
      },
      {
        question: "What is the best month to paraglide in the Himalayas?",
        answer:
          "October and November for stable, clear conditions; March to May for longer cross-country flights.",
      },
      {
        question: "How far is Bir Billing from Delhi?",
        answer:
          "About 520 km — roughly 12–13 hours by overnight Volvo, or a short flight to Kangra (Gaggal) plus a 2-hour taxi.",
      },
    ],
  },
  {
    slug: "bir-billing-paragliding-hindi",
    metaTitle: "Bir Billing Paragliding: Price, Kab Jaye, Kaise Jaye (Hindi)",
    metaDescription:
      "Bir Billing paragliding kitne ka hai, kab jaye, kaise pahunche aur kya pehne — Hindi mein poori jaankari. Live price dekhein aur WhatsApp par book karein.",
    label: "Hindi guide",
    eyebrow: "हिंदी गाइड · Bir Billing",
    h1: "Bir Billing Paragliding — पूरी जानकारी हिंदी में",
    subtitle:
      "प्राइस, सही मौसम, बीर कैसे पहुँचें और फ़्लाइट वाले दिन क्या होता है — सब एक जगह।",
    heroImage: "/stock/fly-tandem.webp",
    heroAlt: "बीर बिलिंग में टैंडम पैराग्लाइडिंग",
    highlights: ["Live price", "Season: सितंबर–जून", "WhatsApp पर बुकिंग"],
    lang: "hi",
    intro: [
      "बीर बिलिंग (हिमाचल प्रदेश) भारत की सबसे मशहूर पैराग्लाइडिंग जगह है। उड़ान बिलिंग से शुरू होती है (लगभग 2,400 मीटर) और बीर गाँव के पास लैंडिंग होती है (लगभग 1,400 मीटर)।",
      "टैंडम फ़्लाइट के लिए किसी ट्रेनिंग की ज़रूरत नहीं — लाइसेंस वाला पायलट आपके साथ उड़ता है। नीचे सभी फ़्लाइट्स के live price दिए गए हैं।",
    ],
    listings: ["flights"],
    priceTable: true,
    sections: [
      {
        heading: "Bir Billing paragliding kab jaye? (सही मौसम)",
        bullets: [
          "मध्य सितंबर से नवंबर: साफ़ आसमान, सबसे भरोसेमंद मौसम।",
          "दिसंबर से फ़रवरी: ठंडा लेकिन स्थिर मौसम — गर्म कपड़े ज़रूर लाएँ।",
          "मार्च से जून: लंबे दिन और तेज़ थर्मल, लंबी उड़ानों के लिए बढ़िया।",
          "जुलाई से मध्य सितंबर: मानसून, पैराग्लाइडिंग बंद रहती है।",
        ],
      },
      {
        heading: "Bir Billing kaise jaye? (कैसे पहुँचें)",
        bullets: [
          "दिल्ली से: रात की वोल्वो बस, लगभग 12–13 घंटे (करीब 520 किमी)।",
          "चंडीगढ़ से: टैक्सी या बस, लगभग 8 घंटे (करीब 285 किमी)।",
          "हवाई जहाज़ से: कांगड़ा (गग्गल) एयरपोर्ट, बीर से लगभग 70 किमी।",
          "ट्रेन से: पठानकोट सबसे पास का बड़ा स्टेशन, लगभग 145 किमी।",
        ],
      },
      {
        heading: "Paragliding mein kya pehne? (क्या पहनें)",
        bullets: [
          "बंद जूते (स्पोर्ट्स शूज़) — चप्पल या सैंडल नहीं।",
          "टेकऑफ़ पर ठंड होती है, इसलिए जैकेट या गर्म कपड़े।",
          "धूप का चश्मा और सनस्क्रीन।",
        ],
      },
      {
        heading: "Booking kaise kare? (बुकिंग कैसे करें)",
        paragraphs: [
          "फ़्लाइट चुनें, खाली स्लॉट चुनें और Pay now दबाएँ। WhatsApp पर आपकी बुकिंग की पूरी जानकारी अपने आप चली जाएगी और हमारी टीम पेमेंट की जानकारी वहीं देगी।",
        ],
      },
    ],
    faqs: [
      {
        question: "Bir Billing paragliding kitne ka hai?",
        answer:
          "हर फ़्लाइट का मौजूदा प्राइस ऊपर की टेबल में है — छोटी जॉय राइड सबसे सस्ती है और लंबी क्रॉस-कंट्री फ़्लाइट सबसे महँगी। वीडियो आमतौर पर अलग से मिलता है।",
      },
      {
        question: "Paragliding kitni der ki hoti hai?",
        answer: "टैंडम फ़्लाइट आमतौर पर 15–30 मिनट की होती है; क्रॉस-कंट्री फ़्लाइट एक घंटे या उससे ज़्यादा।",
      },
      {
        question: "Kya paragliding safe hai?",
        answer:
          "लाइसेंस वाले पायलट के साथ और सही मौसम में हाँ। मौसम ठीक न हो तो फ़्लाइट रोक दी जाती है या अगले समय पर कर दी जाती है।",
      },
      {
        question: "Paragliding ke liye age aur weight limit kya hai?",
        answer:
          "यह पैकेज के हिसाब से अलग होती है और हर पैकेज पेज पर लिखी है। आमतौर पर लगभग 12 साल से ऊपर और करीब 30–90 किलो वज़न वाले लोग उड़ सकते हैं।",
      },
    ],
  },
  {
    slug: "paragliding-near-shimla",
    metaTitle: "Paragliding Near Shimla: Bir Billing Trip from Shimla",
    metaDescription:
      "The best paragliding near Shimla is Bir Billing, about 190–200 km away via Mandi. How to get there, tandem flight prices and a 2–3 day plan from Shimla.",
    label: "Near Shimla",
    eyebrow: "From Shimla",
    h1: "Paragliding near Shimla",
    subtitle:
      "Add India's best paragliding site to a Shimla holiday — Bir Billing is a scenic drive away through Mandi.",
    heroImage: "/stock/fly-bir.webp",
    heroAlt: "A paraglider flying above the Bir valley",
    highlights: ["≈ 190–200 km", "Via Mandi", "Tandem from Billing"],
    intro: [
      "Many Shimla visitors want to paraglide on the same trip. Bir Billing, in Kangra district, is the biggest and best-known site in Himachal, and it is reachable from Shimla by road via Mandi.",
      "The road distance is roughly 190–200 km; on hill roads, plan for most of a day's travel. Fly the next morning and continue to Dharamshala or back towards Chandigarh.",
    ],
    listings: ["flights", "routes"],
    sections: [
      {
        heading: "Getting from Shimla to Bir",
        bullets: [
          "Taxi: the easiest way, door to door via Mandi and Jogindernagar.",
          "Bus: HRTC services run towards Mandi and Baijnath; take a short taxi from Baijnath to Bir.",
          "Self-drive: good roads, but hill driving is slow — avoid arriving after dark.",
        ],
      },
      {
        heading: "A Shimla + Bir plan",
        bullets: [
          "Day 1: drive Shimla to Bir, stay near the landing field.",
          "Day 2: morning tandem flight, then the monasteries and cafés.",
          "Day 3: spare morning in case weather moved your flight, then on to Dharamshala (about 2 hours) or back.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is there paragliding near Shimla?",
        answer:
          "The nearest major site with long tandem flights is Bir Billing, roughly 190–200 km from Shimla by road via Mandi.",
      },
      {
        question: "How long does it take to reach Bir Billing from Shimla?",
        answer: "Plan for most of a day on hill roads by taxi; buses take longer with a change at Mandi or Baijnath.",
      },
      {
        question: "When is the best time for paragliding near Shimla?",
        answer: "October–November and March–May at Bir Billing. Flying stops for the monsoon, about July to mid-September.",
      },
    ],
  },
  {
    slug: "paragliding-near-punjab",
    metaTitle: "Paragliding Near Amritsar, Ludhiana & Jalandhar: Bir Billing",
    metaDescription:
      "Paragliding near Amritsar, Ludhiana and Jalandhar: Bir Billing is about 250–260 km from Amritsar via Pathankot. Routes, tandem prices and a weekend plan from Punjab.",
    label: "Near Punjab",
    eyebrow: "From Amritsar · Ludhiana · Jalandhar",
    h1: "Paragliding near Amritsar, Ludhiana & Jalandhar",
    subtitle:
      "For Punjab, the closest world-class paragliding is Bir Billing in the Kangra valley — an easy weekend in the hills.",
    heroImage: "/stock/fly-tandem.webp",
    heroAlt: "A tandem paraglider over the Kangra valley",
    highlights: ["Amritsar ≈ 250–260 km", "Via Pathankot & Kangra", "Weekend trip"],
    intro: [
      "For a proper tandem flight, most people from Amritsar, Ludhiana and Jalandhar head to Bir Billing in Himachal's Kangra valley.",
      "From Amritsar it is about 250–260 km, usually 5½–6½ hours by car via Pathankot and Kangra. From Ludhiana and Jalandhar it is a similar day's drive into the hills.",
    ],
    listings: ["flights", "routes"],
    sections: [
      {
        heading: "Routes from Punjab",
        bullets: [
          "Amritsar → Pathankot (highway) → Kangra → Palampur → Bir.",
          "Ludhiana / Jalandhar → Hoshiarpur or Pathankot → Kangra → Bir.",
          "By train: Pathankot is the nearest broad-gauge railhead, about 145 km from Bir, with taxis onwards.",
        ],
      },
      {
        heading: "A weekend plan",
        bullets: [
          "Friday: drive up, stay near the landing field in Bir.",
          "Saturday: morning tandem flight, afternoon in the Tibetan colony and cafés.",
          "Sunday: spare morning for weather, then drive back.",
        ],
      },
    ],
    faqs: [
      {
        question: "How far is Bir Billing from Amritsar?",
        answer: "About 250–260 km by road via Pathankot and Kangra — roughly 5½–6½ hours by car.",
      },
      {
        question: "Where is the best paragliding near Punjab?",
        answer:
          "Bir Billing in Himachal's Kangra valley — India's best-known site, a day's drive from Amritsar, Ludhiana or Jalandhar.",
      },
      {
        question: "What is the nearest railway station to Bir Billing from Punjab?",
        answer: "Pathankot, about 145 km from Bir; taxis run from the station.",
      },
    ],
  },
  {
    slug: "bir-billing-in-winter",
    metaTitle: "Bir Billing in Winter: December Paragliding, Snow & New Year",
    metaDescription:
      "Bir Billing in winter (December–February): is paragliding open, how cold it gets, snow on the Dhauladhar, what to pack and New Year trips. Live flight prices.",
    label: "Winter",
    eyebrow: "December · January · February",
    h1: "Bir Billing in winter",
    subtitle:
      "Crisp, stable air, snow on the peaks and quiet skies — winter is one of the most beautiful times to fly at Bir.",
    heroImage: "/stock/bir-dhauladhar.webp",
    heroAlt: "Snow on the Dhauladhar range above Bir in winter",
    highlights: ["Paragliding open", "Snow on the Dhauladhar", "Pack warm layers"],
    liveWeather: true,
    intro: [
      "Yes — paragliding runs through the winter at Bir Billing. December to February brings crisp, stable air and some of the sharpest mountain views of the year, with the Dhauladhar range often covered in snow.",
      "It is cold, especially at the Billing takeoff, so dress properly. Days are shorter, so flights are best in the late morning and early afternoon.",
    ],
    listings: ["flights", "adventures"],
    adventureCategories: ["camping", "cottages-stays"],
    sections: [
      {
        heading: "What winter is like",
        bullets: [
          "Billing sits about 1,000 m above Bir and is clearly colder; nights in Bir are cold too.",
          "Snow is common on the peaks and the ridge above Billing; down in Bir it is uncommon.",
          "Fewer crowds than the October and spring peaks — except around Christmas and New Year.",
        ],
      },
      {
        heading: "What to pack",
        bullets: [
          "A warm jacket, gloves and a cap — the flight itself is cold.",
          "Closed shoes with good grip.",
          "Thermals if you are camping or staying in a cottage.",
        ],
      },
      {
        heading: "New Year in Bir",
        paragraphs: [
          "Christmas and New Year are busy: book stays and flight slots early, and keep a spare day in case weather moves your flight.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is paragliding open in Bir Billing in December?",
        answer: "Yes. Winter flying runs from December to February whenever your pilot judges the weather safe.",
      },
      {
        question: "How cold is Bir Billing in winter?",
        answer:
          "Cold, and colder at the Billing takeoff than in Bir. Bring proper winter layers; check the live readout at the top of this page.",
      },
      {
        question: "Does it snow in Bir Billing?",
        answer: "The peaks and the ridge above Billing often get snow in winter; snow in Bir village itself is uncommon.",
      },
    ],
  },
];

export function getLandingPage(slug: string): LandingPage | undefined {
  return LANDING_PAGES.find((p) => p.slug === slug);
}
