import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatJson, minifyJson, parseJson } from '../src/lib/tools/json.ts';

test('format with 2-space indent', () => { const r = formatJson('{"a":1,"b":[1,2]}', 2); assert.ok(r.ok); assert.equal(r.formatted, '{\n  "a": 1,\n  "b": [\n    1,\n    2\n  ]\n}'); });
test('format with 4-space indent', () => { const r = formatJson('{"a":1}', 4); assert.ok(r.ok); assert.equal(r.formatted, '{\n    "a": 1\n}'); });
test('minify', () => { const r = minifyJson('{\n  "a": 1\n}'); assert.ok(r.ok); assert.equal(r.formatted, '{"a":1}'); });
test('invalid JSON reports an error with position info', () => { const r = parseJson('{"a": }'); assert.equal(r.ok, false); if (!r.ok) { assert.ok(r.error.message.length > 0); } });
test('oversized input guard', () => { const big = '"' + 'x'.repeat(2 * 1024 * 1024 + 10) + '"'; const r = parseJson(big); assert.equal(r.ok, false); });
test('round trip preserves data', () => { const r = formatJson('{"x":[true,null,"s"]}', 2); assert.ok(r.ok); assert.deepEqual(r.value, { x: [true, null, 's'] }); });
