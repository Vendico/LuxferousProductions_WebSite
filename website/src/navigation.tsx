import {
  useEffect,
  useState,
  useSyncExternalStore,
  type AnchorHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { flushSync } from 'react-dom';

const NAVIGATED = 'navigated';

function subscribe(onChange: () => void) {
  window.addEventListener(NAVIGATED, onChange);
  return () => window.removeEventListener(NAVIGATED, onChange);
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
  window.dispatchEvent(new CustomEvent(NAVIGATED));
}

/**
 * Shows the page at the current address, and puts the focus somewhere useful.
 * After a menu link it stays on that link, so that people can look through the
 * menu. Otherwise it moves to the page's heading, like a real page load would
 * take people to the new page.
 */
function showPage(menuLink?: string) {
  // The new page has to be there before anything on it can have the focus
  flushSync(() =>
    window.dispatchEvent(new CustomEvent(NAVIGATED, { detail: menuLink })),
  );
  // Some pages bring their own copy of the menu, so look the link up again
  const target = menuLink ? `.header a[href="${menuLink}"]` : 'h1';
  document.querySelector<HTMLElement>(target)?.focus({ preventScroll: true });
}

/**
 * Handles the browser's Back and Forward buttons. Returns the address that a
 * menu link just opened, until the next step.
 */
export function useArrivals() {
  const [opened, setOpened] = useState<string>();

  useEffect(() => {
    let shown = currentPath();
    const onNavigated = (e: Event) => {
      shown = currentPath();
      setOpened((e as CustomEvent<string | undefined>).detail ?? undefined);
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

  return opened;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'onClick'> & {
  href: string;
  /**
   * The link is in the header, and keeps the focus. Pressed again, it skips to
   * the page's heading.
   */
  inMenu?: boolean;
};

/** A link to another page of this site that doesn't reload everything. */
export function Link({ href, inMenu, children, ...rest }: LinkProps) {
  const path = usePath();
  const isCurrent = path === href;
  const isInside = path.startsWith(`${href}/`);

  const onClick = (e: MouseEvent) => {
    // Leave "open in a new tab" and the like to the browser
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (!isCurrent) window.history.pushState(null, '', href);
    showPage(inMenu && !isCurrent ? href : undefined);
    window.scrollTo({ top: 0 });
  };
  // Holding Enter down a little long isn't a second press
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.repeat && e.key === 'Enter') e.preventDefault();
  };

  return (
    <a
      {...rest}
      href={href}
      aria-current={isCurrent ? 'page' : isInside || undefined}
      onClick={onClick}
      onKeyDown={onKeyDown}
    >
      {children}
      {inMenu && isCurrent && (
        // Screen readers get this with the announcement instead
        <span className="hint" aria-hidden="true">
          Press Enter to skip to content
        </span>
      )}
    </a>
  );
}
