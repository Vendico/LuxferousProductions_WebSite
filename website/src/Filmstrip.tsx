import { useRef, type CSSProperties, type TouchEvent } from 'react';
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
const SWIPE_DISTANCE = 40;

/**
 * An endless strip: each poster has a slot counted from the current one, and
 * the slots wrap round only where the posters are hidden, so it never rewinds.
 */
export function slotOf(position: number, index: number, count: number) {
  return ((position - index + PARKED + count) % count) - PARKED;
}

function frameStyle(slot: number, count: number): CSSProperties {
  // The current poster is full size and those after it are smaller
  const widths = slot <= 0 ? slot : 1 + (slot - 1) * SMALL;
  const gaps = slot <= 0 ? slot * 24 : 24 + (slot - 1) * 20;
  const lastSlot = count - PARKED - 1;
  return {
    transform: `translateX(calc(var(--frame-width) * ${widths} + ${gaps}px)) scale(${slot === 0 ? 1 : SMALL})`,
    opacity: slot >= 0 && slot < lastSlot - 1 ? 1 : 0,
    visibility: slot >= -1 && slot < lastSlot ? 'visible' : 'hidden',
    zIndex: slot === 0 ? 2 : 1,
  };
}

export function Filmstrip({ titles, index, onSelect, onStep }: Props) {
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const onTouchStart = (e: TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (!touchStart.current) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) {
      onStep(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div className="strip" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {titles.map((title, position) => {
        const slot = slotOf(position, index, titles.length);
        return (
          <button
            key={title.name}
            type="button"
            aria-label={`Show ${title.name}`}
            aria-current={slot === 0}
            style={frameStyle(slot, titles.length)}
            onClick={() => onSelect(position)}
          >
            <img src={title.poster} alt="" draggable={false} />
          </button>
        );
      })}
    </div>
  );
}
