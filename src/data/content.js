// Central content source for the Silverstone Media Solutions site.
// All copy and business data lives here so it is easy to update.

export const company = {
  name: 'Silverstone Media Solutions',
  shortName: 'Silverstone Media',
  legalName: 'Silverstone Media Solutions Ltd.',
  tagline: 'Wholesale Photographic Printers',
  intro:
    'An Irish wholesale company that installs, supplies and services photo printers, ID stations, photo kiosks, event printers, paper media and accessories — a complete photographic solution for pharmacy, retail and event businesses.',
  registration: '391964',
  vat: 'IE 6411964K',
}

export const contact = {
  phone: '+353 (0)1 282 3688',
  phoneHref: 'tel:+35312823688',
  email: 'info@silverstonemedia.ie',
  emailHref: 'mailto:info@silverstonemedia.ie',
  address: {
    lines: ['Shankill Business Centre', 'Station House', 'Shankill', 'Dublin D18 N1N2', 'Ireland'],
    mapsHref:
      'https://www.google.com/maps/search/?api=1&query=Shankill+Business+Centre+Station+House+Shankill+Dublin+D18+N1N2',
  },
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
  },
  hours: 'Monday to Friday, 9:00am – 5:00pm',
}

export const nav = [
  { label: 'Products', href: '#products' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Support', href: '#support' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const stats = [
  { value: '4', label: 'Product categories' },
  { value: '15+', label: 'Years serving Ireland' },
  { value: '4', label: 'Leading print brands' },
  { value: 'Mon–Fri', label: 'Helpdesk support' },
]

// Product categories — mirrors the original catalogue structure.
export const categories = [
  {
    id: 'consumables',
    name: 'Consumables',
    blurb:
      'Inkjet supplies, dye-sublimation media and photographic paper to keep every machine producing flawless prints.',
    items: ['Inkjet', 'Dye-Sub Media', 'Photographic Paper'],
    accent: 'cyan',
  },
  {
    id: 'printers',
    name: 'Printers',
    blurb:
      'Dye-sub, inkjet and wet-lab printers supplied, installed and serviced for retail counters and busy print rooms.',
    items: ['Dye-Sub', 'Inkjet', 'Wet Lab'],
    accent: 'indigo',
  },
  {
    id: 'kiosks',
    name: 'Photo Kiosks',
    blurb:
      'Self-service photo kiosks and ID stations that let your customers print, order and personalise in-store.',
    items: ['Photo Kiosks', 'ID Stations', 'Order Terminals'],
    accent: 'violet',
  },
  {
    id: 'miscellaneous',
    name: 'Miscellaneous',
    blurb:
      'Everything around the print — frames, packaging, photo panels and stretcher bars to finish and present the product.',
    items: ['Photo Frames', 'Photo Packaging', 'Photo Panels', 'Stretcher Bars'],
    accent: 'pink',
  },
]

export const solutions = [
  {
    title: 'Pharmacy & retail',
    text: 'Turn-key photo counters and kiosks that add a profitable print service to your shop floor, fully supported.',
    icon: 'store',
  },
  {
    title: 'Event companies',
    text: 'Fast, reliable event printers and dye-sub media for on-site printing at weddings, parties and corporate events.',
    icon: 'event',
  },
  {
    title: 'ID & passport',
    text: 'Compliant ID stations and printers for passport, visa and identity photos produced to specification in minutes.',
    icon: 'id',
  },
  {
    title: 'Install & service',
    text: 'We deliver, install and maintain your hardware — and keep it running with genuine consumables and spares.',
    icon: 'wrench',
  },
]

export const brands = [
  { name: 'Citizen', note: 'Dye-sub event printers' },
  { name: 'Epson', note: 'Inkjet & wet-lab systems' },
  { name: 'Innova', note: 'Fine-art & photo media' },
  { name: 'Mitsubishi', note: 'Photo kiosks & printers' },
]

export const supportPoints = [
  {
    title: 'Helpdesk you can reach',
    text: 'Call our technical helpdesk Monday to Friday, 9:00am to 5:00pm, and speak to someone who knows your hardware.',
  },
  {
    title: 'Remote diagnostics',
    text: 'Where possible we log in to your kiosk or ID station remotely and resolve the issue online — no waiting for a callout.',
  },
  {
    title: 'Genuine consumables',
    text: 'Reorder media, ink and paper that is matched to your machine so quality and reliability never slip.',
  },
]
