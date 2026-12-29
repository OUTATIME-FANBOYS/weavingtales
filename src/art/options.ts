export const drawingOptions = [
  { label: 'Spool on a windowsill', value: 'windowsill' },
  { label: 'Thread in the wind', value: 'windy' },
  { label: 'Over the hill with birds', value: 'hill' },
  { label: 'Listeners together', value: 'together' },
] as const

export type Drawing = (typeof drawingOptions)[number]['value']
