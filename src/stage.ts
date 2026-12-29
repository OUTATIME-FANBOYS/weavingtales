// Kamishibai stage: the front card is pulled out to the side to reveal the next.
export function initStage(stage: HTMLElement) {
  const view = stage.querySelector<HTMLElement>('.window')!
  const cards = [...view.querySelectorAll<HTMLElement>('.card')]
  const caption = stage.querySelector<HTMLElement>('.caption')!
  const count = stage.querySelector<HTMLElement>('.count')!
  const back = stage.querySelector<HTMLButtonElement>('[data-step="-1"]')!
  const next = stage.querySelector<HTMLButtonElement>('[data-step="1"]')!
  const last = cards.length - 1
  let index = 0

  function show(target: number) {
    index = Math.max(0, Math.min(last, target))
    cards.forEach((card, i) => card.classList.toggle('gone', i < index))
    caption.textContent = cards[index].dataset.caption ?? ''
    count.textContent = `${index + 1} of ${cards.length}`
    back.disabled = index === 0
    next.textContent = index === last ? 'Tell it again' : 'Next card'
  }

  back.addEventListener('click', () => show(index - 1))
  next.addEventListener('click', () => show(index === last ? 0 : index + 1))
  view.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    show(index + (event.key === 'ArrowRight' ? 1 : -1))
  })

  let startX: number | null = null
  let moving: HTMLElement | null = null

  function release() {
    moving?.classList.remove('dragging')
    if (moving) moving.style.transform = ''
    moving = null
    startX = null
  }

  view.addEventListener('pointerdown', (event) => {
    startX = event.clientX
    view.setPointerCapture(event.pointerId)
  })
  view.addEventListener('pointermove', (event) => {
    if (startX === null) return
    const dx = event.clientX - startX
    // Dragging left pulls the front card out; dragging right brings the last one back.
    const card = dx < 0 ? (index < last ? cards[index] : null) : (cards[index - 1] ?? null)
    if (moving && moving !== card) {
      moving.classList.remove('dragging')
      moving.style.transform = ''
    }
    moving = card
    if (!card) return
    card.classList.add('dragging')
    card.style.transform = dx < 0 ? `translateX(${dx}px)` : `translateX(min(0px, calc(-102% + ${dx}px)))`
  })
  view.addEventListener('pointerup', (event) => {
    const dx = startX === null ? 0 : event.clientX - startX
    release()
    if (Math.abs(dx) > view.clientWidth * 0.18) show(index + (dx < 0 ? 1 : -1))
  })
  view.addEventListener('pointercancel', release)
}
