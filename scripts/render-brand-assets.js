/**
 * Renders the app icon, Android adaptive icon, splash image and favicons from
 * the mark in constants/brand.ts, so the PNGs never drift from the in-app logo.
 *
 *   node scripts/render-brand-assets.js     (needs Playwright with Chromium)
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const root = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(root, "constants/brand.ts"), "utf8");
const str = (key) => src.match(new RegExp(`\\b${key}: "([^"]+)"`))[1];
const volt = str("volt");
const ink = str("ink");
const handleWidth = src.match(/handleWidth: ([\d.]+)/)[1];

/** `scale` is the mark's share of the canvas; `bg` null leaves it transparent. */
function svg(size, scale, bg) {
  const s = (size * scale) / 100;
  // The mark's artwork spans y 9 to 88.5, so centre on that rather than on the grid.
  const x = size / 2 - 50 * s;
  const y = size / 2 - 48.75 * s;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <defs>
      <radialGradient id="g" cx="50%" cy="46%" r="62%"><stop offset="0" stop-color="#262C20"/><stop offset="1" stop-color="${ink}"/></radialGradient>
      <mask id="m"><rect width="100" height="100" fill="#fff"/><path d="${str("keyhole")}" fill="#000"/></mask>
    </defs>
    ${bg ? `<rect width="${size}" height="${size}" fill="url(#g)"/>` : ""}
    <g transform="translate(${x} ${y}) scale(${s})" mask="url(#m)">
      <path d="${str("handle")}" fill="none" stroke="${volt}" stroke-width="${handleWidth}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${str("bell")}" fill="${volt}"/>
    </g>
  </svg>`;
}

const ASSETS = [
  { file: "icon.png", size: 1024, scale: 0.68, bg: true },
  // Android crops adaptive icons to the middle two thirds.
  { file: "adaptive-icon.png", size: 1024, scale: 0.46, bg: false },
  { file: "splash-icon.png", size: 1024, scale: 0.34, bg: false },
  { file: "favicon.png", size: 48, scale: 0.86, bg: true },
  { file: "favicon-32.png", size: 32, scale: 0.9, bg: true },
];

(async () => {
  const browser = await chromium.launch();
  for (const { file, size, scale, bg } of ASSETS) {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    await page.setContent(`<style>*{margin:0}svg{display:block}</style>${svg(size, scale, bg)}`);
    await page.screenshot({ path: path.join(root, "assets/images", file), omitBackground: !bg });
    await page.close();
    console.log(`${file} ${size}x${size}`);
  }
  await browser.close();
})();
