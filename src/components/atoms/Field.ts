import { esc } from './html'

export const Field = (label: string, control: string) => `<label>${esc(label)}${control}</label>`
