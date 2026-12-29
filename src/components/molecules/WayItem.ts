import { esc } from '../atoms/html'

export const WayItem = ({ colour, title, body }: { colour: string; title: string; body: string }) =>
  `<li style="--thread: ${colour}"><h3>${esc(title)}</h3><p>${esc(body)}</p></li>`
