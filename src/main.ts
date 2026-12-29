import '@fontsource/limelight'
import '@fontsource/story-script'
import '@fontsource-variable/nunito-sans'
import './style.css'
import { initStage } from './stage'

initStage(document.querySelector<HTMLElement>('.stage')!)

const form = document.querySelector<HTMLFormElement>('#enquiry')!
const status = document.querySelector<HTMLParagraphElement>('#form-status')!
const button = form.querySelector('button')!
const endpoint: string | undefined = import.meta.env.VITE_FORM_ENDPOINT

form.addEventListener('submit', async (event) => {
  event.preventDefault()
  if (!endpoint) {
    status.textContent = 'The form is not open yet. Please message @weavethetales on Instagram.'
    return
  }
  button.disabled = true
  status.textContent = 'Sending…'
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    form.reset()
    status.textContent = 'Thank you. Your enquiry is on its way.'
  } catch {
    status.textContent = 'That did not send. Please try again, or message @weavethetales on Instagram.'
  } finally {
    button.disabled = false
  }
})
