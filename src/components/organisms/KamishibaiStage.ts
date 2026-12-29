import { scenes } from '../../art/scenes'
import { content } from '../../content'
import { esc } from '../atoms/html'
import { StageControls } from '../molecules/StageControls'
import { StoryCard } from '../molecules/StoryCard'

export function KamishibaiStage() {
  const { tale } = content.ways
  if (tale.length !== scenes.length) throw new Error('Each tale caption needs one drawing in art/scenes.ts')
  return `<div class="stage" role="group" aria-roledescription="story cards" aria-label="A short Kamishibai tale">
  <div class="frame">
    <ol class="window" tabindex="0" aria-label="Story cards. Use the left and right arrow keys.">
      ${tale.map((caption, i) => StoryCard(scenes[i], caption, tale.length - i)).join('\n      ')}
    </ol>
  </div>
  <p class="caption script" aria-live="polite">${esc(tale[0])}</p>
  ${StageControls(tale.length)}
</div>`
}
