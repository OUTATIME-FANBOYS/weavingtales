import { content } from '../../content'
import { LinkButton } from '../atoms/Button'
import { esc } from '../atoms/html'
import { WayItem } from '../molecules/WayItem'
import { Chapter } from '../organisms/Chapter'
import { EnquiryForm } from '../organisms/EnquiryForm'
import { KamishibaiStage } from '../organisms/KamishibaiStage'
import { Opening } from '../organisms/Opening'
import { SiteFooter } from '../organisms/SiteFooter'
import { SiteHeader } from '../organisms/SiteHeader'

export function StoryPage() {
  const { teller, ways, invite, instagram } = content
  return `${SiteHeader()}
<main>
${Opening()}
${Chapter(
  { id: 'teller', number: '01', kicker: teller.kicker, title: teller.title, tint: 'paper' },
  teller.paragraphs.map((text) => `<p>${esc(text)}</p>`).join('\n') +
    LinkButton(`Follow ${instagram.handle}`, 'dashed', instagram.url),
)}
${Chapter(
  { id: 'ways', number: '02', kicker: ways.kicker, title: ways.title },
  `${KamishibaiStage()}
<ul class="ways">${ways.items.map(WayItem).join('')}</ul>`,
)}
${Chapter(
  { id: 'invite', number: '03', kicker: invite.kicker, title: invite.title, tint: 'lilac' },
  `<p>${esc(invite.intro)}</p>
${EnquiryForm()}`,
)}
</main>
${SiteFooter()}`
}
