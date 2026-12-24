export default {
  slug: 'stripe-concept-explainer',
  brand: 'stripe',
  title: 'Stripe',
  group: 'Motion',
  category: 'SaaS animation',
  accent: '#b09aff',
  tile: { ratio: 2.1 },
  note: 'Unofficial concept, not affiliated with Stripe',
  description:
    "A 20-second concept animation that moves from a live GDP counter and headline through animated Checkout, Billing and fraud-prevention UI scenes on a gradient backdrop, ending on the wordmark.",
  bullets: [],
  skills: ['DaVinci Resolve Studio', 'Fusion'],
  rights:
    "Unofficial concept work, not affiliated with or endorsed by Stripe. Stripe's name and marks belong to Stripe; the logo in the film is a hand-built stand-in and the brand fonts are substituted.",
  thumbnail: '/projects/stripe-concept-explainer/research/thumbnail.webp',
  film: {
    "src": "/projects/stripe-concept-explainer/film.mp4",
    "poster": "/projects/stripe-concept-explainer/film-poster.webp",
    "duration": "0:20",
    "aspect": "16/9"
  },
  stills: [
    {
      "src": "/projects/stripe-concept-explainer/stills/01-gdp-counter.webp",
      "caption": "Opening counter: a live-ticking “Global GDP running on Stripe” percentage"
    },
    {
      "src": "/projects/stripe-concept-explainer/stills/02-headline.webp",
      "caption": "Headline: “Financial infrastructure to grow your revenue.”"
    },
    {
      "src": "/projects/stripe-concept-explainer/stills/03-product-overview.webp",
      "caption": "“Flexible solutions for every business model” with three product panels"
    },
    {
      "src": "/projects/stripe-concept-explainer/stills/04-checkout.webp",
      "caption": "Checkout scene: browser checkout form beside a card terminal"
    },
    {
      "src": "/projects/stripe-concept-explainer/stills/05-billing.webp",
      "caption": "Billing scene: plan usage meter and token usage chart"
    },
    {
      "src": "/projects/stripe-concept-explainer/stills/06-fraud.webp",
      "caption": "Fraud scene: cardholder form with a payment risk analysis panel"
    },
    {
      "src": "/projects/stripe-concept-explainer/stills/07-logo.webp",
      "caption": "End card: wordmark with a “Get started” button"
    }
  ],
  clips: [
    {
      "src": "/projects/stripe-concept-explainer/clips/checkout.mp4",
      "poster": "/projects/stripe-concept-explainer/clips/checkout.webp",
      "caption": "Terminal amount and currency change as the checkout form fills in"
    },
    {
      "src": "/projects/stripe-concept-explainer/clips/billing.mp4",
      "poster": "/projects/stripe-concept-explainer/clips/billing.webp",
      "caption": "Usage meter fills while the token counter and bar chart grow"
    },
    {
      "src": "/projects/stripe-concept-explainer/clips/fraud.mp4",
      "poster": "/projects/stripe-concept-explainer/clips/fraud.webp",
      "caption": "Card number entry triggers a payment analysis panel"
    },
    {
      "src": "/projects/stripe-concept-explainer/clips/logo.mp4",
      "poster": "/projects/stripe-concept-explainer/clips/logo.webp",
      "caption": "Wordmark settles and the “Get started” button appears"
    }
  ],
  research: {
    "summary": "An unofficial 20-second feature explainer concept: a hook, a product overview, three feature beats (Checkout, Billing, Radar) and a logo end card. Brand facts and all on-screen copy came only from Stripe's public site and docs, and everything was rebuilt in DaVinci Resolve Fusion from shapes, text and gradients, with no downloaded footage or artwork. The look follows Stripe's current site: a white stage, light-weight headlines, violet accents and the flowing diagonal orange-pink-violet wave.",
    "references": [
      "Stripe.com current homepage system: palette tokens, light headlines and the diagonal wave",
      "Mesh gradient animation web concept (Kanan Patel, Dribbble): corner-anchored gradient fading to white",
      "SaaS Motion Essentials (Manoj, Dribbble): a chart that builds itself inside a card",
      "Animated payments bento (Robin Holesinsky, Dribbble): price and currency rolls",
      "AI Payments bento grid (Glow agency, Dribbble): push-in onto a bento grid",
      "Logo animation for Zidy (MATEEFFECTS, Dribbble): UI shapes resolving into the logo"
    ],
    "palette": [
      {
        "name": "Brand violet",
        "hex": "#533AFD",
        "role": "Selected tab, brand tile, Get started button"
      },
      {
        "name": "Heading ink",
        "hex": "#061B31",
        "role": "Headlines and UI text"
      },
      {
        "name": "Slate",
        "hex": "#0A2540",
        "role": "Wordmark stand-in"
      },
      {
        "name": "Brand 400",
        "hex": "#7F7DFC",
        "role": "Usage chart bars in the Billing beat"
      },
      {
        "name": "Hairline",
        "hex": "#E5EDF5",
        "role": "Card borders, dividers, skeleton bars"
      },
      {
        "name": "Wave violet",
        "hex": "#8C64F2",
        "role": "Cool edge of the diagonal wave band"
      },
      {
        "name": "Wave pink",
        "hex": "#ED6DCB",
        "role": "Middle of the wave band; usage-meter gradient"
      },
      {
        "name": "Wave orange",
        "hex": "#FF990E",
        "role": "Warm edge of the wave band"
      }
    ],
    "type": [
      {
        "family": "Segoe UI",
        "stands_in_for": "Söhne",
        "use": "Headlines and big numbers in Light; UI labels, tabs and buttons in Regular and Semibold"
      },
      {
        "family": "Segoe UI Bold",
        "stands_in_for": "the wordmark (placeholder only, not the official mark)",
        "use": "End-card wordmark stand-in"
      }
    ],
    "elements": [
      {
        "name": "Gradient wave band",
        "note": "A diagonal violet-pink-orange band built from blurred, drifting colour blobs; it floods the frame at the start and before the logo, then pulls back to a corner wedge.",
        "src": "/projects/stripe-concept-explainer/research/elements/01-gradient-wave.webp"
      },
      {
        "name": "Checkout form",
        "note": "Browser-window checkout rebuilt from shapes and text with illustrative test data; store names and prices roll between locales.",
        "src": "/projects/stripe-concept-explainer/research/elements/02-checkout-form.webp"
      },
      {
        "name": "Card reader",
        "note": "Dark terminal-style reader in front of the checkout window; its amount rolls between currencies to show in-person payments.",
        "src": "/projects/stripe-concept-explainer/research/elements/03-terminal-reader.webp"
      },
      {
        "name": "Usage meter",
        "note": "Plan billing card; the meter fills with an ease-out curve in a violet-to-pink-to-yellow gradient above a token counter and bar chart.",
        "src": "/projects/stripe-concept-explainer/research/elements/04-usage-meter.webp"
      },
      {
        "name": "Risk panel",
        "note": "Cardholder form plus a payment-analysis card; the risk bar scans to 100% and risk badges pop in, then the wave floods over it.",
        "src": "/projects/stripe-concept-explainer/research/elements/05-risk-panel.webp"
      },
      {
        "name": "Logo lockup",
        "note": "Brand tile rebuilt from the published symbol geometry, with a placeholder wordmark sliding out from behind it, then a Get started button.",
        "src": "/projects/stripe-concept-explainer/research/elements/06-logo-lockup.webp"
      }
    ],
    "motion": [
      "Seven beats over 600 frames; each feature beat runs about 3.3 s, with reading time checked at 3 words per second.",
      "Ease-out entrances, 3-4 frame staggers and no bounce throughout; number rolls (GDP counter, prices, token count) carry much of the motion.",
      "The wave band links the film: it recedes to open it and sweeps across the frame into the logo end card.",
      "Original synth score at 144 BPM in A major; every cut from 7 s on lands on a downbeat, with UI ticks timed to the counters and cards."
    ]
  },
  heroSlideshow: true,
};
