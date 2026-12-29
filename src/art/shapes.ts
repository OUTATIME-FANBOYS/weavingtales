// Stitched SVG primitives and figures shared by the procession and the story cards.
export type Tone = { fill: string; line: string }

export const tones = {
  rose: { fill: '#f7c9d8', line: '#a32e5c' },
  amber: { fill: '#fbdcb4', line: '#9a5413' },
  leaf: { fill: '#cfe6cb', line: '#35704a' },
  iris: { fill: '#d9d4f2', line: '#4f4a94' },
  sky: { fill: '#c9e3f2', line: '#2f6485' },
} satisfies Record<string, Tone>

export const stitch = (d: string, line: string, width = 3, fill = 'none', dash = '7 4') =>
  `<path d="${d}" fill="${fill}" stroke="${line}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash}"/>`

export const disc = (x: number, y: number, r: number, fill: string, line: string) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${line}" stroke-width="2.5" stroke-dasharray="5 3"/>`

/** A listener whose base sits on y = 130. */
export function person(x: number, height: number, { fill, line }: Tone, sitting = false) {
  const top = 130 - height
  const r = height > 70 ? 13 : 11
  const neck = top + 2 * r
  const w = height * (sitting ? 0.42 : 0.3)
  const body = `M${x} ${neck} C${x - w * 0.5} ${neck + 6} ${x - w} 118 ${x - w} 130 L${x + w} 130 C${x + w} 118 ${x + w * 0.5} ${neck + 6} ${x} ${neck}Z`
  return disc(x, top + r, r, '#f6d9c6', line) + stitch(body, line, 2.5, fill, '6 3')
}

export const cat = (x: number, { fill, line }: Tone) =>
  stitch(`M${x - 18} 130 C${x - 20} 104 ${x + 14} 104 ${x + 14} 130Z`, line, 2.5, fill, '5 3') +
  disc(x + 14, 104, 10, fill, line) +
  stitch(`M${x + 7} 97 L${x + 8} 88 L${x + 14} 95 L${x + 21} 88 L${x + 21} 98`, line, 2.5, fill, '4 2') +
  stitch(`M${x - 18} 128 C${x - 38} 126 ${x - 34} 108 ${x - 26} 106`, line, 3)

export const bird = (x: number, y: number, { fill, line }: Tone) =>
  stitch(`M${x - 14} ${y} C${x - 8} ${y + 14} ${x + 14} ${y + 12} ${x + 14} ${y - 4} C${x + 4} ${y - 10} ${x - 4} ${y - 6} ${x - 14} ${y}Z`, line, 2.5, fill, '4 2') +
  stitch(`M${x + 14} ${y - 4} L${x + 23} ${y - 2} L${x + 13} ${y + 2}`, line, 2.5)

export function spool(x: number, y: number) {
  let out = `<rect x="${x - 26}" y="${y - 34}" width="52" height="56" rx="6" fill="#f7c9d8"/>`
  for (let i = 0; i < 6; i++) out += stitch(`M${x - 26} ${y - 26 + i * 9} L${x + 26} ${y - 31 + i * 9}`, '#a32e5c', 3, 'none', 'none')
  for (const top of [y - 44, y + 22]) out += `<rect x="${x - 36}" y="${top}" width="72" height="12" rx="5" fill="#d9a86c" stroke="#7a4a1e" stroke-width="2"/>`
  return out
}
