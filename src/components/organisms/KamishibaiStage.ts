import { scenes } from '../../art/scenes'
import type { Content } from '../../cms/content'
import { esc } from '../atoms/html'
import { StageControls } from '../molecules/StageControls'
import { StoryCard } from '../molecules/StoryCard'

export function KamishibaiStage(content: Content) {
  const { tale } = content.ways
  return `<div class="stage" role="group" aria-roledescription="story cards" aria-label="A short Kamishibai tale">
  <div class="frame">
    <ol class="window" tabindex="0" aria-label="Story cards. Use the left and right arrow keys.">
      ${tale.map(({ caption, drawing }, i) => StoryCard(scenes[drawing], caption, tale.length - i)).join('\n      ')}
    </ol>
  </div>
  <p class="caption script" aria-live="polite">${esc(tale[0].caption)}</p>
  ${StageControls(tale.length)}
</div>`
}
