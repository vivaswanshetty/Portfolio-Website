import assert from 'node:assert/strict';
import {
    FRAME_H,
    CONTACT_CASES,
    computeViewportUnit,
    computeDiveSpeed,
    getMaskParameters,
    computeHeroFit,
    computeFramePose,
} from '../src/utils/contactLaptopDive.js';

// 1. Viewport unit `--cn` scaling across desktop and <=820px mobile
assert.equal(computeViewportUnit(1440, 900), 1);
assert.ok(Math.abs(computeViewportUnit(430, 932) - 1) < 1e-9);
assert.ok(computeViewportUnit(1920, 1080) > 1);
assert.ok(computeViewportUnit(375, 812) < 1);

// 2. Dive speed curve stays bounded >= 1.2 and peaks mid-dive near ~4.2
assert.equal(computeDiveSpeed(0), 1.8);
assert.ok(computeDiveSpeed(0.46) > 4.1 && computeDiveSpeed(0.46) <= 4.21);
assert.ok(computeDiveSpeed(1) >= 1.2 && computeDiveSpeed(1) < 1.9);

// 3. Registered mask lengths match hero/case across breakpoints
assert.deepEqual(getMaskParameters('hero', false), { m0: 0, mt: 0, mb: 0, ms: 0 });
assert.deepEqual(getMaskParameters('case', false), { m0: 32, mt: 110, mb: 90, ms: 190 });
assert.deepEqual(getMaskParameters('hero', true), { m0: 0, mt: 190, mb: 0, ms: 140 });
assert.deepEqual(getMaskParameters('case', true), { m0: 48, mt: 40, mb: 70, ms: 140 });

// 4. Desktop pose invariants (top-anchored hero + laptop-fitted case)
const deskHero = computeFramePose({ mode: 'hero', W: 1440, H: 900 });
assert.equal(deskHero.isMobile, false);
assert.equal(deskHero.y, 0);
assert.ok(deskHero.s * FRAME_H >= 900 - 1e-6);
assert.ok(deskHero.heroFit.wordmarkWidth > 1000);
assert.ok(deskHero.heroFit.badgeLeft <= 986);

const deskCase = computeFramePose({ mode: 'case', W: 1440, H: 900 });
assert.equal(deskCase.isMobile, false);
// Laptop bezel top clears dynamic Navbar + Peek Tray (>= 120px) and stays left of Ticket (1088px)
assert.ok(deskCase.y + 79 * deskCase.s >= 120);
assert.ok(deskCase.y + 762 * deskCase.s <= 900 - 44 * deskCase.u);
assert.ok(deskCase.x + 1200 * deskCase.s <= 1088);

// 5. Short desktop viewports keep badge below lowered "N" wordmark baseline (y=262) without clipping bottom
const shortDesk = computeFramePose({ mode: 'hero', W: 1440, H: 620 });
const heroFitShort = computeHeroFit({ x: shortDesk.x, y: shortDesk.y, s: shortDesk.s, W: 1440, H: 620 });
assert.ok(heroFitShort.badgeTop >= -175 && heroFitShort.badgeTop <= -125);
// Scaled 0.86 badge sleeve top sits near 460 -> 460 + badgeTop >= 285 (clear below lowered wordmark y=262)
assert.ok(460 + heroFitShort.badgeTop >= 285);

// 6. Mobile hero & case pose invariants
const mobHero = computeFramePose({ mode: 'hero', W: 390, H: 844, mbadgeWidth: 105.3 });
assert.equal(mobHero.isMobile, true);
assert.ok(mobHero.s > 0 && mobHero.mbs > 0);
assert.ok(mobHero.y > 0);

const mobCase = computeFramePose({ mode: 'case', W: 390, H: 844, ticketHeight: 170, descHeight: 84, mbadgeWidth: 105.3 });
assert.equal(mobCase.isMobile, true);
assert.ok(mobCase.s >= 0.2);
assert.ok(mobCase.y + 762 * mobCase.s < 844);

// 7. Adapted Contact Cases integrity
assert.equal(CONTACT_CASES.length, 4);
CONTACT_CASES.forEach((c, idx) => {
    assert.equal(c.rows.length, 3);
    assert.ok(c.description.startsWith('— '));
    assert.ok(c.keyLine.startsWith('// '));
    assert.equal(c.num, `0${idx + 1} / 04`);
    if (c.kind === 'reel') {
        assert.ok(c.projectName && c.projectName.length > 0);
    }
});

console.log('contactLaptopDive verification passed across viewports, masks, speed curve, and case metadata.');
