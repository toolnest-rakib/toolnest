/** Pure unit conversion logic. Linear units convert through a base unit;
 *  temperature uses formulas. Data storage uses binary (1024) convention. No DOM. */
export interface UnitDef { id: string; name: string; symbol: string; toBase?: number; }
export interface UnitCategory { id: string; name: string; baseUnit: string; note?: string; units: UnitDef[]; }

const lin = (id: string, name: string, symbol: string, toBase: number): UnitDef => ({ id, name, symbol, toBase });

export const UNIT_CATEGORIES: UnitCategory[] = [
  { id: 'length', name: 'Length', baseUnit: 'metre', units: [
    lin('mm', 'Millimetre', 'mm', 0.001), lin('cm', 'Centimetre', 'cm', 0.01), lin('m', 'Metre', 'm', 1),
    lin('km', 'Kilometre', 'km', 1000), lin('in', 'Inch', 'in', 0.0254), lin('ft', 'Foot', 'ft', 0.3048),
    lin('yd', 'Yard', 'yd', 0.9144), lin('mi', 'Mile', 'mi', 1609.344), lin('nmi', 'Nautical mile', 'nmi', 1852),
  ]},
  { id: 'weight', name: 'Weight / Mass', baseUnit: 'kilogram', units: [
    lin('mg', 'Milligram', 'mg', 1e-6), lin('g', 'Gram', 'g', 0.001), lin('kg', 'Kilogram', 'kg', 1),
    lin('t', 'Metric tonne', 't', 1000), lin('oz', 'Ounce', 'oz', 0.028349523125), lin('lb', 'Pound', 'lb', 0.45359237),
    lin('st', 'Stone', 'st', 6.35029318),
  ]},
  { id: 'temperature', name: 'Temperature', baseUnit: 'celsius', units: [
    { id: 'c', name: 'Celsius', symbol: '°C' }, { id: 'f', name: 'Fahrenheit', symbol: '°F' }, { id: 'k', name: 'Kelvin', symbol: 'K' },
  ]},
  { id: 'volume', name: 'Volume', baseUnit: 'litre', units: [
    lin('ml', 'Millilitre', 'ml', 0.001), lin('l', 'Litre', 'L', 1), lin('m3', 'Cubic metre', 'm³', 1000),
    lin('tsp', 'Teaspoon (US)', 'tsp', 0.00492892159375), lin('tbsp', 'Tablespoon (US)', 'tbsp', 0.01478676478125),
    lin('floz', 'Fluid ounce (US)', 'fl oz', 0.0295735295625), lin('cup', 'Cup (US)', 'cup', 0.2365882365),
    lin('pt', 'Pint (US)', 'pt', 0.473176473), lin('gal', 'Gallon (US)', 'gal', 3.785411784),
    lin('galuk', 'Gallon (UK)', 'gal UK', 4.54609),
  ]},
  { id: 'area', name: 'Area', baseUnit: 'square metre', units: [
    lin('cm2', 'Square centimetre', 'cm²', 0.0001), lin('m2', 'Square metre', 'm²', 1), lin('ha', 'Hectare', 'ha', 10000),
    lin('km2', 'Square kilometre', 'km²', 1e6), lin('in2', 'Square inch', 'in²', 0.00064516),
    lin('ft2', 'Square foot', 'ft²', 0.09290304), lin('yd2', 'Square yard', 'yd²', 0.83612736),
    lin('acre', 'Acre', 'acre', 4046.8564224), lin('mi2', 'Square mile', 'mi²', 2589988.110336),
  ]},
  { id: 'speed', name: 'Speed', baseUnit: 'metres per second', units: [
    lin('mps', 'Metres per second', 'm/s', 1), lin('kmh', 'Kilometres per hour', 'km/h', 1000 / 3600),
    lin('mph', 'Miles per hour', 'mph', 1609.344 / 3600), lin('kn', 'Knot', 'kn', 1852 / 3600),
    lin('fps', 'Feet per second', 'ft/s', 0.3048),
  ]},
  { id: 'time', name: 'Time', baseUnit: 'second', units: [
    lin('ms', 'Millisecond', 'ms', 0.001), lin('s', 'Second', 's', 1), lin('min', 'Minute', 'min', 60),
    lin('h', 'Hour', 'h', 3600), lin('day', 'Day', 'day', 86400), lin('week', 'Week', 'week', 604800),
    lin('year', 'Year (365 days)', 'yr', 31536000),
  ]},
  { id: 'data', name: 'Data Storage', baseUnit: 'byte', note: 'Binary convention: 1 KB = 1024 bytes, 1 MB = 1024 KB, 1 GB = 1024 MB (the convention operating systems use for storage sizes).', units: [
    lin('bit', 'Bit', 'bit', 0.125), lin('byte', 'Byte', 'B', 1), lin('kb', 'Kilobyte', 'KB', 1024),
    lin('mb', 'Megabyte', 'MB', 1024 ** 2), lin('gb', 'Gigabyte', 'GB', 1024 ** 3), lin('tb', 'Terabyte', 'TB', 1024 ** 4),
    lin('pb', 'Petabyte', 'PB', 1024 ** 5),
  ]},
];

export function getCategory(id: string): UnitCategory | undefined { return UNIT_CATEGORIES.find((c) => c.id === id); }

function toCelsius(value: number, from: string): number {
  if (from === 'c') return value;
  if (from === 'f') return (value - 32) * (5 / 9);
  return value - 273.15; // kelvin
}
function fromCelsius(value: number, to: string): number {
  if (to === 'c') return value;
  if (to === 'f') return value * (9 / 5) + 32;
  return value + 273.15;
}

export function convertUnits(categoryId: string, value: number, fromId: string, toId: string): number | null {
  const cat = getCategory(categoryId);
  if (!cat || !Number.isFinite(value)) return null;
  if (categoryId === 'temperature') return fromCelsius(toCelsius(value, fromId), toId);
  const from = cat.units.find((u) => u.id === fromId);
  const to = cat.units.find((u) => u.id === toId);
  if (!from?.toBase || !to?.toBase) return null;
  return (value * from.toBase) / to.toBase;
}

/** Format with up to 6 decimal places, trimming trailing zeros and float noise
 *  (so 0.1 + 0.2 style results never show as 0.30000000000000004). */
export function formatConverted(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  if (abs >= 1e15 || abs < 1e-6) return n.toExponential(5).replace(/\.?0+e/, 'e');
  return String(parseFloat(n.toFixed(6)));
}
