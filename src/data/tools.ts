export interface ToolFaq { question: string; answer: string; }
export interface Tool {
  slug: string; name: string; category: string; description: string;
  keywords: string[]; popular?: boolean; addedAt: string;
  howTo: string[]; features: string[]; faqs: ToolFaq[];
}
export const tools: Tool[] = [
  {
    "slug": "image-compressor",
    "name": "Image Compressor",
    "category": "image-tools",
    "description": "Compress JPEG, PNG and WebP images with quality control.",
    "keywords": [
      "compress",
      "jpeg",
      "png",
      "webp",
      "reduce size"
    ],
    "popular": true,
    "addedAt": "2026-11-02",
    "howTo": [
      "Open this page and add an image from your device (JPEG, PNG or WebP).",
      "Use the quality control to balance file size against visual quality.",
      "Preview the original and compressed sizes and the compression percentage.",
      "Download the compressed image to your device."
    ],
    "features": [
      "Quality control so you choose the size–quality balance",
      "Shows original size, compressed size and percentage saved",
      "Works with JPEG, PNG and WebP where your browser supports them",
      "Processing happens locally in your browser — no upload to a server"
    ],
    "faqs": [
      {
        "question": "Is my image uploaded to a server?",
        "answer": "No. Compression runs locally in your browser using standard web technology, so your image does not leave your device."
      },
      {
        "question": "Will compression reduce image quality?",
        "answer": "Lossy compression always trades some quality for size. Start with a high quality setting and lower it gradually until the file is small enough while still looking good."
      },
      {
        "question": "Which formats are supported?",
        "answer": "JPEG, PNG and WebP are supported where your browser can encode them. If a format is not supported in your browser, the tool will tell you clearly."
      }
    ]
  },
  {
    "slug": "image-resizer",
    "name": "Image Resizer",
    "category": "image-tools",
    "description": "Resize images by width and height while keeping aspect ratio.",
    "keywords": [
      "resize",
      "dimensions",
      "scale"
    ],
    "popular": true,
    "addedAt": "2026-11-05",
    "howTo": [
      "Add the image you want to resize from your device.",
      "Enter a new width or height — the other dimension updates automatically when aspect ratio is locked.",
      "Preview the resized image and its new dimensions.",
      "Download the resized image."
    ],
    "features": [
      "Width and height controls in pixels",
      "Maintain-aspect-ratio lock to prevent distortion",
      "Live preview before you download",
      "Runs entirely in your browser"
    ],
    "faqs": [
      {
        "question": "What does maintaining aspect ratio mean?",
        "answer": "It keeps the original width-to-height proportion, so the image is scaled without being stretched or squashed."
      },
      {
        "question": "Can I enlarge an image?",
        "answer": "You can set larger dimensions, but enlarging cannot add detail that was not in the original, so very large enlargements may look soft."
      },
      {
        "question": "Are my images uploaded anywhere?",
        "answer": "No. Resizing is done locally in your browser."
      }
    ]
  },
  {
    "slug": "image-converter",
    "name": "Image Converter",
    "category": "image-tools",
    "description": "Convert between supported image formats in your browser.",
    "keywords": [
      "convert",
      "jpg",
      "png",
      "webp"
    ],
    "popular": false,
    "addedAt": "2026-11-09",
    "howTo": [
      "Add an image from your device.",
      "Choose the output format you need (for example WebP, PNG or JPEG).",
      "Check the explanation if a format is not supported by your browser.",
      "Download the converted file."
    ],
    "features": [
      "Convert between formats your browser can encode, such as PNG, JPEG and WebP",
      "Clear explanations for unsupported formats",
      "No server upload — conversion is local",
      "Download the converted file with one click"
    ],
    "faqs": [
      {
        "question": "Why is a format unavailable?",
        "answer": "Browsers can only encode certain formats. For example, most browsers can save WebP but not every legacy format. The tool explains this instead of failing silently."
      },
      {
        "question": "Does converting change quality?",
        "answer": "Converting to a lossy format such as JPEG can reduce quality slightly. Converting to PNG preserves pixels but usually makes larger files."
      },
      {
        "question": "Is conversion private?",
        "answer": "Yes. The file is processed on your device and is not sent to a server."
      }
    ]
  },
  {
    "slug": "image-cropper",
    "name": "Image Cropper",
    "category": "image-tools",
    "description": "Crop images with a selectable area and live preview.",
    "keywords": [
      "crop",
      "trim"
    ],
    "popular": false,
    "addedAt": "2026-11-12",
    "howTo": [
      "Add the image you want to crop.",
      "Drag and resize the selection to frame the area you want to keep.",
      "Preview the cropped result.",
      "Download the cropped image."
    ],
    "features": [
      "Draggable, resizable crop selection",
      "Live preview of the cropped result",
      "Works on mouse and touch devices",
      "Local, private processing in your browser"
    ],
    "faqs": [
      {
        "question": "Can I undo a crop?",
        "answer": "Cropping creates a new downloaded file. Your original file on your device is never changed, so you can crop again differently at any time."
      },
      {
        "question": "Does cropping reduce quality?",
        "answer": "The kept area keeps its original pixels. Saving as JPEG may apply normal JPEG compression."
      },
      {
        "question": "Are images uploaded?",
        "answer": "No. Cropping happens locally in your browser."
      }
    ]
  },
  {
    "slug": "word-counter",
    "name": "Word Counter",
    "category": "text-tools",
    "description": "Count words, characters, sentences, paragraphs and reading time.",
    "keywords": [
      "words",
      "characters",
      "reading time"
    ],
    "popular": true,
    "addedAt": "2026-11-16",
    "howTo": [
      "Paste or type your text into the Word Counter.",
      "Read the live counts for words, characters, sentences and paragraphs.",
      "Check the estimated reading time below the counts.",
      "Edit your text and watch the counts update as you type."
    ],
    "features": [
      "Word, character (with and without spaces), sentence and paragraph counts",
      "Estimated reading time",
      "Counts update live as you type",
      "Nothing you type is sent to a server"
    ],
    "faqs": [
      {
        "question": "How is reading time calculated?",
        "answer": "Reading time is estimated from the word count using an average adult reading speed of about 200 words per minute. It is a guide, not an exact measurement."
      },
      {
        "question": "Does an empty line count as a paragraph?",
        "answer": "No. Paragraphs are blocks of text separated by blank lines; empty blocks are ignored."
      },
      {
        "question": "Is my text stored?",
        "answer": "No. Counting happens in your browser and your text is not uploaded or saved by ToolNest."
      }
    ]
  },
  {
    "slug": "case-converter",
    "name": "Case Converter",
    "category": "text-tools",
    "description": "Convert text to upper, lower, title or sentence case.",
    "keywords": [
      "uppercase",
      "lowercase",
      "title case"
    ],
    "popular": false,
    "addedAt": "2026-11-18",
    "howTo": [
      "Paste or type your text into the Case Converter.",
      "Choose UPPERCASE, lowercase, Title Case or Sentence case.",
      "Review the converted text.",
      "Copy the result or download it as a text file."
    ],
    "features": [
      "UPPERCASE, lowercase, Title Case and Sentence case",
      "One-click copy of the converted text",
      "Works instantly as you choose a style",
      "Private — text stays in your browser"
    ],
    "faqs": [
      {
        "question": "What is Title Case?",
        "answer": "Title Case capitalises the first letter of each word, which is commonly used for headings and titles."
      },
      {
        "question": "What is Sentence case?",
        "answer": "Sentence case capitalises the first letter of each sentence and leaves the rest in lowercase, except where the original text already had capitals mid-sentence in some implementations — check names after converting."
      },
      {
        "question": "Is my text uploaded?",
        "answer": "No. Conversion runs locally in your browser."
      }
    ]
  },
  {
    "slug": "text-analyzer",
    "name": "Text Analyzer",
    "category": "text-tools",
    "description": "Detailed word, character and sentence statistics with reading time.",
    "keywords": [
      "analyse",
      "statistics",
      "readability"
    ],
    "popular": false,
    "addedAt": "2026-11-20",
    "howTo": [
      "Paste or type your text into the Text Analyzer.",
      "Review word, character and sentence statistics.",
      "Check average sentence length and estimated reading time.",
      "Revise your text and re-check the updated statistics."
    ],
    "features": [
      "Word and character statistics in detail",
      "Sentence count and average sentence length",
      "Estimated reading and speaking time",
      "All analysis runs locally in your browser"
    ],
    "faqs": [
      {
        "question": "How is the Text Analyzer different from the Word Counter?",
        "answer": "The Word Counter focuses on quick counts. The Text Analyzer adds deeper statistics such as average sentence length and speaking time to help you review writing style."
      },
      {
        "question": "Are the statistics exact?",
        "answer": "Counts follow clear rules (for example, words are separated by whitespace), but things like sentence detection depend on punctuation, so treat figures as accurate guides."
      },
      {
        "question": "Is my text sent anywhere?",
        "answer": "No. Analysis is performed on your device."
      }
    ]
  },
  {
    "slug": "json-formatter",
    "name": "JSON Formatter",
    "category": "developer-tools",
    "description": "Format, minify and validate JSON with clear error messages.",
    "keywords": [
      "json",
      "format",
      "validate",
      "minify"
    ],
    "popular": true,
    "addedAt": "2026-11-23",
    "howTo": [
      "Paste your JSON into the input area.",
      "Choose Format to pretty-print it, or Minify to compress it onto one line.",
      "If the JSON is invalid, read the error message to find the problem.",
      "Copy the formatted output."
    ],
    "features": [
      "Pretty-print formatting with consistent indentation",
      "Minify to a single line",
      "Validation with readable error messages",
      "Copy formatted output with one click"
    ],
    "faqs": [
      {
        "question": "What happens if my JSON is invalid?",
        "answer": "The tool shows the parser's error message, which usually points to the position of the problem, such as a missing comma or an unquoted key."
      },
      {
        "question": "Is my JSON uploaded to a server?",
        "answer": "No. Parsing and formatting use your browser's built-in JSON support and run entirely on your device."
      },
      {
        "question": "Does formatting change my data?",
        "answer": "No. Formatting only changes whitespace. Minifying removes whitespace. The data itself is unchanged."
      }
    ]
  },
  {
    "slug": "qr-code-generator",
    "name": "QR Code Generator",
    "category": "everyday-tools",
    "description": "Generate QR codes from text or URLs and download them.",
    "keywords": [
      "qr",
      "code",
      "url"
    ],
    "popular": true,
    "addedAt": "2026-11-25",
    "howTo": [
      "Enter the text or URL you want to encode.",
      "Adjust the available size and colour options if you need to.",
      "Preview the generated QR code.",
      "Download the QR code as an image file."
    ],
    "features": [
      "Generate QR codes from any text or URL",
      "Supported size and colour customisation",
      "Instant preview as you type",
      "Download as a PNG image"
    ],
    "faqs": [
      {
        "question": "What can I put in a QR code?",
        "answer": "Most people encode a website URL, but plain text, Wi-Fi details written as text, or contact text also work. Keep content short for a cleaner, easier-to-scan code."
      },
      {
        "question": "How should I test my QR code?",
        "answer": "Always scan the downloaded code with your own phone before printing or sharing it, and keep good contrast between the code and its background."
      },
      {
        "question": "Is the text I enter sent to a server?",
        "answer": "No. The QR code is generated locally in your browser."
      }
    ]
  },
  {
    "slug": "percentage-calculator",
    "name": "Percentage Calculator",
    "category": "everyday-tools",
    "description": "Calculate percentages, increase, decrease and reverse percentages.",
    "keywords": [
      "percent",
      "percentage",
      "increase"
    ],
    "popular": false,
    "addedAt": "2026-11-27",
    "howTo": [
      "Choose the type of calculation: a simple percentage, percentage increase or decrease, or a reverse percentage.",
      "Enter the numbers for your calculation.",
      "Read the result, shown with the working so you can check it.",
      "Change any number to recalculate instantly."
    ],
    "features": [
      "Find what a percentage of a number is",
      "Percentage increase and decrease between two values",
      "Reverse percentage: find the original value before a percentage change",
      "Clear results you can verify by hand"
    ],
    "faqs": [
      {
        "question": "How do I calculate a percentage increase?",
        "answer": "Find the difference between the two values, divide it by the original value, then multiply by 100. This calculator does that for you and shows the result."
      },
      {
        "question": "What is a reverse percentage?",
        "answer": "It finds the original amount when you only know the final amount after a percentage was added or taken away — for example, the price before VAT was added."
      },
      {
        "question": "Are the calculations stored?",
        "answer": "No. They run in your browser and nothing is sent to a server."
      }
    ]
  },
  {
    "slug": "age-calculator",
    "name": "Age Calculator",
    "category": "everyday-tools",
    "description": "Calculate age from date of birth in years, months and days.",
    "keywords": [
      "age",
      "dob",
      "birthday"
    ],
    "popular": false,
    "addedAt": "2026-11-29",
    "howTo": [
      "Enter the date of birth using the date picker.",
      "Optionally change the 'age at' date, which defaults to today.",
      "Read the age in years, months and days.",
      "Use the result for forms, planning or checking eligibility dates."
    ],
    "features": [
      "Exact age in years, months and days",
      "Optional custom 'age at' date for future or past checks",
      "Handles month lengths and leap years correctly",
      "Private — dates are calculated on your device only"
    ],
    "faqs": [
      {
        "question": "How are months and days calculated?",
        "answer": "The calculator counts full years first, then full months, then the remaining days, taking the real length of each month (including leap-year Februaries) into account."
      },
      {
        "question": "Can I calculate age on a future date?",
        "answer": "Yes. Change the 'age at' date to any date to see the age on that day."
      },
      {
        "question": "Is my date of birth stored?",
        "answer": "No. The calculation runs locally and ToolNest does not collect dates of birth."
      }
    ]
  },
  {
    "slug": "unit-converter",
    "name": "Unit Converter",
    "category": "everyday-tools",
    "description": "Convert length, weight, temperature, volume and more.",
    "keywords": [
      "length",
      "weight",
      "temperature",
      "volume",
      "convert units"
    ],
    "popular": false,
    "addedAt": "2026-11-30",
    "howTo": [
      "Choose a measurement category such as length, weight, temperature or volume.",
      "Select the unit you are converting from and the unit you are converting to.",
      "Enter the value and read the converted result.",
      "Swap the units to convert in the opposite direction."
    ],
    "features": [
      "Length, weight, temperature, volume and other practical units",
      "Swap button to reverse a conversion instantly",
      "Accurate conversion factors, including the temperature formula",
      "Runs locally in your browser"
    ],
    "faqs": [
      {
        "question": "How is temperature converted differently?",
        "answer": "Most units convert by multiplying by a factor, but temperature also needs an offset — for example, °F = °C × 9/5 + 32. The converter applies the correct formula."
      },
      {
        "question": "How accurate are the results?",
        "answer": "Conversions use standard international conversion factors and are rounded sensibly for display, which is suitable for everyday use."
      },
      {
        "question": "Is anything uploaded?",
        "answer": "No. Conversions are calculated on your device."
      }
    ]
  }
];
export const getToolsByCategory = (slug: string) => tools.filter(t => t.category === slug);
export const getTool = (slug: string) => tools.find(t => t.slug === slug);
export const popularTools = tools.filter(t => t.popular);
export const recentTools = [...tools].sort((a, b) => b.addedAt.localeCompare(a.addedAt));
export const getRelatedTools = (slug: string, limit = 4) => {
  const cur = tools.find(t => t.slug === slug);
  if (!cur) return tools.slice(0, limit);
  const same = tools.filter(t => t.category === cur.category && t.slug !== slug);
  const rest = tools.filter(t => t.category !== cur.category);
  return [...same, ...rest].slice(0, limit);
};
export const formatAddedDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
