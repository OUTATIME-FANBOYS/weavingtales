import { content } from '../../content'
import { esc } from '../atoms/html'

export const SiteFooter = () => `<footer class="wrap site-footer">
  <span>${esc(content.footer)}</span>
  <a href="${content.instagram.url}">Instagram</a>
</footer>`
