# Photography and replacement guide

All image sources, alt text, aspect ratios, focal points and captions live in `demo/src/media.ts`. Local assets live in `demo/public/images/`. These are generated architectural concepts, not photographs of a real listing. Client names, location, dimensions and the schematic plan are fictional demo content.

## Current assets

| File | Purpose | Approximate size |
| --- | --- | --- |
| villa-day.webp | Opening, courtyard crop and terrace | 376 KB |
| villa-dusk.webp | Matching-camera evening dissolve | 324 KB |
| living.webp | Living room, reading corner and interior study | 380 KB |
| material.webp | Tight oak, brass, linen and plaster study | 288 KB |

All four are generated originals optimized with cwebp at quality 85. Day and dusk share camera framing and architecture; minor generative differences may remain. All required image files are committed locally. Google Fonts remains an external dependency with Georgia and Arial fallbacks.

## Replacing client photography

1. Place optimized WebP/AVIF images in the public images directory.
2. Replace manifest src, alt, focalPoint and caption values.
3. Preserve intentional slot aspect ratios; use focalPoint to control crop.
4. Inspect both the desktop frame and the mobile portrait hero crop.
5. For the evening dissolve, replace both views together with matching architecture, camera position and crop. Use a static evening image if a matching pair is unavailable.

Art direction: 35mm architectural lens, straight verticals, overcast through golden-hour natural light, no HDR glow or wide-angle distortion. Ivory plaster, travertine, oak, brass, olive trees and lived-in linen corners. Include wide elevations and intimate material details. Hero loads eagerly; remaining image elements load lazily with reserved layout space.

Several demo slots deliberately reuse crops. A client shoot should supply distinct room photographs and an accurate corresponding floor plan.
