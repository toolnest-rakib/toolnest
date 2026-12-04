---
title: "How to Convert Different Units"
description: "Convert length, weight, temperature, volume and more with confidence: how conversion factors work, why temperature is different, and worked examples you can check."
author: "ToolNest Team"
pubDate: 2026-11-28
updatedDate: 2026-12-02
tags: ["everyday", "units"]
featuredImage: "/images/guides/how-to-convert-units.jpg"
relatedTools: ["unit-converter"]
faqs:
  - question: "How do I convert units by hand?"
    answer: "Multiply by the conversion factor that relates the two units. To convert 5 kilometres to miles, multiply by the factor for kilometres to miles (about 0.621371): 5 × 0.621371 = 3.10686 miles. To go the other way, divide by the same factor or multiply by its inverse."
  - question: "Why is temperature converted with a formula instead of a factor?"
    answer: "Because the temperature scales start at different zero points. Zero degrees Celsius is 32 degrees Fahrenheit, so converting needs an offset as well as a scaling: °F = °C × 9/5 + 32. Most other units share a true zero (zero length is zero in every unit), so a simple multiplication is enough."
  - question: "What is the difference between US and imperial measurements?"
    answer: "They share names but not always values. The US gallon is about 3.785 litres, while the imperial (UK) gallon is about 4.546 litres. Miles, inches and pounds agree, but fluid ounces, gallons and some other volume units differ. When a recipe or specification matters, check which system it uses."
---

Units are a translation problem. The distance does not change when a road sign says 5 kilometres instead of 3.1 miles — only the language does. Converting units is translating measurements between those languages, and like translation, it is easy when the languages map neatly onto each other and treacherous in the few places they do not.

This guide explains how conversions work, walks through the categories you will actually meet — length, weight, temperature, volume, area, speed, time and data — and shows checked examples for each. For instant results, the free [Unit Converter](/tools/unit-converter) covers all of these categories in your browser, but the method below means you will never have to trust a converter blindly.

## The core method: multiply by a factor

Almost every conversion is one multiplication. Each pair of units has a **conversion factor**: how many of the target unit equal one of the source unit. One inch is exactly 2.54 centimetres, so:

- Centimetres → inches: divide by 2.54. 10 cm ÷ 2.54 = **3.937 inches**.
- Inches → centimetres: multiply by 2.54. 10 in × 2.54 = **25.4 cm**.

Two habits make hand conversions reliable. First, conversions often chain through a base unit: to turn miles into centimetres you could go miles → metres → centimetres, multiplying at each step. Second, sanity-check the direction. A centimetre is smaller than an inch, so the number of centimetres must be *bigger* than the number of inches for the same length. If your answer moves the wrong way, you multiplied where you should have divided.

## Length

The metric system is built on the metre, with each step a power of ten: 10 millimetres in a centimetre, 100 centimetres in a metre, 1000 metres in a kilometre. Imperial and US customary units use irregular steps instead: 12 inches in a foot, 3 feet in a yard, 1760 yards in a mile. The bridge between the systems is exact by definition: 1 inch = 2.54 cm, and 1 mile = 1.609344 km.

Worked example: a door height of 1.8 metres in feet is 1.8 ÷ 0.3048 = **5.9055 feet** — about 5 feet 11 inches, since 0.9055 × 12 ≈ 10.9 inches. And 5 km in miles: 5 ÷ 1.609344 = **3.10686 miles**, the conversion behind every "5K run" that is a little over three miles.

## Weight and mass

The kilogram is the metric base; the pound is the everyday unit in the US. One pound is exactly 0.45359237 kilograms, so one kilogram is about 2.20462 pounds.

Worked example: 75 kg × 2.20462 = **165.35 pounds** (about 165.3 lb). Going the other way, 10 lb × 0.45359237 = **4.536 kg**. Watch for ounces in recipes and parcels: one ounce is 28.3495 grams, so a 500 g bag of flour is about 17.6 ounces. (Strictly, kilograms measure mass and pounds are often used for weight; for everything on Earth outside a physics exam, converting between them as above is the accepted practice.)

## Temperature: the exception

Temperature is the famous special case, because the scales disagree about zero. Celsius sets 0° at water's freezing point; Fahrenheit sets it 32 degrees lower. So conversion needs a scaling *and* a shift:

- **°F = °C × 9/5 + 32.** Check with boiling water: 100 × 9/5 + 32 = 180 + 32 = **212°F**. ✓
- **°C = (°F − 32) × 5/9.** A warm day of 72°F: (72 − 32) × 5/9 = 40 × 5/9 = **22.22°C**. ✓
- **Kelvin** starts at absolute zero and uses Celsius-sized degrees: K = °C + 273.15, so 0°C = 273.15 K. Kelvin never takes a degree symbol and never goes negative.

A curiosity that doubles as a check: −40 is the same temperature on both scales. −40 × 9/5 + 32 = −72 + 32 = −40. If your conversion of a very cold temperature lands near −40 on both sides, it is probably right.

## Volume, area, speed, time and data

**Volume** hides the nastiest trap in everyday conversion: the gallon is not one thing. A US gallon is 3.78541 litres; an imperial (UK) gallon is 4.54609 litres. Two litres of water is 2000 millilitres everywhere, but in US gallons it is 2 ÷ 3.78541 = **0.528 gallons** — a noticeably different answer from the imperial figure. Recipes, fuel economy and aquarium advice all cross this border; always ask *which* gallon.

**Area** conversions square the length factor, which surprises people. One square metre is not 3.28 square feet (that is the *length* conversion); it is 3.28084² = **10.7639 square feet**. Whenever units are squared or cubed, square or cube the factor too.

**Speed** combines two conversions at once. 100 km/h in miles per hour: 100 ÷ 1.609344 = **62.14 mph**. Metres per second to km/h is a tidy ×3.6.

**Time** is mostly familiar (60 seconds, 60 minutes, 24 hours) until weeks, months and years appear — a "month" has no fixed length, which is why serious time calculations work in days or seconds and treat months as calendar objects, exactly as in [How to Calculate Your Age](/guides/how-to-calculate-your-age).

**Data storage** has its own two-crowns problem. In the binary convention used by operating systems, 1 kilobyte = 1024 bytes, 1 megabyte = 1024 KB, and 1 gigabyte = 1024 MB. In the decimal convention used by drive manufacturers and network speeds, each step is 1000. Both are "correct" in context; ToolNest's converter uses the binary (1024) convention and says so, which is why a drive can honestly be sold as 500 GB and show as about 465 GB in your computer.

## Common mistakes to avoid

**Multiplying when you should divide.** Use the size check: converting into a smaller unit must produce a larger number, and vice versa. If it does not, the operation is backwards.

**Applying a factor to squared or cubed units.** Area and volume factors are the length factor raised to the same power, as the square-metre example shows.

**Forgetting the temperature offset.** 20°C is not 36°F (20 × 9/5 alone); the +32 makes it 68°F. Temperature is the one common conversion where the factor alone is wrong.

**Mixing US and imperial volumes.** Gallons and fluid ounces differ across the Atlantic. Identify the system before you calculate, especially for recipes and fuel.

**Rounding mid-calculation.** Keep digits until the end, then round the answer to something sensible. A result like 3.10686 miles is honest; reporting 3.1068559612 miles pretends your input was measured to atomic precision.

Convert with the right factor, square it for areas, add the offset for temperature, and sanity-check every answer against the size of the units involved — with those four habits, unit conversion becomes a translation you can trust, whether you do it by hand or let the converter do the arithmetic.
