// ---------------------------------------------------------------------------
// All site content lives here. Edit this file to change text, rooms, photos
// and contact details — no component changes needed.
// Items marked TODO are placeholders to replace with the real details.
// ---------------------------------------------------------------------------

export const SITE = {
  name: 'Swami Ramanatha Tourist Home',
  short: 'SRTH',
  city: 'Rameswaram',
  tagline: 'Comfort · Security · Devotion',

  // TODO: real contact details
  phone: '+91 94455 83013',
  phoneHref: '+919445583013', // digits only, with country code (used for tel:)
  whatsapp: '919445583013', // digits only, with country code (used for wa.me)
  email: 'stay@example.com',
  addressLines: [
    'Swami Ramanatha Tourist Home',
    '39, Varthagan Street',
    'Rameswaram 623526',
    'Near Township Office and next to IOB Bank',
  ],
  mapQuery: '39 Varthagan Street, Rameswaram 623526',

  // While true, booking/enquiry forms show a "demo mode" notice because
  // nothing is sent anywhere yet. Set to false once src/services/booking.js
  // is connected to your backend / payment gateway.
  demoMode: true,
};

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/contact', label: 'Contact Us' },
];

export const PILLARS = [
  {
    icon: 'bed',
    title: 'Comfort',
    text: 'Clean, airy rooms and fresh linen, so every pilgrim and family can rest well after a long day of darshan.',
  },
  {
    icon: 'shield',
    title: 'Security',
    text: 'A safe, well-kept stay for families, elders and solo travellers — your belongings and your peace of mind come first.',
  },
  {
    icon: 'lamp',
    title: 'Devotion',
    text: 'Rooted in the spirit of Rameswaram. We understand pilgrim routines, early darshan and the rhythm of the holy island.',
  },
  {
    icon: 'home',
    title: 'Warm Welcome',
    text: 'Hospitality with a smile — and friendly help with temple timings, local transport and what to see.',
  },
];

export const AMENITIES = {
  ac: { label: 'Air conditioning', icon: 'snow' },
  hotwater: { label: 'Hot water', icon: 'water' },
  wifi: { label: 'Free Wi-Fi', icon: 'wifi' },
  tv: { label: 'Television', icon: 'tv' },
  parking: { label: 'Parking', icon: 'parking' },
  cctv: { label: 'CCTV security', icon: 'camera' },
  desk: { label: '24-hour reception', icon: 'clock' },
};

// TODO: replace with the real room types, capacities and rates.
// price: nightly rate in INR, or null to show "Rates on request".
// Photos: drop files into public/images/rooms/<id>.jpg (until then a
// placeholder is shown automatically).
export const ROOMS = [
  {
    id: 'delux-room',
    name: 'Delux Room',
    guests: 2,
    size: '1 extra-large double bed',
    desc: 'A comfortable room for two guests, with one extra-large double bed for a restful stay.',
    amenities: ['ac', 'hotwater', 'wifi', 'tv', 'cctv', 'desk'],
    price: null,
  },
  {
    id: 'family-room',
    name: 'Family Room',
    guests: 4,
    size: '2 extra-large double beds',
    desc: 'A spacious room for up to four guests, with two extra-large double beds for families.',
    amenities: ['ac', 'hotwater', 'wifi', 'tv', 'parking', 'cctv', 'desk'],
    price: null,
  },
];

export const NEARBY = [
  {
    name: 'Ramanathaswamy Temple',
    text: 'One of the Char Dham pilgrimage sites and a revered Jyotirlinga, famed for its magnificent pillared corridors.',
  },
  {
    name: 'Agni Theertham',
    text: 'The sacred seashore where pilgrims traditionally take a holy dip before entering the temple.',
  },
  {
    name: 'Dhanushkodi',
    text: 'The windswept southern tip of the island, where two seas meet beneath an enormous sky.',
  },
  {
    name: 'Pamban Bridge',
    text: 'The celebrated sea bridge that links the island of Rameswaram to the mainland.',
  },
  {
    name: 'Dr. A. P. J. Abdul Kalam Memorial',
    text: 'A memorial in Pei Karumbu honouring the beloved scientist and former President, born on this island.',
  },
  {
    name: 'Gandamadana Parvatham',
    text: 'A small hillock with a shrine said to hold the footprints of Lord Rama, with wide views of the island.',
  },
];

// TODO: add real photos at public/images/gallery/<id>.jpg (or change src).
// Until a file exists, a tasteful placeholder tile is shown.
const g = (id, cat, label, extension = 'jpg') => ({ id, cat, label, src: `/images/gallery/${id}.${extension}` });
export const GALLERY = [
  { id: 'rms-video', cat: 'Videos', label: 'Rameswaram Video', src: '/images/gallery/rms-video.mp4', type: 'video' },
  g('front-view', 'Property', 'Front view', 'jpeg'),
  g('delux-room-1', 'Rooms', 'Delux Room - Bedroom', 'jpeg'),
  g('delux-room-2', 'Rooms', 'Delux Room - Twin Beds', 'jpeg'),
  g('delux-room-3', 'Rooms', 'Delux Room - Bathroom', 'jpeg'),
  g('delux-room-4', 'Rooms', 'Delux Room - Amenities', 'jpeg'),
  g('temple', 'Rameswaram', 'Ramanathaswamy Temple'),
  g('reception', 'Property', 'Reception', 'jpeg'),
  g('family-room-1', 'Rooms', 'Family Room - Bedroom', 'jpeg'),
  g('family-room-2', 'Rooms', 'Family Room - Beds', 'jpeg'),
  g('agni-theertham', 'Rameswaram', 'Agni Theertham'),
  g('corridor', 'Property', 'Corridor', 'jpeg'),
  g('pamban-bridge', 'Rameswaram', 'Pamban Bridge'),
  g('parking', 'Property', 'Parking'),
  g('dhanushkodi', 'Rameswaram', 'Dhanushkodi'),
];
