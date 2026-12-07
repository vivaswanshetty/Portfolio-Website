import React, { useState, useEffect, useLayoutEffect, useRef, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import { X, Loader2, CheckCircle2, AlertCircle, RefreshCw, Copy, Check, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { projectScreenshots } from '../data/projectScreenshots';
import { lockViewportScroll } from '../utils/scrollLock';
import { LiquidGlass } from './ui/LiquidGlass';
import vivaswanPlateImg from '../assets/contact/vivaswan-plate.webp';
import vivaswanCutoutImg from '../assets/contact/vivaswan-cutout.png';
import vivaswanPortraitImg from '../assets/vivaswan_portrait.webp';
import {
    CONTACT_DIVE_ASSETS,
    BADGE_PHOTO_CROP,
    HERO_LAPTOP_CENTER,
    CONTACT_CASES,
    computeDiveSpeed,
    computeFramePose,
} from '../utils/contactLaptopDive';

const GitHubGlyph = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 1.27a11 11 0 0 0-3.48 21.46c.55.1.73-.24.73-.53v-1.85c-3.03.66-3.67-1.45-3.67-1.45-.5-1.26-1.2-1.6-1.2-1.6-.98-.67.07-.66.07-.66 1.09.08 1.66 1.12 1.66 1.12.97 1.66 2.54 1.18 3.16.9.1-.7.38-1.18.69-1.45-2.42-.28-4.96-1.21-4.96-5.38 0-1.19.42-2.16 1.12-2.92-.11-.28-.49-1.4.11-2.91 0 0 .91-.29 3 1.11a10.4 10.4 0 0 1 5.46 0c2.09-1.4 3-1.11 3-1.11.6 1.51.22 2.63.11 2.91.7.76 1.12 1.73 1.12 2.92 0 4.18-2.55 5.1-4.98 5.37.39.34.74 1.01.74 2.04v3.02c0 .3.19.64.74.53A11 11 0 0 0 12 1.27Z" />
    </svg>
);

const LinkedInGlyph = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5v11.56H3.1V8.5h3.84ZM5.02 3.1a2.22 2.22 0 1 1 0 4.44 2.22 2.22 0 0 1 0-4.44Zm15.88 10.33v6.63h-3.83v-6.19c0-1.56-.56-2.62-1.95-2.62-1.06 0-1.7.72-1.98 1.41-.1.25-.13.59-.13.94v6.46H9.18s.05-10.48 0-11.56h3.84v1.64l-.02.04h.02v-.04c.51-.79 1.42-1.91 3.45-1.91 2.52 0 4.43 1.65 4.43 5.2Z" />
    </svg>
);

const XGlyph = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const MailGlyph = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2.5" />
        <path d="m3 6.5 9 6.5 9-6.5" />
    </svg>
);

const LanyardBadgeContent = ({ onHoverSwing, hitInteractive = true }) => (
    <>
        <img
            src={CONTACT_DIVE_ASSETS.badge}
            alt=""
            className="contact-badge-img"
            decoding="async"
        />
        <div className="contact-badge-card">
            <h4>
                CONTACT
                <br />
                CARD
            </h4>
            <span className="contact-badge-yr">2026</span>
            <div className="contact-badge-role">FULL-STACK // TECH LEADER</div>
            <div
                className="contact-badge-ph"
                style={{
                    backgroundImage: `url(${vivaswanPortraitImg})`,
                    backgroundSize: BADGE_PHOTO_CROP.size,
                    backgroundPosition: BADGE_PHOTO_CROP.position,
                }}
            />
            <div className="contact-badge-row">
                <span>NAME</span>
                <b>VIVASWAN SHETTY</b>
            </div>
            <div className="contact-badge-row">
                <span>FOCUS</span>
                <b>FULL-STACK ARCH</b>
            </div>
            <div className="contact-badge-row">
                <span>GH</span>
                <b>@VIVASWANSHETTY</b>
            </div>
            <div className="contact-badge-row">
                <span>EMAIL</span>
                <b style={{ fontSize: '7.2px' }}>VIVASWANPROFESSIONAL@GMAIL.COM</b>
            </div>
        </div>
        {hitInteractive && (
            <div
                className="contact-badge-hit"
                aria-hidden="true"
                onPointerEnter={onHoverSwing}
            />
        )}
    </>
);

const DEFAULT_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const OUT_EASE = 'cubic-bezier(0.5, 0, 0.75, 0)';
const FOCUS_TOPICS = ['Full-Stack Systems', 'Mobile App / RN', 'AI & Spatial WebGL'];

function formatBengaluruClock() {
    try {
        return new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        }).format(new Date());
    } catch {
        return 'IST';
    }
}

const Contact = () => {
    const navigate = useNavigate();
    const { email, linkedin, github, x } = portfolioData.contact;

    const stageRef = useRef(null);
    const frameRef = useRef(null);
    const plateRef = useRef(null);
    const cutRef = useRef(null);
    const casePlateRef = useRef(null);
    const wmRef = useRef(null);
    const scriptRef = useRef(null);
    const badgeRef = useRef(null);
    const mWmRef = useRef(null);
    const mScriptRef = useRef(null);
    const mBadgeBoxRef = useRef(null);
    const mBadgeInnerRef = useRef(null);
    const hintRef = useRef(null);
    const screenRef = useRef(null);
    const flashRef = useRef(null);
    const layerRefs = useRef([]);
    const ticketRef = useRef(null);
    const descKRef = useRef(null);
    const descPRef = useRef(null);
    const descNumRef = useRef(null);
    const leftTagGroupRef = useRef(null);
    const rightTagGroupRef = useRef(null);
    const tagRefs = useRef([]);

    const triggerBtnRef = useRef(null);
    const nameInputRef = useRef(null);
    const modalRef = useRef(null);
    const modalCloseBtnRef = useRef(null);
    const copyTimerRef = useRef(null);

    const stateRef = useRef({
        mode: 'hero',
        busy: false,
        caseIdx: 0,
        entranceDone: false,
        reducedMotion: false,
        diveRaf: 0,
        wheelLockUntil: 0,
        touchY: null,
        touchX: null,
        swayAnim: null,
        mSwayAnim: null,
        timers: new Set(),
    });

    const [activeMode, setActiveMode] = useState('hero');
    const [activeCaseIdx, setActiveCaseIdx] = useState(0);
    const [reelFrameTick, setReelFrameTick] = useState(0);
    const [selectedTopic, setSelectedTopic] = useState(FOCUS_TOPICS[0]);
    const [blrClock, setBlrClock] = useState(() => formatBengaluruClock());
    const [composerOpen, setComposerOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const [composerOpenRefSync, setComposerOpenRefSync] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');
    const [errorMessage, setErrorMessage] = useState('');

    // Group real project screenshots cleanly for Cases 02-04 inside the silver MacBook
    const reelMedia = useMemo(() => {
        const pick = (slug) => (projectScreenshots[slug] || []).slice(0, 4);
        return {
            spotter: pick('spotter-routing'),
            medfind: pick('medfind'),
            conquerone: pick('conquerone'),
        };
    }, []);

    const scheduleTimer = useCallback((fn, ms) => {
        const st = stateRef.current;
        const actualMs = st.reducedMotion ? 0 : ms;
        const id = window.setTimeout(() => {
            st.timers.delete(id);
            fn();
        }, actualMs);
        st.timers.add(id);
        return id;
    }, []);

    const clearAllTimers = useCallback(() => {
        const st = stateRef.current;
        st.timers.forEach((id) => clearTimeout(id));
        st.timers.clear();
        if (st.diveRaf) {
            cancelAnimationFrame(st.diveRaf);
            st.diveRaf = 0;
        }
    }, []);

    const cancelAnimations = (el) => {
        if (!el || typeof el.getAnimations !== 'function') return;
        el.getAnimations().forEach((a) => a.cancel());
    };

    const safeAnimate = useCallback((el, keyframes, opts, finalStyles = null) => {
        if (!el || typeof el.animate !== 'function') {
            if (el && finalStyles) Object.assign(el.style, finalStyles);
            return null;
        }
        if (opts?.composite !== 'add') {
            cancelAnimations(el);
        }
        const duration = stateRef.current.reducedMotion ? 0 : (opts.duration ?? 300);
        const delay = stateRef.current.reducedMotion ? 0 : (opts.delay ?? 0);
        try {
            const anim = el.animate(keyframes, { ...opts, duration, delay });
            if (finalStyles) {
                anim.onfinish = () => {
                    Object.assign(el.style, finalStyles);
                    anim.cancel();
                };
            }
            return anim;
        } catch {
            if (finalStyles) Object.assign(el.style, finalStyles);
            return null;
        }
    }, []);

    // Measure viewport & place the 1440x810 stage frame cleanly
    const placeFrame = useCallback((modeOverride) => {
        const stage = stageRef.current;
        const frame = frameRef.current;
        if (!stage || !frame) return;

        const mode = modeOverride || stateRef.current.mode;
        const W = window.innerWidth;
        const H = window.innerHeight;
        const ticketH = ticketRef.current?.offsetHeight || 182;
        const descH = (descKRef.current?.parentElement?.offsetHeight) || 160;
        const mbadgeW = mBadgeBoxRef.current?.offsetWidth || Math.round(W * 0.27);

        const pose = computeFramePose({
            mode,
            W,
            H,
            ticketHeight: ticketH,
            descHeight: descH,
            mbadgeWidth: mbadgeW,
        });

        stage.style.setProperty('--cn', `${pose.u}px`);
        if (pose.isMobile) {
            document.documentElement.style.setProperty('--mbs', String(pose.mbs));
            document.documentElement.style.setProperty('--th', `${ticketH}px`);
            frame.classList.add('m-fade');
            frame.classList.remove('d-fade');
        } else {
            frame.classList.add('d-fade');
            frame.classList.remove('m-fade');
        }

        frame.style.transform = `translate(${pose.x}px, ${pose.y}px) scale(${pose.s})`;
        const isCase = mode === 'case';
        frame.classList.toggle('m-case', isCase);
        stage.classList.toggle('m-case', isCase);

        if (pose.heroFit) {
            if (wmRef.current) {
                wmRef.current.style.left = `${pose.heroFit.wordmarkLeft}px`;
                wmRef.current.style.width = `${pose.heroFit.wordmarkWidth}px`;
            }
            if (badgeRef.current) {
                badgeRef.current.style.left = `${pose.heroFit.badgeLeft}px`;
                badgeRef.current.style.top = `${pose.heroFit.badgeTop}px`;
            }
            if (scriptRef.current) {
                scriptRef.current.style.left = `${pose.heroFit.scriptLeft}px`;
            }
        }

        // Align desktop corner pill groups vertically with .navbar-top-row (never hover-expanded .navbar-peek-tray)
        const leftGroup = leftTagGroupRef.current;
        const rightGroup = rightTagGroupRef.current;
        if (leftGroup && rightGroup) {
            if (W > 1410) {
                const navRow = document.querySelector('.navbar-top-row');
                const rowRect = navRow?.getBoundingClientRect();
                const groupH = leftGroup.getBoundingClientRect().height || 34;
                if (rowRect && rowRect.height > 0) {
                    const alignedTop = `${Math.round(rowRect.top + (rowRect.height - groupH) / 2)}px`;
                    leftGroup.style.top = alignedTop;
                    rightGroup.style.top = alignedTop;
                }
            } else {
                leftGroup.style.top = '';
                rightGroup.style.top = '';
            }
        }
    }, []);

    // Start subtle idle pendant sway on desktop + mobile badges
    const startBadgeSway = useCallback(() => {
        const st = stateRef.current;
        if (st.reducedMotion) return;
        st.swayAnim?.cancel();
        st.mSwayAnim?.cancel();
        const opts = { duration: 3200, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' };
        st.swayAnim = badgeRef.current?.animate(
            [{ transform: 'rotate(-1.1deg)' }, { transform: 'rotate(1.1deg)' }],
            opts
        ) || null;
        st.mSwayAnim = mBadgeInnerRef.current?.animate(
            [{ transform: 'translate(calc(-288px + 13.5vw), 0) scale(var(--mbs)) rotate(-1.1deg)' }, { transform: 'translate(calc(-288px + 13.5vw), 0) scale(var(--mbs)) rotate(1.1deg)' }],
            opts
        ) || null;
    }, []);

    const handleBadgeHover = useCallback(() => {
        const st = stateRef.current;
        if (st.reducedMotion || st.mode !== 'hero' || st.busy) return;
        safeAnimate(
            badgeRef.current,
            [
                { transform: 'rotate(0deg)' },
                { transform: 'rotate(-6deg)' },
                { transform: 'rotate(4deg)' },
                { transform: 'rotate(-2deg)' },
                { transform: 'rotate(0deg)' },
            ],
            { duration: 1400, easing: 'ease-out', composite: 'add' }
        );
    }, [safeAnimate]);

    const animateCaseIn = useCallback(
        (idx, first) => {
            setActiveCaseIdx(idx);
            const dur = first ? 800 : 680;
            const delay = first ? 150 : 0;
            if (ticketRef.current) {
                safeAnimate(
                    ticketRef.current,
                    [
                        { opacity: 0, transform: 'translateY(-60px) rotate(-6deg)', offset: 0 },
                        { opacity: 1, transform: 'translateY(6px) rotate(1.2deg)', offset: 0.7 },
                        { opacity: 1, transform: 'none', offset: 1 },
                    ],
                    { duration: dur, delay, fill: 'both', easing: DEFAULT_EASE },
                    { opacity: '1', transform: '' }
                );
            }
            const descEls = [descKRef.current, descPRef.current, descNumRef.current];
            descEls.forEach((el, k) => {
                if (!el) return;
                safeAnimate(
                    el,
                    [
                        { opacity: 0, transform: 'translateY(14px)' },
                        { opacity: 1, transform: 'none' },
                    ],
                    {
                        duration: 600,
                        delay: (first ? 250 : 80) + k * 70,
                        fill: 'both',
                        easing: DEFAULT_EASE,
                    },
                    { opacity: '1', transform: '' }
                );
            });
        },
        [safeAnimate]
    );

    const animateCaseOut = useCallback(() => {
            if (ticketRef.current) {
                safeAnimate(
                    ticketRef.current,
                    [
                        { opacity: 1, transform: 'none' },
                        { opacity: 0, transform: 'translateY(-40px) rotate(4deg)' },
                    ],
                    { duration: 380, fill: 'both', easing: OUT_EASE },
                    { opacity: '0', transform: '' }
                );
            }
            [descKRef.current, descPRef.current, descNumRef.current].forEach((el, k) => {
                if (!el) return;
                safeAnimate(
                    el,
                    [
                        { opacity: 1, transform: 'none' },
                        { opacity: 0, transform: 'translateY(-10px)' },
                    ],
                    { duration: 300, delay: k * 40, fill: 'both', easing: OUT_EASE },
                    { opacity: '0', transform: '' }
                );
            });
    }, [safeAnimate]);

    const arriveCase = useCallback(
        (idx = 0, first = true) => {
            const st = stateRef.current;
            st.mode = 'case';
            st.caseIdx = idx;
            setActiveMode('case');
            setActiveCaseIdx(idx);
            document.body.classList.add('is-case');

            if (plateRef.current) {
                cancelAnimations(plateRef.current);
                plateRef.current.style.visibility = 'hidden';
                plateRef.current.style.transform = 'none';
                plateRef.current.style.filter = 'none';
            }
            if (cutRef.current) {
                cancelAnimations(cutRef.current);
                cutRef.current.style.opacity = '0';
                cutRef.current.style.transform = 'none';
            }
            if (casePlateRef.current) {
                cancelAnimations(casePlateRef.current);
                casePlateRef.current.style.opacity = '1';
                casePlateRef.current.style.transform = 'none';
                casePlateRef.current.style.filter = 'none';
            }
            if (screenRef.current) {
                cancelAnimations(screenRef.current);
                screenRef.current.style.opacity = '1';
            }

            // Screen wake flash (0 -> 0.55 -> 0 over 600ms)
            safeAnimate(
                flashRef.current,
                [{ opacity: 0 }, { opacity: 0.55, offset: 0.35 }, { opacity: 0 }],
                { duration: 600, fill: 'both', easing: 'ease-out' },
                { opacity: '0' }
            );

            layerRefs.current.forEach((el, i) => {
                if (!el) return;
                cancelAnimations(el);
                if (i === idx) {
                    safeAnimate(
                        el,
                        [
                            { opacity: 0, transform: 'scale(1.06)' },
                            { opacity: 1, transform: 'scale(1)' },
                        ],
                        { duration: 700, fill: 'both', easing: DEFAULT_EASE },
                        { opacity: '1', transform: 'none' }
                    );
                } else {
                    el.style.opacity = '0';
                    el.style.transform = 'none';
                }
            });

            animateCaseIn(idx, first);

            scheduleTimer(() => {
                st.busy = false;
                document.body.classList.remove('contact-dive-busy');
                frameRef.current?.classList.remove('glide');
            }, 700);
        },
        [animateCaseIn, safeAnimate, scheduleTimer]
    );

    const runHeroOut = useCallback(() => {
        const st = stateRef.current;
        st.swayAnim?.cancel();
        st.mSwayAnim?.cancel();

        [wmRef.current, mWmRef.current].forEach((el) => {
            safeAnimate(
                el,
                [
                    { opacity: 1, transform: 'none' },
                    { opacity: 0, transform: 'translateY(-40px)' },
                ],
                { duration: 380, fill: 'both', easing: OUT_EASE },
                { opacity: '0', transform: 'none' }
            );
        });
        [scriptRef.current, mScriptRef.current].forEach((el) => {
            safeAnimate(
                el,
                [{ opacity: 1 }, { opacity: 0 }],
                { duration: 380, fill: 'both', easing: OUT_EASE },
                { opacity: '0' }
            );
        });
        safeAnimate(
            badgeRef.current,
            [
                { opacity: 1, transform: 'none' },
                { opacity: 0, transform: 'translateY(-110%) rotate(-6deg)' },
            ],
            { duration: 380, fill: 'both', easing: OUT_EASE },
            { opacity: '0', transform: 'none' }
        );
        safeAnimate(
            mBadgeBoxRef.current,
            [
                { opacity: 1, transform: 'none' },
                { opacity: 0, transform: 'translateY(-110%) rotate(-6deg)' },
            ],
            { duration: 380, fill: 'both', easing: OUT_EASE },
            { opacity: '0', transform: 'none' }
        );
    }, [safeAnimate]);

    const runHeroIn = useCallback(() => {
        [wmRef.current, mWmRef.current].forEach((el) => {
            safeAnimate(
                el,
                [
                    { opacity: 0, transform: 'translateY(40px)' },
                    { opacity: 1, transform: 'none' },
                ],
                { duration: 700, fill: 'both', easing: DEFAULT_EASE },
                { opacity: '1', transform: '', clipPath: 'none' }
            );
        });
        [scriptRef.current, mScriptRef.current].forEach((el) => {
            safeAnimate(
                el,
                [
                    { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
                    { opacity: 1, clipPath: 'inset(0)' },
                ],
                { duration: 700, delay: 250, fill: 'both', easing: DEFAULT_EASE },
                { opacity: '1', transform: '', clipPath: 'none' }
            );
        });
        [badgeRef.current, mBadgeBoxRef.current].forEach((el) => {
            safeAnimate(
                el,
                [
                    { opacity: 0, transform: 'translateY(-110%) rotate(6deg)', offset: 0 },
                    { opacity: 1, transform: 'translateY(0) rotate(-2deg)', offset: 0.7 },
                    { opacity: 1, transform: 'rotate(0deg)', offset: 1 },
                ],
                { duration: 1100, fill: 'both', easing: DEFAULT_EASE },
                { opacity: '1', transform: '' }
            );
        });
        scheduleTimer(startBadgeSway, 1120);
    }, [safeAnimate, scheduleTimer, startBadgeSway]);

    // Hero -> Laptop Dive (`toCase`)
    const toCase = useCallback((targetIdx = 0) => {
        const st = stateRef.current;
        if (st.busy || st.mode === 'case') return;
        st.busy = true;
        document.body.classList.add('contact-dive-busy');

        runHeroOut();

        scheduleTimer(() => {
            const stage = stageRef.current;
            const frame = frameRef.current;
            const plate = plateRef.current;
            const cut = cutRef.current;
            const cPlate = casePlateRef.current;

            if (plate) {
                cancelAnimations(plate);
                plate.style.visibility = 'visible';
                plate.style.opacity = '1';
                plate.style.transform = 'none';
                plate.style.filter = 'none';
            }
            if (cut) {
                cancelAnimations(cut);
                cut.style.opacity = '1';
                cut.style.transform = 'none';
            }
            if (cPlate) {
                cancelAnimations(cPlate);
                cPlate.style.opacity = '0';
                cPlate.style.transform = 'scale(0.86)';
                cPlate.style.filter = 'none';
            }
            if (screenRef.current) {
                cancelAnimations(screenRef.current);
                screenRef.current.style.opacity = '0';
            }

            if (st.reducedMotion) {
                placeFrame('case');
                if (cPlate) {
                    cPlate.style.transform = 'none';
                    cPlate.style.opacity = '1';
                }
                arriveCase(targetIdx, true);
                return;
            }

            if (stage) stage.style.setProperty('--glide', '1.6s');
            frame?.classList.add('glide');
            placeFrame('case');

            // Focus plate/cut transform origin squarely on the silver laptop in Vivaswan's left hand
            const ox = `${HERO_LAPTOP_CENTER.x}px`;
            const oy = `${HERO_LAPTOP_CENTER.y + 73.125}px`;
            if (plate) plate.style.transformOrigin = `${ox} ${oy}`;
            if (cut) cut.style.transformOrigin = `${ox} ${oy}`;

            safeAnimate(cut, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'both', easing: 'ease-out' }, { opacity: '0' });

            // Synchronized 5.2s-equivalent speed curve finishing optical dive in ~1.75s
            let simTime = 0;
            let lastTs = performance.now();
            const BASE_DURATION = 5.2;

            const stepDive = (now) => {
                const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
                lastTs = now;
                const p = Math.min(1, simTime / BASE_DURATION);
                const rate = computeDiveSpeed(p);
                simTime += dt * rate;
                const nextP = Math.min(1, simTime / BASE_DURATION);

                const ease = nextP < 0.5 ? 2 * nextP * nextP : 1 - Math.pow(-2 * nextP + 2, 2) / 2;
                const zoomScale = 1 + ease * 2.55;

                if (plate) {
                    plate.style.transform = `scale(${zoomScale.toFixed(4)})`;
                    plate.style.opacity = nextP < 0.44 ? '1' : String(Math.max(0, 1 - (nextP - 0.44) / 0.42));
                }
                if (cPlate) {
                    const cReveal = nextP < 0.35 ? 0 : Math.min(1, (nextP - 0.35) / 0.45);
                    const cScale = 0.86 + cReveal * 0.14;
                    cPlate.style.opacity = String(cReveal);
                    cPlate.style.transform = `scale(${cScale.toFixed(4)})`;
                }

                if (nextP >= 0.995) {
                    st.diveRaf = 0;
                    if (plate) {
                        plate.style.transform = 'none';
                        plate.style.opacity = '1';
                        plate.style.visibility = 'hidden';
                    }
                    if (cPlate) {
                        cPlate.style.transform = 'none';
                        cPlate.style.opacity = '1';
                    }
                    arriveCase(targetIdx, true);
                    return;
                }
                st.diveRaf = requestAnimationFrame(stepDive);
            };
            st.diveRaf = requestAnimationFrame(stepDive);
        }, 330);
    }, [arriveCase, placeFrame, runHeroOut, safeAnimate, scheduleTimer]);

    // Case -> Hero ease-out (`toHero`)
    const toHero = useCallback(() => {
        const st = stateRef.current;
        if (st.busy || st.mode === 'hero') return;
        st.busy = true;
        document.body.classList.add('contact-dive-busy');

        animateCaseOut();
        layerRefs.current.forEach((el) => {
            if (!el) return;
            cancelAnimations(el);
            el.style.opacity = '0';
            el.style.transform = 'none';
        });
        safeAnimate(
            screenRef.current,
            [{ opacity: 1 }, { opacity: 0 }],
            { duration: 300, fill: 'both', easing: OUT_EASE },
            { opacity: '0' }
        );

        st.mode = 'hero';
        setActiveMode('hero');
        document.body.classList.remove('is-case');

        if (stageRef.current) stageRef.current.style.setProperty('--glide', '0.9s');
        frameRef.current?.classList.add('glide');
        placeFrame('hero');

        if (plateRef.current) {
            plateRef.current.style.visibility = 'visible';
            plateRef.current.style.opacity = '1';
            safeAnimate(
                plateRef.current,
                [
                    { transform: 'scale(1.12)', filter: 'blur(8px)' },
                    { transform: 'scale(1)', filter: 'blur(0px)' },
                ],
                { duration: 900, fill: 'both', easing: DEFAULT_EASE },
                { transform: 'none', filter: 'none', opacity: '1' }
            );
        }

        if (cutRef.current) {
            safeAnimate(
                cutRef.current,
                [{ opacity: 0 }, { opacity: 1 }],
                { duration: 700, delay: 150, fill: 'both', easing: DEFAULT_EASE },
                { opacity: '1', transform: 'none' }
            );
        }

        if (casePlateRef.current) {
            safeAnimate(
                casePlateRef.current,
                [
                    { opacity: 1, filter: 'blur(0px)' },
                    { opacity: 0, filter: 'blur(12px)' },
                ],
                { duration: 800, fill: 'both', easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
                { opacity: '0', filter: 'none', transform: 'none' }
            );
        }

        scheduleTimer(runHeroIn, 250);
        scheduleTimer(() => {
            st.busy = false;
            document.body.classList.remove('contact-dive-busy');
            frameRef.current?.classList.remove('glide');
        }, 1000);
    }, [animateCaseOut, placeFrame, runHeroIn, safeAnimate, scheduleTimer]);

    // Switch between cases in place (`swapTo`)
    const swapTo = useCallback(
        (nextIdx) => {
            const st = stateRef.current;
            if (st.busy || st.mode !== 'case') return;
            const total = CONTACT_CASES.length;
            const wrapped = ((nextIdx % total) + total) % total;
            if (wrapped === st.caseIdx) return;

            st.busy = true;
            document.body.classList.add('contact-dive-busy');
            const prevIdx = st.caseIdx;

            animateCaseOut();
            const prevLayer = layerRefs.current[prevIdx];
            safeAnimate(
                prevLayer,
                [{ opacity: 1 }, { opacity: 0 }],
                { duration: 350, fill: 'both', easing: OUT_EASE },
                { opacity: '0', transform: 'none' }
            );

            scheduleTimer(() => {
                if (prevLayer) prevLayer.style.opacity = '0';
                st.caseIdx = wrapped;
                setActiveCaseIdx(wrapped);
                setReelFrameTick(0);

                safeAnimate(
                    flashRef.current,
                    [{ opacity: 0 }, { opacity: 0.35, offset: 0.4 }, { opacity: 0 }],
                    { duration: 420, fill: 'both', easing: 'ease-out' },
                    { opacity: '0' }
                );

                const nextLayer = layerRefs.current[wrapped];
                if (nextLayer) {
                    safeAnimate(
                        nextLayer,
                        [
                            { opacity: 0, transform: 'scale(1.04)' },
                            { opacity: 1, transform: 'scale(1)' },
                        ],
                        { duration: 500, fill: 'both', easing: DEFAULT_EASE },
                        { opacity: '1', transform: 'none' }
                    );
                }

                animateCaseIn(wrapped, false);
                scheduleTimer(() => {
                    st.busy = false;
                    document.body.classList.remove('contact-dive-busy');
                }, 520);
            }, 340);
        },
        [animateCaseIn, animateCaseOut, safeAnimate, scheduleTimer]
    );

    const handleNextCase = useCallback(() => {
        const st = stateRef.current;
        if (st.busy || st.mode !== 'case') return;
        swapTo((st.caseIdx + 1) % CONTACT_CASES.length);
    }, [swapTo]);

    const handlePrevCase = useCallback(() => {
        const st = stateRef.current;
        if (st.busy || st.mode !== 'case') return;
        if (st.caseIdx === 0) {
            toHero();
        } else {
            swapTo(st.caseIdx - 1);
        }
    }, [swapTo, toHero]);

    // Route class lifecycle + Resize listener + Initial Pose
    useLayoutEffect(() => {
        const prevTitle = document.title;
        document.title = 'Contact | Vivaswan Shetty — Portfolio & Direct Studio';
        document.documentElement.classList.add('contact-dive-html');
        document.body.classList.add('contact-dive-route');
        stateRef.current.reducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);

        placeFrame('hero');
        let alive = true;
        document.fonts?.ready?.then(() => {
            if (alive) placeFrame();
        });

        const onResize = () => {
            frameRef.current?.classList.remove('glide');
            placeFrame();
        };
        window.addEventListener('resize', onResize);

        return () => {
            alive = false;
            clearAllTimers();
            window.removeEventListener('resize', onResize);
            document.title = prevTitle;
            document.documentElement.classList.remove('contact-dive-html');
            document.body.classList.remove('contact-dive-route', 'is-case', 'contact-dive-busy', 'contact-modal-open');
        };
    }, [clearAllTimers, placeFrame]);

    // Entrance orchestration once (`document.fonts.ready` + `plate` load, 2.5s race, 4s failsafe)
    useEffect(() => {
        const st = stateRef.current;
        const runEntrance = () => {
            if (st.entranceDone) return;
            st.entranceDone = true;

            if (st.reducedMotion) {
                [wmRef.current, scriptRef.current, badgeRef.current, mWmRef.current, mScriptRef.current, mBadgeBoxRef.current, hintRef.current, ...tagRefs.current].forEach((el) => {
                    if (el) el.style.opacity = '';
                });
                if (hintRef.current) hintRef.current.style.opacity = '0.85';
                return;
            }

            requestAnimationFrame(() => {
                tagRefs.current.forEach((el, i) => {
                    safeAnimate(
                        el,
                        [
                            { opacity: 0, transform: 'translateY(-40px) rotate(-4deg)' },
                            { opacity: 1, transform: 'none' },
                        ],
                        { duration: 700, delay: 120 + i * 80, fill: 'both', easing: 'cubic-bezier(0.3, 1.5, 0.5, 1)' },
                        { opacity: '1', transform: '' }
                    );
                });

                [wmRef.current, mWmRef.current].forEach((el) => {
                    safeAnimate(
                        el,
                        [
                            { opacity: 0, transform: 'translateY(60px)', clipPath: 'inset(100% 0 0 0)' },
                            { opacity: 1, transform: 'none', clipPath: 'inset(0)' },
                        ],
                        { duration: 1100, delay: 260, fill: 'both', easing: DEFAULT_EASE },
                        { opacity: '1', transform: '', clipPath: 'none' }
                    );
                });

                [scriptRef.current, mScriptRef.current].forEach((el) => {
                    safeAnimate(
                        el,
                        [
                            { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
                            { opacity: 1, clipPath: 'inset(0)' },
                        ],
                        { duration: 900, delay: 1050, fill: 'both', easing: 'cubic-bezier(0.5, 0, 0.3, 1)' },
                        { opacity: '1', transform: '', clipPath: 'none' }
                    );
                });

                [badgeRef.current, mBadgeBoxRef.current].forEach((el) => {
                    safeAnimate(
                        el,
                        [
                            { opacity: 0, transform: 'translateY(-120%) rotate(8deg)', offset: 0 },
                            { opacity: 1, transform: 'translateY(0) rotate(-3deg)', offset: 0.6 },
                            { opacity: 1, transform: 'rotate(1.6deg)', offset: 0.8 },
                            { opacity: 1, transform: 'rotate(0deg)', offset: 1 },
                        ],
                        { duration: 1500, delay: 700, fill: 'both', easing: DEFAULT_EASE },
                        { opacity: '1', transform: '' }
                    );
                });

                safeAnimate(
                    hintRef.current,
                    [{ opacity: 0 }, { opacity: 0.85 }],
                    { duration: 600, delay: 1800, fill: 'both', easing: DEFAULT_EASE },
                    { opacity: '0.85' }
                );

                scheduleTimer(startBadgeSway, 2220);
            });
        };

        const plateLoadPromise = new Promise((resolve) => {
            const el = plateRef.current;
            if (!el || el.complete) {
                resolve();
                return;
            }
            el.addEventListener('load', resolve, { once: true });
            el.addEventListener('error', resolve, { once: true });
        });
        const fontsPromise = document.fonts?.ready || Promise.resolve();
        const capTimeout = new Promise((resolve) => setTimeout(resolve, 2500));

        Promise.race([Promise.all([plateLoadPromise, fontsPromise]), capTimeout]).then(runEntrance);
        const failsafeId = window.setTimeout(runEntrance, 4000);
        return () => clearTimeout(failsafeId);
    }, [safeAnimate, scheduleTimer, startBadgeSway]);

    // Auto-cycle Ken-Burns reel frames inside active project laptop view (Cases 02-04)
    useEffect(() => {
        if (activeMode !== 'case' || activeCaseIdx === 0) return undefined;
        if (stateRef.current.reducedMotion) return undefined;
        const id = window.setInterval(() => {
            setReelFrameTick((n) => n + 1);
        }, 3800);
        return () => clearInterval(id);
    }, [activeMode, activeCaseIdx]);

    // Capture wheel, touch, and keyboard navigation globally on /contact unless composer modal is open
    useEffect(() => {
        const isModalOpen = composerOpenRefSync;

        const onWheel = (e) => {
            if (isModalOpen) return;
            e.preventDefault();
            const now = performance.now();
            const st = stateRef.current;
            if (st.busy || now < st.wheelLockUntil) return;
            if (Math.abs(e.deltaY) < 18) return;
            st.wheelLockUntil = now + 900;

            if (e.deltaY > 0) {
                if (st.mode === 'hero') toCase();
                else handleNextCase();
            } else if (st.mode === 'case') {
                handlePrevCase();
            }
        };

        const onTouchStart = (e) => {
            if (isModalOpen || !e.touches[0]) return;
            stateRef.current.touchY = e.touches[0].clientY;
            stateRef.current.touchX = e.touches[0].clientX;
        };

        const onTouchEnd = (e) => {
            if (isModalOpen || !e.changedTouches[0]) return;
            const st = stateRef.current;
            if (st.touchY === null || st.touchX === null || st.busy) return;
            const dy = st.touchY - e.changedTouches[0].clientY;
            const dx = st.touchX - e.changedTouches[0].clientX;
            st.touchY = null;
            st.touchX = null;

            if (Math.abs(dy) >= 40 && Math.abs(dy) >= Math.abs(dx)) {
                if (dy > 0) {
                    if (st.mode === 'hero') toCase();
                    else handleNextCase();
                } else if (st.mode === 'case') {
                    handlePrevCase();
                }
            } else if (st.mode === 'case' && Math.abs(dx) >= 40) {
                if (dx > 0) handleNextCase();
                else handlePrevCase();
            }
        };

        const onKeyDown = (e) => {
            if (isModalOpen) return;
            const tag = document.activeElement?.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA') return;
            const st = stateRef.current;
            if (st.busy) return;

            if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
                e.preventDefault();
                if (st.mode === 'hero') toCase();
                else handleNextCase();
            } else if (e.key === 'ArrowRight' && st.mode === 'case') {
                e.preventDefault();
                handleNextCase();
            } else if ((e.key === 'ArrowUp' || e.key === 'PageUp') && st.mode === 'case') {
                e.preventDefault();
                handlePrevCase();
            } else if (e.key === 'ArrowLeft' && st.mode === 'case') {
                e.preventDefault();
                handlePrevCase();
            } else if (e.key === 'Escape' && st.mode === 'case') {
                e.preventDefault();
                toHero();
            }
        };

        window.addEventListener('wheel', onWheel, { passive: false });
        window.addEventListener('touchstart', onTouchStart, { passive: true });
        window.addEventListener('touchend', onTouchEnd, { passive: true });
        window.addEventListener('keydown', onKeyDown);

        return () => {
            window.removeEventListener('wheel', onWheel);
            window.removeEventListener('touchstart', onTouchStart);
            window.removeEventListener('touchend', onTouchEnd);
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [composerOpenRefSync, handleNextCase, handlePrevCase, toCase, toHero]);

    useEffect(() => () => clearTimeout(copyTimerRef.current), []);

    useEffect(() => {
        const id = window.setInterval(() => {
            if (!document.hidden) {
                setBlrClock(formatBengaluruClock());
            }
        }, 30000);
        return () => clearInterval(id);
    }, []);

    const closeComposer = useCallback(() => {
        setComposerOpen(false);
        setComposerOpenRefSync(false);
        requestAnimationFrame(() => triggerBtnRef.current?.focus());
    }, []);

    const openComposer = useCallback((e, topicOverride) => {
        e?.preventDefault?.();
        if (topicOverride) {
            setFormData((prev) => ({
                ...prev,
                subject: prev.subject.trim() ? prev.subject : `${topicOverride} — Project Inquiry`,
            }));
        }
        setComposerOpen(true);
        setComposerOpenRefSync(true);
    }, []);

    useEffect(() => {
        if (!composerOpen) return undefined;
        document.body.classList.add('contact-modal-open');
        const unlock = lockViewportScroll();
        const focusTimer = setTimeout(() => {
            nameInputRef.current?.focus();
        }, 40);
        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                closeComposer();
                return;
            }
            if (e.key === 'Tab' && modalRef.current) {
                const focusables = Array.from(
                    modalRef.current.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
                );
                if (focusables.length === 0) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey) {
                    if (document.activeElement === first || !modalRef.current.contains(document.activeElement)) {
                        e.preventDefault();
                        last.focus();
                    }
                } else if (document.activeElement === last || !modalRef.current.contains(document.activeElement)) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => {
            clearTimeout(focusTimer);
            window.removeEventListener('keydown', onKeyDown);
            document.body.classList.remove('contact-modal-open');
            unlock();
        };
    }, [composerOpen, closeComposer]);

    useEffect(() => {
        if (composerOpen && status === 'success') {
            modalCloseBtnRef.current?.focus();
        }
    }, [composerOpen, status]);

    const handleCopyEmail = async (e) => {
        e?.preventDefault?.();
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            clearTimeout(copyTimerRef.current);
            copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
        } catch {
            // clipboard fallback unavailable
        }
    };

    const validate = () => {
        const errs = {};
        if (!formData.name.trim()) errs.name = 'Name is required.';
        if (!formData.email.trim()) {
            errs.email = 'Email address is required.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
            errs.email = 'Please enter a valid email address.';
        }
        if (!formData.message.trim()) {
            errs.message = 'Message is required.';
        } else if (formData.message.trim().length < 10) {
            errs.message = 'Message must be at least 10 characters.';
        }
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setStatus('submitting');
        setErrorMessage('');

        try {
            const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
            if (!accessKey || accessKey === 'your_key_here' || accessKey === 'YOUR_ACCESS_KEY_HERE') {
                setStatus('error');
                setErrorMessage('Web3Forms Access Key is missing or unconfigured in .env.local.');
                return;
            }

            const formPayload = new FormData();
            formPayload.append('access_key', accessKey);
            formPayload.append('name', formData.name.trim());
            formPayload.append('email', formData.email.trim());
            formPayload.append('subject', formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`);
            formPayload.append('message', formData.message.trim());
            formPayload.append('from_name', 'Vivaswan Shetty Portfolio');

            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formPayload,
            });
            const data = await response.json();

            if (data.success) {
                setStatus('success');
                setFormData({ name: '', email: '', subject: '', message: '' });
                setErrors({});
            } else {
                setStatus('error');
                setErrorMessage(data.message || 'Submission failed. Please verify your Web3Forms key and connection.');
            }
        } catch {
            setStatus('error');
            setErrorMessage('Network error while sending message. Please try again or email directly.');
        }
    };

    const handleReset = () => {
        setStatus('idle');
        setErrorMessage('');
        setErrors({});
    };

    const currentCase = CONTACT_CASES[activeCaseIdx] || CONTACT_CASES[0];

    return (
        <div ref={stageRef} className="contact-dive-stage">
            {/* Scaled 1440x810 Photographic Stage */}
            <div ref={frameRef} className="contact-frame d-fade">
                <img
                    ref={plateRef}
                    src={vivaswanPlateImg}
                    alt="Vivaswan Shetty in burgundy studio holding brick phone and silver laptop"
                    className="contact-frame-plate contact-masked"
                    decoding="async"
                />

                {/* Giant Hero Wordmark Behind Subject */}
                <svg
                    ref={wmRef}
                    className="contact-wm contact-frame-wm"
                    viewBox="0 0 1440 224"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <defs>
                        <linearGradient id="ct-wm-grad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
                            <stop offset="0.5" stopColor="#f8ece4" stopOpacity="0.9" />
                            <stop offset="1" stopColor="#ead3c1" stopOpacity="0.28" />
                        </linearGradient>
                    </defs>
                    <text
                        x="14"
                        y="186"
                        textLength="1412"
                        lengthAdjust="spacingAndGlyphs"
                        fill="url(#ct-wm-grad)"
                    >
                        VIVASWAN
                    </text>
                </svg>

                {/* Crisp Pixel-Aligned Subject Cutout Over Wordmark */}
                <img
                    ref={cutRef}
                    src={vivaswanCutoutImg}
                    alt=""
                    className="contact-frame-cut"
                    aria-hidden="true"
                    decoding="async"
                />

                {/* Hanging Lanyard Badge */}
                <div ref={badgeRef} className="contact-badge" aria-hidden="true">
                    <LanyardBadgeContent onHoverSwing={handleBadgeHover} />
                </div>

                {/* Handwritten Script Over Wordmark */}
                <div ref={scriptRef} className="contact-script" aria-hidden="true">
                    get-in-touch
                </div>

                {/* Centered Case Silver Laptop Plate */}
                <img
                    ref={casePlateRef}
                    src={CONTACT_DIVE_ASSETS.casePlate}
                    alt="Silver laptop displaying interactive portfolio channels and work"
                    className="contact-frame-caseplate contact-masked"
                    decoding="async"
                />

                {/* Laptop Screen Viewport (894.4 x 604.7) */}
                <div ref={screenRef} className="contact-screen">
                    <div ref={flashRef} className="contact-screen-flash" aria-hidden="true" />

                    {/* Click empty reel frame to advance next on showcase slides (02-04) */}
                    <button
                        type="button"
                        aria-label="Advance to next showcase"
                        className={`contact-screen-hit${activeMode === 'case' && activeCaseIdx > 0 ? ' active' : ''}`}
                        onClick={handleNextCase}
                    />

                    {CONTACT_CASES.map((item, idx) => {
                        if (item.kind === 'interactive') {
                            return (
                                <div
                                    key={item.id}
                                    ref={(el) => {
                                        layerRefs.current[idx] = el;
                                    }}
                                    className={`contact-screen-layer${activeCaseIdx === idx ? ' interactive' : ''}`}
                                >
                                    <div className="contact-terminal-box">
                                        <div className="contact-term-topbar">
                                            <div className="contact-term-brand">
                                                <span className="contact-term-dots" aria-hidden="true">
                                                    <i />
                                                    <i />
                                                    <i />
                                                </span>
                                                <span className="contact-term-path">vivaswan.studio — direct.os</span>
                                            </div>
                                            <div className="contact-term-meta">
                                                <span className="contact-term-clock">BLR · {blrClock}</span>
                                                <div className="contact-terminal-status">
                                                    <span className="contact-terminal-dot" />
                                                    <span>AVAILABLE · 2026</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="contact-term-grid">
                                            <div>
                                                <h3 className="contact-terminal-headline">
                                                    Let&apos;s Architect
                                                    <br />
                                                    What Comes Next<em>.</em>
                                                </h3>
                                                <p className="contact-terminal-sub">
                                                    Production web platforms, offline-first mobile engines, and interactive AI &amp; WebGL systems from Bengaluru.
                                                </p>

                                                <div className="contact-term-topics" role="group" aria-label="Select inquiry track">
                                                    {FOCUS_TOPICS.map((topic) => (
                                                        <button
                                                            key={topic}
                                                            type="button"
                                                            className={`contact-term-topic${selectedTopic === topic ? ' active' : ''}`}
                                                            onClick={() => setSelectedTopic(topic)}
                                                        >
                                                            {topic}
                                                        </button>
                                                    ))}
                                                </div>

                                                <div className="contact-terminal-ctas">
                                                    <button
                                                        type="button"
                                                        className="contact-terminal-primary"
                                                        onClick={(e) => openComposer(e, selectedTopic)}
                                                    >
                                                        <span>Send Message</span>
                                                        <ArrowUpRight size={16} />
                                                    </button>
                                                    <LiquidGlass
                                                        as="button"
                                                        type="button"
                                                        className="contact-terminal-secondary lg-glass-btn"
                                                        radius={999}
                                                        bevelDepth={9}
                                                        scale={22}
                                                        aberration={4}
                                                        frost={0.26}
                                                        tint={0.24}
                                                        tintRgb="8 10 16"
                                                        onClick={handleCopyEmail}
                                                    >
                                                        {copied ? <Check size={14} /> : <Copy size={14} />}
                                                        <span>{copied ? 'Copied Email!' : email}</span>
                                                    </LiquidGlass>
                                                </div>
                                            </div>

                                            <div className="contact-term-bento">
                                                <span className="contact-term-bento-k">STUDIO TELEMETRY</span>
                                                <div className="contact-term-bento-row">
                                                    <span>SHIPPED SYSTEMS</span>
                                                    <b>7+ Production Builds</b>
                                                </div>
                                                <div className="contact-term-bento-row">
                                                    <span>RESPONSE SLA</span>
                                                    <b>&lt; 24 Hours Direct</b>
                                                </div>
                                                <div className="contact-term-bento-row">
                                                    <span>DEGREE TRACK</span>
                                                    <b>B.E. CSE &apos;28 · BMSCE</b>
                                                </div>
                                                <div className="contact-term-bento-row">
                                                    <span>CORE STACK</span>
                                                    <b>React 19 · Three.js · RN</b>
                                                </div>
                                                <div className="contact-term-bento-projects">
                                                    <span>FEATURED BUILDS</span>
                                                    <div className="contact-term-bento-links">
                                                        {CONTACT_CASES.filter((c) => c.kind === 'reel').map((proj, pIdx) => (
                                                            <LiquidGlass
                                                                as="button"
                                                                key={proj.id}
                                                                type="button"
                                                                className="contact-term-project-chip lg-glass-btn"
                                                                radius={999}
                                                                bevelDepth={8}
                                                                scale={18}
                                                                aberration={3}
                                                                frost={0.24}
                                                                tint={0.22}
                                                                tintRgb="8 10 16"
                                                                onClick={() => swapTo(pIdx + 1)}
                                                            >
                                                                {proj.ticketTitle === 'SPOTTER' ? 'Spotter Routing' : proj.projectName}
                                                            </LiquidGlass>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <nav className="contact-terminal-channels" aria-label="Direct contact channels">
                                            <a href={github} target="_blank" rel="noreferrer" className="contact-terminal-channel">
                                                <GitHubGlyph />
                                                <div>
                                                    <strong>GitHub</strong>
                                                    <small>@vivaswanshetty</small>
                                                </div>
                                            </a>
                                            <a href={linkedin} target="_blank" rel="noreferrer" className="contact-terminal-channel">
                                                <LinkedInGlyph />
                                                <div>
                                                    <strong>LinkedIn</strong>
                                                    <small>/in/vivaswanshetty</small>
                                                </div>
                                            </a>
                                            <a href={x || 'https://x.com/vivaswanshetty'} target="_blank" rel="noreferrer" className="contact-terminal-channel">
                                                <XGlyph />
                                                <div>
                                                    <strong>X / Twitter</strong>
                                                    <small>@vivaswanshetty</small>
                                                </div>
                                            </a>
                                            <a href={`mailto:${email}`} className="contact-terminal-channel">
                                                <MailGlyph />
                                                <div>
                                                    <strong>Direct Mail</strong>
                                                    <small>vivaswanprofessional</small>
                                                </div>
                                            </a>
                                        </nav>
                                    </div>
                                </div>
                            );
                        }

                        const shots = reelMedia[item.id] || [];
                        const activeShotIdx = shots.length > 0 ? reelFrameTick % shots.length : 0;
                        const activeShot = shots[activeShotIdx];
                        const isReelActive = activeMode === 'case' && activeCaseIdx === idx;

                        return (
                            <div
                                key={item.id}
                                ref={(el) => {
                                    layerRefs.current[idx] = el;
                                }}
                                className={`contact-screen-layer${isReelActive ? ' is-reel-active' : ''}`}
                            >
                                <div className="contact-reel-stage">
                                    <div className="contact-reel-frame">
                                        {shots.map((shot, sIdx) => (
                                            <img
                                                key={shot.title}
                                                src={shot.src}
                                                alt={`${item.projectName} — ${shot.title}`}
                                                className={`contact-reel-img${sIdx === activeShotIdx ? ' is-active' : ''}`}
                                                decoding="async"
                                            />
                                        ))}
                                        <div className="contact-reel-hud">
                                            <div className="contact-reel-meta">
                                                <div className="contact-reel-title-row">
                                                    <strong className="contact-reel-project">{item.projectName}</strong>
                                                    {activeShot?.title && (
                                                        <span className="contact-reel-shot">{activeShot.title}</span>
                                                    )}
                                                </div>
                                                <span className="contact-reel-tech">{item.badgeText}</span>
                                            </div>
                                            <Link to={item.routeLabel} className="contact-reel-link">
                                                <span>Open Case Study</span>
                                                <ArrowUpRight size={13} />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Viewport-Pinned Interactive Chrome (.contact-ui) */}
            <div className="contact-ui">
                {/* Mobile Only Fixed Hero Overlay */}
                <div className="contact-m-only" aria-hidden="true">
                    <div ref={mBadgeBoxRef} className="contact-m-badge">
                        <div ref={mBadgeInnerRef} className="contact-badge">
                            <LanyardBadgeContent hitInteractive={false} />
                        </div>
                    </div>
                    <svg ref={mWmRef} className="contact-m-wm" viewBox="0 0 1440 240">
                        <defs>
                            <linearGradient id="ct-m-wm-grad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
                                <stop offset="0.5" stopColor="#f8ece4" stopOpacity="0.9" />
                                <stop offset="1" stopColor="#ead3c1" stopOpacity="0.3" />
                            </linearGradient>
                        </defs>
                        <text
                            x="10"
                            y="210"
                            textLength="1420"
                            lengthAdjust="spacingAndGlyphs"
                            fill="url(#ct-m-wm-grad)"
                        >
                            VIVASWAN
                        </text>
                    </svg>
                    <div ref={mScriptRef} className="contact-m-script">
                        get-in-touch
                    </div>
                </div>

                {/* Corner Nav Tags (adapted safely around global Navbar) */}
                <div ref={leftTagGroupRef} className="contact-tag-group contact-tag-group-left">
                    <LiquidGlass
                        as="button"
                        onNode={(el) => {
                            tagRefs.current[0] = el;
                        }}
                        type="button"
                        className="contact-tag lg-glass-btn"
                        radius={999}
                        bevelDepth={10}
                        scale={24}
                        aberration={4}
                        frost={0.28}
                        tint={0.3}
                        tintRgb="8 10 16"
                        onClick={() => {
                            if (activeMode === 'case') toHero();
                            else navigate('/');
                        }}
                    >
                        my studio
                    </LiquidGlass>
                    <LiquidGlass
                        as="button"
                        onNode={(el) => {
                            tagRefs.current[1] = el;
                        }}
                        type="button"
                        className="contact-tag lg-glass-btn"
                        radius={999}
                        bevelDepth={10}
                        scale={24}
                        aberration={4}
                        frost={0.28}
                        tint={0.3}
                        tintRgb="8 10 16"
                        onClick={() => {
                            if (activeMode === 'hero') toCase(1);
                            else handleNextCase();
                        }}
                    >
                        portfolio
                    </LiquidGlass>
                </div>

                <div ref={rightTagGroupRef} className="contact-tag-group contact-tag-group-right">
                    <LiquidGlass
                        as="a"
                        onNode={(el) => {
                            tagRefs.current[2] = el;
                        }}
                        href="#contacts"
                        className="contact-tag lg-glass-btn"
                        radius={999}
                        bevelDepth={10}
                        scale={24}
                        aberration={4}
                        frost={0.28}
                        tint={0.3}
                        tintRgb="8 10 16"
                        onClick={(e) => {
                            e.preventDefault();
                            if (activeMode === 'hero') toCase(0);
                            else if (activeCaseIdx !== 0) swapTo(0);
                            else handleCopyEmail(e);
                        }}
                    >
                        {copied ? 'email copied' : 'contacts'}
                    </LiquidGlass>
                    <a
                        ref={(el) => {
                            tagRefs.current[3] = el;
                            triggerBtnRef.current = el;
                        }}
                        href="#discuss"
                        className="contact-tag contact-tag-cta"
                        onClick={openComposer}
                    >
                        discuss a project
                    </a>
                </div>

                {/* Centre Case Logo (eases back to Hero) */}
                <button
                    type="button"
                    className="contact-centre-logo"
                    onClick={toHero}
                    aria-label="Return to contact studio hero"
                >
                    VIVASWAN
                </button>

                {/* Scroll Drip Hint */}
                <div ref={hintRef} className="contact-hint" aria-hidden="true">
                    <span className="contact-hint-line" />
                    <span>scroll into the work</span>
                </div>

                {/* Punched Paper Ticket Card (Top Right in Case Mode) */}
                <article ref={ticketRef} className="contact-ticket" aria-live="polite">
                    <span className="contact-ticket-hole h-tl" aria-hidden="true" />
                    <span className="contact-ticket-hole h-tr" aria-hidden="true" />
                    <span className="contact-ticket-hole h-bl" aria-hidden="true" />
                    <span className="contact-ticket-hole h-br" aria-hidden="true" />
                    <h2>{currentCase.ticketTitle}</h2>
                    <div className="contact-ticket-rows">
                        {currentCase.rows.map((row) => (
                            <div key={row} className="contact-ticket-row">
                                {row}
                            </div>
                        ))}
                    </div>
                </article>

                {/* Case Description Block */}
                <aside className="contact-desc" aria-live="polite">
                    <div ref={descKRef} className="contact-desc-k">
                        {currentCase.keyLine}
                    </div>
                    <p ref={descPRef}>{currentCase.description}</p>
                    <div ref={descNumRef} className="contact-desc-num">
                        {currentCase.num}
                    </div>
                </aside>

                {/* Prev / Next Case Buttons */}
                <button
                    type="button"
                    className={`contact-nav-case prev${activeCaseIdx === 0 ? ' dim' : ''}`}
                    onClick={handlePrevCase}
                    aria-label={activeCaseIdx === 0 ? 'Return to studio hero' : 'Previous case'}
                >
                    <LiquidGlass
                        as="span"
                        className="contact-nav-circle"
                        radius={999}
                        bevelDepth={9}
                        scale={20}
                        aberration={4}
                        frost={0.26}
                        tint={0.18}
                        tintRgb="255 255 255"
                        aria-hidden="true"
                    >
                        <svg viewBox="0 0 24 24">
                            <path d="M19 12H5M11 6l-6 6 6 6" />
                        </svg>
                    </LiquidGlass>
                    <span className="contact-nav-label">
                        previous <br />
                        case
                    </span>
                </button>

                <button
                    type="button"
                    className="contact-nav-case next"
                    onClick={handleNextCase}
                    aria-label="Next case"
                >
                    <span className="contact-nav-circle" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </span>
                    <span className="contact-nav-label">
                        next <br />
                        case
                    </span>
                </button>
            </div>

            {/* Minimal Obsidian Message Composer Overlay */}
            {composerOpen &&
                typeof document !== 'undefined' &&
                createPortal(
                    <div
                        ref={modalRef}
                        className="contact-modal-backdrop"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="contact-composer-title"
                    >
                        <div className="contact-modal-scrim" onClick={closeComposer} />

                        <div className="contact-modal-panel">
                            <div className="contact-modal-head">
                                <div>
                                    <span className="contact-modal-kicker">Direct Transmission · Bengaluru</span>
                                    <h2 id="contact-composer-title" className="contact-modal-title">
                                        Send a <span>Message</span>
                                    </h2>
                                </div>
                                <button
                                    ref={modalCloseBtnRef}
                                    type="button"
                                    className="contact-modal-close"
                                    aria-label="Close message composer"
                                    onClick={closeComposer}
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {status === 'success' ? (
                                <div className="contact-modal-success">
                                    <div className="contact-modal-success-icon">
                                        <CheckCircle2 size={28} color="#ef4444" />
                                    </div>
                                    <h3>Message Dispatched</h3>
                                    <p>
                                        Your note has been routed directly to Vivaswan&apos;s inbox. Expect a reply within 24 hours.
                                    </p>
                                    <div className="contact-modal-success-actions">
                                        <button type="button" className="contact-pill-inline" onClick={handleReset}>
                                            <RefreshCw size={14} />
                                            <span>Send Another</span>
                                        </button>
                                        <LiquidGlass
                                            as="button"
                                            type="button"
                                            className="contact-ghost-inline lg-glass-btn"
                                            radius={999}
                                            bevelDepth={8}
                                            scale={18}
                                            aberration={3}
                                            frost={0.24}
                                            tint={0.24}
                                            tintRgb="8 10 16"
                                            onClick={closeComposer}
                                        >
                                            Done
                                        </LiquidGlass>
                                    </div>
                                </div>
                            ) : (
                                <form className="contact-modal-form" onSubmit={handleSubmit} noValidate>
                                    {status === 'error' && (
                                        <div className="contact-modal-alert" role="alert">
                                            <AlertCircle size={16} style={{ flexShrink: 0 }} />
                                            <span>{errorMessage}</span>
                                        </div>
                                    )}

                                    <div className="contact-modal-row">
                                        <label className="contact-field">
                                            <span>Name *</span>
                                            <input
                                                ref={nameInputRef}
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Alex Morgan"
                                                disabled={status === 'submitting'}
                                                className={errors.name ? 'error' : ''}
                                            />
                                            {errors.name && <small>{errors.name}</small>}
                                        </label>

                                        <label className="contact-field">
                                            <span>Email *</span>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="alex@company.com"
                                                disabled={status === 'submitting'}
                                                className={errors.email ? 'error' : ''}
                                            />
                                            {errors.email && <small>{errors.email}</small>}
                                        </label>
                                    </div>

                                    <label className="contact-field">
                                        <span>Subject (Optional)</span>
                                        <input
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            placeholder="Technical leadership, product build, or collaboration"
                                            disabled={status === 'submitting'}
                                        />
                                    </label>

                                    <label className="contact-field">
                                        <span>Message *</span>
                                        <textarea
                                            name="message"
                                            rows={4}
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Outline your vision, technical requirements, or collaboration scope..."
                                            disabled={status === 'submitting'}
                                            className={errors.message ? 'error' : ''}
                                        />
                                        {errors.message && <small>{errors.message}</small>}
                                    </label>

                                    <div className="contact-modal-foot">
                                        <div className="contact-modal-direct">
                                            <LiquidGlass
                                                as="button"
                                                type="button"
                                                className="contact-copy-btn lg-glass-btn"
                                                radius={999}
                                                bevelDepth={8}
                                                scale={18}
                                                aberration={3}
                                                frost={0.24}
                                                tint={0.24}
                                                tintRgb="8 10 16"
                                                onClick={handleCopyEmail}
                                            >
                                                {copied ? <Check size={13} /> : <Copy size={13} />}
                                                <span>{copied ? 'Copied email' : email}</span>
                                            </LiquidGlass>
                                            <a
                                                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="contact-gmail-link"
                                            >
                                                <span>Open Gmail</span>
                                                <ArrowUpRight size={13} />
                                            </a>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={status === 'submitting'}
                                            className="contact-pill-inline"
                                        >
                                            {status === 'submitting' ? (
                                                <>
                                                    <Loader2 size={15} className="contact-spin" />
                                                    <span>Sending...</span>
                                                </>
                                            ) : (
                                                <span>Send Message</span>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>,
                    document.body
                )}
        </div>
    );
};

export default Contact;
