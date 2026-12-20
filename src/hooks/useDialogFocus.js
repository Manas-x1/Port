import { useEffect, useLayoutEffect, useRef } from 'react';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Keyboard focus for a full-screen layer (menu, dialog): moves in when it opens, stays inside
 * on Tab and Shift+Tab, and goes back to whatever opened it when it closes.
 * Leaves focus alone if something inside (an autofocused field) already took it.
 */
export default function useDialogFocus(isOpen, ref) {
  // Noted in a layout effect: an autofocused field inside takes focus before the effect below runs
  const openerRef = useRef(null);
  useLayoutEffect(() => {
    if (isOpen) openerRef.current = document.activeElement;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const items = () => [...(ref.current?.querySelectorAll(FOCUSABLE) || [])].filter((el) => el.offsetParent !== null);

    // A layer that fades in from visibility:hidden can't take focus until it has been drawn
    let frame = 0;
    let tries = 0;
    const enter = () => {
      const layer = ref.current;
      if (!layer || layer.contains(document.activeElement)) return;
      items()[0]?.focus({ preventScroll: true });
      if (!layer.contains(document.activeElement) && ++tries < 20) frame = requestAnimationFrame(enter);
    };
    frame = requestAnimationFrame(enter);

    const onKey = (e) => {
      if (e.key !== 'Tab') return;
      const list = items();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      const inside = ref.current.contains(document.activeElement);
      if (e.shiftKey ? !inside || document.activeElement === first : !inside || document.activeElement === last) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKey);
      // The opener may be gone (menu link to another page)
      const opener = openerRef.current;
      if (opener?.isConnected && opener !== document.body) opener.focus({ preventScroll: true });
    };
  }, [isOpen, ref]);
}
