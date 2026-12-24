/**
 * Dialog.jsx — a full-screen layer built on the browser's own <dialog>, which keeps the keyboard inside,
 * closes on Escape and hands focus back to whatever opened it.
 */
import React, { useEffect, useRef } from 'react';

export default function Dialog({ open, onClose, label, className = '', children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (open && !el.open) el.showModal();
    else if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      // Lenis would otherwise take the wheel and touches for the page behind
      data-lenis-prevent=""
      className={`layer ${className}`}
      {...rest}
    >
      {children}
    </dialog>
  );
}
