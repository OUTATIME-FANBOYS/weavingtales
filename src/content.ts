// All the words on the page. See PLACEHOLDERS.md for what still needs confirming.
export const content = {
  brand: 'weavingtales',
  instagram: { handle: '@weavethetales', url: 'https://www.instagram.com/weavethetales/' },
  nav: [
    { href: '#teller', label: 'The teller' },
    { href: '#ways', label: 'Ways to listen' },
    { href: '#invite', label: 'Invite' },
  ],
  opening: {
    imageAlt: 'weavingtales embroidered in rainbow thread, with a spool and a needle',
    headline: 'Pull up a cushion.',
    intro: 'Stories by Anjali Tiwari, educator, storyteller and trained Kamishibai performer.',
    cue: 'follow the thread ↓',
  },
  teller: {
    kicker: 'The teller',
    title: 'Every tale begins with a single thread.',
    paragraphs: [
      'I am an educator and storyteller, founder of Weaving Tales and Chai aur Kahani, and co-founder of Dhaage.',
      'A good story asks very little of us: a little time and an open ear. I love the quiet just before a tale begins, and the questions that follow long after it ends.',
    ],
  },
  ways: {
    kicker: 'The ways to listen',
    title: 'Slide the cards. Hear a tiny tale.',
    // One caption per drawing in art/scenes.ts, in the same order.
    tale: [
      'A spool of red thread sat on a windowsill, wishing for somewhere to go.',
      'One windy morning, it tipped over the edge and rolled away.',
      'It ran up the hill and down again, and the birds came to see.',
      'Whoever found the thread followed it, until they all sat down together.',
    ],
    items: [
      { colour: '#a32e5c', title: 'Kamishibai', body: 'Japanese paper theatre: picture cards slide through a wooden frame as the story is told.' },
      { colour: '#9a5413', title: 'Chai aur Kahani', body: 'Warm cups, unhurried company and stories passed around the circle.' },
      { colour: '#35704a', title: 'Dhaage', body: 'A shared venture, bringing people together through the threads of their stories.' },
      { colour: '#4f4a94', title: 'For schools', body: 'Story sessions and workshops that invite classrooms to listen, imagine and tell.' },
    ],
  },
  invite: {
    kicker: 'Invite a story',
    title: 'Bring a story to your circle.',
    intro: 'Schools, libraries, festivals and living rooms. Tell me who will be listening.',
    submit: 'Send enquiry',
  },
  footer: 'Weaving Tales · weavingtales.space',
}
