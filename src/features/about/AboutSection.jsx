/** AboutSection.jsx — who Manas is, over a slow reel of his own shots (home page) */
import React from 'react';
import { Link } from '../../router/router';
import Lockup from '../../ui/Lockup';
import useInView from '../../hooks/useInView';
import ShotReel from './ShotReel';

export default function AboutSection() {
  const [ref, onScreen, seen] = useInView({ rootMargin: '0px' });
  return (
    <section id="about" ref={ref} className="section relative overflow-hidden">
      {seen && <ShotReel playing={onScreen} />}
      {/* Dark enough to read on, and black at both edges so the reel joins its neighbours */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/60" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(#000,transparent_22%,transparent_78%,#000)]" />

      <div className="shell relative">
        <Lockup voice="Old stories," name="New tools" />
        <div className="grid-12 gap-y-8 mt-10 sm:mt-14">
          <p className="col-span-4 lg:col-span-7 t-lead">
            I am Manas Upadhyay, an AI content creator, 3D artist, visual designer and video editor. I make films about
            mythology, sci-fi worlds and small 3D scenes you can walk around in.
          </p>
          <div className="col-span-4 lg:col-start-9 lg:col-span-4">
            <p className="t-body text-fog">
              Shots start in Higgsfield and Google Flow, sets and characters in Blender and Substance, and everything is
              finished in DaVinci Resolve and Premiere Pro.
            </p>
            <Link to="/about" className="btn btn-ghost mt-8">Read the full story</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
