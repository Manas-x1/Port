/** About.jsx — portrait and introduction, the years so far, contact */
import React, { Suspense, lazy } from 'react';
import ContactSection from '../features/contact/ContactSection';
import Timeline from '../features/about/Timeline';
import PageHeader from '../ui/PageHeader';
import Footer from '../layout/Footer';
import useIdle from '../hooks/useIdle';
import useInView from '../hooks/useInView';

// WebGL glass, in its own file
const FluidGlass = lazy(() => import('../features/about/FluidGlass'));

/* The portrait under a rainbow glass ring you can pick up and throw (click it to change its shape).
   The plain picture shows while the effect loads, and where WebGL2 isn't available */
function Portrait() {
  const idle = useIdle();
  const [ref, , near] = useInView({ rootMargin: '0px' });
  return (
    <div ref={ref} className="frame aspect-[4/5]">
      <img src="/profile.webp" alt="Manas Upadhyay in profile" fetchPriority="high" />
      {idle && near && (
        <Suspense fallback={null}>
          <FluidGlass className="!absolute inset-0" text="Be Amazed!" src="/profile.webp" shape="torus" size={320} refraction={1.35} dispersion={1} interaction="drag" reflection={0.9} shadow={0.3} elevation={0.5} smoothness={1} spin={0.05} />
        </Suspense>
      )}
    </div>
  );
}

export default function About() {
  return (
    <>
      <PageHeader voice="Story and" name="Vision" />
      <section className="shell section-next">
        <div className="grid-12 gap-y-10 items-start">
          <div className="col-span-4 lg:col-span-5"><Portrait /></div>
          <div className="col-span-4 lg:col-start-7 lg:col-span-6 space-y-6">
            <p className="t-lead">
              I make AI films, 3D scenes and visual design: mythologies, sci-fi worlds and stories told mostly in pictures.
            </p>
            <p className="t-body text-fog max-w-[58ch]">
              Generative tools (Higgsfield, Google Flow) and reasoning models (Claude and GPT) sit next to 3D work in Blender and
              Substance, with the finish in DaVinci Resolve and Premiere Pro. The aim is to tell very old stories with very new tools.
            </p>
          </div>
        </div>
      </section>
      <Timeline />
      <ContactSection />
      <Footer />
    </>
  );
}
