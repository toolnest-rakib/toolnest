/** Pure JSON logic. No DOM. */
export const MAX_JSON_CHARS = 2 * 1024 * 1024;

export interface JsonErrorInfo { message: string; position: number | null; line: number | null; column: number | null; }

export function describeJsonError(input: string, err: unknown): JsonErrorInfo {
  const raw = err instanceof Error ? err.message : String(err);
  let position: number | null = null;
  const posMatch = raw.match(/position\s+(\d+)/i);
  if (posMatch) position = Number(posMatch[1]);
  // Newer V8: "Unexpected token 'x', ... is not valid JSON" without position; try line/column form.
  const lcMatch = raw.match(/line\s+(\d+)\s+column\s+(\d+)/i);
  let line: number | null = null; let column: number | null = null;
  if (lcMatch) { line = Number(lcMatch[1]); column = Number(lcMatch[2]); }
  else if (position !== null) {
    const upto = input.slice(0, position);
    line = upto.split('\n').length;
    column = position - upto.lastIndexOf('\n');
  }
  let message = raw.replace(/\s+in JSON at position \d+.*$/i, '').replace(/\s+at position \d+.*$/i, '');
  if (position !== null) message = `${message} (at character ${position + 1})`;
  return { message, position, line, column };
}

export type JsonResult =
  | { ok: true; value: unknown; formatted: string }
  | { ok: false; error: JsonErrorInfo };

export function parseJson(input: string): JsonResult {
  if (input.length > MAX_JSON_CHARS) {
    return { ok: false, error: { message: `Input is too large (${input.length.toLocaleString()} characters). The limit is ${MAX_JSON_CHARS.toLocaleString()} characters.`, position: null, line: null, column: null } };
  }
  try {
    const value: unknown = JSON.parse(input);
    return { ok: true, value, formatted: JSON.stringify(value, null, 2) };
  } catch (err) {
    return { ok: false, error: describeJsonError(input, err) };
  }
}

export function formatJson(input: string, indent: 2 | 4): JsonResult {
  const r = parseJson(input);
  if (!r.ok) return r;
  return { ok: true, value: r.value, formatted: JSON.stringify(r.value, null, indent) };
}

export function minifyJson(input: string): JsonResult {
  const r = parseJson(input);
  if (!r.ok) return r;
  return { ok: true, value: r.value, formatted: JSON.stringify(r.value) };
}
