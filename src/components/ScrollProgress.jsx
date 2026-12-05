import React, { useState, useEffect } from 'react';
import { motion as Motion, useScroll, useMotionValueEvent } from 'framer-motion';

const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();
    const [isVisible, setIsVisible] = useState(false);
    const [percent, setPercent] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 100);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useMotionValueEvent(scrollYProgress, 'change', (v) => {
        setPercent(Math.round(v * 100));
    });

    return (
        <Motion.div
            className="scroll-progress-indicator"
            aria-hidden="true"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 20 }}
            transition={{ duration: 0.3 }}
            style={{
                position: 'fixed',
                top: '50%',
                right: '0.8rem',
                y: '-50%',
                zIndex: 999,
                pointerEvents: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
            }}
        >
            <div
                style={{
                    width: '2px',
                    height: '120px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '1px',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <Motion.div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(180deg, #ef4444, #ffffff)',
                        scaleY: scrollYProgress,
                        transformOrigin: 'top',
                    }}
                />
            </div>

            <span
                style={{
                    fontSize: '0.6rem',
                    color: 'var(--text-muted)',
                    writingMode: 'vertical-rl',
                    textOrientation: 'mixed',
                    letterSpacing: '0.05em',
                }}
            >
                {percent}%
            </span>
        </Motion.div>
    );
};

export default ScrollProgress;
