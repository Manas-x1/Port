import React from 'react';

export default function Logo({ className = '' }) {
  return <img src="/p4.png" alt="" width="28" height="28" className={`object-contain ${className}`} />;
}
