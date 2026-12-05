let activeLocks = 0;
let savedStyles = null;

/**
 * Locks viewport scrolling on both <html> and <body> (since html { overflow-x: hidden } makes
 * documentElement the root scroll container). Ref-counted and avoids double padding when
 * scrollbar-gutter: stable already reserves scrollbar width.
 */
export function lockViewportScroll() {
    if (typeof document === 'undefined' || typeof window === 'undefined') {
        return () => {};
    }

    const html = document.documentElement;
    const body = document.body;

    if (activeLocks === 0) {
        savedStyles = {
            htmlOverflow: html.style.overflow,
            htmlOverscroll: html.style.overscrollBehavior,
            bodyOverflow: body.style.overflow,
            bodyOverscroll: body.style.overscrollBehavior,
            bodyPaddingRight: body.style.paddingRight,
        };

        const computedGutter = window.getComputedStyle?.(html)?.scrollbarGutter || '';
        const hasStableGutter = computedGutter.includes('stable');
        const scrollbarWidth = hasStableGutter
            ? 0
            : Math.max(0, (window.innerWidth || 0) - (html.clientWidth || 0));

        html.style.overflow = 'hidden';
        html.style.overscrollBehavior = 'none';
        body.style.overflow = 'hidden';
        body.style.overscrollBehavior = 'none';
        if (scrollbarWidth > 0) {
            body.style.paddingRight = `${scrollbarWidth}px`;
        }
    }

    activeLocks += 1;
    let released = false;

    return () => {
        if (released) return;
        released = true;
        activeLocks = Math.max(0, activeLocks - 1);
        if (activeLocks === 0 && savedStyles) {
            html.style.overflow = savedStyles.htmlOverflow;
            html.style.overscrollBehavior = savedStyles.htmlOverscroll;
            body.style.overflow = savedStyles.bodyOverflow;
            body.style.overscrollBehavior = savedStyles.bodyOverscroll;
            body.style.paddingRight = savedStyles.bodyPaddingRight;
            savedStyles = null;
        }
    };
}
