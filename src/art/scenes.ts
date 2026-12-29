// Drawings that a story card can use. Their names in the editor are in options.ts.
import type { Drawing } from './options'
import { bird, cat, disc, person, spool, stitch, tones } from './shapes'

const scene = (inner: string, sky: string) =>
  `<svg aria-hidden="true" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice"><rect width="400" height="260" fill="${sky}"/>${inner}</svg>`

const ground = (fill: string, line: string) =>
  stitch('M-10 210 C90 196 190 224 290 206 S380 204 410 212 L410 270 L-10 270Z', line, 3, fill)

const windowsill = scene(
  '<rect x="90" y="40" width="220" height="150" rx="8" fill="#c9e3f2" stroke="#7a4a1e" stroke-width="6"/>' +
    stitch('M200 40 V190 M90 115 H310', '#7a4a1e', 4, 'none', 'none') +
    disc(266, 76, 18, '#ffe39a', '#9a5413') +
    '<rect x="70" y="190" width="260" height="16" rx="6" fill="#d9a86c"/>' +
    spool(150, 156),
  '#fbeada',
)

const windy = scene(
  ground('#cfe6cb', '#35704a') +
    stitch('M30 70 C90 50 130 90 190 70 M60 110 C120 92 170 128 250 100 M230 46 C280 30 320 62 372 44', '#2f6485', 3) +
    spool(280, 178) +
    stitch('M254 180 C200 230 150 150 100 200 S30 190 -10 160', '#a32e5c', 4, 'none', '10 5'),
  '#e3f0f8',
)

const hill = scene(
  stitch('M-10 230 C80 90 190 90 270 230Z', '#35704a', 3, '#cfe6cb') +
    ground('#e5f1e3', '#35704a') +
    stitch('M-10 224 C80 170 110 110 160 122 S230 210 300 196 S370 140 410 150', '#a32e5c', 4, 'none', '10 5') +
    bird(285, 90, tones.iris) +
    bird(335, 62, tones.amber) +
    spool(345, 175),
  '#fbeada',
)

const together = scene(
  disc(330, 56, 24, '#fff3cf', '#9a5413') +
    ground('#d9d4f2', '#4f4a94') +
    `<g transform="translate(0 92)">${person(110, 88, tones.rose)}${person(165, 62, tones.amber, true)}${cat(230, tones.sky)}${person(300, 72, tones.leaf, true)}</g>` +
    stitch('M-10 236 C100 214 180 252 260 232 S360 224 410 238', '#a32e5c', 4, 'none', '10 5'),
  '#ebe7f6',
)

export const scenes: Record<Drawing, string> = { windowsill, windy, hill, together }
