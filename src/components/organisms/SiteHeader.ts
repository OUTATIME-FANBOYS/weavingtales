import type { Content } from '../../cms/content'
import { esc } from '../atoms/html'

export const SiteHeader = (content: Content) => `<header class="wrap site-header">
  <a class="wordmark script" href="#top">${esc(content.brand)}</a>
  <nav aria-label="Main">
    ${content.nav.map(({ href, label }) => `<a href="${href}">${esc(label)}</a>`).join('\n    ')}
  </nav>
</header>`
