/**
 * Locks viewport scrolling on both <html> and <body> (since html { overflow-x: hidden } makes
 * documentElement the root scroll container) with scrollbar-width compensation. Returns unlock cleanup.
 */
export function lockViewportScroll() {
    if (typeof document === 'undefined' || typeof window === 'undefined') {
        return () => {};
    }
    const html = document.documentElement;
    const body = document.body;
    const prev = {
        htmlOverflow: html.style.overflow,
        htmlOverscroll: html.style.overscrollBehavior,
        bodyOverflow: body.style.overflow,
        bodyOverscroll: body.style.overscrollBehavior,
        bodyPaddingRight: body.style.paddingRight,
    };

    const scrollbarWidth = Math.max(0, (window.innerWidth || 0) - (html.clientWidth || 0));
    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overflow = 'hidden';
    body.style.overscrollBehavior = 'none';
    if (scrollbarWidth > 0) {
        body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
        html.style.overflow = prev.htmlOverflow;
        html.style.overscrollBehavior = prev.htmlOverscroll;
        body.style.overflow = prev.bodyOverflow;
        body.style.overscrollBehavior = prev.bodyOverscroll;
        body.style.paddingRight = prev.bodyPaddingRight;
    };
}
