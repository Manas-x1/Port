/**
 * Every project, in the order they appear in the archive. Only the build and the scripts read this file:
 * the site itself loads a light list for the cards (virtual:catalog, made in vite.config.js) and the
 * one full project a page is about.
 *
 * To add a project: write projects/<slug>.js, import it here, and give it a place in data/archive.js.
 */
import kaliyaDaman from './kaliya-daman.js';
import shivMahapuran from './shiv-mahapuran.js';
import ramayan from './ramayan.js';
import hanumanChalisa from './hanuman-chalisa-ar-book.js';
import hollow from './hollow.js';
import astronaut from './astronaut.js';
import lunarRover from './lunar-rover.js';
import ebb from './ebb.js';
import nightShift from './night-shift.js';
import readingRoom from './the-reading-room.js';
import firstDayOfSpring from './first-day-of-spring.js';
import duskRoad from './dusk-road.js';
import twoSkies from './two-skies.js';
import slowLine from './slow-line.js';
import phoneBooth from './phone-booth.js';
import sunlitSigns from './sunlit-signs.js';
import paperCraft from './paper-craft-shader.js';
import stainedGlass from './stained-glass-shader.js';
import paintedStrokes from './painted-strokes-shader.js';
import stopMotionClay from './stop-motion-clay-shader.js';
import watercolor from './watercolor-shader.js';
import cel from './cel-shader.js';
import inkEngraving from './ink-engraving-shader.js';
import pixelArt from './pixel-art-shader.js';
import knittedWool from './knitted-wool-shader.js';
import gouachePaint from './gouache-paint-shader.js';
import risoPrint from './riso-print-shader.js';
import river from './stylized-river-generator.js';
import cloud from './procedural-cloud-generator.js';
import stripe from './stripe-concept-explainer.js';
import linear from './linear-concept-teaser.js';
import notion from './notion-concept-social.js';
import tallyLane from './tally-lane.js';
import northdesk from './northdesk.js';
import pipewell from './pipewell.js';
import phantomJam from './phantom-jam.js';
import tornQrCode from './torn-qr-code.js';
import infinityRepeated from './infinity-repeated.js';
import whyIsPi from './why-is-pi-everywhere.js';
import interactiveRoom from './interactive-room.js';
import nightBazaar from './night-bazaar.js';
import oldComputer from './old-computer.js';
import the24thHour from './the-24th-hour.js';
import theLastWind from './the-last-wind.js';

export const projects = [
  kaliyaDaman, shivMahapuran, ramayan,
  hanumanChalisa,
  hollow,
  astronaut, lunarRover,
  ebb, nightShift, readingRoom, firstDayOfSpring, duskRoad, twoSkies, slowLine, phoneBooth, sunlitSigns,
  paperCraft, stainedGlass, paintedStrokes, stopMotionClay, watercolor,
  cel, inkEngraving, pixelArt, knittedWool, gouachePaint, risoPrint,
  river, cloud,
  phantomJam, tornQrCode, infinityRepeated, whyIsPi, tallyLane, northdesk, pipewell,
  stripe, linear, notion,
  interactiveRoom, nightBazaar, oldComputer,
  the24thHour,
  theLastWind,
];
