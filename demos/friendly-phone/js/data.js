// Shared sample data. All numbers use the 555-01xx range reserved for fiction. Contact "photos" are monogram tones
// standing in for real portraits (set `photo` to an image URL to drop one in).

// AI-generated portraits of fictional people live in assets/people/ (see
// docs/image-prompts.md). A missing file falls back to the monogram.
const P = (key) => `assets/people/${key}.jpg`;

const TONES = {
  rose: ['#F4D9C8', '#D9A184'],
  sky: ['#D5E2EE', '#97B1CB'],
  lilac: ['#E8D8EE', '#BC9BCB'],
  sage: ['#D6E8D3', '#93BC8E'],
  sand: ['#EFE3C8', '#CDB17A'],
  slate: ['#DADFE6', '#A3AEBC'],
  peach: ['#F7DCCB', '#E2A27E'],
  mint: ['#D3EBE6', '#8FC2B6'],
};

// The demo phone belongs to Ruth, 81. Her daughter Sarah (Lily's mom), her son
// Tom (Noah's dad), her granddaughter Emma and her doctor are her favorites.
const DEMO_CONTACTS = [
  { id: 'sarah', name: 'Sarah', full: 'Sarah Bennett', number: '(312) 555-0119', tone: 'lilac', favorite: true, nickname: 'daughter', photo: P('sarah') },
  { id: 'tom', name: 'Tom', full: 'Tom Hale', number: '(312) 555-0163', tone: 'sky', favorite: true, nickname: 'son', photo: P('tom') },
  { id: 'emma', name: 'Emma', full: 'Emma Bennett', number: '(312) 555-0142', tone: 'peach', favorite: true, nickname: 'granddaughter', photo: P('emma') },
  { id: 'lin', name: 'Dr. Lin', full: 'Dr. Grace Lin', number: '(312) 555-0176', tone: 'mint', favorite: true, nickname: 'doctor', photo: P('lin') },
  { id: 'alex', name: 'Alex Carter', number: '(312) 555-0104', tone: 'slate', photo: P('alex') },
  { id: 'ben', name: 'Ben Miller', number: '(312) 555-0131', tone: 'sand', nickname: 'handyman', photo: P('ben') },
  { id: 'carol', name: 'Carol Smith', number: '(312) 555-0158', tone: 'rose', nickname: 'neighbor', photo: P('carol') },
];

// Photos. `from` is who shared it (null: taken on this phone). `scene` picks the
// generated stand-in image used until a real photo exists at `src`.
const F = (key) => `assets/photos/${key}.jpg`;
const DEMO_PHOTOS = [
  { id: 'f1', from: 'sarah', title: 'Lily’s birthday cake', when: 'Today', scene: 'cake', isNew: true, src: F('lily-cake') },
  { id: 'f2', from: 'sarah', title: 'Lily blowing out the candles', when: 'Today', scene: 'candles', isNew: true, src: F('lily-candles') },
  { id: 'f3', from: 'sarah', title: 'Lily and her new bike', when: 'Sunday', scene: 'bike', src: F('lily-bike') },
  { id: 'f4', from: 'tom', title: 'Noah’s first steps', when: 'Yesterday', scene: 'steps', isNew: true, src: F('noah-steps') },
  { id: 'f5', from: 'tom', title: 'Noah at the park', when: 'Last week', scene: 'park', src: F('noah-park') },
  { id: 'f6', from: 'emma', title: 'Graduation day', when: 'June 7', scene: 'grad', src: F('emma-grad') },
  { id: 'f7', from: 'emma', title: 'Emma at the lake', when: 'July 19', scene: 'lake', src: F('emma-lake') },
  { id: 'f8', from: null, title: 'Roses by the fence', when: 'Yesterday', scene: 'roses', src: F('ruth-roses') },
  { id: 'f9', from: null, title: 'Sunset from the porch', when: 'Thursday', scene: 'sunset', src: F('ruth-sunset') },
  { id: 'f10', from: null, title: 'Carol’s tomatoes', when: 'Tuesday', scene: 'tomatoes', src: F('ruth-tomatoes') },
];

export function createDemoData() {
  return {
    contacts: structuredClone(DEMO_CONTACTS),
    photos: structuredClone(DEMO_PHOTOS),
    // Newest first.
    calls: [
      { id: 'c1', who: 'emma', type: 'missed', when: '9:52 AM', seen: false },
      { id: 'c2', who: 'sarah', type: 'missed', when: '9:15 AM', seen: false },
      { id: 'c3', who: 'tom', type: 'outgoing', when: 'Yesterday', seen: true },
      { id: 'c4', who: 'lin', type: 'incoming', when: 'Yesterday', seen: true },
      { id: 'c5', who: 'carol', type: 'incoming', when: 'Tuesday', seen: true },
    ],
    // Most recent first.
    threads: [
      {
        who: 'sarah', unread: 3, when: '10:12 AM', messages: [
          { me: false, text: 'Are we still on for lunch Sunday?' },
          { me: true, text: 'Yes! Noon, at the usual place.' },
          { me: false, text: 'Perfect.' },
          { me: false, text: 'I sent you pictures from Lily’s birthday. Look in Photos!' },
          { me: false, text: 'See you soon, Mom.' },
        ],
      },
      {
        who: 'tom', unread: 2, when: '9:40 AM', messages: [
          { me: false, text: 'Noah took his first steps today!' },
          { me: false, text: 'Call me when you can?' },
        ],
      },
      {
        who: 'emma', unread: 0, when: 'Yesterday', messages: [
          { me: true, text: 'Thank you for the flowers, sweetheart.' },
          { me: false, text: 'Love you, Grandma!' },
        ],
      },
      {
        who: 'lin', unread: 0, when: 'Yesterday', messages: [
          { me: false, text: 'Reminder: your appointment is Thursday at 10 AM.' },
          { me: true, text: 'Thank you. I’ll be there.' },
        ],
      },
      {
        who: 'carol', unread: 0, when: 'Tuesday', messages: [
          { me: true, text: 'Could you water the tomatoes on Saturday?' },
          { me: false, text: 'Sounds good.' },
        ],
      },
    ],
  };
}

// Example owners for "Same simple home, different people": each chooses their own six.
export const PERSONAS = {
  ruth: { places: ['phone', 'messages', 'camera', 'photos', 'navigation', 'weather'], badges: { phone: 2, messages: 5, photos: 3 } },
  zoe: { places: ['phone', 'messages', 'camera', 'photos', 'music', 'games'], badges: { phone: 0, messages: 3, photos: 0 } },
  mark: { places: ['phone', 'messages', 'calendar', 'navigation', 'weather', 'music'], badges: { phone: 1, messages: 0, photos: 0 } },
};

export function toneOf(contact) {
  return TONES[contact.tone] || TONES.slate;
}

export function initials(name) {
  const clean = name.replace(/^Dr\.\s*/, '');
  const parts = clean.split(/\s+/).filter(Boolean);
  return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
}
