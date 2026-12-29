// Reads the page content that Keystatic saves in content/.
import { createReader } from '@keystatic/core/reader'
import Markdoc from '@markdoc/markdoc'
import config from '../../keystatic.config'
import { tones } from '../art/shapes'
import { site } from '../site'

export async function loadContent() {
  const reader = createReader(process.cwd(), config)
  const home = await reader.singletons.home.readOrThrow({ resolveLinkedFiles: true })
  const tellerHtml = Markdoc.renderers.html(Markdoc.transform(home.tellerBody.node))
  return {
    ...site,
    opening: home.opening,
    teller: { ...site.teller, title: home.tellerTitle, html: tellerHtml },
    ways: {
      ...site.ways,
      title: home.taleTitle,
      tale: home.tale,
      items: home.ways.map(({ title, body, thread }) => ({ title, body, colour: tones[thread].line })),
    },
    invite: { ...site.invite, title: home.inviteTitle, intro: home.inviteIntro },
    footer: home.footer,
  }
}

export type Content = Awaited<ReturnType<typeof loadContent>>
