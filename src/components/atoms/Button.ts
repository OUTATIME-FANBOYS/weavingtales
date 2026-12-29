import { esc } from './html'

type Variant = 'solid' | 'dashed'

export const Button = (label: string, variant: Variant, attributes = 'type="button"') =>
  `<button class="button ${variant}" ${attributes}>${esc(label)}</button>`

export const LinkButton = (label: string, variant: Variant, href: string) =>
  `<a class="button ${variant}" href="${esc(href)}">${esc(label)}</a>`
