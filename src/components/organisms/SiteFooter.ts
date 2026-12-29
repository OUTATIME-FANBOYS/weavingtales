import type { Content } from '../../cms/content'
import { esc } from '../atoms/html'

export const SiteFooter = (content: Content) => `<footer class="wrap site-footer">
  <span>${esc(content.footer)}</span>
  <a href="${content.instagram.url}">Instagram</a>
</footer>`
