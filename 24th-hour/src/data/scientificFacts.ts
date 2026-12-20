import type { Certainty, Fact } from '@/types/timeline';

export const CERTAINTY: Record<Certainty, { label: string; note: string }> = {
  observed: { label: 'Observed', note: 'Supported by direct measurement or physical evidence.' },
  model: { label: 'Accepted model', note: 'A well-tested model; details are still being refined.' },
  theory: { label: 'Theoretical prediction', note: 'Follows from established physics but has not been observed.' },
  speculative: { label: 'Speculative', note: 'A possibility. It depends on physics we have not confirmed.' },
};

const PLANCK = { label: 'Planck Collaboration 2018, results VI: cosmological parameters', url: 'https://arxiv.org/abs/1807.06209' };
const ADAMS = { label: 'Adams & Laughlin 1997, “A dying universe”, Rev. Mod. Phys. 69', url: 'https://doi.org/10.1103/RevModPhys.69.337' };

export const FACTS: Fact[] = [
  {
    id: 'analogy', title: 'About the 24-hour clock', when: 'The whole timeline', certainty: 'model',
    body: 'The clock is an analogy, not a measurement. It compresses the 13.8 billion years since the Big Bang into one day, so one clock-hour stands for about 575 million years and one clock-second for roughly 160,000 years. The universe did not begin at a literal midnight, and nothing special happens to it at 24:00 — that is simply where we happen to be standing. Past midnight the scale stops being linear, because the future is unimaginably longer than the past.',
    sources: [PLANCK],
  },
  {
    id: 'bigbang', title: 'The Big Bang', when: '13.8 billion years ago', certainty: 'model',
    body: 'The Big Bang was not an explosion of matter into empty space. It describes space itself expanding from an extremely hot, dense early state, everywhere at once — there is no centre and no edge to point to. The age of 13.8 billion years comes from measurements of the cosmic microwave background and the expansion rate. What, if anything, came “before” is an open question; our physics does not yet reach that far.',
    sources: [PLANCK, { label: 'NASA — What is the Big Bang?', url: 'https://science.nasa.gov/universe/the-big-bang/' }],
  },
  {
    id: 'nucleosynthesis', title: 'The first nuclei', when: 'First ~20 minutes', certainty: 'model',
    body: 'Within the first second, quarks had bound into protons and neutrons. Over the next few minutes the universe was hot and dense enough to fuse them into the lightest nuclei: mostly hydrogen and helium, with traces of deuterium and lithium. The predicted proportions match what astronomers measure in the oldest gas clouds, which is one of the strongest tests of the Big Bang model.',
    sources: [{ label: 'Cyburt et al. 2016, “Big bang nucleosynthesis: present status”, Rev. Mod. Phys. 88', url: 'https://doi.org/10.1103/RevModPhys.88.015004' }],
  },
  {
    id: 'cmb', title: 'Recombination and the cosmic microwave background', when: '~380,000 years after the Big Bang', certainty: 'observed',
    body: 'For its first few hundred thousand years the universe was a plasma: free electrons scattered light so effectively that space was opaque, like the inside of a flame. When it cooled to about 3,000 K, electrons and nuclei combined into neutral atoms — “recombination” — and light could finally travel freely. That light still fills the sky, stretched by expansion into microwaves at 2.7 K. It is the oldest light we can see, mapped in detail by COBE, WMAP and Planck. The mottled pattern shown here is greatly exaggerated: the real sky is uniform to about one part in 100,000.',
    sources: [PLANCK, { label: 'ESA — Planck and the cosmic microwave background', url: 'https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_and_the_cosmic_microwave_background' }],
  },
  {
    id: 'firststars', title: 'The first stars and galaxies', when: 'Within the first few hundred million years', certainty: 'model',
    body: 'After recombination came the “dark ages”: no stars, only cooling gas. Gravity slowly pulled the densest regions together until the first stars ignited, probably 100–400 million years after the Big Bang. They are thought to have been massive, hot and short-lived, and their deaths seeded space with the first heavy elements. No first-generation star has been observed directly; the James Webb Space Telescope has found galaxies already shining about 300 million years after the Big Bang.',
    sources: [{ label: 'NASA Webb — Early universe', url: 'https://science.nasa.gov/mission/webb/early-universe/' }, { label: 'Bromm & Yoshida 2011, “The first galaxies”, ARA&A 49', url: 'https://doi.org/10.1146/annurev-astro-081710-102608' }],
  },
  {
    id: 'milkyway', title: 'The Milky Way', when: 'Assembled over ~13 billion years', certainty: 'model',
    body: 'Galaxies did not form in a single moment. The Milky Way’s oldest stars are more than 13 billion years old, but the galaxy grew gradually, merging with smaller galaxies and forming its disc over billions of years. Today it holds a few hundred billion stars. The observable universe contains at least hundreds of billions of galaxies, arranged in a vast web of filaments and voids.',
    sources: [{ label: 'Xiang & Rix 2022, “A time-resolved picture of our Milky Way’s early formation history”, Nature 603', url: 'https://doi.org/10.1038/s41586-022-04496-5' }],
  },
  {
    id: 'expansion', title: 'An accelerating expansion', when: 'The last ~5 billion years, and onward', certainty: 'observed',
    body: 'Observations of distant supernovae show that the expansion of the universe is speeding up, an effect attributed to “dark energy”, whose nature is unknown. If the acceleration continues, galaxies outside our local group will eventually recede beyond any possible observation. Whether dark energy stays constant is an open question, and the far future of the universe depends on the answer.',
    sources: [{ label: 'Riess et al. 1998, Astron. J. 116', url: 'https://doi.org/10.1086/300499' }, { label: 'Perlmutter et al. 1999, Astrophys. J. 517', url: 'https://doi.org/10.1086/307221' }],
  },
  {
    id: 'solarsystem', title: 'Formation of the Solar System', when: '~4.57 billion years ago', certainty: 'observed',
    body: 'The Solar System formed when part of a giant molecular cloud collapsed. Most of the material became the Sun; the rest flattened into a spinning disc where dust stuck together into pebbles, planetesimals and eventually planets. The age comes from radiometric dating of the oldest solid grains in meteorites, at about 4.567 billion years.',
    sources: [{ label: 'Bouvier & Wadhwa 2010, Nature Geoscience 3', url: 'https://doi.org/10.1038/ngeo941' }],
  },
  {
    id: 'earth', title: 'The age of the Earth', when: '~4.54 billion years ago', certainty: 'observed',
    body: 'Earth’s age of about 4.54 billion years (±50 million) is derived from radiometric dating of meteorites and of the oldest terrestrial and lunar samples. The young Earth was largely molten, heated by impacts and radioactive decay. The oldest known minerals, zircon crystals from Western Australia, suggest solid crust and possibly liquid water by 4.4 billion years ago.',
    sources: [{ label: 'USGS — Age of the Earth', url: 'https://pubs.usgs.gov/gip/geotime/age.html' }],
  },
  {
    id: 'moon', title: 'The giant impact', when: '~4.5 billion years ago', certainty: 'model',
    body: 'The leading explanation for the Moon is that a body roughly the size of Mars, often called Theia, struck the young Earth. Debris from the collision gathered in orbit and formed the Moon. The idea explains the Moon’s composition and the Earth–Moon system’s angular momentum, though the details of the impact are still debated.',
    sources: [{ label: 'Canup & Asphaug 2001, Nature 412', url: 'https://doi.org/10.1038/35089010' }],
  },
  {
    id: 'firstlife', title: 'The earliest life', when: 'At least ~3.5 billion years ago', certainty: 'observed',
    body: 'The oldest widely accepted evidence for life is about 3.5 billion years old: microfossils and layered structures built by microbial mats (stromatolites) in Western Australia. Chemical hints in older rocks, up to 3.7–4.1 billion years, are suggestive but remain debated. How life began is not known; hydrothermal vents and shallow volcanic pools are both studied as possible settings.',
    sources: [{ label: 'Schopf et al. 2018, PNAS 115', url: 'https://doi.org/10.1073/pnas.1718063115' }],
  },
  {
    id: 'oxygen', title: 'The Great Oxidation', when: '~2.4 billion years ago', certainty: 'observed',
    body: 'Cyanobacteria evolved oxygen-producing photosynthesis, and over hundreds of millions of years their waste gas accumulated. Around 2.4 billion years ago free oxygen appeared permanently in the atmosphere, recorded in the chemistry of ancient rocks. It was a catastrophe for much existing life and a precondition for the complex life that followed.',
    sources: [{ label: 'Lyons, Reinhard & Planavsky 2014, Nature 506', url: 'https://doi.org/10.1038/nature13068' }],
  },
  {
    id: 'eukaryotes', title: 'Complex cells and multicellular life', when: '~2 billion to ~600 million years ago', certainty: 'model',
    body: 'Eukaryotes — cells with a nucleus and mitochondria — arose when one cell took up permanent residence inside another, probably around 2 billion years ago; the date is uncertain. Multicellularity then evolved independently many times. Evolution is not a ladder: bacteria and archaea never went away, and they remain the most abundant and diverse life on Earth.',
    sources: [{ label: 'Knoll 2014, “Paleobiological perspectives on early eukaryotic evolution”, Cold Spring Harb. Perspect. Biol.', url: 'https://doi.org/10.1101/cshperspect.a016121' }],
  },
  {
    id: 'cambrian', title: 'The Cambrian diversification', when: 'Beginning ~539 million years ago', certainty: 'observed',
    body: 'Over roughly 20 million years, most major animal body plans appear in the fossil record: eyes, limbs, shells, predators and prey. “Explosion” is a relative term — it unfolded over millions of years and built on earlier, soft-bodied animal life — but it marks a real surge in the complexity of ecosystems.',
    sources: [{ label: 'International Commission on Stratigraphy — Chronostratigraphic Chart', url: 'https://stratigraphy.org/chart' }],
  },
  {
    id: 'landplants', title: 'Life moves onto land', when: '~470 million years ago', certainty: 'observed',
    body: 'Fossil spores show that plants had colonised land by about 470 million years ago. By 385 million years ago there were forests. Plants reshaped the atmosphere, built soils and made land habitable for animals. Meanwhile plate tectonics kept rearranging the continents, assembling and breaking up supercontinents such as Pangaea.',
    sources: [{ label: 'Wellman, Osterloff & Mohiuddin 2003, Nature 425', url: 'https://doi.org/10.1038/nature01884' }],
  },
  {
    id: 'dinosaurs', title: 'The dinosaurs', when: '~230 to 66 million years ago', certainty: 'observed',
    body: 'Dinosaurs appear in the fossil record about 230 million years ago and were the dominant large land animals for more than 160 million years — some five hundred times longer than our species has existed so far. They were not all giants, and they did not all die out: birds are living dinosaurs.',
    sources: [{ label: 'Brusatte et al. 2010, “The origin and early radiation of dinosaurs”, Earth-Sci. Rev. 101', url: 'https://doi.org/10.1016/j.earscirev.2010.04.001' }],
  },
  {
    id: 'kpg', title: 'The end-Cretaceous extinction', when: '66 million years ago', certainty: 'observed',
    body: 'An asteroid roughly 10 km across struck what is now the Yucatán Peninsula, leaving the Chicxulub crater. The impact, dated to about 66.04 million years ago, coincides with the extinction of roughly three-quarters of plant and animal species, including all non-avian dinosaurs. Massive volcanism in India may have added to the stress. Mammals and birds were among the survivors.',
    sources: [{ label: 'Renne et al. 2013, Science 339', url: 'https://doi.org/10.1126/science.1230492' }, { label: 'Schulte et al. 2010, Science 327', url: 'https://doi.org/10.1126/science.1177265' }],
  },
  {
    id: 'sapiens', title: 'Homo sapiens', when: '~300,000 years ago', certainty: 'observed',
    body: 'The human lineage split from that of chimpanzees roughly 6–7 million years ago. Many hominin species followed, often living at the same time. The oldest fossils attributed to our own species, from Jebel Irhoud in Morocco, are about 300,000 years old. On the 24-hour clock that is less than two seconds before midnight.',
    sources: [{ label: 'Hublin et al. 2017, Nature 546', url: 'https://doi.org/10.1038/nature22336' }],
  },
  {
    id: 'history', title: 'All of human history', when: 'The last ~12,000 years', certainty: 'observed',
    body: 'Farming began about 12,000 years ago; writing about 5,000; the Industrial Revolution about 250. On the cosmic clock, agriculture arrives 0.075 seconds before midnight, writing 0.03 seconds, and the industrial age in the final one-and-a-half thousandths of a second. Every recorded event, and every person whose name is known, fits inside that last blink.',
    sources: [{ label: 'Smithsonian — Human Origins', url: 'https://humanorigins.si.edu/' }],
  },
  {
    id: 'future', title: 'About the future', when: 'Everything after 24:00', certainty: 'speculative',
    body: 'From midnight onward, nothing shown here has happened. The fate of the Sun rests on well-tested stellar physics and is fairly secure. The far future of the cosmos rests on extrapolating today’s physics over spans far longer than the universe’s current age, and on unknowns such as the nature of dark energy and whether protons decay. The future of humanity is not something science can predict at all, so this experience does not try.',
    sources: [ADAMS],
  },
  {
    id: 'futureearth', title: 'The end of Earth’s oceans', when: '~1 billion years from now', certainty: 'model',
    body: 'The Sun grows about 10% brighter every billion years as helium accumulates in its core. Climate models suggest that in roughly 1 to 1.5 billion years this will trigger a moist or runaway greenhouse, and Earth’s oceans will be lost to space. The timing is uncertain and depends on how clouds and the carbon cycle respond.',
    sources: [{ label: 'Wolf & Toon 2015, J. Geophys. Res. Atmos. 120', url: 'https://doi.org/10.1002/2015JD023302' }],
  },
  {
    id: 'redgiant', title: 'The Sun becomes a red giant', when: '~5 billion years from now', certainty: 'model',
    body: 'When hydrogen runs out in the Sun’s core, in about 5 billion years, the core will contract and the outer layers will swell. At its largest, around 7.6 billion years from now, the Sun will be more than 200 times its current radius and thousands of times as luminous. Mercury and Venus will be engulfed. Earth’s fate is uncertain: one detailed calculation suggests it too will be drawn in.',
    sources: [{ label: 'Schröder & Smith 2008, MNRAS 386', url: 'https://doi.org/10.1111/j.1365-2966.2008.13022.x' }],
  },
  {
    id: 'whitedwarf', title: 'The white dwarf Sun', when: '~8 billion years from now', certainty: 'model',
    body: 'The Sun is not massive enough to explode as a supernova. Instead it will shed its outer layers, possibly as a glowing planetary nebula, and leave behind its core: a white dwarf about the size of the Earth with roughly half the Sun’s present mass. It will no longer fuse anything, and will cool slowly for trillions of years.',
    sources: [{ label: 'Schröder & Smith 2008, MNRAS 386', url: 'https://doi.org/10.1111/j.1365-2966.2008.13022.x' }],
  },
  {
    id: 'stelliferous', title: 'The end of the age of stars', when: '~10¹⁴ years from now', certainty: 'theory',
    body: 'Star formation has been declining for about 10 billion years. Eventually galaxies will run out of gas cool and dense enough to make new stars. The smallest red dwarfs burn so slowly that they may shine for trillions of years, so the last starlight is estimated to fade around 10¹⁴ (a hundred trillion) years from now. This figure is an order-of-magnitude estimate, not a date.',
    sources: [ADAMS, { label: 'Laughlin, Bodenheimer & Adams 1997, “The end of the main sequence”, Astrophys. J. 482', url: 'https://doi.org/10.1086/304125' }],
  },
  {
    id: 'degenerate', title: 'The degenerate era', when: '~10¹⁵ to 10⁴⁰ years from now', certainty: 'theory',
    body: 'Once the stars are gone, the universe’s ordinary matter is locked in remnants: brown dwarfs, white dwarfs cooling into black dwarfs, neutron stars and black holes. Close encounters fling most of them out of their galaxies over about 10¹⁹ years; occasional collisions briefly light the dark. These timescales come from gravitational dynamics, and are estimates.',
    sources: [ADAMS],
  },
  {
    id: 'protondecay', title: 'Does matter last forever?', when: 'Perhaps beyond 10³⁴ years', certainty: 'speculative',
    body: 'Some theories that unify the forces of nature predict that protons eventually decay. Experiments such as Super-Kamiokande have watched for decades without seeing one, which sets the proton’s lifetime at more than about 10³⁴ years. If protons do decay, all ordinary matter eventually dissolves into radiation. If they do not, the far future looks different and takes even longer.',
    sources: [{ label: 'Super-Kamiokande Collaboration 2017, Phys. Rev. D 95', url: 'https://doi.org/10.1103/PhysRevD.95.012004' }, ADAMS],
  },
  {
    id: 'hawking', title: 'Hawking radiation', when: 'Up to ~10¹⁰⁰ years from now', certainty: 'theory',
    body: 'In 1974 Stephen Hawking showed that, when quantum effects are included, black holes should emit faint thermal radiation and slowly lose mass. For a black hole with the mass of the Sun this would take about 10⁶⁷ years; for the largest known, around 10¹⁰⁰ years. The radiation is far too faint to detect from any real black hole and has never been observed, but it is widely accepted as a consequence of known physics.',
    sources: [{ label: 'Hawking 1974, “Black hole explosions?”, Nature 248', url: 'https://doi.org/10.1038/248030a0' }],
  },
  {
    id: 'heatdeath', title: 'Heat death', when: 'No established date', certainty: 'speculative',
    body: '“Heat death” is a possible far-future state in which the universe approaches thermodynamic equilibrium: energy is spread so evenly that no usable gradients remain to drive stars, chemistry, life or any other complex process. It is not an explosion or a collapse, and time does not stop; things simply cease to change in any meaningful way. It is the expected outcome if the universe expands forever, but other fates remain possible, and no observation can yet tell them apart.',
    sources: [ADAMS, { label: 'Dyson 1979, “Time without end”, Rev. Mod. Phys. 51', url: 'https://doi.org/10.1103/RevModPhys.51.447' }],
  },
];

export const FACT_BY_ID: Record<string, Fact> = Object.fromEntries(FACTS.map((f) => [f.id, f]));
