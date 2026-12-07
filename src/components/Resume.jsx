import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    ArrowDown,
    Award,
    Briefcase,
    Calendar,
    ChevronDown,
    ChevronRight,
    Cpu,
    ExternalLink,
    Globe,
    GraduationCap,
    Layers,
    MapPin,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { LiquidGlass } from './ui/LiquidGlass';
import medfindImg from '../assets/medfind.webp';
import rvToursImg from '../assets/rv-tours.webp';
import conqueroneImg from '../assets/conquerone.webp';
import spotterRoutingImg from '../assets/spotter-routing.webp';
import {
    RESUME_SKYLINE_ASSETS,
    VIDEO_CROP_H,
    VIDEO_CROP_Y,
    chromaKeyRgbaPixel,
    clamp,
    computeStageLayout,
    evaluateIntroTimeline,
    evaluateScrollTimeline,
    lerp,
} from '../utils/resumeSkyline';
import vivaswanPortraitImg from '../assets/vivaswan_portrait.webp';

const RESUME_ROLE_CARDS = [
    {
        slug: 'spotter-routing',
        title: 'Spotter Routing',
        subtitle: 'Full-Stack Architect',
        year: '2026',
        img: spotterRoutingImg,
        specs: ['Django 5', 'MapLibre', '44 Tests'],
    },
    {
        slug: 'medfind',
        title: 'MedFind',
        subtitle: 'Lead Mobile Architect',
        year: '2026',
        img: medfindImg,
        specs: ['RN 0.88', '87 Ctry', 'OSM GPS'],
    },
    {
        slug: 'rv-tours-and-travels',
        title: 'RV Tours & Travels',
        subtitle: 'Full-Stack Architect',
        year: '2026',
        img: rvToursImg,
        specs: ['Next 16', '100 SEO', 'Vercel'],
    },
    {
        slug: 'conquerone',
        title: 'CONQUER ONE',
        subtitle: 'Creator & Lead Dev',
        year: '2026',
        img: conqueroneImg,
        specs: ['Expo 54', 'Gemini', 'Health'],
    },
];

// Inline SVG mask polygon matching the exact cylindrical supertall silhouette on the 2048x1360 hero plate.
// Uses radialGradient instead of <feGaussianBlur> so scaling up to 6.89x never stalls Skia/Metal GPU filter caches.
const TOWER_MASK_SVG = `url("data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2048 1360" preserveAspectRatio="none"><defs><radialGradient id="crownGrad" cx="50%" cy="50%" r="50%"><stop offset="45%" stop-color="white" stop-opacity="1"/><stop offset="100%" stop-color="white" stop-opacity="0"/></radialGradient></defs><polygon fill="white" points="978,1222 986,1150 990,700 994,420 990,340 994,316 1054,316 1058,340 1062,420 1065,1000 1068,1200 1074,1222"/><ellipse cx="1024" cy="322" rx="76" ry="48" fill="url(#crownGrad)"/></svg>`
)}")`;

const MeasureHeadlineMetrics = (() => {
    let cachedCtx = null;
    return (fontFamily, text) => {
        if (typeof document === 'undefined') return null;
        if (!cachedCtx) {
            const c = document.createElement('canvas');
            cachedCtx = c.getContext('2d');
        }
        const ctx = cachedCtx;
        if (!ctx) return null;
        ctx.font = fontFamily;
        const m = ctx.measureText(text);
        return {
            width: Math.max(1, (m.actualBoundingBoxLeft || 0) + (m.actualBoundingBoxRight || m.width)),
            leftOffset: m.actualBoundingBoxLeft || 0,
            capAscent: m.actualBoundingBoxAscent || 72,
            ascent: m.fontBoundingBoxAscent || 88,
            descent: m.fontBoundingBoxDescent || 22,
        };
    };
})();

const GUIDE_PHASES = [
    {
        id: 1,
        label: 'SKYLINE VIEW · SCROLL DOWN TO ENTER STUDIO',
    },
    {
        id: 2,
        label: 'PULLING BACK · KEEP SCROLLING FOR FEATURED ROLES',
    },
    {
        id: 3,
        label: 'CLICK ANY CARD FOR CASE STUDY · SCROLL DOWN FOR FULL CV',
    },
];

const Resume = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { experience, education, achievements, certifications } = portfolioData.resume;

    const storyRef = useRef(null);
    const stageRef = useRef(null);
    const viewRef = useRef(null);
    const headRef = useRef(null);
    const wordRef = useRef(null);
    const towerRef = useRef(null);
    const towerImgRef = useRef(null);
    const scriptRef = useRef(null);
    const shadeRef = useRef(null);
    const roomLayerRef = useRef(null);
    const roomCanvasRef = useRef(null);
    const heroImgRef = useRef(null);
    const heroVidRef = useRef(null);
    const skyRef = useRef(null);
    const buildRef = useRef(null);
    const paraRef = useRef(null);
    const guideBarRef = useRef(null);
    const cardRefs = useRef([]);
    const dossierRef = useRef(null);

    const [videoPlaying, setVideoPlaying] = useState(false);
    const [guidePhase, setGuidePhase] = useState(1);
    const [reducedMotion, setReducedMotion] = useState(() =>
        typeof window !== 'undefined'
            ? Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)
            : false
    );

    const engineRef = useRef({
        layout: typeof window !== 'undefined' ? computeStageLayout(window.innerWidth, window.innerHeight) : null,
        introStartMs: null,
        roomKeyed: false,
        pCur: 0,
        lastPhase: 1,
        layoutVer: 0,
        drawnLayoutVer: -1,
        lastDrawnP: -1,
        lastDrawnRoomKeyed: false,
        lastRoomVisible: null,
        offscreenSettled: false,
        opaqueCovered: false,
        wakeFrame: null,
    });

    // Apply pure-indigo portal root class before first paint
    useLayoutEffect(() => {
        const prevTitle = document.title;
        document.title = 'Resume | Vivaswan Shetty — Engineering Trajectory';
        document.documentElement.classList.add('resume-skyline-html');
        document.body.classList.add('resume-skyline-route');
        return () => {
            document.title = prevTitle;
            document.documentElement.classList.remove('resume-skyline-html');
            document.body.classList.remove('resume-skyline-route', 'resume-stage-opaque');
            document.documentElement.style.removeProperty('--rs-s');
            document.documentElement.style.removeProperty('--rs-travel');
            document.documentElement.style.removeProperty('--rs-cs');
            document.documentElement.style.removeProperty('--rs-ph');
            document.documentElement.style.removeProperty('--rs-nav-b');
        };
    }, []);

    // Measure & synchronize canvas-accurate ink box placement ("RESUME" & "Engineering") + responsive cover layout
    useLayoutEffect(() => {
        const recalc = () => {
            const stageEl = stageRef.current;
            const W = window.innerWidth;
            const H = stageEl?.clientHeight || window.innerHeight;
            const navEl = document.querySelector('.navbar-main');
            const navRect = navEl?.getBoundingClientRect();
            const navBottom = navRect && navRect.height > 0 ? Math.max(navRect.bottom, 64) : 76;

            const layout = computeStageLayout(W, H, navBottom);
            engineRef.current.layout = layout;
            engineRef.current.layoutVer += 1;

            document.documentElement.style.setProperty('--rs-s', `${layout.s}`);
            document.documentElement.style.setProperty('--rs-travel', `${layout.travel}px`);
            document.documentElement.style.setProperty('--rs-cs', `${layout.cs}`);
            document.documentElement.style.setProperty('--rs-ph', `${layout.phRatio}`);
            document.documentElement.style.setProperty('--rs-nav-b', `${navBottom}px`);

            // Plate cover placement (heroImg, heroVid rows 208..1360, .sky 1.6*ph, towerImg)
            const { sc, pw, ph, ox, oy, s, phone } = layout;
            if (heroImgRef.current) {
                Object.assign(heroImgRef.current.style, {
                    left: `${ox}px`,
                    top: `${oy}px`,
                    width: `${pw}px`,
                    height: `${ph}px`,
                });
            }
            if (towerImgRef.current) {
                Object.assign(towerImgRef.current.style, {
                    left: `${ox}px`,
                    top: `${oy}px`,
                    width: `${pw}px`,
                    height: `${ph}px`,
                });
            }
            if (heroVidRef.current) {
                Object.assign(heroVidRef.current.style, {
                    left: `${ox}px`,
                    top: `${oy + VIDEO_CROP_Y * sc}px`,
                    width: `${pw}px`,
                    height: `${VIDEO_CROP_H * sc}px`,
                });
            }
            if (skyRef.current) {
                Object.assign(skyRef.current.style, {
                    left: `${ox}px`,
                    top: `${oy - 0.6 * ph}px`,
                    width: `${pw}px`,
                    height: `${1.6 * ph}px`,
                });
            }
            if (roomLayerRef.current) {
                Object.assign(roomLayerRef.current.style, {
                    width: `${pw}px`,
                    height: `${ph}px`,
                });
            }

            // Build & Paragraph placement
            if (buildRef.current) {
                Object.assign(
                    buildRef.current.style,
                    phone
                        ? { left: `${20 * s}px`, top: `${navBottom + 18 * s}px` }
                        : { left: `${(W * 93) / 1418}px`, top: `${Math.max((H * 169) / 1012, navBottom + 24 * s)}px` }
                );
            }
            const buildBottom = phone
                ? navBottom + 18 * s + (buildRef.current?.offsetHeight || 86 * s)
                : (H * 169) / 1012 + (buildRef.current?.offsetHeight || 86 * s);

            if (paraRef.current) {
                if (phone) {
                    paraRef.current.classList.add('is-wrap');
                    Object.assign(paraRef.current.style, {
                        left: `${20 * s}px`,
                        right: `${20 * s}px`,
                        top: 'auto',
                        bottom: `${Math.max(82, 0.11 * H)}px`,
                        width: 'auto',
                    });
                } else if (H < 620) {
                    paraRef.current.classList.add('is-wrap');
                    Object.assign(paraRef.current.style, {
                        left: 'auto',
                        right: `${(W * 68) / 1418}px`,
                        top: `${Math.max((H * 182) / 1012, navBottom + 24 * s)}px`,
                        bottom: 'auto',
                        width: `${0.4 * W}px`,
                    });
                } else {
                    paraRef.current.classList.remove('is-wrap');
                    Object.assign(paraRef.current.style, {
                        left: 'auto',
                        right: `${(W * 68) / 1418}px`,
                        top: `${Math.max((H * 182) / 1012, navBottom + 24 * s)}px`,
                        bottom: 'auto',
                        width: 'auto',
                    });
                }
            }

            // Canvas-measured Headline "RESUME" + Overlapping Script "Engineering"
            const scriptM = MeasureHeadlineMetrics('400 100px "Pinyon Script", cursive', 'Engineering');
            const wordM = MeasureHeadlineMetrics('330 100px "Outfit", sans-serif', 'RESUME');

            let wordW;
            let capH;
            let inkLeft;
            let capTop;

            const scriptTargetW = phone ? Math.min(W * 0.52, 260 * s) : Math.min((W * 406) / 1440, ((W * 1303) / 1440) * (406 / 1303));
            const scriptInkLeft = phone ? 20 * s : (W * 73) / 1440;
            const scriptFontSize = scriptM ? (100 * scriptTargetW) / scriptM.width : 60 * s;
            const scriptScale = scriptFontSize / 100;
            const scriptInkH = scriptM ? (scriptM.capAscent + scriptM.descent) * scriptScale : 80 * s;

            if (phone) {
                wordW = W - 40 * s;
                capH = (wordW * 150) / 1303;
                inkLeft = 20 * s;
                const scriptInkTop = buildBottom + 20 * s;
                capTop = scriptInkTop + scriptInkH * 1.04;
            } else {
                wordW = (W * 1303) / 1440;
                capH = Math.min(((150 * H) / 900) * 1.22, (wordW * 150) / 1303);
                wordW = Math.min(wordW, (capH * 1303) / 150 * 1.25);
                inkLeft = (W * 70) / 1440;
                capTop = (H * 446) / 900;
            }

            if (wordRef.current && wordM) {
                const fontSize = (100 * capH) / wordM.capAscent;
                const inkW = wordM.width * (fontSize / 100);
                const scaleX = wordW / inkW;
                const ascentScaled = wordM.ascent * (fontSize / 100);
                const descentScaled = wordM.descent * (fontSize / 100);
                const halfLead = (fontSize - (ascentScaled + descentScaled)) / 2;

                Object.assign(wordRef.current.style, {
                    fontSize: `${fontSize}px`,
                    left: `${inkLeft + wordM.leftOffset * scaleX}px`,
                    top: `${capTop - (halfLead + (ascentScaled - wordM.capAscent * (fontSize / 100)))}px`,
                    transform: `scaleX(${scaleX})`,
                });
            }

            if (scriptRef.current && scriptM) {
                const scriptAscent = scriptM.capAscent * scriptScale;
                const scriptTop = phone
                    ? buildBottom + 20 * s - scriptAscent * 0.15
                    : capTop - scriptInkH * 0.836;

                Object.assign(scriptRef.current.style, {
                    fontSize: `${scriptFontSize}px`,
                    left: `${scriptInkLeft + scriptM.leftOffset * scriptScale}px`,
                    top: `${scriptTop}px`,
                });
            }

            // Initialize card base width/compact class cleanly
            layout.cardPositions.forEach((pos, idx) => {
                const el = cardRefs.current[idx];
                if (!el) return;
                el.style.width = `${pos.width}px`;
                el.style.top = `${pos.y}px`;
                el.classList.toggle('is-compact', (layout.cs < 0.85 && !phone) || pos.width < 228);
            });
        };

        const runRecalc = () => {
            recalc();
            engineRef.current.wakeFrame?.();
        };

        recalc();
        const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(runRecalc) : null;
        if (stageRef.current && ro) ro.observe(stageRef.current);
        const settleNavTimer = setTimeout(runRecalc, 750);

        window.addEventListener('resize', runRecalc, { passive: true });
        document.fonts?.ready?.then(runRecalc);
        return () => {
            clearTimeout(settleNavTimer);
            ro?.disconnect();
            window.removeEventListener('resize', runRecalc);
        };
    }, []);

    // Track prefers-reduced-motion live
    useEffect(() => {
        const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
        if (!mq) return undefined;
        const onChange = () => setReducedMotion(mq.matches);
        mq.addEventListener?.('change', onChange);
        return () => mq.removeEventListener?.('change', onChange);
    }, []);

    // Manage Hero harbor loop video playback state cleanly under reducedMotion
    useEffect(() => {
        const vid = heroVidRef.current;
        if (!vid) return;
        if (reducedMotion) {
            vid.pause();
            return;
        }
        vid.muted = true;
        vid.defaultMuted = true;
        vid.playsInline = true;
        const p = vid.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
    }, [reducedMotion]);

    // Key #00FF00 green out of Room canvas, and run single unified rAF timeline loop
    useEffect(() => {
        const eng = engineRef.current;
        eng.introStartMs = performance.now();
        let disposed = false;

        // Process chroma-key onto a 1280x850 offscreen buffer (61% fewer pixels than 2048x1360)
        // for fast main-thread key extraction and bounded GPU texture memory while still scaling seamlessly.
        const KEY_W = 1280;
        const KEY_H = 850;
        const roomImg = new Image();
        roomImg.crossOrigin = 'anonymous';
        roomImg.onload = () => {
            if (disposed || !roomCanvasRef.current) return;
            const canvas = roomCanvasRef.current;
            canvas.width = KEY_W;
            canvas.height = KEY_H;
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            if (!ctx) return;
            ctx.drawImage(roomImg, 0, 0, KEY_W, KEY_H);
            try {
                const imgData = ctx.getImageData(0, 0, KEY_W, KEY_H);
                const px = imgData.data;
                for (let i = 0; i < px.length; i += 4) {
                    const [nr, ng, nb, na] = chromaKeyRgbaPixel(px[i], px[i + 1], px[i + 2], px[i + 3]);
                    px[i] = nr;
                    px[i + 1] = ng;
                    px[i + 2] = nb;
                    px[i + 3] = na;
                }
                ctx.putImageData(imgData, 0, 0);
                eng.roomKeyed = true;
                scheduleFrame();
            } catch {
                ctx.clearRect(0, 0, KEY_W, KEY_H);
                eng.roomKeyed = false;
                scheduleFrame();
            }
        };
        roomImg.onerror = () => {
            eng.roomKeyed = false;
        };
        roomImg.src = RESUME_SKYLINE_ASSETS.roomPlateUrl;

        let lastNow = performance.now();
        let rafId = 0;

        const scheduleFrame = () => {
            if (!disposed && !rafId) {
                lastNow = performance.now();
                rafId = requestAnimationFrame(frame);
            }
        };
        eng.wakeFrame = scheduleFrame;

        const frame = (now) => {
            rafId = 0;
            const dt = Math.min(0.1, Math.max(0.001, (now - lastNow) / 1000));
            lastNow = now;

            const layout = eng.layout;
            const storyEl = storyRef.current;
            let keepAlive = false;

            if (layout && storyEl) {
                const { W, H, s, ox, oy, g, cardPositions } = layout;
                const storyRect = storyEl.getBoundingClientRect();
                const offscreen = storyRect.bottom <= 0;
                const travel = Math.max(1, storyEl.offsetHeight - H);
                const pT = clamp(-storyRect.top / travel, 0, 1);

                if (offscreen) {
                    eng.pCur = 1;
                } else if (reducedMotion) {
                    eng.pCur = pT;
                } else {
                    const alpha = 1 - Math.exp(-dt / 0.14);
                    eng.pCur += (pT - eng.pCur) * alpha;
                    if (Math.abs(pT - eng.pCur) < 1e-4) eng.pCur = pT;
                }

                const I = eng.introStartMs != null ? Math.max(0, (now - eng.introStartMs) / 1000) : 0;
                const introActive = !reducedMotion && I < 2.85 && !offscreen;
                const layoutDirty = eng.drawnLayoutVer !== eng.layoutVer;
                const roomKeyDirty = eng.lastDrawnRoomKeyed !== eng.roomKeyed;
                const pDirty = Math.abs(eng.pCur - eng.lastDrawnP) >= 1e-5;
                const stillConverging = !offscreen && !reducedMotion && Math.abs(pT - eng.pCur) >= 1e-4;
                const needsRender = offscreen
                    ? !eng.offscreenSettled || layoutDirty || roomKeyDirty
                    : eng.offscreenSettled || introActive || pDirty || layoutDirty || roomKeyDirty;

                if (needsRender) {
                    const intro = evaluateIntroTimeline(I, H, s, reducedMotion);
                    const scr = evaluateScrollTimeline(eng.pCur, layout, reducedMotion);

                    const vid = heroVidRef.current;
                    if (vid && !reducedMotion) {
                        if (offscreen || scr.q >= 0.995) {
                            if (!vid.paused) vid.pause();
                        } else if (vid.paused) {
                            vid.play().catch(() => {});
                        }
                    }

                    // Pause fullscreen WebGL Starfield shader while Skyline Stage completely covers the viewport
                    const nextOpaqueCovered = !offscreen && storyRect.top <= 0 && storyRect.bottom >= H - 2;
                    if (eng.opaqueCovered !== nextOpaqueCovered) {
                        eng.opaqueCovered = nextOpaqueCovered;
                        document.body.classList.toggle('resume-stage-opaque', nextOpaqueCovered);
                    }

                    if (stageRef.current) {
                        stageRef.current.style.visibility = offscreen ? 'hidden' : 'visible';
                        if (eng.lastRoomVisible !== scr.roomVisible) {
                            eng.lastRoomVisible = scr.roomVisible;
                            stageRef.current.style.backgroundColor = scr.roomVisible ? '#151f3f' : 'var(--rs-sky)';
                        }
                    }

                    if (!offscreen) {
                        const viewTransform =
                            `translate3d(${scr.rcx}px, ${scr.rBottom}px, 0) scale(${scr.push}) ` +
                            `translate3d(${-scr.rcx}px, ${-scr.rBottom}px, 0) ` +
                            `translate3d(${scr.rcx}px, ${scr.rcy + intro.panY}px, 0) scale(${scr.kc * intro.panScale}) ` +
                            `translate3d(${-W / 2}px, ${-H / 2}px, 0)`;

                        if (viewRef.current) viewRef.current.style.transform = viewTransform;
                        if (towerRef.current) towerRef.current.style.transform = viewTransform;

                        const viewScale = Math.max(0.001, scr.kc * intro.panScale * scr.push);
                        const skyLocalY = (intro.skyOffsetH * H - intro.panY) / viewScale;
                        if (heroImgRef.current) {
                            heroImgRef.current.style.transform = `translate3d(0, ${skyLocalY}px, 0)`;
                        }
                        if (heroVidRef.current) {
                            heroVidRef.current.style.transform = `translate3d(0, ${skyLocalY}px, 0)`;
                        }

                        if (headRef.current) {
                            headRef.current.style.transform = `translate3d(0, ${intro.headlineOffsetY + scr.headOutY}px, 0)`;
                            headRef.current.style.opacity = `${scr.headOutOpacity}`;
                        }
                        if (scriptRef.current) {
                            scriptRef.current.style.transform = `translate3d(0, ${intro.scriptOffsetY + scr.scriptOutY}px, 0)`;
                            scriptRef.current.style.opacity = `${scr.scriptOutOpacity}`;
                        }

                        const metaOp = intro.metaOpacity * scr.metaOutOpacity;
                        const metaY = intro.metaOffsetY + scr.metaOutY;
                        if (buildRef.current) {
                            buildRef.current.style.transform = `translate3d(0, ${metaY}px, 0)`;
                            buildRef.current.style.opacity = `${metaOp}`;
                            buildRef.current.style.pointerEvents = metaOp > 0.25 ? 'auto' : 'none';
                        }
                        if (paraRef.current) {
                            paraRef.current.style.transform = `translate3d(0, ${metaY}px, 0)`;
                            paraRef.current.style.opacity = `${metaOp}`;
                        }
                        if (shadeRef.current) {
                            shadeRef.current.style.opacity = layout.phone ? `${metaOp}` : '0';
                        }

                        // Hide #resume-room completely until pullback begins so huge scaled layer isn't GPU-pinned
                        if (roomLayerRef.current) {
                            const showRoom = scr.roomVisible && eng.roomKeyed;
                            roomLayerRef.current.style.visibility = showRoom ? 'visible' : 'hidden';
                            roomLayerRef.current.style.opacity = showRoom ? '1' : '0';
                            if (showRoom) {
                                const roomTx = g.x - g.x * scr.S + ox * scr.S;
                                const roomTy = scr.gy - g.y * scr.S + oy * scr.S;
                                roomLayerRef.current.style.transform = `translate3d(${roomTx}px, ${roomTy}px, 0) scale(${scr.S})`;
                            }
                        }

                        // 4 Sliding Experience Role Cards (cache interactive attribute state to avoid DOM thrash)
                        cardPositions.forEach((pos, idx) => {
                            const cardEl = cardRefs.current[idx];
                            if (!cardEl) return;
                            const progress = scr.cardProgress[idx] ?? 0;
                            const offX = pos.side === 'left' ? -(pos.x + pos.width + 40) : W - pos.x + 40;
                            const curX = lerp(pos.x + offX, pos.x, progress);
                            cardEl.style.transform = `translate3d(${curX}px, 0, 0)`;
                            cardEl.style.opacity = progress > 0.01 ? '1' : '0';
                            const interactive = progress > 0.85;
                            const prevInteractive = cardEl.dataset.interactive === '1';
                            if (interactive !== prevInteractive) {
                                cardEl.dataset.interactive = interactive ? '1' : '0';
                                cardEl.style.pointerEvents = interactive ? 'auto' : 'none';
                                cardEl.tabIndex = interactive ? 0 : -1;
                                cardEl.setAttribute('aria-hidden', interactive ? 'false' : 'true');
                            }
                        });
                    }

                    if (guideBarRef.current) {
                        guideBarRef.current.style.transform = `scaleX(${clamp(eng.pCur, 0, 1).toFixed(4)})`;
                    }
                    const nextPhase = eng.pCur < 0.2 ? 1 : eng.pCur < 0.65 ? 2 : 3;
                    if (nextPhase !== eng.lastPhase) {
                        eng.lastPhase = nextPhase;
                        setGuidePhase(nextPhase);
                    }

                    eng.lastDrawnP = eng.pCur;
                    eng.drawnLayoutVer = eng.layoutVer;
                    eng.lastDrawnRoomKeyed = eng.roomKeyed;
                    eng.offscreenSettled = offscreen;
                }

                keepAlive = introActive || stillConverging;
            }

            if (keepAlive) {
                rafId = requestAnimationFrame(frame);
            }
        };

        window.addEventListener('scroll', scheduleFrame, { passive: true });
        scheduleFrame();

        return () => {
            disposed = true;
            eng.wakeFrame = null;
            document.body.classList.remove('resume-stage-opaque');
            window.removeEventListener('scroll', scheduleFrame);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [reducedMotion]);

    const jumpToChapter = useCallback(
        (chapter) => {
            const storyEl = storyRef.current;
            const layout = engineRef.current.layout;
            if (chapter === 'dossier') {
                const dossierEl = dossierRef.current;
                if (!dossierEl) return;
                const dossierTop = window.scrollY + dossierEl.getBoundingClientRect().top;
                const longJump = Math.abs(dossierTop - window.scrollY) > (layout?.H || 800) * 1.3;
                if (longJump || reducedMotion) {
                    // Skip multi-screen 6.89x zoom pullback thrash on direct CTA jump
                    engineRef.current.pCur = 1;
                    window.scrollTo({ top: dossierTop, behavior: 'auto' });
                } else {
                    window.scrollTo({ top: dossierTop, behavior: 'smooth' });
                }
                engineRef.current.wakeFrame?.();
                return;
            }
            if (!storyEl || !layout) return;
            const storyTopDoc = window.scrollY + storyEl.getBoundingClientRect().top;
            const travel = Math.max(1, storyEl.offsetHeight - layout.H);
            const targetY = chapter === 'skyline' ? storyTopDoc : storyTopDoc + travel * 0.86;
            window.scrollTo({
                top: targetY,
                behavior: reducedMotion ? 'auto' : 'smooth',
            });
            engineRef.current.wakeFrame?.();
        },
        [reducedMotion]
    );

    useEffect(() => {
        const target = location.state?.resumeTarget;
        if (!target) return undefined;
        const timer = setTimeout(() => {
            jumpToChapter(target);
        }, 60);
        return () => clearTimeout(timer);
    }, [location.state, jumpToChapter]);

    const maskedHeroPlateStyle = useMemo(
        () => ({
            maskImage: 'linear-gradient(to bottom, transparent 61%, #000 65.2%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 61%, #000 65.2%)',
        }),
        []
    );

    // Hero video starts at VIDEO_CROP_Y=208 of 1360 -> 830..887 maps precisely to 54%..58.9%
    const maskedHeroVideoStyle = useMemo(
        () => ({
            maskImage: 'linear-gradient(to bottom, transparent 54%, #000 58.9%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 54%, #000 58.9%)',
        }),
        []
    );

    const maskedTowerStyle = useMemo(
        () => ({
            maskImage: TOWER_MASK_SVG,
            WebkitMaskImage: TOWER_MASK_SVG,
            maskSize: '100% 100%',
            WebkitMaskSize: '100% 100%',
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
        }),
        []
    );

    const activeGuide = GUIDE_PHASES[guidePhase - 1] || GUIDE_PHASES[0];

    return (
        <div className="resume-skyline-root">
            {/* Part 1 & 2: Two-Part Sticky Spatial Skyline -> Room Pullback Stage */}
            <section id="resume-story" ref={storyRef} className="resume-story" aria-label="Interactive engineering skyline journey">
                <div ref={stageRef} className="resume-stage">
                    {/* 1. Back View Layer: Gradient Sky + Cropped Harbor Plate + Kling Loop Video */}
                    <div ref={viewRef} id="resume-view" className="resume-layer">
                        <div ref={skyRef} className="resume-sky" aria-hidden="true" />
                        <img
                            ref={heroImgRef}
                            id="resume-hero-img"
                            src={RESUME_SKYLINE_ASSETS.heroPlateUrl}
                            alt=""
                            crossOrigin="anonymous"
                            style={maskedHeroPlateStyle}
                        />
                        <video
                            ref={heroVidRef}
                            id="resume-hero-vid"
                            className={!reducedMotion && videoPlaying ? 'on' : ''}
                            src={RESUME_SKYLINE_ASSETS.heroVideoUrl}
                            muted
                            loop
                            playsInline
                            preload="auto"
                            crossOrigin="anonymous"
                            aria-hidden="true"
                            style={maskedHeroVideoStyle}
                            onPlaying={() => setVideoPlaying(true)}
                        />
                    </div>

                    {/* 2. Giant Display Headline ("RESUME" — passes behind tower mask) */}
                    <div ref={headRef} id="resume-head" className="resume-layer">
                        <span ref={wordRef} id="resume-word">
                            RESUME
                        </span>
                    </div>

                    {/* 3. Foreground Tower Silhouette Slice */}
                    <div ref={towerRef} id="resume-tower" className="resume-layer" aria-hidden="true">
                        <img
                            ref={towerImgRef}
                            src={RESUME_SKYLINE_ASSETS.heroPlateUrl}
                            alt=""
                            crossOrigin="anonymous"
                            style={maskedTowerStyle}
                        />
                    </div>

                    {/* 4. Overlapping Pinyon Script Lead ("Engineering" — always in front of tower) */}
                    <span ref={scriptRef} id="resume-script" className="resume-layer">
                        Engineering
                    </span>

                    {/* 5. Portrait Bottom Scrim */}
                    <div ref={shadeRef} className="resume-shade" aria-hidden="true" />

                    {/* 6. Indigo Room Window Cutout Canvas + Safe Bounded Extensions */}
                    <div ref={roomLayerRef} id="resume-room" className="resume-layer">
                        <span className="resume-room-ext top" aria-hidden="true" />
                        <span className="resume-room-ext bottom" aria-hidden="true" />
                        <span className="resume-room-ext left" aria-hidden="true" />
                        <span className="resume-room-ext right" aria-hidden="true" />
                        <canvas ref={roomCanvasRef} id="resume-room-cv" />
                    </div>

                    {/* 7. Left "Full-Stack Architect." Quick Dossier Action Block */}
                    <LiquidGlass
                        as="button"
                        onNode={(el) => {
                            buildRef.current = el;
                        }}
                        id="resume-build"
                        type="button"
                        className="resume-layer resume-build-btn lg-glass-btn"
                        radius={14}
                        bevelDepth={10}
                        scale={24}
                        aberration={4}
                        frost={0.28}
                        tint={0.28}
                        tintRgb="8 10 16"
                        onClick={() => jumpToChapter('dossier')}
                        aria-label="Jump to full Curriculum Vitae details"
                    >
                        <div
                            className="resume-build-thumb"
                            style={{ backgroundImage: `url(${vivaswanPortraitImg})`, backgroundPosition: 'center 18%' }}
                        >
                            <span className="resume-play-badge" aria-hidden="true">
                                <ArrowDown size={13} strokeWidth={2.4} color="#060709" />
                            </span>
                        </div>
                        <span className="resume-build-title">
                            Full-Stack
                            <br />
                            Architect.
                            <small className="resume-build-sub">View Full CV</small>
                        </span>
                    </LiquidGlass>

                    {/* 8. Right 4-Line Architectural Bio Paragraph */}
                    <p ref={paraRef} id="resume-para" className="resume-layer">
                        <span>Computer Science undergraduate at BMS College of Engineering </span>
                        <span>shipping resilient mobile and web platforms from Bengaluru. </span>
                        <span>Combining offline-first storage, real-time sockets, and AI </span>
                        <span>failover systems across production builds. Scroll to enter.</span>
                    </p>

                    {/* 9. Four Sliding Experience Role Cards Around Window Frame */}
                    {RESUME_ROLE_CARDS.map((card, idx) => (
                        <article
                            key={card.slug}
                            ref={(el) => {
                                cardRefs.current[idx] = el;
                            }}
                            className="resume-role-card"
                            role="link"
                            tabIndex={-1}
                            aria-hidden="true"
                            aria-label={`${card.title} — ${card.subtitle} case study`}
                            onClick={() => navigate(`/projects/${card.slug}`)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    navigate(`/projects/${card.slug}`);
                                }
                            }}
                        >
                            <div
                                className="resume-card-photo"
                                style={{ backgroundImage: `url(${card.img})` }}
                            />
                            <div className="resume-card-text-row">
                                <div className="resume-card-titles">
                                    <strong>{card.title}</strong>
                                    <span>{card.subtitle}</span>
                                </div>
                                <div className="resume-card-year">{card.year}</div>
                            </div>
                            <div className="resume-card-specs">
                                <span>
                                    <Cpu size={13} strokeWidth={1.7} />
                                    <em>{card.specs[0]}</em>
                                </span>
                                <span>
                                    <Layers size={13} strokeWidth={1.7} />
                                    <em>{card.specs[1]}</em>
                                </span>
                                <span>
                                    <Globe size={13} strokeWidth={1.7} />
                                    <em>{card.specs[2]}</em>
                                </span>
                            </div>
                        </article>
                    ))}

                    {/* 10. Context-Aware Scroll Guide HUD & Quick Chapter Controls */}
                    <div
                        className={`resume-guide-hud${guidePhase >= 2 ? ' is-room' : ''}`}
                        role="navigation"
                        aria-label="Resume chapter navigation"
                    >
                        <div className="resume-guide-chapters">
                            <LiquidGlass
                                as="button"
                                type="button"
                                className={`resume-guide-step lg-glass-btn${guidePhase === 1 ? ' is-active' : ''}`}
                                radius={999}
                                bevelDepth={8}
                                scale={18}
                                aberration={3}
                                frost={0.24}
                                tint={guidePhase === 1 ? 0 : 0.22}
                                tintRgb="8 10 16"
                                onClick={() => jumpToChapter('skyline')}
                            >
                                01 Skyline
                            </LiquidGlass>
                            <LiquidGlass
                                as="button"
                                type="button"
                                className={`resume-guide-step lg-glass-btn${guidePhase === 2 || guidePhase === 3 ? ' is-active' : ''}`}
                                radius={999}
                                bevelDepth={8}
                                scale={18}
                                aberration={3}
                                frost={0.24}
                                tint={guidePhase === 2 || guidePhase === 3 ? 0 : 0.22}
                                tintRgb="8 10 16"
                                onClick={() => jumpToChapter('cards')}
                            >
                                02 Roles
                            </LiquidGlass>
                            <LiquidGlass
                                as="button"
                                type="button"
                                className="resume-guide-step is-cv lg-glass-btn"
                                radius={999}
                                bevelDepth={8}
                                scale={18}
                                aberration={3}
                                frost={0.24}
                                tint={0.24}
                                tintRgb="8 10 16"
                                onClick={() => jumpToChapter('dossier')}
                            >
                                03 Full CV <ChevronDown size={11} />
                            </LiquidGlass>
                        </div>

                        <div className="resume-guide-hint-row">
                            <ArrowDown size={12} className="resume-guide-bounce" aria-hidden="true" />
                            <span>{activeGuide.label}</span>
                        </div>

                        <div className="resume-guide-track" aria-hidden="true">
                            <span ref={guideBarRef} className="resume-guide-fill" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Full Structured Curriculum Vitae Dossier Below Sticky Pull-Back */}
            <section ref={dossierRef} id="resume-dossier" className="resume-dossier-section">
                <div className="resume-dossier-container">
                    <div className="resume-dossier-header">
                        <span className="editorial-eyebrow-text">CAREER TRACK &amp; PEDIGREE</span>
                        <h2 className="editorial-section-title">
                            EXPERIENCE, EDUCATION &amp; <span>CREDENTIALS</span>
                        </h2>
                        <p>
                            Complete production history, B.E. CSE records at BMS College of Engineering, and industry certifications.
                        </p>
                    </div>

                    {/* Experience List */}
                    <div className="resume-dossier-block">
                        <div className="resume-block-title">
                            <Briefcase size={18} />
                            <h3>PRODUCTION EXPERIENCE</h3>
                        </div>

                        <div className="resume-exp-grid">
                            {experience.map((job) => (
                                <article
                                    key={job.company}
                                    className="resume-dossier-card"
                                >
                                    <div className="resume-card-head">
                                        <div>
                                            <h4>{job.role}</h4>
                                            <strong>{job.company}</strong>
                                        </div>
                                        <span className="resume-duration-pill">
                                            <Calendar size={12} />
                                            {job.duration}
                                        </span>
                                    </div>
                                    <p>{job.description}</p>
                                    {job.highlights && (
                                        <div className="editorial-badge-group">
                                            {job.highlights.map((h) => (
                                                <span key={h} className="editorial-badge">
                                                    {h}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </article>
                            ))}
                        </div>
                    </div>

                    {/* Education & Honors Grid */}
                    <div className="resume-dossier-two-col">
                        <div className="resume-dossier-block">
                            <div className="resume-block-title">
                                <GraduationCap size={18} />
                                <h3>ACADEMIC QUALIFICATIONS</h3>
                            </div>

                            <div className="resume-edu-list">
                                {education.map((edu) => (
                                    <div
                                        key={edu.degree}
                                        className="resume-dossier-card"
                                    >
                                        <h4>{edu.degree}</h4>
                                        <strong>{edu.institution}</strong>
                                        <span className="resume-duration-pill">
                                            <Calendar size={12} /> {edu.duration || edu.year} · <MapPin size={12} />{' '}
                                            {edu.location || 'Bengaluru'}
                                        </span>
                                        <p>{edu.description || edu.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="resume-dossier-block">
                            <div className="resume-block-title">
                                <Award size={18} />
                                <h3>ACHIEVEMENTS &amp; CERTIFICATIONS</h3>
                            </div>

                            <div className="resume-dossier-card">
                                <span className="resume-sub-heading">ACADEMIC &amp; BUILDER HONORS</span>
                                <ul className="resume-bullet-list">
                                    {achievements.map((item) => (
                                        <li key={item}>
                                            <ChevronRight size={14} />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <span className="resume-sub-heading" style={{ marginTop: '20px' }}>
                                    VERIFIED CERTIFICATIONS
                                </span>
                                <ul className="resume-bullet-list">
                                    {certifications.map((cert) => (
                                        <li key={cert.name}>
                                            <ChevronRight size={14} />
                                            <div className="resume-cert-row">
                                                {cert.link ? (
                                                    <a href={cert.link} target="_blank" rel="noreferrer">
                                                        <span>{cert.name}</span>
                                                        <ExternalLink size={12} />
                                                    </a>
                                                ) : (
                                                    <span>{cert.name}</span>
                                                )}
                                                <small>
                                                    {cert.issuer} ({cert.year})
                                                </small>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Resume;
