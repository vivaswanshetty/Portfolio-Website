import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Check, ArrowRight } from 'lucide-react';
import { useIntro } from '../context/useIntro';
import { LiquidGlass } from './ui/LiquidGlass';

const GA_MEASUREMENT_ID = 'G-Y6XFCPCSG0';
const CONSENT_KEY = 'vivaswan_privacy_consent';

function readConsent() {
    try {
        return localStorage.getItem(CONSENT_KEY);
    } catch {
        return null;
    }
}

function writeConsent(val) {
    try {
        localStorage.setItem(CONSENT_KEY, val);
    } catch {
        // ignore storage errors in restricted contexts
    }
}

function enableGoogleAnalytics() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    if (window.__ga4Loaded) return;
    window.__ga4Loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
        window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
}

export const CookieBanner = () => {
    const [isVisible, setIsVisible] = useState(false);
    const { isIntroActive } = useIntro();

    useEffect(() => {
        const consent = readConsent();
        if (consent === 'accepted') {
            enableGoogleAnalytics();
            return undefined;
        }
        if (consent === 'declined' || isIntroActive) return undefined;

        const timer = setTimeout(() => setIsVisible(true), 1200);
        return () => clearTimeout(timer);
    }, [isIntroActive]);

    const handleAccept = () => {
        writeConsent('accepted');
        enableGoogleAnalytics();
        setIsVisible(false);
    };

    const handleDecline = () => {
        writeConsent('declined');
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="editorial-cookie-anchor">
                    <Motion.div
                        className="editorial-cookie-banner"
                        initial={{ opacity: 0, y: 24, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 18, scale: 0.98 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        role="region"
                        aria-label="Privacy and cookies notice"
                    >
                        <div className="cookie-banner-content">
                            <div className="cookie-banner-icon-box" aria-hidden="true">
                                <ShieldCheck size={16} color="#ef4444" />
                            </div>
                            <div className="cookie-banner-text-group">
                                <span className="cookie-banner-title">PRIVACY &amp; ANALYTICS</span>
                                <span className="cookie-banner-copy">
                                    Privacy-first site analytics with optional telemetry cookies.
                                </span>
                            </div>
                        </div>

                        <div className="cookie-banner-actions">
                            <Link
                                to="/privacy"
                                onClick={() => setIsVisible(false)}
                                className="cookie-banner-link"
                            >
                                PRIVACY <ArrowRight size={11} />
                            </Link>

                            <LiquidGlass
                                as="button"
                                type="button"
                                onClick={handleDecline}
                                className="cookie-banner-btn-decline lg-glass-btn"
                                radius={999}
                                bevelDepth={8}
                                scale={18}
                                aberration={3}
                                frost={0.24}
                                tint={0.24}
                                tintRgb="10 12 18"
                            >
                                ESSENTIAL
                            </LiquidGlass>

                            <button
                                type="button"
                                onClick={handleAccept}
                                className="cookie-banner-btn-accept"
                                aria-label="Accept analytics cookies"
                            >
                                <Check size={13} /> ACCEPT
                            </button>
                        </div>
                    </Motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default CookieBanner;
