import {
  useSyncExternalStore,
  type AnchorHTMLAttributes,
  type MouseEvent,
} from 'react';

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

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'onClick'> & {
  href: string;
  /** Called when the link was followed in this tab. */
  onFollow?: () => void;
};

/** A link to another page of this site that doesn't reload everything. */
export function Link({ href, onFollow, ...rest }: LinkProps) {
  const path = usePath();
  const isCurrent = path === href;
  const isInside = path.startsWith(`${href}/`);

  const onClick = (e: MouseEvent) => {
    // Leave "open in a new tab" and the like to the browser
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (!isCurrent) {
      window.history.pushState(null, '', href);
      window.dispatchEvent(new Event(NAVIGATED));
    }
    window.scrollTo({ top: 0 });
    onFollow?.();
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
