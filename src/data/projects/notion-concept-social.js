export default {
  slug: 'notion-concept-social',
  brand: 'notion',
  title: 'Notion',
  group: 'Motion',
  category: 'SaaS animation',
  accent: '#e9c46a',
  tile: { ratio: 1.6 },
  note: 'Unofficial concept, not affiliated with Notion',
  description:
    "A 15-second vertical spec animation in black and gold that moves through kinetic headlines, a workspace sidebar, an agent chat working on a task request and a cost line, then ends on the Notion wordmark.",
  bullets: [],
  skills: ['DaVinci Resolve Studio', 'Fusion'],
  rights:
    "Unofficial concept work, not affiliated with or endorsed by Notion. Notion's name and marks belong to Notion; the logo in the film is a hand-built stand-in and the brand fonts are substituted.",
  thumbnail: '/projects/notion-concept-social/research/thumbnail.webp',
  film: {
    "src": "/projects/notion-concept-social/film.mp4",
    "poster": "/projects/notion-concept-social/film-poster.webp",
    "duration": "0:15",
    "aspect": "9/16"
  },
  stills: [
    {
      "src": "/projects/notion-concept-social/stills/01-shared-brain.webp",
      "caption": "Opening line: “A shared brain for your team and agents”, with gold agent icons"
    },
    {
      "src": "/projects/notion-concept-social/stills/02-context.webp",
      "caption": "“All your context, in one place” over a dark workspace sidebar"
    },
    {
      "src": "/projects/notion-concept-social/stills/03-agent-prompt.webp",
      "caption": "A task prompt being typed into the agent chat box"
    },
    {
      "src": "/projects/notion-concept-social/stills/04-agent-working.webp",
      "caption": "The agent works through steps on the migration request"
    },
    {
      "src": "/projects/notion-concept-social/stills/05-lower-cost.webp",
      "caption": "“Auto” badge with the line “Frontier quality at 90% lower cost”"
    },
    {
      "src": "/projects/notion-concept-social/stills/06-logo.webp",
      "caption": "Closing Notion wordmark with a warm gold glow"
    }
  ],
  clips: [
    {
      "src": "/projects/notion-concept-social/clips/brain.mp4",
      "poster": "/projects/notion-concept-social/clips/brain.webp",
      "caption": "Kinetic headline types in and “agents” gets a gold highlight"
    },
    {
      "src": "/projects/notion-concept-social/clips/context.mp4",
      "poster": "/projects/notion-concept-social/clips/context.webp",
      "caption": "Headline types in as the workspace sidebar fills in"
    },
    {
      "src": "/projects/notion-concept-social/clips/agent.mp4",
      "poster": "/projects/notion-concept-social/clips/agent.webp",
      "caption": "A prompt is typed and sent, then the agent's step list appears"
    }
  ],
  research: {
    "summary": "An unofficial 15-second vertical social cut for Notion's AI agent features: a hook, a product reveal, two feature beats and a logo end card. All on-screen copy and UI layouts come from Notion's own public sources, rebuilt from shapes and text in Fusion with no downloaded assets. Mid-production the colour theme moved on purpose from Notion's real black-and-white palette to a dark black-and-gold look; copy, timings and cuts stayed the same.",
    "references": [
      "Notion's own launch film (composer, agent step list, Auto model reel, logo end card)",
      "notion.com hero app mock and design tokens (sidebar, window, type sizes)",
      "Extra Mail feature video by Abron Studio (word-flash hook, logo end card)",
      "Airtable rebranding motion by Please Call Me Champ (block grows into card, highlight block, bar-stack wipe)",
      "Paper Rich Text launch via recent.design (typed line with caret)",
      "DataPulse vertical explainer by FrameRelay Studio (9:16 layout for UI beats)"
    ],
    "palette": [
      {
        "name": "Field black",
        "hex": "#0B0B0C",
        "role": "Background for the whole film, with a radial vignette"
      },
      {
        "name": "Panel",
        "hex": "#151517",
        "role": "App window, agent composer, chat panel and Auto pill"
      },
      {
        "name": "Sidebar",
        "hex": "#111113",
        "role": "Workspace sidebar"
      },
      {
        "name": "Gold",
        "hex": "#D4AF37",
        "role": "Panel borders, send button, step bullets, click ripple"
      },
      {
        "name": "Metallic gold",
        "hex": "#E9C46A",
        "role": "Highlight bar, Auto ring, underline, end-card light sweep"
      },
      {
        "name": "Champagne",
        "hex": "#E9D8A6",
        "role": "Secondary gold accent on database icons"
      },
      {
        "name": "Ivory",
        "hex": "#F3EDE2",
        "role": "Headlines, prompt text, wordmark"
      },
      {
        "name": "Warm grey",
        "hex": "#A9A39A",
        "role": "Secondary UI text such as the Auto label and step lines"
      }
    ],
    "type": [
      {
        "family": "Segoe UI",
        "stands_in_for": "Die Grotesk (marketing headlines) and NotionInter (app UI)",
        "use": "Headlines in Semibold; app UI, sidebar, composer, step list and wordmark stand-in"
      },
      {
        "family": "Georgia",
        "stands_in_for": "The N glyph in the cube logo",
        "use": "Logo stand-in (Bold)"
      },
      {
        "family": "Cascadia Mono",
        "stands_in_for": "iA Writer Mono",
        "use": "Dot-grid texture in the hook"
      }
    ],
    "elements": [
      {
        "name": "Gold highlight headline",
        "note": "Hook headline staggered in word by word; a metallic-gold bar swipes behind 'agents.' and the word turns dark inside the bar.",
        "src": "/projects/notion-concept-social/research/elements/01-gold-highlight-headline.webp"
      },
      {
        "name": "Workspace sidebar",
        "note": "App window rebuilt from rectangles and text; rows slide in from the left and a gold selected-row tint steps down the list.",
        "src": "/projects/notion-concept-social/research/elements/02-workspace-sidebar.webp"
      },
      {
        "name": "Agent composer",
        "note": "Dark composer with a gold border and soft glow; the prompt types in with a caret and the send button triggers a gold click ripple.",
        "src": "/projects/notion-concept-social/research/elements/03-agent-composer.webp"
      },
      {
        "name": "Agent step panel",
        "note": "The composer card grows into a tall chat panel; a user bubble, 'Working for 19s' and four gold-bulleted steps arrive 8 frames apart.",
        "src": "/projects/notion-concept-social/research/elements/04-agent-step-panel.webp"
      },
      {
        "name": "Auto pill",
        "note": "Push-through into the 'Auto' label, which lands as a large pill with a metallic-gold ring and a rolling slot reel.",
        "src": "/projects/notion-concept-social/research/elements/05-auto-pill.webp"
      },
      {
        "name": "Wordmark lockup stand-in",
        "note": "Reversed cube stand-in with a bold wordmark, a faint gold glow and a tilted gold light sweep across the letters.",
        "src": "/projects/notion-concept-social/research/elements/06-wordmark-lockup.webp"
      }
    ],
    "motion": [
      "Five beats in 450 frames (hook, product reveal, agent, Auto, end card); each beat opens on the previous beat's last frame, so every cut is seamless.",
      "Calm, decelerating entrances (16-frame expo-out, 24 px rise, no bounce) and 8-frame ease-in exits, with page-scroll pushes and card-to-panel growth as transitions.",
      "Music at 100 BPM in D-flat major: one eighth note is exactly 9 frames, so every cut lands on the eighth-note grid.",
      "The end card holds the lockup for about 2 seconds while a gold light sweep crosses the wordmark."
    ]
  },
  heroSlideshow: true,
};
