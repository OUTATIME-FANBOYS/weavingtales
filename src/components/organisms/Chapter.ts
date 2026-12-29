import { esc } from '../atoms/html'
import { Kicker } from '../atoms/Kicker'
import { Numeral } from '../atoms/Numeral'

type ChapterProps = { id: string; number: string; kicker: string; title: string; tint?: 'paper' | 'lilac' }

export const Chapter = ({ id, number, kicker, title, tint }: ChapterProps, body: string) =>
  `<section id="${id}" class="chapter${tint ? ` ${tint}` : ''}">
  <div class="wrap">
    ${Numeral(number)}
    ${Kicker(kicker)}
    <h2>${esc(title)}</h2>
    ${body}
  </div>
</section>`
