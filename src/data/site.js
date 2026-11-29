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
  phone: '+91 00000 00000',
  phoneHref: '+910000000000', // digits only, with country code (used for tel:)
  whatsapp: '910000000000', // digits only, with country code (used for wa.me)
  email: 'stay@example.com',
  addressLines: ['Swami Ramanatha Tourist Home', '[Street / Area]', 'Rameswaram, Tamil Nadu 623526'],
  mapQuery: 'Rameswaram, Tamil Nadu', // TODO: replace with the exact address for a precise map pin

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
    id: 'standard-room',
    name: 'Standard Room',
    guests: 2,
    size: 'Double bed',
    desc: 'A simple, spotless room for couples and solo pilgrims who want a quiet place to rest between darshans.',
    amenities: ['hotwater', 'wifi', 'cctv', 'desk'],
    price: null,
  },
  {
    id: 'deluxe-ac-room',
    name: 'Deluxe AC Room',
    guests: 3,
    size: 'Double bed + extra bed on request',
    desc: 'Cool, comfortable and well appointed — a restful retreat after a day under the Rameswaram sun.',
    amenities: ['ac', 'hotwater', 'wifi', 'tv', 'cctv', 'desk'],
    price: null,
  },
  {
    id: 'family-room',
    name: 'Family Room',
    guests: 4,
    size: 'Two double beds',
    desc: 'Generous space for parents, children and elders to stay together under one roof.',
    amenities: ['ac', 'hotwater', 'wifi', 'tv', 'parking', 'cctv', 'desk'],
    price: null,
  },
  {
    id: 'group-room',
    name: 'Pilgrim Group Room',
    guests: 6,
    size: 'Multiple beds',
    desc: 'Made for pilgrim groups and large families travelling together, with room to rest and keep everyone close.',
    amenities: ['hotwater', 'parking', 'cctv', 'desk'],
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
const g = (id, cat, label) => ({ id, cat, label, src: `/images/gallery/${id}.jpg` });
export const GALLERY = [
  g('front-view', 'Property', 'Front view'),
  g('deluxe-room', 'Rooms', 'Deluxe AC Room'),
  g('temple', 'Rameswaram', 'Ramanathaswamy Temple'),
  g('reception', 'Property', 'Reception'),
  g('family-room', 'Rooms', 'Family Room'),
  g('agni-theertham', 'Rameswaram', 'Agni Theertham'),
  g('corridor', 'Property', 'Corridor'),
  g('standard-room', 'Rooms', 'Standard Room'),
  g('pamban-bridge', 'Rameswaram', 'Pamban Bridge'),
  g('parking', 'Property', 'Parking'),
  g('group-room', 'Rooms', 'Pilgrim Group Room'),
  g('dhanushkodi', 'Rameswaram', 'Dhanushkodi'),
];
