import test from 'node:test';
import assert from 'node:assert/strict';
import {
  babakForPage,
  couponsPageIndex,
  pageForBabak,
  sheetAngle,
  spreadForPage,
  totalBookPages,
} from './pageFit';

test('sheetAngle turns the next leaf forward and the previous leaf back', () => {
  assert.equal(sheetAngle(1, 'start'), 0);
  assert.equal(sheetAngle(1, 'run'), -180);
  assert.equal(sheetAngle(-1, 'start'), -180);
  assert.equal(sheetAngle(-1, 'run'), 0);
});

test('spreadForPage maps every left/right leaf pair to its Babak spread', () => {
  assert.equal(spreadForPage(0), 0);
  assert.equal(spreadForPage(1), 0);
  assert.equal(spreadForPage(2), 1);
  assert.equal(spreadForPage(3), 1);
  assert.equal(spreadForPage(8), 4);
  assert.equal(spreadForPage(9), 4);
  assert.equal(spreadForPage(15), 4);
});

test('pageForBabak, babakForPage, totalBookPages, and couponsPageIndex stay synchronized across 15 pages', () => {
  assert.equal(totalBookPages(6), 15);
  assert.equal(couponsPageIndex(6), 12);

  assert.equal(pageForBabak(1), 0);
  assert.equal(pageForBabak(2), 2);
  assert.equal(pageForBabak(3), 9);
  assert.equal(pageForBabak(4), 11);
  assert.equal(pageForBabak(5), 13);

  assert.equal(babakForPage(0), 1);
  assert.equal(babakForPage(1), 1);
  assert.equal(babakForPage(2), 2);
  for (let p = 3; p <= 8; p += 1) {
    assert.equal(babakForPage(p), 2);
  }
  assert.equal(babakForPage(9), 3);
  assert.equal(babakForPage(10), 3);
  assert.equal(babakForPage(11), 4);
  assert.equal(babakForPage(12), 4);
  assert.equal(babakForPage(13), 5);
  assert.equal(babakForPage(14), 5);

  assert.equal(totalBookPages(8), 17);
  assert.equal(pageForBabak(5, 8), 15);
});
