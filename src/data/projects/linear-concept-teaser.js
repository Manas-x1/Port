export default {
  slug: 'linear-concept-teaser',
  brand: 'linear',
  title: 'Linear',
  group: 'Motion',
  category: 'SaaS animation',
  accent: '#a3adff',
  tile: { ratio: 1.6 },
  note: 'Unofficial concept, not affiliated with Linear',
  description:
    "A 20-second dark concept teaser that moves from a headline over a glowing horizon into animated product UI (a self-filling triage board, an agent taking an issue to a draft PR, and a code diff) before ending on the Linear wordmark.",
  bullets: [],
  skills: ['DaVinci Resolve Studio', 'Fusion'],
  rights:
    "Unofficial concept work, not affiliated with or endorsed by Linear. Linear's name and marks belong to Linear; the logo in the film is a hand-built stand-in and the brand fonts are substituted.",
  thumbnail: '/projects/linear-concept-teaser/research/thumbnail.webp',
  film: {
    "src": "/projects/linear-concept-teaser/film.mp4",
    "poster": "/projects/linear-concept-teaser/film-poster.webp",
    "duration": "0:20",
    "aspect": "16/9"
  },
  stills: [
    {
      "src": "/projects/linear-concept-teaser/stills/01-headline.webp",
      "caption": "Opening line: “The product development system for teams and agents”"
    },
    {
      "src": "/projects/linear-concept-teaser/stills/02-app-reveal.webp",
      "caption": "The app window rises into frame with a soft violet glow"
    },
    {
      "src": "/projects/linear-concept-teaser/stills/03-board.webp",
      "caption": "Issue board with sidebar and status columns"
    },
    {
      "src": "/projects/linear-concept-teaser/stills/04-triage.webp",
      "caption": "“Triage runs itself.” A prompt creates and assigns issues"
    },
    {
      "src": "/projects/linear-concept-teaser/stills/05-assign.webp",
      "caption": "“Assign your issues to Linear”: the agent replies with a draft PR"
    },
    {
      "src": "/projects/linear-concept-teaser/stills/06-diff.webp",
      "caption": "“Experience the diff”: code diff view with a Submit review button"
    },
    {
      "src": "/projects/linear-concept-teaser/stills/07-logo.webp",
      "caption": "End card: wordmark and “Built for the future. Available today.”"
    }
  ],
  clips: [
    {
      "src": "/projects/linear-concept-teaser/clips/headline.mp4",
      "poster": "/projects/linear-concept-teaser/clips/headline.webp",
      "caption": "Headline types on above a glowing horizon"
    },
    {
      "src": "/projects/linear-concept-teaser/clips/triage.mp4",
      "poster": "/projects/linear-concept-teaser/clips/triage.webp",
      "caption": "New issues fill the board from a prompt"
    },
    {
      "src": "/projects/linear-concept-teaser/clips/assign.mp4",
      "poster": "/projects/linear-concept-teaser/clips/assign.webp",
      "caption": "The agent picks up an issue and reports a draft PR"
    },
    {
      "src": "/projects/linear-concept-teaser/clips/diff.mp4",
      "poster": "/projects/linear-concept-teaser/clips/diff.webp",
      "caption": "Tilted diff panel as the cursor reaches Submit review"
    }
  ],
  research: {
    "summary": "An unofficial 20-second launch-teaser concept built from Linear's public website, brand page and launch films; colours, type sizes and on-screen copy were measured from linear.app. The film is dark-first: a near-black field, cool grey type, hairline borders and one indigo accent, with a horizon rim light, the app window rising over it, three feature beats (Triage, Agent, Diffs) and a wordmark card. Every element was rebuilt in DaVinci Resolve Fusion from shapes, text and glows; no footage or third-party logos were used.",
    "references": [
      "Lumora AI Workspace launch film (Behance): horizon rim light with the app rising behind it",
      "Swan Design Agency analytics UI motion (Dribbble): empty shell first, then staggered content fill",
      "Orbi landing page by Outcrowd (Dribbble): backlit glow plate behind the hero window",
      "Linear's own 'Loops in Linear' launch film: calm pacing, slow drift, monochrome field",
      "linear.app site CSS: colour tokens, type scale and the agent 'Working…' shimmer"
    ],
    "palette": [
      {
        "name": "Background",
        "hex": "#08090A",
        "role": "Main dark field behind every beat"
      },
      {
        "name": "Deepest black",
        "hex": "#010102",
        "role": "Hook and end-card field"
      },
      {
        "name": "Brand indigo",
        "hex": "#5E6AD2",
        "role": "Glows, backlight, Done status, Submit review pill"
      },
      {
        "name": "Horizon rim",
        "hex": "#AEB4E8",
        "role": "The planet-limb rim light in the hook and reveal"
      },
      {
        "name": "Text primary",
        "hex": "#F7F8F8",
        "role": "Headlines and the end-card wordmark"
      },
      {
        "name": "Text tertiary",
        "hex": "#8A8F98",
        "role": "UI meta text and body copy"
      },
      {
        "name": "Diff added",
        "hex": "#369347",
        "role": "Added lines in the diff beat"
      },
      {
        "name": "Diff removed",
        "hex": "#BF4044",
        "role": "Removed lines in the diff beat"
      }
    ],
    "type": [
      {
        "family": "Segoe UI",
        "stands_in_for": "Inter",
        "use": "Headlines, UI titles and wordmark in Semibold; body, UI text and tagline in Regular"
      },
      {
        "family": "Cascadia Mono",
        "stands_in_for": "Berkeley Mono",
        "use": "Issue IDs and code/branch text"
      }
    ],
    "elements": [
      {
        "name": "App window shell",
        "note": "Sidebar plus kanban board rebuilt to the site's measured spacing, rising over the horizon on an indigo backlight plate.",
        "src": "/projects/linear-concept-teaser/research/elements/01-app-window.webp"
      },
      {
        "name": "Triage thread and issue cards",
        "note": "A thread prompt creates issues; cards with coloured label pills drop into the board on a 3-frame stagger.",
        "src": "/projects/linear-concept-teaser/research/elements/02-triage-board.webp"
      },
      {
        "name": "Agent chat panel",
        "note": "Floating agent window: the request bubble arrives, then a 'Draft PR awaiting your review' result card lands.",
        "src": "/projects/linear-concept-teaser/research/elements/03-agent-panel.webp"
      },
      {
        "name": "Diff review card",
        "note": "Tilted diff panel with +34/−18 counts, red and green line bands, and a cursor clicking the indigo Submit review pill.",
        "src": "/projects/linear-concept-teaser/research/elements/04-diff-review.webp"
      },
      {
        "name": "Wordmark stand-in",
        "note": "Spec stand-in only: a disc with three cut-outs and the name set in Segoe UI Semibold, with the tagline brightening underneath.",
        "src": "/projects/linear-concept-teaser/research/elements/05-wordmark-standin.webp"
      },
      {
        "name": "Horizon glow",
        "note": "A planet-limb ellipse with a soft rim glow and indigo bloom; a point of light draws the arc in the hook.",
        "src": "/projects/linear-concept-teaser/research/elements/06-horizon-glow.webp"
      }
    ],
    "motion": [
      "Seven beats over 600 frames: a 1.5 s hook, then beats of about 3 s each, every cut on a musical downbeat.",
      "Only three transition kinds: a continuous horizon, push-throughs into a card between feature beats, and a defocus into the end card.",
      "Every move uses an expo-out glide with no overshoot; entrances scale from 0.96 to 1 with a fade, and list items stagger by 3 to 4 frames.",
      "Original synth score: 80 BPM, 4/4, D minor, one bar per shot; a glass-bell motif rises with the window and a low swell builds into the logo hit."
    ]
  },
  heroSlideshow: true,
};
