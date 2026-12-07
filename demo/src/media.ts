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
