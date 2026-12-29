import type { Content } from '../../cms/content'
import { LinkButton } from '../atoms/Button'
import { esc } from '../atoms/html'
import { WayItem } from '../molecules/WayItem'
import { Chapter } from '../organisms/Chapter'
import { EnquiryForm } from '../organisms/EnquiryForm'
import { KamishibaiStage } from '../organisms/KamishibaiStage'
import { Opening, type HeroImages } from '../organisms/Opening'
import { SiteFooter } from '../organisms/SiteFooter'
import { SiteHeader } from '../organisms/SiteHeader'

export function StoryPage(content: Content, images: HeroImages) {
  const { teller, ways, invite, instagram } = content
  return `${SiteHeader(content)}
<main>
${Opening(content, images)}
${Chapter(
  { id: 'teller', number: '01', kicker: teller.kicker, title: teller.title, tint: 'paper' },
  teller.html.replace(/^<article>/, '<div class="prose">').replace(/<\/article>$/, '</div>') +
    LinkButton(`Follow ${instagram.handle}`, 'dashed', instagram.url),
)}
${Chapter(
  { id: 'ways', number: '02', kicker: ways.kicker, title: ways.title },
  `${KamishibaiStage(content)}
<ul class="ways">${ways.items.map(WayItem).join('')}</ul>`,
)}
${Chapter(
  { id: 'invite', number: '03', kicker: invite.kicker, title: invite.title, tint: 'lilac' },
  `<p>${esc(invite.intro)}</p>
${EnquiryForm(content)}`,
)}
</main>
${SiteFooter(content)}`
}
