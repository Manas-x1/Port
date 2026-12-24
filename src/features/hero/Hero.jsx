/**
 * Hero.jsx — "Hi, I am / MANAS", from edge to edge.
 *
 *   Top:     days on earth, and the time where Manas is
 *   Middle:  the greeting tucked over the name; on phones it fills the space above it
 *   Bottom:  a slow strip of the work
 *
 * Behind it, slow rays of light on desktops (loaded once the page is quiet) and a still glow everywhere.
 */
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useDesktopPointer, useReducedMotion } from '../../hooks/useMedia';
import useIdle from '../../hooks/useIdle';
import useInView from '../../hooks/useInView';
import FitLine from '../../ui/FitLine';
import Clock from './Clock';
import WorkStrip from './WorkStrip';

const LightRays = lazy(() => import('./LightRays'));

const daysOnEarth = () => Math.floor((Date.now() - new Date(2007, 3, 6).getTime()) / 86_400_000); // born 6 April 2007

function Days() {
  const [days, setDays] = useState(daysOnEarth);
  useEffect(() => {
    setDays(daysOnEarth());
    const timer = setInterval(() => setDays(daysOnEarth()), 60_000);
    return () => clearInterval(timer);
  }, []);
  // The HTML holds the number from the day the site was built
  return <span className="tabular-nums" suppressHydrationWarning>{days.toLocaleString('en-US')}</span>;
}

function Rays() {
  const reduceMotion = useReducedMotion();
  const desktop = useDesktopPointer();
  const wanted = desktop && !reduceMotion;
  const idle = useIdle(wanted);
  if (!wanted || !idle) return null;
  return (
    <Suspense fallback={null}>
      <div className="absolute inset-0 fade-in">
        <LightRays raysOrigin="top-right" raysColor="#ff552e" raysSpeed={0.6} lightSpread={1.1} rayLength={2.4} followMouse mouseInfluence={0.1} noiseAmount={0.05} distortion={0.04} saturation={0.9} className="w-full h-full" />
      </div>
    </Suspense>
  );
}

const Hi = () => <>Hi<span className="text-ember">,</span></>;

export default function Hero() {
  return (
    <section className="relative w-full h-svh min-h-[560px] flex flex-col overflow-hidden select-none">
      <div className="absolute inset-0" aria-hidden="true">
        <Rays />
        <div className="absolute inset-0 bg-[radial-gradient(90%_55%_at_10%_95%,rgb(255_79_43/0.2)_0%,rgb(255_79_43/0.06)_45%,transparent_70%)]" />
        {/* The glow eases out to black before the section ends, so there is no hard line below it */}
        <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-black via-black/60 to-transparent" />
      </div>

      <div className="shell relative flex-1 min-h-0 pt-20 sm:pt-24 pb-5 sm:pb-6 flex flex-col">
        <div className="fade-in flex items-end justify-between gap-6" style={{ '--i': 6 }}>
          <p>
            <span className="block font-light text-[clamp(44px,5.4vw,76px)] leading-[0.9] tracking-[-0.03em]"><Days /></span>
            <span className="t-label text-fog">days on Earth</span>
          </p>
          <p className="t-label text-fog text-right"><Clock /><br />in India</p>
        </div>

        <h1 className="flex-1 min-h-0 flex flex-col justify-end pt-4" aria-label="Hi, I am Manas">
          {/* Phones: two lines that fill the space above the name */}
          <span className="md:hidden flex-1 min-h-0 w-full flex items-end [container-type:size]" aria-hidden="true">
            <span className="t-voice fade-in !leading-[0.86] pl-[0.03em] pb-[0.04em] text-[min(56cqw,56cqh)]">
              <Hi /><br />I am
            </span>
          </span>
          {/* Larger screens: one line tucked over the name. The italic H leans 0.038em out to the left */}
          <span className="t-voice fade-in hidden md:block indent-[0.038em] text-[min(11vw,19svh)]" aria-hidden="true"><Hi /> I am</span>
          <span aria-hidden="true"><FitLine text="Manas" i={1} max="58svh" /></span>
        </h1>
      </div>

      <div className="relative pb-5 sm:pb-6"><WorkStrip /></div>
    </section>
  );
}
