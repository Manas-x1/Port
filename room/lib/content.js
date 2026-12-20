// Everything the room can tell you. Each entry is one clickable object in lib/room.js (matched by id).
const clip = (p, n, caption) => ({ src: `/projects/${p}/clips/${n}.mp4`, poster: `/projects/${p}/clips/${n}.webp`, caption });

const credit = (what, studio, extra = '') =>
  `${what} was made by ${studio} (TechXR Innovatives)${extra}. I worked on it during my internship at Durlabh Darshan as a visual designer and animator. The work, its characters and all footage shown here are the intellectual property of ${studio} (TechXR Innovatives) and are shown with credit, for portfolio purposes only.`;

const concept = (b) =>
  `Unofficial concept work, not affiliated with or endorsed by ${b}. ${b}'s name and marks belong to ${b}; the logo in the film is a hand-built stand-in and the brand fonts are substituted.`;

// One book spine in the room, one drawer in the street's repair shop
export const TOOLS = [
  ['Blender', '#d9772f'], ['Unreal Engine', '#33364f'], ['Substance', '#b0413e'], ['After Effects', '#5b4fa8'], ['Premiere Pro', '#7a55b5'],
  ['DaVinci Resolve', '#2f6f86'], ['Photoshop', '#2d6fb0'], ['Illustrator', '#c98a2b'], ['InDesign', '#b8436d'], ['Figma', '#3f9a78'],
  ['Google Flow', '#4a78c4'], ['Higgsfield', '#4f8f52'], ['Firefly', '#c4552d'], ['Notion', '#54566b'],
];

export const OBJECTS = [
  {
    id: 'about', thing: 'The open notebook', title: 'Manas Upadhyay',
    sub: 'AI content creator, 3D artist, visual designer, video editor',
    portrait: '/portrait.webp',
    body: [
      'I craft cinematic mythologies, sci-fi worlds and immersive visual narratives, working where generative AI meets digital filmmaking.',
      'Generative workflows (Higgsfield, Google Flow) and reasoning pipelines (Claude and GPT) sit alongside 3D production in Blender and Substance, with the finish in DaVinci Resolve and Premiere Pro.',
    ],
  },
  {
    id: 'kaliya', thing: 'The film poster', title: 'Kaliya Daman',
    sub: 'AI cinematic episode for ISKCON Delhi',
    clips: [clip('kaliya-daman', '05-krishna-flute', 'Krishna with the flute'), clip('kaliya-daman', '07-the-dive', 'The dive'), clip('kaliya-daman', '01-kaliya-coils', 'Kaliya below the surface'), clip('kaliya-daman', '13-cows-at-dusk', 'Cows at dusk')],
    body: ['The Kaliya Daman episode of Krishna Leela, made exclusively for ISKCON Delhi and premiered in its theatre. Young Krishna dives into the Yamuna, takes on the many-headed serpent Kaliya and dances on its hoods, then returns to Yashoda, Nanda Baba and his friends on the riverbank.'],
    facts: [['Role', 'Visual designer and animator (intern)'], ['Made with', 'Google Flow, Higgsfield, Hailuo AI, Premiere Pro']],
    rights: credit('Kaliya Daman', 'Durlabh Darshan', ' for ISKCON Delhi'),
  },
  {
    id: 'shiv', thing: 'The small print', title: 'Shiv Mahapuran', sub: 'AI mythological series',
    clips: [clip('shiv-mahapuran', '03-virabhadra', 'Virabhadra'), clip('shiv-mahapuran', '01-third-eye', 'The third eye opens'), clip('shiv-mahapuran', '04-gana-army', 'The gana army'), clip('shiv-mahapuran', '06-cosmos', 'Through the cosmos')],
    body: ['Episodes from the Shiv Mahapuran, retold as an AI-made mythological series at Durlabh Darshan (TechXR Innovatives).'],
    facts: [['Role', 'Visual designer and animator (intern)']],
    rights: credit('Shiv Mahapuran', 'Durlabh Darshan'),
  },
  {
    id: 'figures', thing: 'The shelf figures', title: 'Blender tools', sub: 'Two generators for low-poly scenes',
    facts: [['Stylized River Generator', 'A spline-based generator for stylized rivers, built for low-poly scenes.'], ['Procedural Cloud Generator', 'A procedural generator for stylized clouds, built for low-poly scenes.']],
  },
  {
    id: 'timeline', thing: 'The note on the wall', title: 'From curiosity to creation', sub: '2020 to 2026',
    years: [
      ['2020', 'The Beginning', "A guy who spent his days immersed in music, games, art, and the internet. The world stopped, but his curiosity didn't."],
      ['2021', 'The Spark', "Games weren't just something to play anymore; art wasn't just something to look at. The idea of creating things started taking shape."],
      ['2022', 'The Awakening', "10th class. A realization that he didn't want to follow the usual path."],
      ['2023', 'Stepping Out', 'Tried new things, explored creative fields, learned through trial and error, and began figuring out what actually felt right.'],
      ['2024', 'Learning to Walk', 'Started seriously learning game design, 3D, animation, Blender, and the fundamentals of creating digital worlds.'],
      ['2025', 'The Sprints', 'Joined college and started getting hands-on experience with AI and creative technology.'],
      ['2026', 'Flying', 'Landed an internship/job and began working with AI art professionally.'],
    ],
  },
  {
    id: 'ramayan', thing: 'The hanging scroll', title: 'Ramayan', sub: 'AI mythological series, Uttar Kand',
    clips: [clip('ramayan', '14-palace-dusk', 'Palace at dusk'), clip('ramayan', '02-river-dawn', 'Ram and Sita fly home'), clip('ramayan', '01-pushpak-clouds', 'The Pushpak Viman'), clip('ramayan', '19-sunset-saryu', 'Sunset on the Saryu')],
    body: ['Episodes 41, 42 and 45 from the Uttar Kand of the Ramayan, an AI-made mythological series at Durlabh Darshan (TechXR Innovatives). Built around big, beautiful scenes: gods in the clouds, a city of lamps, the earth opening in gold.'],
    facts: [['Role', 'Visual designer and animator (intern)']],
    rights: credit('Ramayan', 'Durlabh Darshan'),
  },
  {
    id: 'laptop', thing: 'The laptop', title: 'Motion for software', sub: 'Pick a film and it plays on the laptop',
    films: [
      { name: 'Stripe', src: '/projects/stripe-concept-explainer/film.mp4', text: 'A 20-second concept animation that moves from a live GDP counter and headline through animated Checkout, Billing and fraud-prevention UI scenes on a gradient backdrop, ending on the wordmark.', rights: concept('Stripe') },
      { name: 'Linear', src: '/projects/linear-concept-teaser/film.mp4', text: 'A 20-second dark concept teaser that moves from a headline over a glowing horizon into animated product UI (a self-filling triage board, an agent taking an issue to a draft PR, and a code diff) before ending on the Linear wordmark.', rights: concept('Linear') },
      { name: 'Notion', src: '/projects/notion-concept-social/film.mp4', text: 'A 15-second vertical spec animation in black and gold that moves through kinetic headlines, a workspace sidebar, an agent chat working on a task request and a cost line, then ends on the Notion wordmark.', rights: concept('Notion') },
    ],
    facts: [['Made with', 'DaVinci Resolve Studio, Fusion']],
  },
  {
    id: 'books', thing: 'The row of books', title: 'Skills & tools', sub: 'One shelf per discipline',
    facts: [
      ['3D & modeling', 'Blender, Unreal Engine, Substance Painter, Substance Designer'],
      ['Video & film', 'Premiere Pro, After Effects, DaVinci Resolve'],
      ['Design & graphics', 'Photoshop, Illustrator, InDesign, Figma'],
      ['AI & generative', 'Google Flow, Higgsfield, Adobe Firefly, Minimax AI Suite'],
      ['Studio & workflow', 'Google Suite, Adobe Suite, Notion, Slack'],
    ],
  },
  {
    id: 'arbook', thing: 'The book on the rug', title: 'Hanuman Chalisa', sub: 'Augmented-reality book',
    body: ['An augmented-reality book of the Hanuman Chalisa, made for Shubh Darshan (TechXR Innovatives). I worked on it as a visual designer and animator during my internship at Durlabh Darshan.'],
    rights: credit('Hanuman Chalisa', 'Shubh Darshan'),
  },
  {
    id: 'phone', thing: 'The phone', title: 'Get in touch', sub: 'Films, 3D, motion or something stranger',
    links: [
      ['Email', 'manasx1upadhyay@gmail.com', 'mailto:manasx1upadhyay@gmail.com'],
      ['Phone', '+91 761732-5347', 'tel:+917617325347'],
      ['Instagram', '@someone_on.the_internet', 'https://www.instagram.com/someone_on.the_internet'],
      ['LinkedIn', 'manas-u', 'https://www.linkedin.com/in/manas-u-33245a288'],
    ],
  },
];
