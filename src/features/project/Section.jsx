/** Section.jsx — a titled part of a project page */
import React from 'react';

export default function Section({ title, aside, text, lazy = false, children }) {
  return (
    // lazy: the browser skips laying out and painting long galleries until they come near
    <section className={`section-next ${lazy ? '[content-visibility:auto] [contain-intrinsic-size:auto_1800px]' : ''}`}>
      <div className="shell">
        <div className="mb-7 sm:mb-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
            <h2 className="t-h2">{title}</h2>
            {aside && <span className="t-label text-steel">{aside}</span>}
          </div>
          {text && <p className="t-body text-fog mt-4 max-w-[62ch]">{text}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
