import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useParams, Link } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { 
    ArrowLeft, ExternalLink, Github, Layers, Cpu, CheckCircle2, 
    Smartphone, Globe, ChevronLeft, ChevronRight, X, Maximize2, ShieldCheck, Zap
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { projectScreenshots } from '../data/projectScreenshots';
import { lockViewportScroll } from '../utils/scrollLock';
import MagneticWrapper from './MagneticWrapper';
import { LiquidGlass } from './ui/LiquidGlass';

const ProjectDetail = () => {
    const { slug } = useParams();
    const [selectedImage, setSelectedImage] = useState(null);
    const [activeCategory, setActiveCategory] = useState('All');
    const lightboxCloseRef = useRef(null);
    const lightboxOverlayRef = useRef(null);
    const prevFocusRef = useRef(null);

    const openImageModal = useCallback((item) => {
        prevFocusRef.current = document.activeElement;
        setSelectedImage(item);
    }, []);

    const projectIndex = portfolioData.projects.findIndex(p => p.slug === slug);
    const project = portfolioData.projects[projectIndex];
    const screenshots = useMemo(() => projectScreenshots[slug] || [], [slug]);

    const navigateLightbox = useCallback((dir) => {
        if (!screenshots.length) return;
        setSelectedImage((prev) => {
            if (!prev) return prev;
            const currentIdx = screenshots.findIndex((s) => s.src === prev.src);
            const nextIdx = dir > 0
                ? (currentIdx === -1 ? 0 : (currentIdx + 1) % screenshots.length)
                : (currentIdx <= 0 ? screenshots.length - 1 : currentIdx - 1);
            return screenshots[nextIdx];
        });
    }, [screenshots]);

    const handleNextImage = (e) => {
        if (e?.stopPropagation) e.stopPropagation();
        navigateLightbox(1);
    };

    const handlePrevImage = (e) => {
        if (e?.stopPropagation) e.stopPropagation();
        navigateLightbox(-1);
    };

    // Scroll to top & remember case-study visit so returning to /projects skips replaying the eye intro
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        try {
            sessionStorage.setItem('projects_from_detail', '1');
        } catch {
            // ignore storage errors in restricted contexts
        }
    }, [slug]);

    useEffect(() => {
        if (project?.title) {
            document.title = `${project.title} | Vivaswan Shetty — Case Study`;
        }
    }, [project?.title]);

    // Lock background scroll + manage focus cleanly when lightbox modal is open
    useEffect(() => {
        if (!selectedImage) return undefined;
        const unlock = lockViewportScroll();
        const focusTimer = setTimeout(() => {
            lightboxCloseRef.current?.focus();
        }, 30);
        return () => {
            clearTimeout(focusTimer);
            unlock();
            prevFocusRef.current?.focus?.();
        };
    }, [selectedImage]);

    // Keyboard navigation & focus trap for lightbox
    useEffect(() => {
        if (!selectedImage || !project) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setSelectedImage(null);
                return;
            }
            if (e.key === 'ArrowRight') navigateLightbox(1);
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'Tab' && lightboxOverlayRef.current) {
                const focusables = Array.from(
                    lightboxOverlayRef.current.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
                );
                if (focusables.length === 0) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey) {
                    if (document.activeElement === first || !lightboxOverlayRef.current.contains(document.activeElement)) {
                        e.preventDefault();
                        last.focus();
                    }
                } else if (document.activeElement === last || !lightboxOverlayRef.current.contains(document.activeElement)) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedImage, project, navigateLightbox]);

    // Fallback if slug not found
    if (!project) {
        return (
            <div className="editorial-page-container" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase' }}>Case Study Not Found</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>The requested case study could not be located in the archive.</p>
                <Link to="/projects" state={{ fromCaseStudy: true }} className="editorial-btn-primary">
                    <ArrowLeft size={16} style={{ marginRight: '8px' }} /> BACK TO PROJECTS
                </Link>
            </div>
        );
    }

    const isMobileApp = project.category === "Mobile Apps" || slug === "elevatex-mobile" || slug === "conquerone" || slug === "medfind";
    const isModalPortrait = isMobileApp && selectedImage?.category !== "Official Cover & Brand";

    // Categories in screenshots
    const screenshotCategories = ['All', ...new Set(screenshots.map(s => s.category))];
    const filteredScreenshots = activeCategory === 'All' 
        ? screenshots 
        : screenshots.filter(s => s.category === activeCategory);

    // Prev / Next projects for navigation
    const prevProject = portfolioData.projects[(projectIndex - 1 + portfolioData.projects.length) % portfolioData.projects.length];
    const nextProject = portfolioData.projects[(projectIndex + 1) % portfolioData.projects.length];

    return (
        <div className="editorial-page-container" style={{ position: 'relative' }}>
            {/* Top Waypoint Navigation */}
            <Motion.div 
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
                    paddingBottom: '1rem',
                    marginBottom: '3rem'
                }}
            >
                <LiquidGlass
                    as={Link}
                    to="/projects"
                    state={{ fromCaseStudy: true }}
                    className="editorial-btn-secondary lg-glass-btn"
                    radius={999}
                    bevelDepth={10}
                    scale={24}
                    aberration={4}
                    frost={0.26}
                    tint={0.24}
                    tintRgb="10 12 18"
                    style={{ fontSize: '0.78rem' }}
                >
                    <ArrowLeft size={14} /> BACK TO ARCHIVE
                </LiquidGlass>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-muted)', fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                    <Link to="/projects" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Projects</Link>
                    <span>/</span>
                    <span style={{ color: '#ffffff', fontWeight: 700 }}>{project.title}</span>
                </div>
            </Motion.div>

            {/* Case Study Opening Header */}
            <Motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                style={{ marginBottom: '3.5rem' }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                    <span className="editorial-badge" style={{ padding: '0.35rem 0.8rem', fontSize: '0.72rem' }}>
                        {isMobileApp ? <Smartphone size={13} style={{ marginRight: '6px' }} /> : <Globe size={13} style={{ marginRight: '6px' }} />}
                        {project.category}
                    </span>
                    <span className="editorial-badge" style={{ padding: '0.35rem 0.8rem', fontSize: '0.72rem', borderColor: 'rgba(52, 211, 153, 0.3)', color: '#34d399' }}>
                        <span className="live-pulse-dot" style={{ marginRight: '6px' }} /> PRODUCTION READY
                    </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', margin: '0.5rem 0 1rem', flexWrap: 'wrap' }}>
                    {project.logo && (
                        <div style={{
                            width: '52px',
                            height: '52px',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '6px'
                        }}>
                            <img src={project.logo} alt={`${project.title} Logo`} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                        </div>
                    )}
                    <h1 className="editorial-page-title" style={{ margin: 0 }}>
                        {project.title}
                    </h1>
                </div>

                <p style={{ 
                    fontSize: '1.15rem', 
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    color: '#e2e8f0',
                    marginBottom: '1rem' 
                }}>
                    {project.tagline}
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.8, maxWidth: '850px', marginBottom: '2.5rem' }}>
                    {project.problem}
                </p>

                {/* Primary Action Buttons */}
                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '3.5rem' }}>
                    {project.link && project.link !== "/" && (
                        <MagneticWrapper>
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noreferrer"
                                className="editorial-btn-primary"
                            >
                                <ExternalLink size={15} style={{ marginRight: '8px' }} />
                                {isMobileApp ? "VIEW PROJECT & RELEASES" : "LAUNCH LIVE WEB APP"}
                            </a>
                        </MagneticWrapper>
                    )}
                    {project.repo && (
                        <LiquidGlass
                            as="a"
                            href={project.repo}
                            target="_blank"
                            rel="noreferrer"
                            className="editorial-btn-secondary lg-glass-btn"
                            radius={999}
                            bevelDepth={10}
                            scale={26}
                            aberration={4}
                            frost={0.28}
                            tint={0.26}
                            tintRgb="10 12 18"
                        >
                            <Github size={15} style={{ marginRight: '8px' }} />
                            SOURCE CODE (GITHUB) →
                        </LiquidGlass>
                    )}
                </div>

                {/* Cinematic Hero Cover Showcase Banner */}
                {project.image && (
                    <Motion.div
                        role="button"
                        tabIndex={0}
                        aria-label={`Expand ${project.title} cover image in lightbox`}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="editorial-card"
                        style={{ padding: 0, overflow: 'hidden', cursor: 'pointer', marginBottom: '3.5rem' }}
                        onClick={() => openImageModal({
                            src: project.image,
                            title: `${project.title} Cover Artwork`,
                            category: "Official Cover & Brand",
                            description: `Official brand cover and visual identity artwork for ${project.title}. Click controls to browse screenshots.`
                        })}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                openImageModal({
                                    src: project.image,
                                    title: `${project.title} Cover Artwork`,
                                    category: "Official Cover & Brand",
                                    description: `Official brand cover and visual identity artwork for ${project.title}. Click controls to browse screenshots.`
                                });
                            }
                        }}
                        title="Click to view full-screen in Lightbox"
                    >
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '0.75rem 1.5rem',
                            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
                            background: 'rgba(3, 7, 18, 0.9)'
                        }}>
                            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.3)' }} />
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.3)' }} />
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.3)' }} />
                            </div>
                            <span style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                                {project.slug}.app/official-cover
                            </span>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                <Maximize2 size={12} /> EXPAND
                            </div>
                        </div>
                        <div style={{ position: 'relative', width: '100%', height: 'clamp(220px, 44vw, 520px)', overflow: 'hidden' }}>
                            <img 
                                src={project.image} 
                                alt={`${project.title} Official Cover`} 
                                loading="lazy"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            />
                        </div>
                    </Motion.div>
                )}

                {/* Quantitative Impact Metrics */}
                {project.metrics && (
                    <div className="editorial-stat-grid" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(220px, 1fr))`, gap: '1.25rem' }}>
                        {project.metrics.map((m, idx) => (
                            <Motion.div
                                key={idx}
                                className="editorial-stat-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.2 + idx * 0.08 }}
                            >
                                <span className="editorial-stat-number">{m.val}</span>
                                <span className="editorial-stat-label">0{idx + 1} / {m.label}</span>
                            </Motion.div>
                        ))}
                    </div>
                )}
            </Motion.div>

            {/* Interactive Screenshot Showcase Gallery */}
            {screenshots.length > 0 && (
                <section style={{ marginTop: '5rem', marginBottom: '5rem' }}>
                    <div style={{ marginBottom: '2.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.12)', paddingBottom: '1.5rem' }}>
                        <div className="editorial-eyebrow-container" style={{ marginBottom: '0.6rem' }}>
                            <span className="editorial-eyebrow-text">
                                INTERFACE & UX SHOWCASE.
                            </span>
                            <div className="editorial-eyebrow-rule" />
                        </div>
                        <h2 className="editorial-section-title" style={{ margin: 0 }}>
                            HIGH-RESOLUTION <span style={{ color: '#ef4444' }}>SCREENSHOTS</span>
                        </h2>
                    </div>

                    {/* Screenshot Category Filters */}
                    {screenshotCategories.length > 2 && (
                        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
                            {screenshotCategories.map(cat => (
                                <LiquidGlass
                                    as="button"
                                    type="button"
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={activeCategory === cat ? 'active' : 'lg-glass-btn'}
                                    radius={999}
                                    bevelDepth={9}
                                    scale={20}
                                    aberration={3}
                                    frost={0.25}
                                    tint={activeCategory === cat ? 0 : 0.22}
                                    tintRgb="10 12 18"
                                    style={{
                                        padding: '0.55rem 1.2rem',
                                        fontSize: '0.76rem',
                                        fontFamily: 'var(--font-body)',
                                        fontWeight: 700,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.14em',
                                        border: activeCategory === cat ? '1px solid #ffffff' : '1px solid rgba(255, 255, 255, 0.18)',
                                        background: activeCategory === cat ? '#f8fafc' : undefined,
                                        color: activeCategory === cat ? '#020617' : 'var(--text-muted)',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                                    }}
                                >
                                    {cat}
                                </LiquidGlass>
                            ))}
                        </div>
                    )}

                    {/* Screenshot Grid */}
                    <div style={{ 
                        display: 'grid', 
                        gridTemplateColumns: isMobileApp ? 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))' : 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))', 
                        gap: '2rem' 
                    }}>
                        {filteredScreenshots.map((item, idx) => (
                            <Motion.div
                                key={idx}
                                role="button"
                                tabIndex={0}
                                aria-label={`Inspect ${item.title} screenshot in lightbox`}
                                className="editorial-card"
                                style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.06 }}
                                onClick={() => openImageModal(item)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        openImageModal(item);
                                    }
                                }}
                            >
                                <div style={{
                                    padding: '0.6rem 1rem',
                                    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    background: 'rgba(3, 7, 18, 0.8)'
                                }}>
                                    <span style={{ fontFamily: 'monospace', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                                        SCREEN {String(idx + 1).padStart(2, '0')}
                                    </span>
                                    <span className="editorial-badge" style={{ padding: '0.2rem 0.5rem', fontSize: '0.68rem' }}>
                                        {item.category}
                                    </span>
                                </div>

                                <div style={{ 
                                    position: 'relative', 
                                    overflow: 'hidden', 
                                    width: '100%', 
                                    aspectRatio: isMobileApp ? '9/18.5' : '16/9.5',
                                    background: '#04050a',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <img 
                                        src={item.src} 
                                        alt={item.title} 
                                        style={{ 
                                            width: '100%', 
                                            height: '100%', 
                                            objectFit: isMobileApp ? 'contain' : 'cover', 
                                            objectPosition: 'top center',
                                            display: 'block' 
                                        }}
                                        loading="lazy" 
                                    />
                                </div>

                                <div style={{ padding: '1.25rem' }}>
                                    <h4 style={{ margin: '0 0 0.4rem', fontSize: '0.95rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', color: '#ffffff' }}>
                                        {item.title}
                                    </h4>
                                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                                        {item.description}
                                    </p>
                                </div>
                            </Motion.div>
                        ))}
                    </div>
                </section>
            )}

            {/* Architecture & Engineering Deep-Dive */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '2.5rem', marginBottom: '5rem' }}>
                {/* System Architecture */}
                <Motion.div
                    className="editorial-card"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    style={{ padding: '2.5rem 2rem' }}
                >
                    <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'space-between',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
                        paddingBottom: '1.25rem',
                        marginBottom: '1.75rem' 
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                            <Layers size={22} color="var(--text-main)" />
                            <h3 style={{ 
                                fontSize: '1.2rem', 
                                margin: 0,
                                fontFamily: 'var(--font-heading)',
                                fontWeight: 800,
                                textTransform: 'uppercase',
                                color: '#ffffff'
                            }}>
                                SYSTEM <span style={{ color: '#ef4444' }}>ARCHITECTURE</span>
                            </h3>
                        </div>
                        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--text-subtle)', letterSpacing: '0.15em' }}>
                            01 / STRUCT
                        </span>
                    </div>

                    <p style={{ fontSize: '0.92rem', lineHeight: 1.8, color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        {project.architecture}
                    </p>

                    <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '1.5rem' }}>
                        <span className="editorial-eyebrow-text" style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: '0.75rem', display: 'block' }}>
                            TECHNOLOGY STACK
                        </span>
                        <div className="editorial-badge-group">
                            {project.tech.map((t, idx) => (
                                <span key={idx} className="editorial-badge" style={{ padding: '0.4rem 0.8rem', fontSize: '0.72rem' }}>
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>
                </Motion.div>

                {/* Engineering Hurdles Solved */}
                <Motion.div
                    className="editorial-card"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    style={{ padding: '2.5rem 2rem' }}
                >
                    <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'space-between',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
                        paddingBottom: '1.25rem',
                        marginBottom: '1.75rem' 
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                            <Cpu size={22} color="var(--text-main)" />
                            <h3 style={{ 
                                fontSize: '1.2rem', 
                                margin: 0,
                                fontFamily: 'var(--font-heading)',
                                fontWeight: 800,
                                textTransform: 'uppercase',
                                color: '#ffffff'
                            }}>
                                ENGINEERING <span style={{ color: '#ef4444' }}>CHALLENGES</span> SOLVED
                            </h3>
                        </div>
                        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--text-subtle)', letterSpacing: '0.15em' }}>
                            02 / SOLUTIONS
                        </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
                        {project.challenges && project.challenges.map((ch, idx) => (
                            <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <span style={{
                                    fontFamily: 'monospace',
                                    fontSize: '0.76rem',
                                    fontWeight: 700,
                                    color: '#f8fafc',
                                    padding: '0.2rem 0.5rem',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    flexShrink: 0,
                                    marginTop: '2px'
                                }}>
                                    0{idx + 1}
                                </span>
                                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.7, color: 'var(--text-muted)' }}>
                                    {ch}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#34d399', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
                        <ShieldCheck size={16} />
                        <span>PRODUCTION QUALITY & INTEGRITY ASSURANCE</span>
                    </div>
                </Motion.div>
            </div>

            {/* Next / Previous Project Navigation Waypoint */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', borderTop: '1px solid rgba(255, 255, 255, 0.12)', paddingTop: '2.5rem' }}>
                <Link to={`/projects/${prevProject.slug}`} className="editorial-card" style={{ padding: '1.5rem 1.8rem', textDecoration: 'none' }}>
                    <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
                        ← PREVIOUS CASE STUDY
                    </span>
                    <strong style={{ fontSize: '1.15rem', color: '#ffffff', fontFamily: 'var(--font-heading)', textTransform: 'uppercase' }}>
                        {prevProject.title}
                    </strong>
                </Link>

                <Link to={`/projects/${nextProject.slug}`} className="editorial-card" style={{ padding: '1.5rem 1.8rem', textDecoration: 'none', textAlign: 'right' }}>
                    <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
                        NEXT CASE STUDY →
                    </span>
                    <strong style={{ fontSize: '1.15rem', color: '#ffffff', fontFamily: 'var(--font-heading)', textTransform: 'uppercase' }}>
                        {nextProject.title}
                    </strong>
                </Link>
            </div>

            {/* Lightbox Modal rendered via Portal directly into document.body */}
            {typeof document !== 'undefined' && createPortal(
                <AnimatePresence>
                    {selectedImage && (
                        <Motion.div
                            ref={lightboxOverlayRef}
                            className="lightbox-overlay"
                            role="dialog"
                            aria-modal="true"
                            aria-label={selectedImage.title}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            onClick={() => setSelectedImage(null)}
                            style={{
                                position: 'fixed',
                                inset: 0,
                                background: 'rgba(3, 7, 18, 0.86)',
                                backdropFilter: 'blur(16px)',
                                WebkitBackdropFilter: 'blur(16px)',
                                zIndex: 999999,
                                display: 'flex',
                                alignItems: 'flex-start',
                                justifyContent: 'center',
                                overflowY: 'auto',
                                overscrollBehavior: 'contain',
                                padding: 'clamp(1.25rem, 3.5vw, 2.5rem) clamp(3.5rem, 6vw, 4.75rem)',
                                boxSizing: 'border-box'
                            }}
                        >
                            {/* Floating Prev / Next Controls anchored to viewport outside modal frame */}
                            {screenshots.length > 1 && (
                                <>
                                    <LiquidGlass
                                        as="button"
                                        type="button"
                                        onClick={handlePrevImage}
                                        className="lg-glass-btn"
                                        radius={999}
                                        bevelDepth={8}
                                        scale={18}
                                        aberration={3}
                                        frost={0.24}
                                        tint={0.34}
                                        tintRgb="10 12 18"
                                        style={{
                                            position: 'fixed',
                                            left: '0.85rem',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            background: 'rgba(10, 12, 18, 0.88)',
                                            border: '1px solid rgba(255, 255, 255, 0.22)',
                                            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 8px 24px rgba(0, 0, 0, 0.5)',
                                            color: '#ffffff',
                                            width: '40px',
                                            height: '40px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                            zIndex: 1000000,
                                            transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background 0.2s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.88)';
                                            e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'rgba(10, 12, 18, 0.88)';
                                            e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                                        }}
                                        title="Previous (Left Arrow)"
                                        aria-label="Previous screenshot"
                                    >
                                        <ChevronLeft size={20} />
                                    </LiquidGlass>
                                    <LiquidGlass
                                        as="button"
                                        type="button"
                                        onClick={handleNextImage}
                                        className="lg-glass-btn"
                                        radius={999}
                                        bevelDepth={8}
                                        scale={18}
                                        aberration={3}
                                        frost={0.24}
                                        tint={0.34}
                                        tintRgb="10 12 18"
                                        style={{
                                            position: 'fixed',
                                            right: '0.85rem',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            background: 'rgba(10, 12, 18, 0.88)',
                                            border: '1px solid rgba(255, 255, 255, 0.22)',
                                            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 8px 24px rgba(0, 0, 0, 0.5)',
                                            color: '#ffffff',
                                            width: '40px',
                                            height: '40px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                            zIndex: 1000000,
                                            transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background 0.2s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.88)';
                                            e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'rgba(10, 12, 18, 0.88)';
                                            e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                                        }}
                                        title="Next (Right Arrow)"
                                        aria-label="Next screenshot"
                                    >
                                        <ChevronRight size={20} />
                                    </LiquidGlass>
                                </>
                            )}

                            {/* Scrollable Center Modal Card (opaque obsidian tint without redundant nested blur) */}
                            <Motion.div
                                initial={{ scale: 0.98, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.98, opacity: 0 }}
                                transition={{ duration: 0.18, ease: 'easeOut' }}
                                onClick={(e) => e.stopPropagation()}
                                style={{
                                    width: '100%',
                                    maxWidth: isModalPortrait ? '460px' : '1020px',
                                    margin: 'auto',
                                    background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.015) 100%), #0a0c13',
                                    border: '1px solid rgba(255, 255, 255, 0.16)',
                                    borderRadius: isModalPortrait ? '24px' : '20px',
                                    position: 'relative',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    overflow: 'hidden',
                                    boxShadow: '0 32px 90px -12px rgba(0, 0, 0, 0.9), inset 0 1px 1px rgba(255, 255, 255, 0.2), inset 0 -1px 1px rgba(0, 0, 0, 0.4)'
                                }}
                            >
                                {/* Non-overlapping Liquid Glass Header Bar with Close Button */}
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '1rem',
                                    padding: '0.85rem 1.25rem',
                                    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                                    background: 'rgba(255, 255, 255, 0.03)'
                                }}>
                                    <span className="editorial-badge" style={{ padding: '0.25rem 0.65rem', fontSize: '0.7rem' }}>
                                        {selectedImage.category}
                                    </span>
                                    <LiquidGlass
                                        as="button"
                                        onNode={(el) => {
                                            lightboxCloseRef.current = el;
                                        }}
                                        type="button"
                                        className="lg-glass-btn"
                                        radius={999}
                                        bevelDepth={9}
                                        scale={20}
                                        aberration={3}
                                        frost={0.24}
                                        tint={0.28}
                                        tintRgb="10 12 18"
                                        onClick={() => setSelectedImage(null)}
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '0.4rem',
                                            padding: '0.45rem 0.85rem',
                                            background: 'rgba(255, 255, 255, 0.08)',
                                            border: '1px solid rgba(255, 255, 255, 0.2)',
                                            color: '#ffffff',
                                            fontSize: '0.72rem',
                                            fontFamily: 'var(--font-heading)',
                                            fontWeight: 600,
                                            letterSpacing: '0.12em',
                                            textTransform: 'uppercase',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = '#ef4444';
                                            e.currentTarget.style.borderColor = '#ef4444';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                                        }}
                                        title="Close (Esc)"
                                        aria-label="Close lightbox"
                                    >
                                        <span>Close</span>
                                        <X size={15} />
                                    </LiquidGlass>
                                </div>

                                <div style={{
                                    width: '100%',
                                    maxHeight: isModalPortrait ? 'min(62vh, 560px)' : 'min(64vh, 560px)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: 'rgba(3, 4, 8, 0.55)',
                                    padding: isModalPortrait ? '1.25rem' : '1rem'
                                }}>
                                    <img 
                                        src={selectedImage.src} 
                                        alt={selectedImage.title} 
                                        style={{ 
                                            maxWidth: '100%', 
                                            maxHeight: isModalPortrait ? 'calc(min(62vh, 560px) - 2.5rem)' : 'calc(min(64vh, 560px) - 2rem)',
                                            objectFit: 'contain', 
                                            borderRadius: isModalPortrait ? '16px' : '8px',
                                            display: 'block',
                                            boxShadow: '0 14px 40px rgba(0, 0, 0, 0.55)'
                                        }} 
                                    />
                                </div>

                                <div style={{
                                    padding: '1.2rem 1.5rem 1.4rem',
                                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                                    background: 'rgba(255, 255, 255, 0.02)'
                                }}>
                                    <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.05rem', color: '#ffffff', fontFamily: 'var(--font-heading)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                                        {selectedImage.title}
                                    </h3>
                                    <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)', fontFamily: 'var(--font-body)', lineHeight: 1.6 }}>
                                        {selectedImage.description}
                                    </p>
                                </div>
                            </Motion.div>
                        </Motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </div>
    );
};

export default ProjectDetail;
