import { content } from '../../content'
import { esc } from '../atoms/html'
import { Procession } from './Procession'

export function Opening() {
  const { imageAlt, headline, intro, cue } = content.opening
  return `<section id="top" class="opening">
  <div class="wrap opening-text">
    <img src="/src/assets/hero.webp" srcset="/src/assets/hero-800.webp 800w, /src/assets/hero.webp 1536w" sizes="(max-width: 760px) 100vw, 760px" width="1536" height="1024" alt="${esc(imageAlt)}" fetchpriority="high" />
    <h1>${esc(headline)}</h1>
    <p>${esc(intro)}</p>
    <a class="cue script" href="#teller">${esc(cue)}</a>
  </div>
  ${Procession()}
</section>`
}
