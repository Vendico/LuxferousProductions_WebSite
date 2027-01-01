import {
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import type { Title } from './titles';

interface Props {
  titles: Title[];
  index: number;
  onSelect: (index: number) => void;
  onStep: (by: number) => void;
}

/** How many posters are parked out of sight, to the left of the current one. */
const PARKED = 2;
const SMALL = 0.78;
/** How far to drag before the title changes. */
const DRAG_DISTANCE = 40;
/** A shorter movement than this is still a click. */
const CLICK_SLOP = 6;

/**
 * An endless strip: each poster has a slot counted from the current one, and
 * the slots wrap round only where the posters are hidden, so it never rewinds.
 */
export function slotOf(position: number, index: number, count: number) {
  return ((position - index + PARKED + count) % count) - PARKED;
}

/**
 * A poster's width, counted in frame widths. Posters take up about the same
 * area whatever their shape, within a frame of 1.2 by 1.5.
 */
function widthOf({ shape }: Title) {
  return Math.min(1.2, 1.5 * shape, Math.sqrt(1.5 * shape));
}

/** Where a slot starts, from the left edge of the current poster. */
function startOf(slot: number, index: number, titles: Title[]) {
  const widthAt = (s: number) =>
    widthOf(titles[(index + s + titles.length) % titles.length]);
  let widths = 0;
  if (slot > 0) widths = widthAt(0);
  for (let s = 1; s < slot; s++) widths += widthAt(s) * SMALL;
  for (let s = -1; s >= slot; s--) widths -= widthAt(s) * SMALL;
  const gaps = slot <= 0 ? slot * 24 : 24 + (slot - 1) * 20;
  return `var(--frame-width) * ${widths} + ${gaps}px`;
}

export function Filmstrip({ titles, index, onSelect, onStep }: Props) {
  const start = useRef<{ x: number; id: number } | null>(null);
  const dragged = useRef(false);
  /** How far the strip has been pulled, or null when nobody is dragging it. */
  const [pull, setPull] = useState<number | null>(null);

  const frameStyle = (position: number): CSSProperties => {
    const slot = slotOf(position, index, titles.length);
    const lastSlot = titles.length - PARKED - 1;
    // Pulling to the right brings the previous poster into view
    const firstShown = pull === null ? 0 : -1;
    const { shape } = titles[position];
    return {
      width: `calc(var(--frame-width) * ${widthOf(titles[position])})`,
      aspectRatio: shape,
      transform: `translateX(calc(${startOf(slot, index, titles)} + ${pull ?? 0}px)) scale(${slot === 0 ? 1 : SMALL})`,
      opacity: slot >= firstShown && slot < lastSlot - 1 ? 1 : 0,
      visibility: slot >= -1 && slot < lastSlot ? 'visible' : 'hidden',
      zIndex: slot === 0 ? 2 : 1,
    };
  };

  const onPointerDown = (e: PointerEvent) => {
    if (!e.isPrimary || e.button !== 0) return;
    start.current = { x: e.clientX, id: e.pointerId };
    dragged.current = false;
  };
  const onPointerMove = (e: PointerEvent) => {
    if (start.current?.id !== e.pointerId) return;
    const dx = e.clientX - start.current.x;
    if (!dragged.current) {
      if (Math.abs(dx) < CLICK_SLOP) return;
      dragged.current = true;
      // Keep following the pointer when it leaves the strip
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setPull(dx);
  };
  const onPointerUp = (e: PointerEvent) => {
    if (start.current?.id !== e.pointerId) return;
    const dx = e.clientX - start.current.x;
    start.current = null;
    setPull(null);
    if (dragged.current && Math.abs(dx) > DRAG_DISTANCE) {
      onStep(dx < 0 ? 1 : -1);
    }
  };
  // The browser took over, for example to scroll the page
  const onPointerCancel = () => {
    start.current = null;
    setPull(null);
  };
  // Letting go of the mouse after a drag also counts as a click
  const onClickCapture = (e: MouseEvent) => {
    if (dragged.current && e.detail !== 0) e.stopPropagation();
    dragged.current = false;
  };

  // Keyboard and screen reader users have the arrows and the lists instead
  return (
    <div
      aria-hidden="true"
      className={pull === null ? 'strip' : 'strip dragging'}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onClickCapture={onClickCapture}
      // Nothing in here may have the focus while it's hidden from screen readers
      onMouseDown={e => e.preventDefault()}
    >
      {titles.map((title, position) => (
        <button
          key={position}
          type="button"
          tabIndex={-1}
          className={position === index ? 'current' : undefined}
          style={frameStyle(position)}
          onClick={() => onSelect(position)}
        >
          <img src={title.poster} alt="" draggable={false} />
        </button>
      ))}
    </div>
  );
}
