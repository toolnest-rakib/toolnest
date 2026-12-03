import { test } from 'node:test';
import assert from 'node:assert/strict';
import { percentOf, whatPercent, percentChange, reversePercentage } from '../src/lib/tools/percentage.ts';

test('percentOf: 20% of 250 = 50', () => { const r = percentOf(20, 250); assert.ok(r.ok); assert.equal(r.value, 50); });
test('percentOf: 0% of anything = 0', () => { const r = percentOf(0, 999); assert.ok(r.ok); assert.equal(r.value, 0); });
test('whatPercent: 50 is 20% of 250', () => { const r = whatPercent(50, 250); assert.ok(r.ok); assert.equal(r.value, 20); });
test('whatPercent: division by zero errors', () => { const r = whatPercent(5, 0); assert.equal(r.ok, false); });
test('percentChange: 100 -> 125 is +25% increase', () => { const r = percentChange(100, 125); assert.ok(r.ok); assert.equal(r.value, 25); assert.equal(r.direction, 'increase'); });
test('percentChange: 200 -> 150 is -25% decrease', () => { const r = percentChange(200, 150); assert.ok(r.ok); assert.equal(r.value, -25); assert.equal(r.direction, 'decrease'); });
test('percentChange: from zero errors', () => { assert.equal(percentChange(0, 5).ok, false); });
test('reverse: final 120 after +20% increase -> original 100', () => { const r = reversePercentage(120, 20, 'increase'); assert.ok(r.ok); assert.ok(Math.abs(r.value - 100) < 1e-9); });
test('reverse: final 80 after -20% decrease -> original 100', () => { const r = reversePercentage(80, 20, 'decrease'); assert.ok(r.ok); assert.ok(Math.abs(r.value - 100) < 1e-9); });
test('reverse: 100% decrease errors', () => { assert.equal(reversePercentage(0, 100, 'decrease').ok, false); });
