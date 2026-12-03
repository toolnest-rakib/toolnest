export interface Category { slug: string; name: string; description: string; icon: string; }
export const categories: Category[] = [
  { slug: 'image-tools', name: 'Image Tools', description: 'Compress, resize, convert and crop images locally in your browser.', icon: 'Image' },
  { slug: 'text-tools', name: 'Text Tools', description: 'Count words, convert case and analyse text quickly and accurately.', icon: 'Type' },
  { slug: 'developer-tools', name: 'Developer Tools', description: 'Format, validate and minify JSON and other developer utilities.', icon: 'Code' },
  { slug: 'everyday-tools', name: 'Everyday Tools', description: 'QR codes, percentages, age and unit conversions for daily tasks.', icon: 'Wrench' },
];
export const getCategory = (slug: string) => categories.find(c => c.slug === slug);
