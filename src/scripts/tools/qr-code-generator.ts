import QRCode from 'qrcode';
import { el, showError, hideError, downloadBlob } from './shared.ts';
export function initQrGenerator(): void {
  const input = el<HTMLTextAreaElement>('qr-input');
  const sizeSel = el<HTMLSelectElement>('qr-size');
  const levelSel = el<HTMLSelectElement>('qr-level');
  const fg = el<HTMLInputElement>('qr-fg');
  const bg = el<HTMLInputElement>('qr-bg');
  const canvas = el<HTMLCanvasElement>('qr-canvas');
  const errorBox = el('qr-error');
  const empty = el('qr-empty');
  let lastText = '';
  const generate = async () => {
    const text = input.value.trim();
    if (!text) { hideError(errorBox); canvas.hidden = true; empty.hidden = false; lastText = ''; return; }
    if (text.length > 2000) { showError(errorBox, 'That text is too long for a QR code (over 2,000 characters). Shorten it and try again.'); return; }
    try {
      await QRCode.toCanvas(canvas, text, {
        width: Number(sizeSel.value),
        errorCorrectionLevel: levelSel.value as 'L' | 'M' | 'Q' | 'H',
        color: { dark: fg.value, light: bg.value }, margin: 2,
      });
      canvas.style.width = '240px'; canvas.style.height = '240px';
      canvas.hidden = false; empty.hidden = true; hideError(errorBox); lastText = text;
    } catch {
      showError(errorBox, 'That content could not be encoded as a QR code. Try shorter text or a lower error-correction level.');
    }
  };
  const debounced = (() => { let t: ReturnType<typeof setTimeout>; return () => { clearTimeout(t); t = setTimeout(() => void generate(), 250); }; })();
  [input].forEach((n) => n.addEventListener('input', debounced));
  [sizeSel, levelSel, fg, bg].forEach((n) => n.addEventListener('change', () => void generate()));
  el('qr-download-png').addEventListener('click', () => {
    if (!lastText) { showError(errorBox, 'Enter some text or a URL first — there is no QR code to download yet.'); return; }
    canvas.toBlob((b) => { if (b) downloadBlob(b, 'qrcode.png'); }, 'image/png');
  });
  el('qr-download-svg').addEventListener('click', async () => {
    if (!lastText) { showError(errorBox, 'Enter some text or a URL first — there is no QR code to download yet.'); return; }
    const svg = await QRCode.toString(lastText, { type: 'svg', errorCorrectionLevel: levelSel.value as 'L' | 'M' | 'Q' | 'H', color: { dark: fg.value, light: bg.value }, margin: 2 });
    downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), 'qrcode.svg');
  });
  void generate();
}
