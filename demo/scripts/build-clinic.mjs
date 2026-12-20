import { cpSync } from 'node:fs'
import { clinicMedia } from '../src/media.ts'

// Only the live Siri files belong in the build. Exclude intake notes and local legacy mockups.
const paths = new Set([
  'index.html', 'siri.css', 'finder.js', 'branches.js', 'branch.js', 'styles.css', 'branch.css',
  'team.html', 'team.js', 'packages.html', 'packages.js', 'media.js',
  ...Object.keys(clinicMedia.galleries).map(slug => slug + '.html'),
])
function collect(value) {
  if (value.src) paths.add(value.src)
  else Object.values(value).forEach(collect)
}
collect(clinicMedia)
export function buildClinic(output) {
  for (const path of paths) {
    cpSync(new URL('../clinic/' + path, import.meta.url), new URL(path, output))
  }
}
