import assert from 'node:assert/strict';
import { lockViewportScroll } from '../src/utils/scrollLock.js';

// Simulate html { overflow-x: hidden } scroll root where clientWidth < innerWidth
const mockHtmlStyle = { overflow: '', overscrollBehavior: '' };
const mockBodyStyle = { overflow: 'auto', overscrollBehavior: '', paddingRight: '' };

globalThis.document = {
    documentElement: { style: mockHtmlStyle, clientWidth: 1425 },
    body: { style: mockBodyStyle },
};
globalThis.window = { innerWidth: 1440 };

const unlock = lockViewportScroll();
assert.equal(mockHtmlStyle.overflow, 'hidden', 'Locks <html> root scroll container');
assert.equal(mockBodyStyle.overflow, 'hidden', 'Locks <body> scroll container');
assert.equal(mockHtmlStyle.overscrollBehavior, 'none');
assert.equal(mockBodyStyle.overscrollBehavior, 'none');
assert.equal(mockBodyStyle.paddingRight, '15px', 'Compensates scrollbar gutter cleanly');

unlock();
assert.equal(mockHtmlStyle.overflow, '', 'Restores <html> overflow cleanly on unlock');
assert.equal(mockBodyStyle.overflow, 'auto', 'Restores prior <body> overflow cleanly on unlock');
assert.equal(mockHtmlStyle.overscrollBehavior, '');
assert.equal(mockBodyStyle.overscrollBehavior, '');
assert.equal(mockBodyStyle.paddingRight, '');

console.log('scrollLock verification passed across html+body overflow lock, gutter compensation, and cleanup.');
