import { ExperienceLoader } from '@/components/experience/ExperienceLoader';

export default function Page() {
  return (
    <main>
      <ExperienceLoader />
      {/* readable without JavaScript, and by anything that does not render WebGL */}
      <noscript>
        <div style={{ padding: '15vh 8vw', fontFamily: 'serif', color: '#f2efe8' }}>
          <h1>The 24th Hour</h1>
          <p>An interactive journey through the history and future of the universe. It needs JavaScript and WebGL to run.</p>
        </div>
      </noscript>
    </main>
  );
}
