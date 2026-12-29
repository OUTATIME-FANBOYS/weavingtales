import { bird, cat, person, stitch, tones } from '../../art/shapes'

const { rose, amber, leaf, iris, sky } = tones

export function Procession() {
  const figures = [
    person(70, 96, rose), person(128, 62, amber, true), cat(196, leaf), person(285, 104, iris),
    person(336, 70, sky), person(430, 60, rose, true), person(486, 66, leaf, true), person(545, 56, amber, true),
    person(660, 108, sky), cat(728, amber), person(810, 92, leaf), person(862, 58, iris, true),
    person(948, 100, rose), person(1002, 74, amber), person(1090, 62, sky, true), person(1148, 90, iris),
    bird(380, 62, sky), bird(605, 82, amber), bird(1045, 44, rose),
  ].join('')
  const thread = stitch('M-20 122 C90 150 170 112 260 128 S440 146 560 124 S700 112 790 134 S960 146 1040 122 S1150 116 1220 132', '#a32e5c', 3, 'none', '10 5')
  return `<svg class="procession" aria-hidden="true" viewBox="0 0 1200 150" preserveAspectRatio="xMidYMax slice">${figures}${thread}</svg>`
}
