import { config, fields, singleton } from '@keystatic/core'
import { drawingOptions } from './src/art/options'
import { threadOptions } from './src/cms/options'

const text = (label: string, description?: string) =>
  fields.text({ label, description, validation: { isRequired: true } })
const longText = (label: string) => fields.text({ label, multiline: true, validation: { isRequired: true } })

export default config({
  storage:
    import.meta.env.PUBLIC_KEYSTATIC_STORAGE === 'github'
      ? { kind: 'github', repo: 'OUTATIME-FANBOYS/weavingtales' }
      : { kind: 'local' },
  ui: { brand: { name: 'Weaving Tales' } },
  singletons: {
    home: singleton({
      label: 'Home page',
      path: 'content/home/',
      format: { data: 'yaml' },
      schema: {
        opening: fields.object(
          {
            headline: text('Headline'),
            intro: longText('Line under the headline'),
            cue: text('Scroll prompt'),
            imageAlt: text('Artwork description', 'Read aloud to people who cannot see the picture.'),
          },
          { label: 'Opening screen' },
        ),
        tellerTitle: text('The teller: heading'),
        tellerBody: fields.markdoc({
          label: 'The teller: about Anjali',
          // Only what the page can display.
          options: { image: false, table: false, code: false, codeBlock: false, heading: [3] },
        }),
        taleTitle: text('The ways to listen: heading'),
        tale: fields.array(
          fields.object({
            caption: longText('Caption'),
            drawing: fields.select({ label: 'Drawing', options: drawingOptions, defaultValue: 'windowsill' }),
          }),
          { label: 'Story cards', itemLabel: (card) => card.fields.caption.value, validation: { length: { min: 1 } } },
        ),
        ways: fields.array(
          fields.object({
            title: text('Name'),
            body: longText('Description'),
            thread: fields.select({ label: 'Thread colour', options: threadOptions, defaultValue: 'rose' }),
          }),
          { label: 'Ways to listen', itemLabel: (way) => way.fields.title.value },
        ),
        inviteTitle: text('Invite: heading'),
        inviteIntro: longText('Invite: introduction'),
        footer: text('Footer line'),
      },
    }),
  },
})
