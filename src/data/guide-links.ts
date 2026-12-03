/**
 * Maps a tool slug to the guide slugs that teach the task behind it.
 * Used on tool pages to render a "Learn more" link to the related guide(s).
 * Tools with no dedicated guide are intentionally absent.
 */
export const toolGuideLinks: Record<string, string[]> = {
  'image-compressor': ['how-to-compress-images-without-losing-quality'],
  'image-resizer': ['how-to-resize-an-image-online'],
  'image-converter': ['jpg-vs-png-vs-webp', 'how-to-convert-images-to-webp'],
  'word-counter': ['how-to-count-words-in-a-document'],
  'text-analyzer': ['how-to-count-words-in-a-document'],
  'json-formatter': ['how-to-format-json-online'],
  'qr-code-generator': ['how-to-create-a-qr-code-for-free'],
  'percentage-calculator': ['how-to-calculate-percentages'],
  'age-calculator': ['how-to-calculate-your-age'],
  'unit-converter': ['how-to-convert-units'],
};
