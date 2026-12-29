import type { Content } from '../../cms/content'
import { esc } from '../atoms/html'
import { Procession } from './Procession'

export type HeroImages = { large: string; small: string }

export function Opening(content: Content, images: HeroImages) {
  const { imageAlt, headline, intro, cue } = content.opening
  return `<section id="top" class="opening">
  <div class="wrap opening-text">
    <img src="${images.large}" srcset="${images.small} 800w, ${images.large} 1536w" sizes="(max-width: 760px) 100vw, 760px" width="1536" height="1024" alt="${esc(imageAlt)}" fetchpriority="high" />
    <h1>${esc(headline)}</h1>
    <p>${esc(intro)}</p>
    <a class="cue script" href="#teller">${esc(cue)}</a>
  </div>
  ${Procession()}
</section>`
}
