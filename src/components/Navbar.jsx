import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Home, User, FolderGit2, FileText, Mail, Menu, X, Code, Volume2, VolumeX } from 'lucide-react';
import { useIntro } from '../context/useIntro';
import { useGlobalAudio } from '../context/useGlobalAudio';
import { LiquidGlass } from './ui/LiquidGlass';

const NAV_DETAILS = {
    '/': {
        tag: '01 · INDEX',
        detail: 'Cosmic Starfield & Live VHS Release Archive',
    },
    '/about': {
        tag: '02 · VALLEY',
        detail: 'Night Valley 3D · Self-Built Engineering Story',
    },
    '/projects': {
        tag: '03 · ARCHIVE',
        detail: '3D Fibonacci Sphere · Production Systems',
        chips: [
            { label: 'Spotter', to: '/projects/spotter-routing' },
            { label: 'MedFind', to: '/projects/medfind' },
            { label: 'RV Tours', to: '/projects/rv-tours-and-travels' },
            { label: 'ConquerONE', to: '/projects/conquerone' },
            { label: 'ElevateX', to: '/projects/elevatex-web' },
        ],
    },
    '/skills': {
        tag: '04 · ARSENAL',
        detail: '3D Curved Hallway Gallery · 9 Core Systems',
    },
    '/resume': {
        tag: '05 · RESUME',
        detail: 'Skyline Window Pullback & Career Dossier',
        resumeChips: [
            { label: '01 Skyline', target: 'skyline' },
            { label: '03 Full CV', target: 'dossier' },
        ],
    },
    '/contact': {
        tag: '06 · CONNECT',
        detail: 'Bengaluru, IN · Open for 2026 Engineering Roles',
    },
    audio: {
        tag: 'SOUND',
        detailOn: 'Ambient Synth Score · Playing (Click to Mute)',
        detailOff: 'Ambient Synth Score · Muted (Click to Play)',
    },
};

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hoveredKey, setHoveredKey] = useState(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileViewport, setIsMobileViewport] = useState(() =>
        typeof window !== 'undefined' ? window.matchMedia('(max-width: 768px)').matches : false
    );
    const location = useLocation();
    const navigate = useNavigate();
    const { navVisible } = useIntro();
    const { isMuted, toggleMute } = useGlobalAudio();
    const isHome = location.pathname === '/';
    const toggleBtnRef = useRef(null);
    const firstNavLinkRef = useRef(null);
    const menuContainerRef = useRef(null);
    const prevIsOpenRef = useRef(false);
    const closeHoverTimerRef = useRef(null);
    const jumpSeqRef = useRef(0);

    const navLinks = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'About', path: '/about', icon: User },
        { name: 'Projects', path: '/projects', icon: FolderGit2 },
        { name: 'Skills', path: '/skills', icon: Code },
        { name: 'Resume', path: '/resume', icon: FileText },
    ];

    const openHover = useCallback((key, pointerType) => {
        if (pointerType === 'touch') return;
        if (closeHoverTimerRef.current) {
            clearTimeout(closeHoverTimerRef.current);
            closeHoverTimerRef.current = null;
        }
        setHoveredKey(key);
    }, []);

    const scheduleCloseHover = useCallback(() => {
        if (closeHoverTimerRef.current) clearTimeout(closeHoverTimerRef.current);
        closeHoverTimerRef.current = setTimeout(() => {
            setHoveredKey(null);
            closeHoverTimerRef.current = null;
        }, 110);
    }, []);

    const clearHoverNow = useCallback(() => {
        if (closeHoverTimerRef.current) {
            clearTimeout(closeHoverTimerRef.current);
            closeHoverTimerRef.current = null;
        }
        setHoveredKey(null);
    }, []);

    useEffect(() => () => clearTimeout(closeHoverTimerRef.current), []);

    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return undefined;
        const mq = window.matchMedia('(max-width: 768px)');
        const onChange = (e) => setIsMobileViewport(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    useEffect(() => {
        const onScroll = () => {
            const next = window.scrollY > 90;
            setIsScrolled((prev) => (prev === next ? prev : next));
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [location.pathname]);

    // Close mobile menu cleanly on browser Back/Forward navigation
    useEffect(() => {
        const handlePop = () => setIsOpen(false);
        window.addEventListener('popstate', handlePop);
        return () => window.removeEventListener('popstate', handlePop);
    }, []);

    // Focus management + CyberDrone suppression body class when menu opens/closes
    useEffect(() => {
        let timer = null;
        if (isOpen) {
            document.body.classList.add('mobile-menu-open');
            timer = setTimeout(() => {
                firstNavLinkRef.current?.focus();
            }, 50);
        } else {
            document.body.classList.remove('mobile-menu-open');
            if (prevIsOpenRef.current) {
                toggleBtnRef.current?.focus();
            }
        }
        prevIsOpenRef.current = isOpen;
        return () => {
            if (timer) clearTimeout(timer);
            document.body.classList.remove('mobile-menu-open');
        };
    }, [isOpen]);

    // Escape key listener & Focus Trap while open
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                setIsOpen(false);
                return;
            }

            if (e.key === 'Tab') {
                const focusableInMenu = menuContainerRef.current
                    ? Array.from(menuContainerRef.current.querySelectorAll('a[href], button:not([disabled])'))
                    : [];

                const allFocusable = [toggleBtnRef.current, ...focusableInMenu].filter(Boolean);
                if (allFocusable.length === 0) return;

                const firstEl = allFocusable[0];
                const lastEl = allFocusable[allFocusable.length - 1];

                if (e.shiftKey) {
                    if (document.activeElement === firstEl || !allFocusable.includes(document.activeElement)) {
                        e.preventDefault();
                        lastEl.focus();
                    }
                } else {
                    if (document.activeElement === lastEl || !allFocusable.includes(document.activeElement)) {
                        e.preventDefault();
                        firstEl.focus();
                    }
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    const peekInfo = hoveredKey ? NAV_DETAILS[hoveredKey] : null;
    const isExpanded = Boolean(peekInfo);

    const navClassName = [
        'navbar-main',
        isScrolled ? 'is-scrolled' : '',
        isExpanded ? 'is-expanded' : '',
        isHome && !navVisible ? 'navbar-intro-hidden' : '',
        isHome && navVisible ? 'navbar-intro-reveal' : '',
    ]
        .filter(Boolean)
        .join(' ');

    const handleResumeJump = (target) => {
        clearHoverNow();
        setIsOpen(false);
        jumpSeqRef.current += 1;
        navigate('/resume', {
            state: { resumeTarget: target, jumpSeq: jumpSeqRef.current },
        });
    };

    return (
        <>
            <nav className={navClassName} aria-label="Primary Navigation">
                <div
                    className={`navbar-island${isExpanded ? ' is-expanded' : ''}`}
                    onPointerEnter={(e) => {
                        if (e.pointerType !== 'touch' && closeHoverTimerRef.current) {
                            clearTimeout(closeHoverTimerRef.current);
                            closeHoverTimerRef.current = null;
                        }
                    }}
                    onMouseLeave={scheduleCloseHover}
                    onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget)) {
                            scheduleCloseHover();
                        }
                    }}
                >
                    {/* Aceternity Snell-law refractive Liquid Glass backdrop layer */}
                    <LiquidGlass
                        className="navbar-island-bg"
                        radius={isMobileViewport ? 0 : 26}
                        bevelDepth={isMobileViewport ? 8 : 14}
                        scale={isMobileViewport ? 18 : 34}
                        aberration={isMobileViewport ? 2 : 5}
                        frost={0.28}
                        tint={0.34}
                        tintRgb="8 10 16"
                        saturation={1.85}
                        brightness={1.06}
                        aria-hidden="true"
                    />

                    <div className="navbar-island-inner">
                        <div className="navbar-top-row">
                            {/* Brand Logo */}
                            <NavLink
                                to="/"
                                className="navbar-logo"
                                tabIndex={isOpen ? -1 : undefined}
                                aria-hidden={isOpen || undefined}
                                onClick={() => {
                                    setIsOpen(false);
                                    clearHoverNow();
                                    if (window.location.pathname === '/') {
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }
                                }}
                            >
                                <span className="navbar-logo-text">VIVASWAN</span>
                                <span className="navbar-logo-dot" />
                            </NavLink>

                            {/* Desktop Navigation Links */}
                            <div className="desktop-only navbar-links">
                                {navLinks.map((link) => (
                                    <NavLink
                                        key={link.path}
                                        to={link.path}
                                        onPointerEnter={(e) => openHover(link.path, e.pointerType)}
                                        onFocus={() => openHover(link.path, 'keyboard')}
                                        onClick={clearHoverNow}
                                        className={({ isActive }) =>
                                            `navbar-link ${isActive ? 'active' : ''}${hoveredKey === link.path && !isActive ? ' is-hovered' : ''}`
                                        }
                                    >
                                        {({ isActive }) => (
                                            <>
                                                <span style={{ position: 'relative', zIndex: 2 }}>{link.name}</span>
                                                {hoveredKey === link.path && !isActive && (
                                                    <Motion.div
                                                        layoutId="hoverNavPill"
                                                        className="navbar-hover-pill"
                                                        transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                                                    />
                                                )}
                                                {isActive && (
                                                    <Motion.div
                                                        layoutId="activeNavIndicator"
                                                        className="navbar-active-pill"
                                                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                                    />
                                                )}
                                            </>
                                        )}
                                    </NavLink>
                                ))}
                            </div>

                            {/* Right Side Actions: Ambient Sound Toggle + Contact */}
                            <div className="desktop-only navbar-actions">
                                <button
                                    type="button"
                                    onClick={toggleMute}
                                    onPointerEnter={(e) => openHover('audio', e.pointerType)}
                                    onFocus={() => openHover('audio', 'keyboard')}
                                    className={`navbar-audio-btn${isMuted ? ' muted' : ' active'}`}
                                    aria-pressed={!isMuted}
                                    aria-label={isMuted ? 'Unmute background audio' : 'Mute background audio'}
                                >
                                    {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                                </button>
                                <NavLink
                                    to="/contact"
                                    onPointerEnter={(e) => openHover('/contact', e.pointerType)}
                                    onFocus={() => openHover('/contact', 'keyboard')}
                                    onClick={clearHoverNow}
                                    className="navbar-contact-btn"
                                >
                                    <span>Contact</span>
                                </NavLink>
                            </div>

                            {/* Mobile Right Controls */}
                            <div className="mobile-actions">
                                <button
                                    type="button"
                                    onClick={toggleMute}
                                    tabIndex={isOpen ? -1 : undefined}
                                    aria-hidden={isOpen || undefined}
                                    className={`navbar-audio-btn${isMuted ? ' muted' : ' active'}`}
                                    aria-pressed={!isMuted}
                                    aria-label={isMuted ? 'Unmute background audio' : 'Mute background audio'}
                                >
                                    {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                                </button>
                                <Motion.button
                                    ref={toggleBtnRef}
                                    type="button"
                                    onClick={() => setIsOpen(!isOpen)}
                                    className="mobile-toggle"
                                    whileTap={{ scale: 0.9 }}
                                    aria-expanded={isOpen}
                                    aria-controls="mobile-navigation-menu"
                                    aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                                >
                                    <AnimatePresence mode="wait">
                                        {isOpen ? (
                                            <Motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                                                <X size={22} />
                                            </Motion.div>
                                        ) : (
                                            <Motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                                                <Menu size={22} />
                                            </Motion.div>
                                        )}
                                    </AnimatePresence>
                                </Motion.button>
                            </div>
                        </div>

                        {/* Integrated Dynamic Island Scene Peek Tray (Desktop Hover / Focus) */}
                        <AnimatePresence>
                            {isExpanded && peekInfo && (
                                <Motion.div
                                    key="navbar-peek"
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 38, opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                                    className="desktop-only navbar-peek-tray"
                                >
                                    <div className="navbar-peek-content">
                                        <div className="navbar-peek-meta">
                                            <span className="navbar-peek-tag">{peekInfo.tag}</span>
                                            <span className="navbar-peek-detail">
                                                {hoveredKey === 'audio'
                                                    ? isMuted
                                                        ? peekInfo.detailOff
                                                        : peekInfo.detailOn
                                                    : peekInfo.detail}
                                            </span>
                                        </div>

                                        {peekInfo.chips && (
                                            <div className="navbar-peek-chips">
                                                {peekInfo.chips.map((chip) => (
                                                    <Link
                                                        key={chip.to}
                                                        to={chip.to}
                                                        className="navbar-peek-chip"
                                                        onClick={clearHoverNow}
                                                    >
                                                        <span>{chip.label}</span>
                                                        <ArrowUpRight size={11} />
                                                    </Link>
                                                ))}
                                            </div>
                                        )}

                                        {peekInfo.resumeChips && (
                                            <div className="navbar-peek-chips">
                                                {peekInfo.resumeChips.map((chip) => (
                                                    <button
                                                        key={chip.target}
                                                        type="button"
                                                        className="navbar-peek-chip"
                                                        onClick={() => handleResumeJump(chip.target)}
                                                    >
                                                        <span>{chip.label}</span>
                                                        <ArrowUpRight size={11} />
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </Motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </nav>

            {/* Mobile Drawer Menu */}
            <AnimatePresence>
                {isOpen && (
                    <Motion.div
                        ref={menuContainerRef}
                        id="mobile-navigation-menu"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Mobile Navigation"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mobile-menu"
                    >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', width: '100%', maxWidth: '320px' }}>
                            {navLinks.map((link, idx) => (
                                <Motion.div
                                    key={link.path}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ delay: idx * 0.06 }}
                                >
                                    <NavLink
                                        ref={idx === 0 ? firstNavLinkRef : null}
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={({ isActive }) => `mobile-menu-link ${isActive ? 'active' : ''}`}
                                    >
                                        <div className="mobile-menu-icon">
                                            <link.icon size={20} />
                                        </div>
                                        <span>{link.name}</span>
                                    </NavLink>
                                </Motion.div>
                            ))}

                            <Motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ delay: navLinks.length * 0.06 }}
                                style={{ marginTop: '1rem' }}
                            >
                                <NavLink
                                    to="/contact"
                                    onClick={() => setIsOpen(false)}
                                    className="mobile-menu-link contact-pill"
                                >
                                    <div className="mobile-menu-icon contact">
                                        <Mail size={20} />
                                    </div>
                                    <span>Get In Touch</span>
                                </NavLink>
                            </Motion.div>
                        </div>
                    </Motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;