'use client';

import { toggleSound } from '@/hooks/useAudio';
import { useUI } from '@/lib/store';

/** Persistent mute control with a visible status; sound never starts on its own. */
export function AudioController() {
  const sound = useUI((s) => s.sound);
  return (
    <button className="icon-btn" onClick={toggleSound} aria-pressed={sound} aria-label={sound ? 'Mute sound' : 'Turn sound on'} title={sound ? 'Sound on (M)' : 'Sound off (M)'}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        {sound ? (
          <>
            <path d="M2 6v4M5 4v8M8 2v12M11 5v6M14 7v2">
              <animate attributeName="d" dur="1.6s" repeatCount="indefinite" values="M2 6v4M5 4v8M8 2v12M11 5v6M14 7v2;M2 7v2M5 5v6M8 4v8M11 3v10M14 6v4;M2 6v4M5 4v8M8 2v12M11 5v6M14 7v2" />
            </path>
          </>
        ) : (
          <path d="M2 8h0M5 8h0M8 8h0M11 8h0M14 8h0" strokeWidth="1.6" />
        )}
      </svg>
    </button>
  );
}
