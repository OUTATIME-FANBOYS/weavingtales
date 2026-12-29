import { esc } from './html'

export const Kicker = (text: string) => `<p class="script kicker">${esc(text)}</p>`
