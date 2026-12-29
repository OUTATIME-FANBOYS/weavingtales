import { Button } from '../atoms/Button'

export const StageControls = (total: number) => `<div class="controls">
  ${Button('Back', 'dashed', 'type="button" data-step="-1" disabled')}
  <span class="count">1 of ${total}</span>
  ${Button('Next card', 'solid', 'type="button" data-step="1"')}
</div>`
