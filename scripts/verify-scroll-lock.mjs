import assert from 'node:assert/strict';
import { lockViewportScroll } from '../src/utils/scrollLock.js';

// 1. Simulate html { overflow-x: hidden } scroll root without scrollbar-gutter: stable
const mockHtmlStyle = { overflow: '', overscrollBehavior: '' };
const mockBodyStyle = { overflow: 'auto', overscrollBehavior: '', paddingRight: '' };

globalThis.document = {
    documentElement: { style: mockHtmlStyle, clientWidth: 1425 },
    body: { style: mockBodyStyle },
};
globalThis.window = {
    innerWidth: 1440,
    getComputedStyle: () => ({ scrollbarGutter: 'auto' }),
};

const unlockOuter = lockViewportScroll();
const unlockInner = lockViewportScroll();
assert.equal(mockHtmlStyle.overflow, 'hidden', 'Locks <html> root scroll container');
assert.equal(mockBodyStyle.overflow, 'hidden', 'Locks <body> scroll container');
assert.equal(mockHtmlStyle.overscrollBehavior, 'none');
assert.equal(mockBodyStyle.overscrollBehavior, 'none');
assert.equal(mockBodyStyle.paddingRight, '15px', 'Compensates scrollbar gutter cleanly');

// Releasing inner lock (and idempotent duplicate call) keeps scroll locked until outer releases
unlockInner();
unlockInner();
assert.equal(mockHtmlStyle.overflow, 'hidden', 'Nested lock remains locked while outer lock active');

unlockOuter();
assert.equal(mockHtmlStyle.overflow, '', 'Restores <html> overflow cleanly on final unlock');
assert.equal(mockBodyStyle.overflow, 'auto', 'Restores prior <body> overflow cleanly on final unlock');
assert.equal(mockBodyStyle.overscrollBehavior, '');
assert.equal(mockBodyStyle.paddingRight, '');

// 2. Skip paddingRight compensation when CSS scrollbar-gutter: stable already reserves space
globalThis.window.getComputedStyle = () => ({ scrollbarGutter: 'stable' });
const unlockStable = lockViewportScroll();
assert.equal(mockBodyStyle.paddingRight, '', 'Avoids double-padding when scrollbar-gutter: stable is active');
unlockStable();

console.log('scrollLock verification passed across html+body overflow lock, gutter compensation, ref-counting, and cleanup.');
