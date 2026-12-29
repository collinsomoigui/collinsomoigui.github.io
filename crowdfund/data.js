/* Sample data. The causes, people and amounts are made up. */
const CATS = [['Health', 'first-aid'], ['Food', 'bowl-food'], ['Education', 'graduation-cap'], ['Shelter', 'house-line'], ['Climate', 'leaf'], ['Emergency', 'warning'], ['Water', 'drop'], ['Animals', 'paw-print'], ['Community', 'users-three']];
const PEOPLE = {
  blaze: { name: 'Emmanuel Blaze', about: 'I run a small relief team. We deliver supplies ourselves and share every receipt.', since: 2021 },
  marsh: { name: 'Dana Marsh', about: 'Volunteer coordinator. I find beds, clothes and hot food for families after a fire.', since: 2022 },
  kanke: { name: 'Kanke Parents Group', about: 'Forty parents who got tired of waiting for a new classroom block.', since: 2023 },
  claire: { name: 'Joy Danladi', about: 'Claire’s aunt. I am raising this money for her hearing aids.', since: 2025 },
  pot: { name: 'One Pot Kitchen', about: 'We cook 150 meals a day from a borrowed kitchen.', since: 2020 },
  okuta: { name: 'Okuta Water Committee', about: 'Six neighbours looking after one borehole project.', since: 2024 },
  shelf: { name: 'Open Shelf', about: 'We fill empty school libraries, one shelf at a time.', since: 2022 },
  roll: { name: 'Bimpe Alade', about: 'Physiotherapist. I ask for equipment, never cash for myself.', since: 2023 },
  paws: { name: 'Second Walk Shelter', about: 'A home for 38 dogs until they find a better one.', since: 2019 },
  roots: { name: 'Delta Roots', about: 'Fishing families planting mangroves back.', since: 2021 },
  ada: { name: 'Ada Nwosu', about: 'I make clothes and teach two apprentices.', since: 2025 },
  me: { name: 'Ada Nwosu', about: 'I make clothes and teach two apprentices.', since: 2025 }
};
const CAUSES = [
  { id: 'palisade', title: 'Help victims of Palisade fires', img: 'fire', alt: 'A firefighter on a ladder sprays water into thick orange smoke', tags: ['Emergency', 'Shelter'], by: 'marsh', raised: 4576.75, goal: 5867, days: 52, n: 212, trend: 1,
    story: ['Many families left home with one bag. Some have no home to go back to.', 'We pay for the first two weeks: a bed, clean clothes and hot food. After that we help each family with their forms.'],
    plan: [['Beds for two weeks', 3200], ['Clothes and shoes', 1400], ['Hot food', 1267]], spent: [['Beds for the first 9 families', 1450, '22 Dec']],
    news: [['27 Dec', 'Nine families have beds', 'The first nine families moved in on Saturday. The hostel gave us a lower price, so the money goes further.']] },
  { id: 'claire', title: 'Help Claire hear again', img: 'hear', alt: 'Two hands holding a small hearing aid', tags: ['Health'], by: 'claire', raised: 1586, goal: 2600, days: 78, n: 94, trend: 1,
    story: ['Claire lost most of her hearing after an illness. She is a hairdresser, and she misses talking with her customers.', 'The clinic has tested her, and hearing aids will help. This pays for a pair and three fitting visits.'],
    plan: [['Pair of hearing aids', 2150], ['Three fitting visits', 450]], spent: [],
    news: [['19 Dec', 'The test results are in', 'The clinic says a standard pair is enough. We lowered the target by $400.']] },
  { id: 'tents', title: 'Warm shelter for 40 families', img: 'tents', alt: 'A dirt path beside a row of canvas shelters', tags: ['Shelter', 'Emergency'], by: 'blaze', raised: 6120, goal: 9000, days: 41, n: 301, trend: 1,
    story: ['Forty families are living under canvas, and the nights are getting cold.', 'We buy thick floor mats, blankets and new covers, and fit them with the families.'],
    plan: [['New covers', 5200], ['Floor mats', 2100], ['Blankets', 1700]], spent: [['Covers for 12 shelters', 1560, '18 Dec'], ['Blankets, first load', 850, '24 Dec']],
    news: [['24 Dec', 'First load of blankets', 'One hundred blankets arrived today. The receipt is on this page.']] },
  { id: 'kanke', title: 'Kanke School Building Project', img: 'school', alt: 'The wooden frame of a new school building', tags: ['Education', 'Community'], by: 'kanke', raised: 3250, goal: 4500, days: 13, n: 165,
    story: ['Our children learn in two shifts because there are only three classrooms.', 'The frame of the new block is up. We need the roof before the rain starts.'],
    plan: [['Roof sheets', 2600], ['Windows and doors', 1200], ['Workers', 700]], spent: [['First half of the roof sheets', 1300, '12 Dec']],
    news: [['21 Dec', 'The frame is finished', 'Parents worked three weekends to finish it. Roof next.']] },
  { id: 'bangkok', title: 'Help Bangkok residents in climate disaster', img: 'flood', alt: 'A house with a red roof surrounded by flood water', tags: ['Climate', 'Emergency'], by: 'blaze', raised: 1150.76, goal: 1400, days: 32, n: 58,
    story: ['The water rose overnight and has not gone down. Families are living on the dry end of their homes.', 'We bring clean water, food and sandbags by boat, twice a week.'],
    plan: [['Clean water', 520], ['Food packs', 580], ['Sandbags and boat fuel', 300]], spent: [['Water for one week', 260, '20 Dec']],
    news: [['26 Dec', 'Two trips this week', 'We reached 31 homes. The boat driver now works for free.']] },
  { id: 'meals', title: 'Hot meals for Ajegunle', img: 'food', alt: 'Boxes of pears, apples and oranges', tags: ['Food', 'Community'], by: 'pot', raised: 2140, goal: 3000, days: 21, n: 133,
    story: ['We cook 150 plates every day. Most go to children on their way home from school.', 'This money keeps the pot full until the end of March.'],
    plan: [['Rice, beans and oil', 1900], ['Fruit and vegetables', 700], ['Cooking gas', 400]], spent: [['Food for December', 980, '15 Dec']],
    news: [['23 Dec', 'Fruit is back', 'A market seller now gives us her extra fruit every Friday.']] },
  { id: 'water', title: 'Clean water for Okuta', img: 'water', alt: 'Water splashing out of an old tap', tags: ['Water', 'Health'], by: 'okuta', raised: 5310, goal: 7200, days: 60, n: 188,
    story: ['The nearest clean tap is a forty minute walk.', 'The borehole is drilled. We need a pump, a tank and six taps.'],
    plan: [['Solar pump', 3900], ['Water tank', 1900], ['Taps and pipes', 1400]], spent: [], news: [['16 Dec', 'We hit water', 'Sixty metres down, and it is clean. The lab result came back on Monday.']] },
  { id: 'books', title: 'Fill the shelves in Mushin', img: 'books', alt: 'A tall stack of colourful books', tags: ['Education'], by: 'shelf', raised: 640, goal: 1500, days: 45, n: 47,
    story: ['The library room is painted and the shelves are up. They are empty.', 'Each $5 buys one new book in English or Yoruba.'],
    plan: [['300 books', 1500]], spent: [['First 60 books', 300, '10 Dec']], news: [] },
  { id: 'chairs', title: 'Ten wheelchairs for Ibadan clinic', img: 'chair', alt: 'A black wheelchair beside a tree in a park', tags: ['Health'], by: 'roll', raised: 1975, goal: 2500, days: 9, n: 81,
    story: ['Patients share two chairs. One of them has no brakes.', 'I have a price for ten strong chairs, with spare tyres.'],
    plan: [['Ten wheelchairs', 2300], ['Spare tyres', 200]], spent: [], news: [] },
  { id: 'dogs', title: 'Keep Second Walk open', img: 'dog', alt: 'A brown and black dog looking through a metal gate', tags: ['Animals'], by: 'paws', raised: 880, goal: 1800, days: 27, n: 69,
    story: ['Our rent went up in November. The dogs have nowhere else to go.', 'This covers six months of the difference while we look for a cheaper place.'],
    plan: [['Rent, six months', 1500], ['Vet visits', 300]], spent: [['December rent', 250, '1 Dec']], news: [] },
  { id: 'mangrove', title: 'Plant 2,000 mangroves', img: 'mangrove', alt: 'A single young mangrove tree on a wide shore', tags: ['Climate'], by: 'roots', raised: 1240, goal: 4000, days: 88, n: 52,
    story: ['Fish hide and grow between mangrove roots. When the trees went, the fish went too.', 'Each $2 grows and plants one young tree.'],
    plan: [['Young trees', 2800], ['Boats and tools', 1200]], spent: [], news: [] },
  { id: 'sewing', title: 'Three sewing machines for Ibafo', img: 'sew', alt: 'An old black sewing machine on a wooden table', tags: ['Community', 'Education'], by: 'me', raised: 1310, goal: 1800, days: 24, n: 38,
    story: ['I teach two young women to sew, and we share one machine.', 'With three more, I can take six students and they can earn while they learn.'],
    plan: [['Three machines', 1500], ['Thread and cloth', 300]], spent: [['First machine', 500, '17 Dec']],
    news: [['17 Dec', 'Machine number two is here', 'We bought the first one with your help. It is already busy.']] }
];
const DONORS = [['Ravi K.', 50, 'Stay strong.'], ['Someone kind', 20, ''], ['Lola A.', 10, 'My small part.'], ['Tom W.', 100, 'For the children.'], ['Ngozi E.', 25, ''], ['Someone kind', 15, 'God bless you all.'], ['Mei L.', 40, ''], ['Sam O.', 5, 'I will come back at month end.']];
const PHOTOS = [['sew', 'Sewing machine'], ['books', 'Books'], ['food', 'Fruit boxes'], ['water', 'Water tap'], ['school', 'New building'], ['chair', 'Wheelchair'], ['mangrove', 'Young tree'], ['dog', 'Dog']];
const CREDITS = [['Firefighter', 'Ozzie Stern'], ['Hearing aid', 'GN Group'], ['Shelters', 'Salah Darwish'], ['Building frame', 'Troy Mortier'], ['Flooded house', 'Azim Khan Ronnie'], ['Fruit boxes', 'Max Raber'], ['Water tap', 'Edrin Spahiu'], ['Books', 'Kimberly Farmer'], ['Wheelchair', 'Georgi Kalaydzhiev'], ['Dog', '12photostory'], ['Mangrove', 'Kazuo Ota'], ['Sewing machine', 'Claudio Schwarz']];
const START = () => ({
  user: { name: 'Ada Nwosu', email: 'ada@example.com' }, balance: 120, saved: ['kanke'], quiet: false, tell: { news: true, goal: true, gifts: true }, seen: false, draft: null, made: [], extra: {}, posts: {}, outs: {}, last: 3,
  tx: [
    { id: 't3', kind: 'gift', c: 'tents', amt: 25, fee: 0, from: 'Wallet', day: '24 Dec', note: 'Keep warm.' },
    { id: 't2', kind: 'in', amt: 100, fee: 0, from: 'Sample Bank', day: '20 Dec' },
    { id: 't1', kind: 'gift', c: 'meals', amt: 15, fee: .3, from: 'Card ending 4417', day: '9 Dec', note: '' }
  ],
  alerts: [
    { icon: 'megaphone', text: 'Warm shelter for 40 families shared news: First load of blankets.', go: '#/c/tents', day: '24 Dec' },
    { icon: 'hand-heart', text: 'Ngozi E. gave $25 to your cause.', go: '#/mine/sewing', day: '23 Dec' },
    { icon: 'receipt', text: 'Hot meals for Ajegunle shows how it spent $980.', go: '#/c/meals', day: '15 Dec' }
  ]
});
