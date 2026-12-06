// Where the last click landed, so a popup can open out of it and close back into it.
//
// One capture-phase listener records the point. A small trigger (a button, a tab, a
// menu item) gives its centre, so the popup grows from the control itself; a big one
// (a calendar day, a ticket card) gives the pointer, so it grows from the spot that was
// pressed. A keyboard press has no pointer, so it always uses the control's centre.
// It runs before React's own handler, so a popup that opens from a click reads a point
// that is already fresh.

export interface PopOrigin {
  x: number;
  y: number;
}

const TRIGGER = 'button, a[href], [role="button"], [role="tab"], [role="menuitem"], summary, [data-pop-from]';
/** A trigger up to this size (px) is the origin as a whole; a bigger one defers to the pointer. */
const SMALL = 160;
/** A click older than this (ms) did not open the popup, so there is no origin to use. */
const FRESH = 2500;

let last: (PopOrigin & { at: number }) | null = null;

if (typeof document !== "undefined") {
  document.addEventListener(
    "click",
    (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const keyboard = e.detail === 0 && e.clientX === 0 && e.clientY === 0;
      const box = target.closest(TRIGGER)?.getBoundingClientRect();
      if (box && box.width > 0 && (keyboard || (box.width <= SMALL && box.height <= SMALL))) {
        last = { x: box.left + box.width / 2, y: box.top + box.height / 2, at: Date.now() };
      } else if (!keyboard) {
        last = { x: e.clientX, y: e.clientY, at: Date.now() };
      } else {
        last = null;
      }
    },
    true,
  );
}

/** The point the popup in front of us was opened from, or null when it was not opened by a click. */
export function popOrigin(): PopOrigin | null {
  if (!last || Date.now() - last.at > FRESH) return null;
  if (last.x < 0 || last.y < 0 || last.x > window.innerWidth || last.y > window.innerHeight) return null;
  return { x: last.x, y: last.y };
}
