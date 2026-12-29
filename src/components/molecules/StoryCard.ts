import { esc } from '../atoms/html'

export const StoryCard = (drawing: string, caption: string, depth: number) =>
  `<li class="card" data-caption="${esc(caption)}" style="z-index: ${depth}">${drawing}<span class="visually-hidden">${esc(caption)}</span></li>`
