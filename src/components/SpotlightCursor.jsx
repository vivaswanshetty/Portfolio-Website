import React, { useEffect, useRef } from 'react';

/**
 * Zero-re-render smoothed cursor aura (crimson-ember atmospheric lamp on fine pointers).
 * Runs rAF on-demand only while catching up to pointer movement.
 */
export const SpotlightCursor = () => {
    const lampRef = useRef(null);

    useEffect(() => {
        if (typeof window === 'undefined') return undefined;
        if (window.matchMedia?.('(pointer: coarse)')?.matches) return undefined;
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return undefined;

        let targetX = -800;
        let targetY = -800;
        let curX = -800;
        let curY = -800;
        let visible = false;
        let lastTime = performance.now();
        let rafId = null;

        const applyTransform = () => {
            if (lampRef.current) {
                lampRef.current.style.transform = `translate3d(${(curX - 270).toFixed(1)}px, ${(curY - 270).toFixed(1)}px, 0)`;
            }
        };

        const tick = (now) => {
            rafId = null;
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
            lastTime = now;

            if (!visible || document.hidden || !lampRef.current) {
                return;
            }

            const dx = targetX - curX;
            const dy = targetY - curY;
            if (Math.hypot(dx, dy) < 0.35) {
                curX = targetX;
                curY = targetY;
                applyTransform();
                return;
            }

            const k = 1 - Math.exp(-10 * dt);
            curX += dx * k;
            curY += dy * k;
            applyTransform();
            rafId = requestAnimationFrame(tick);
        };

        const scheduleLoop = () => {
            if (rafId !== null || document.hidden || !visible) return;
            lastTime = performance.now();
            rafId = requestAnimationFrame(tick);
        };

        const onPointerMove = (e) => {
            if (e.pointerType === 'touch') return;
            targetX = e.clientX;
            targetY = e.clientY;
            if (!visible) {
                curX = targetX;
                curY = targetY;
                visible = true;
                if (lampRef.current) {
                    applyTransform();
                    lampRef.current.style.opacity = '1';
                }
                return;
            }
            scheduleLoop();
        };

        const onMouseLeave = () => {
            visible = false;
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
            if (lampRef.current) lampRef.current.style.opacity = '0';
        };

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        document.addEventListener('mouseleave', onMouseLeave, { passive: true });

        return () => {
            if (rafId !== null) cancelAnimationFrame(rafId);
            window.removeEventListener('pointermove', onPointerMove);
            document.removeEventListener('mouseleave', onMouseLeave);
        };
    }, []);

    return <div ref={lampRef} className="kinetic-cursor-lamp" aria-hidden="true" />;
};

export default SpotlightCursor;
