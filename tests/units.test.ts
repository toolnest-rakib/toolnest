import { test } from 'node:test';
import assert from 'node:assert/strict';
import { convertUnits, formatConverted } from '../src/lib/tools/units.ts';
const close = (a: number | null, b: number) => assert.ok(a !== null && Math.abs(a - b) < 1e-9, `${a} != ${b}`);

test('1 km = 1000 m', () => close(convertUnits('length', 1, 'km', 'm'), 1000));
test('1 m = 100 cm', () => close(convertUnits('length', 1, 'm', 'cm'), 100));
test('1 mile = 1.609344 km', () => close(convertUnits('length', 1, 'mi', 'km'), 1.609344));
test('0 C = 32 F', () => close(convertUnits('temperature', 0, 'c', 'f'), 32));
test('100 C = 212 F', () => close(convertUnits('temperature', 100, 'c', 'f'), 212));
test('-40 C = -40 F', () => close(convertUnits('temperature', -40, 'c', 'f'), -40));
test('0 C = 273.15 K', () => close(convertUnits('temperature', 0, 'c', 'k'), 273.15));
test('1 GB = 1024 MB (binary)', () => close(convertUnits('data', 1, 'gb', 'mb'), 1024));
test('1 lb = 0.45359237 kg', () => close(convertUnits('weight', 1, 'lb', 'kg'), 0.45359237));
test('1 US gallon = 3.785411784 L', () => close(convertUnits('volume', 1, 'gal', 'l'), 3.785411784));
test('60 mph = 96.56064 km/h', () => close(convertUnits('speed', 60, 'mph', 'kmh'), 96.56064));
test('formatConverted kills float garbage', () => { assert.equal(formatConverted(0.1 + 0.2), '0.3'); assert.equal(formatConverted(1000), '1000'); });
test('unknown unit returns null', () => { assert.equal(convertUnits('length', 1, 'km', 'zzz'), null); });
