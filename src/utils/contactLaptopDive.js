// Pure layout geometry, optical laptop-dive kinematics, responsive mobile/desktop framing,
// and case showcase configuration for /contact ("Laptop Dive").

const HX = (u, width = 2048) =>
    `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(u)}&w=${width}&q=85`;

const CF = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';

export const CONTACT_DIVE_ASSETS = {
    casePlate: HX(`${CF}hf_20261204_135240_1f9d983c-0958-4d77-9e58-ccba9c43b525.png`, 2048),
    badge: HX(`${CF}hf_20261111_001143_65c037e6-0768-4b12-9f17-17be132ce16b.png`, 1200),
};

export const FRAME_W = 1440;
export const FRAME_H = 810;

// Measured in 1440x810 frame space from vivaswan-plate.webp (2048x1360)
export const HERO_SUBJECT_CX = 790.1;
export const HERO_LAPTOP_CENTER = { x: 1004.1, y: 452.6 };

// Portrait framing parameters for vivaswan_portrait.webp (768x1024) inside 92x112 badge slot
export const BADGE_PHOTO_CROP = {
    size: 'cover',
    position: 'center 22%',
};

export function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
}

/**
 * Responsive viewport unit `--cn`: min(W/1440, H/900) on desktop, W/430 under 820px.
 */
export function computeViewportUnit(W, H) {
    const safeW = Math.max(320, W || 1440);
    const safeH = Math.max(320, H || 900);
    if (safeW <= 820) return safeW / 430;
    return Math.min(safeW / FRAME_W, safeH / 900);
}

/**
 * Evaluates eased dive speed rate curve from 5.2s baseline into ~1.75s optical dive.
 */
export function computeDiveSpeed(progress) {
    const p = clamp(progress, 0, 1);
    return Math.max(1.2, 1.8 + 2.4 * Math.sin(Math.PI * Math.min(p * 1.08, 1)));
}

/**
 * Computes edge mask lengths in px for hero/case on desktop vs <=820px viewports.
 */
export function getMaskParameters(mode, isMobile) {
    if (isMobile) {
        return mode === 'case'
            ? { m0: 48, mt: 40, mb: 70, ms: 140 }
            : { m0: 0, mt: 190, mb: 0, ms: 140 };
    }
    return mode === 'case'
        ? { m0: 32, mt: 110, mb: 90, ms: 190 }
        : { m0: 0, mt: 0, mb: 0, ms: 0 };
}

/**
 * Keeps hero wordmark, script, and hanging lanyard inside visible frame bounds on any screen aspect ratio.
 * Scales lanyard clearance below the lowered VIVASWAN wordmark baseline (y ~ 262) so the card never overlaps "N".
 */
export function computeHeroFit({ x, y, s, W, H }) {
    const safeS = Math.max(0.05, s);
    const vl = Math.max(0, -x / safeS);
    const vr = Math.min(FRAME_W, (W - x) / safeS);
    const pad = 18 / safeS;
    const vb = Math.min(FRAME_H, (H - y) / safeS);

    return {
        wordmarkLeft: vl + 0.6 * pad,
        wordmarkWidth: Math.max(420, vr - vl - 1.2 * pad),
        badgeLeft: Math.min(1002, vr - pad - 404),
        badgeTop: Math.max(-175, Math.min(-125, vb - 40 / safeS - 805)),
        scriptLeft: vl + pad + 70,
    };
}

/**
 * Places the 1440x810 photographic frame into viewport (W x H) for 'hero' or 'case' mode.
 */
export function computeFramePose({
    mode = 'hero',
    W = 1440,
    H = 900,
    ticketHeight = 182,
    descHeight = 160,
    mbadgeWidth = 116,
}) {
    const isMobile = W <= 820;
    const u = computeViewportUnit(W, H);
    const cover = Math.max(W / FRAME_W, H / FRAME_H);

    if (!isMobile) {
        if (mode === 'hero') {
            const s = cover;
            const x = (W - FRAME_W * s) / 2;
            const y = 0;
            return {
                isMobile: false,
                mode: 'hero',
                x,
                y,
                s,
                u,
                mbs: 1,
                ticketHeight,
                heroFit: computeHeroFit({ x, y, s, W, H }),
                masks: getMaskParameters('hero', false),
            };
        }

        // Case mode: scale silver laptop cleanly so it clears dynamic Navbar + Peek Tray (top) and Ticket / Desc (sides)
        const top = Math.max(122, 126 * u);
        const bottom = 46 * u;
        const vertFit = (H - top - bottom) / (762 - 79);
        const ticketBand = 324 * u + 28 * u + 22 * u;
        const horizFit = Math.max(0.32, (W / 2 - ticketBand) / 485);
        const s = Math.min(vertFit, horizFit, 0.88);
        const x = (W - FRAME_W * s) / 2;
        const y = top - 79 * s + Math.max(0, (H - top - bottom - (762 - 79) * s) * 0.35);

        return {
            isMobile: false,
            mode: 'case',
            x,
            y,
            s,
            u,
            mbs: 1,
            ticketHeight,
            heroFit: null,
            masks: getMaskParameters('case', false),
        };
    }

    // Mobile / tablet (<= 820px)
    const mbs = mbadgeWidth / 582;

    if (mode === 'hero') {
        const s = Math.min(W / 650, (0.62 * H) / FRAME_H);
        const x = W / 2 - HERO_SUBJECT_CX * s;
        const y = H - 790 * s;
        return {
            isMobile: true,
            mode: 'hero',
            x,
            y,
            s,
            u,
            mbs,
            ticketHeight,
            heroFit: null,
            masks: getMaskParameters('hero', true),
        };
    }

    // Mobile case: ticket + description at top, silver laptop centered along bottom
    const navH = 0.022 * H + 42 + 22;
    const uiBottom = 62 + ticketHeight + 18 + Math.max(60, descHeight) + 14;
    const s = Math.min((W - 28) / 905, Math.max(0.2, (H - navH - uiBottom) / (762 - 95)));
    const x = W / 2 - 720 * s;
    const y = H - navH - 762 * s;

    return {
        isMobile: true,
        mode: 'case',
        x,
        y,
        s,
        u,
        mbs,
        ticketHeight,
        heroFit: null,
        masks: getMaskParameters('case', true),
    };
}

export const CONTACT_CASES = [
    {
        id: 'connect',
        kind: 'interactive',
        ticketTitle: 'CONNECT HUB',
        rows: ['VIVASWAN SHETTY', 'BENGALURU, IN', '24H RESPONSE'],
        keyLine: '// send transmission',
        description: '— open for full-stack architecture, mobile engines, and spatial webgl builds.',
        num: '01 / 04',
    },
    {
        id: 'spotter',
        kind: 'reel',
        slug: 'spotter-routing',
        projectName: 'Spotter Weather-Aware Truck Routing',
        ticketTitle: 'SPOTTER',
        rows: ['WEATHER-AWARE', 'FREIGHT OPS', '2026'],
        keyLine: '// spotter routing',
        description: '— a weather-aware freight router scoring 448 storm cells across 5 risk tiers.',
        num: '02 / 04',
        badgeText: 'DJANGO + MAPLIBRE GL · 448 HEX RADAR CELLS',
        routeLabel: '/projects/spotter-routing',
    },
    {
        id: 'medfind',
        kind: 'reel',
        slug: 'medfind',
        projectName: 'MedFind',
        ticketTitle: 'MEDFIND',
        rows: ['PHARMACY GRID', 'HEALTHCARE', '2025'],
        keyLine: '// medfind discovery',
        description: '— a real-time pharmacy inventory platform pairing discovery with confidence decay.',
        num: '03 / 04',
        badgeText: 'MERN + GEOSPATIAL HAVERSINE · REAL-TIME INVENTORY',
        routeLabel: '/projects/medfind',
    },
    {
        id: 'conquerone',
        kind: 'reel',
        slug: 'conquerone',
        projectName: 'CONQUER ONE',
        ticketTitle: 'CONQUERONE',
        rows: ['OFFLINE-FIRST', 'MOBILE ENGINE', '2025'],
        keyLine: '// conquerone app',
        description: '— an offline-first focus companion powered by mmkv sync and gemini ai failover.',
        num: '04 / 04',
        badgeText: 'REACT NATIVE + MMKV + GEMINI FAILOVER CHAIN',
        routeLabel: '/projects/conquerone',
    },
];
