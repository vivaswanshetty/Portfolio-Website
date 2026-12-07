import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
    Github, Linkedin, Mail, MapPin, ArrowUpRight, Instagram,
    Copy, ArrowUp, Clock, CheckCheck
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useToast } from '../context/useToast';
import vLogo from '../assets/logos/v-logo.webp';
import MagneticWrapper from './MagneticWrapper';
import { LiquidGlass } from './ui/LiquidGlass';

const XIcon = ({ size = 15, color = 'currentColor' }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color} style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const Footer = () => {
    const location = useLocation();
    const isContactPage = location.pathname === '/contact';
    const currentYear = new Date().getFullYear();
    const { contact } = portfolioData;
    const { showToast } = useToast();
    const [copied, setCopied] = useState(false);
    const [bengaluruTime, setBengaluruTime] = useState('');
    const copyTimerRef = useRef(null);

    useEffect(() => () => clearTimeout(copyTimerRef.current), []);

    // Real-time Bengaluru, India (IST) clock
    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const formatted = new Intl.DateTimeFormat('en-US', {
                timeZone: 'Asia/Kolkata',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true,
            }).format(now);
            setBengaluruTime(formatted);
        };
        updateTime();
        const timer = setInterval(updateTime, 1000);
        return () => clearInterval(timer);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCopyEmail = async (e) => {
        e.preventDefault();
        try {
            if (!navigator.clipboard?.writeText) {
                throw new Error('Clipboard unavailable');
            }
            await navigator.clipboard.writeText(contact.email);
            setCopied(true);
            showToast('Email address copied to clipboard!', 'success');
            if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
            copyTimerRef.current = setTimeout(() => setCopied(false), 2500);
        } catch {
            showToast(`Email: ${contact.email}`, 'info');
        }
    };

    const footerSections = [
        {
            title: 'Navigation',
            links: [
                { name: 'Home', path: '/' },
                { name: 'About Me', path: '/about' },
                { name: 'Projects', path: '/projects' },
                { name: 'Skills & Tech', path: '/skills' },
                { name: 'Resume & CV', path: '/resume' },
            ],
        },
        {
            title: 'Featured Systems',
            links: [
                { name: 'Spotter Routing', path: '/projects/spotter-routing' },
                { name: 'MedFind', path: '/projects/medfind' },
                { name: 'RV Tours & Travels', path: '/projects/rv-tours-and-travels' },
                { name: 'ConquerONE', path: '/projects/conquerone' },
                { name: 'ElevateX Web', path: '/projects/elevatex-web' },
                { name: 'ElevateX Mobile', path: '/projects/elevatex-mobile' },
                { name: 'Developer Portfolio', path: '/projects/portfolio' },
            ],
        },
        {
            title: 'Legal & Info',
            links: [
                { name: 'Privacy Policy', path: '/privacy' },
                { name: 'Terms of Service', path: '/terms' },
                ...(portfolioData.testimonials && portfolioData.testimonials.length > 0
                    ? [{ name: 'Testimonials', path: '/testimonials' }]
                    : []),
                { name: 'Contact Hub', path: '/contact' },
            ],
        },
    ];

    const socialLinks = [
        { icon: Github, href: contact.github, label: 'GitHub' },
        { icon: Linkedin, href: contact.linkedin, label: 'LinkedIn' },
        { icon: Instagram, href: contact.instagram, label: 'Instagram' },
        { icon: XIcon, href: contact.x, label: 'X' },
    ];

    return (
        <footer className="site-footer">
            <div className="footer-shell">
                {/* Pre-Footer Architectural CTA Card (hidden on /contact) */}
                {!isContactPage && (
                    <div className="footer-cta-banner">
                        <div className="footer-cta-copy">
                            <span className="footer-availability-tag">
                                <span className="live-pulse-dot" />
                                <span>AVAILABLE FOR 2026 INITIATIVES</span>
                            </span>
                            <h3>
                                LET&apos;S BUILD <span>HIGH-IMPACT</span> SYSTEMS TOGETHER.
                            </h3>
                            <p>
                                Visionary platforms, high-performance distributed systems, or mobile engineering challenges.
                            </p>
                        </div>

                        <div className="footer-cta-action">
                            <MagneticWrapper>
                                <Link to="/contact" className="editorial-btn-primary">
                                    INITIATE CONVERSATION <ArrowUpRight size={15} />
                                </Link>
                            </MagneticWrapper>
                        </div>
                    </div>
                )}

                {/* Main 5-Column Studio Footer Grid */}
                <div className="footer-studio-grid">
                    {/* Brand & Live Telemetry Column */}
                    <div className="footer-brand-column">
                        <NavLink to="/" className="footer-brand-mark">
                            <span className="footer-monogram-box">
                                <img src={vLogo} alt="Vivaswan Shetty Monogram" loading="lazy" />
                            </span>
                            <span className="footer-wordmark-small">
                                VIVASWAN <span className="navbar-logo-dot" />
                            </span>
                        </NavLink>

                        <p className="footer-mission">
                            Future Engineering Leader &amp; Full-Stack Systems Architect building high-performance mobile, web, and distributed software systems.
                        </p>

                        <div className="footer-time-pill" aria-label="Local Bengaluru time">
                            <span className="live-pulse-dot" />
                            <Clock size={12} aria-hidden="true" />
                            <span>BLR</span>
                            <span className="footer-time-sep">·</span>
                            <strong>{bengaluruTime ? `${bengaluruTime} IST` : 'IST LIVE'}</strong>
                        </div>
                    </div>

                    {/* Navigation, Featured Systems & Legal Columns */}
                    {footerSections.map((column, idx) => (
                        <div key={column.title} className="footer-nav-col">
                            <h4 className="footer-col-heading">
                                <span>0{idx + 1} /</span>
                                {column.title}
                            </h4>
                            <ul className="footer-col-list">
                                {column.links.map((link) => (
                                    <li key={link.path}>
                                        <NavLink to={link.path} className="footer-col-link">
                                            {link.name}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Direct Connect & Social Channels Column */}
                    <div className="footer-connect-col">
                        <h4 className="footer-col-heading">
                            <span>04 /</span>
                            DIRECT CONNECT
                        </h4>

                        <div className="footer-email-pill">
                            <Mail size={13} className="footer-email-icon" aria-hidden="true" />
                            <a
                                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contact.email}`}
                                target="_blank"
                                rel="noreferrer"
                                className="footer-email-anchor"
                                title={contact.email}
                            >
                                {contact.email}
                            </a>
                            <LiquidGlass
                                as="button"
                                type="button"
                                onClick={handleCopyEmail}
                                className={`footer-copy-chip lg-glass-btn${copied ? ' copied' : ''}`}
                                radius={7}
                                bevelDepth={7}
                                scale={16}
                                aberration={3}
                                frost={0.22}
                                tint={0.22}
                                tintRgb="10 12 18"
                                aria-label="Copy email address"
                                title="Copy email address"
                            >
                                {copied ? <CheckCheck size={12} /> : <Copy size={12} />}
                                <span>{copied ? 'Copied' : 'Copy'}</span>
                            </LiquidGlass>
                        </div>

                        <div className="footer-location-line">
                            <MapPin size={13} aria-hidden="true" />
                            <span>Bengaluru, Karnataka, IN</span>
                        </div>

                        <div className="footer-social-grid">
                            {socialLinks.map((social) => (
                                <LiquidGlass
                                    as="a"
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="editorial-social-btn lg-glass-btn"
                                    radius={999}
                                    bevelDepth={8}
                                    scale={18}
                                    aberration={3}
                                    frost={0.24}
                                    tint={0.24}
                                    tintRgb="10 12 18"
                                    title={social.label}
                                    aria-label={social.label}
                                >
                                    <social.icon size={16} />
                                </LiquidGlass>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom-bar">
                    <p className="footer-copyright">
                        © {currentYear} <strong>Vivaswan Shetty</strong> · Crafted with React 19 &amp; Vite.
                    </p>

                    <LiquidGlass
                        as="button"
                        type="button"
                        onClick={scrollToTop}
                        className="footer-top-btn lg-glass-btn"
                        radius={999}
                        bevelDepth={9}
                        scale={22}
                        aberration={4}
                        frost={0.26}
                        tint={0.24}
                        tintRgb="10 12 18"
                        title="Scroll back to top"
                    >
                        <span>BACK TO TOP</span>
                        <ArrowUp size={13} />
                    </LiquidGlass>
                </div>

                {/* Oversized Subtle Architectural Studio Wordmark */}
                <div className="footer-ghost-brand" aria-hidden="true">
                    VIVASWAN
                </div>
            </div>
        </footer>
    );
};

export default Footer;