import {
  useEffect,
  useSyncExternalStore,
  type AnchorHTMLAttributes,
  type MouseEvent,
} from 'react';
import { flushSync } from 'react-dom';

const NAVIGATED = 'navigated';

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  window.addEventListener(NAVIGATED, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener(NAVIGATED, onChange);
  };
}

/** The current address, without a trailing slash or .html. */
function currentPath() {
  return (
    window.location.pathname
      .replace(/(\/index)?\.html$/, '')
      .replace(/\/+$/, '') || '/'
  );
}

export function usePath() {
  return useSyncExternalStore(subscribe, currentPath);
}

/** Changes the address without adding a step for the Back button. */
export function replacePath(path: string) {
  window.history.replaceState(null, '', path);
  window.dispatchEvent(new Event(NAVIGATED));
}

/**
 * Shows the page at the current address. Like a real page load, it takes
 * keyboard and screen reader users there: the focus moves to its heading.
 */
function showPage() {
  // The new page has to be there before its heading can have the focus
  flushSync(() => window.dispatchEvent(new Event(NAVIGATED)));
  document.querySelector('h1')?.focus({ preventScroll: true });
}

/** Moves the focus for the browser's Back and Forward buttons too. */
export function useFocusOnReturn() {
  useEffect(() => {
    let shown = currentPath();
    const onNavigated = () => {
      shown = currentPath();
    };
    const onPopState = () => {
      // The skip link also ends up here, but stays on the same page
      if (currentPath() !== shown) showPage();
    };
    window.addEventListener(NAVIGATED, onNavigated);
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener(NAVIGATED, onNavigated);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'onClick'> & {
  href: string;
};

/** A link to another page of this site that doesn't reload everything. */
export function Link({ href, ...rest }: LinkProps) {
  const path = usePath();
  const isCurrent = path === href;
  const isInside = path.startsWith(`${href}/`);

  const onClick = (e: MouseEvent) => {
    // Leave "open in a new tab" and the like to the browser
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (!isCurrent) window.history.pushState(null, '', href);
    showPage();
    window.scrollTo({ top: 0 });
  };

  return (
    <a
      {...rest}
      href={href}
      aria-current={isCurrent ? 'page' : isInside || undefined}
      onClick={onClick}
    />
  );
}
