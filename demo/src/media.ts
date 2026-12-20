export type MediaSlot = { src: string; alt: string; aspectRatio: string; focalPoint: string; caption: string };
export const media = {
  hero: { src: '/images/villa-day.webp', alt: 'Warm stone coastal villa beneath an olive tree, with a pool overlooking the Mediterranean', aspectRatio: '16 / 9', focalPoint: '50% 56%', caption: 'Casa Oliva · The Mediterranean collection' },
  courtyard: { src: '/images/villa-day.webp', alt: 'Olive-tree shade across the villa’s stone terrace and linen loungers', aspectRatio: '4 / 5', focalPoint: '17% 60%', caption: 'A courtyard made for unhurried afternoons.' },
  living: { src: '/images/living.webp', alt: 'Linen seating and an oak coffee table in a sunlit living room opening to the courtyard', aspectRatio: '4 / 3', focalPoint: '50% 55%', caption: 'The living room · Open to the elements' },
  terrace: { src: '/images/villa-day.webp', alt: 'A shaded terrace beside the pool and sea', aspectRatio: '4 / 3', focalPoint: '75% 65%', caption: 'The terrace · A little closer to the sea' },
  retreat: { src: '/images/living.webp', alt: 'A quiet reading corner with natural linen and warm timber', aspectRatio: '4 / 3', focalPoint: '80% 55%', caption: 'The reading room · Space to slow down' },
  material: { src: '/images/material.webp', alt: 'Aged brass lamp and ceramic olive vase on an oak console against sunlit textured plaster', aspectRatio: '4 / 5', focalPoint: '50% 60%', caption: 'Honest materials. Beautiful with time.' },
  dusk: { src: '/images/villa-dusk.webp', alt: 'Casa Oliva at blue hour, warm interior lights reflected in the pool', aspectRatio: '16 / 9', focalPoint: '50% 56%', caption: 'The same place. A different feeling.' },
} satisfies Record<string, MediaSlot>;

// The standalone lab pages use relative URLs. Regenerate their classic script
// with "node scripts/clinic-media.mjs" after changing these entries.
const branchPhotos: Record<string, Record<string, string>> = {
  'talur-road': {
    0: 'National Reference Laboratory entrance', 1: 'Reception and waiting area', 2: 'Main testing floor',
    collection: 'Sample collection chair', corridor: 'Laboratory corridor', evening: 'Building at night',
    instruments: 'Laboratory analysers', meeting: 'Conference room', microbiology: 'Laboratory workspace',
    mindray: 'Mindray analyser', workroom: 'View through the laboratory partition',
  },
  'sn-pete': {
    0: 'Entrance at Kinhal Square', 1: 'Testing bench', 2: 'Reception desk',
    chair: 'Collection chair by the window', seating: 'Patient seating',
  },
  hospete: {
    0: 'Entrance on Bellary Road', 1: 'Reception desk', 2: 'Laboratory interior',
    analyser: 'Benchtop analyser', bench: 'Testing instruments', closeup: 'Automated analyser',
    draw: 'Collection area', seating: 'Waiting room', street: 'Street view of the branch',
  },
  gangavathi: {
    0: 'Street entrance', 1: 'Reception desk', 2: 'Waiting room',
    approach: 'View from the approach', desk: 'Inside the reception area',
    samples: 'Sample collection chair', testing: 'Laboratory testing bench',
  },
  sindhanur: {
    0: 'Reception desk', 1: 'Waiting area', 2: 'Laboratory interior',
    counters: 'Testing equipment', entrance: 'Street entrance',
  },
}
const clinicPhoto = (src: string, caption: string, aspectRatio = '4 / 3'): MediaSlot =>
  ({ src, caption, alt: caption, aspectRatio, focalPoint: '50% 50%' })
const portraits = {
  sneha: 'Dr. Sneha S', bhavana: 'Dr. Bhavana S Nath', bindu: 'Dr. Bindu K M',
  omkar: 'Dr. Omkar Babu K', satish: 'Satish Kumar M', prabhu: 'Dr. Prabhu Kumar P', ravikiran: 'Dr. Ravikiran K R',
}
export const clinicMedia = {
  logo: clinicPhoto('logo.png', 'Siri Diagnostic Lab', '771 / 180'),
  award: clinicPhoto('photos/talur-road-award.webp', 'Karnataka Business Achievers Awards 2025', '4 / 5'),
  portraits: Object.fromEntries(Object.entries(portraits).map(([key, name]) =>
    [key, clinicPhoto(`photos/${key}.webp`, name, '1 / 1')])),
  galleries: Object.fromEntries(Object.entries(branchPhotos).map(([slug, shots]) =>
    [slug, Object.entries(shots).map(([id, label]) => clinicPhoto(`photos/${slug}-${id}.webp`, label))])),
  slides: [
    clinicPhoto('lab7.webp', 'Hospete laboratory'),
    clinicPhoto('lab33.webp', 'Sindhanur laboratory'),
    clinicPhoto('lab14.webp', 'Gangavathi laboratory'),
    clinicPhoto('photos/talur-road-2.webp', 'Talur Road reference lab'),
    clinicPhoto('photos/sn-pete-1.webp', 'S N Pete testing bench'),
  ],
  tours: [
    ['exterior', 'The Talur Road building and entrance'],
    ['departments', 'Corridor leading to the reporting and histopathology rooms'],
    ['workbenches', 'A look around the laboratory workbenches'],
    ['laboratories', 'Glass-fronted rooms in the molecular genetics department'],
  ].map(([file, title]) => clinicPhoto(`tours/${file}.mp4`, title, '9 / 16')),
}
