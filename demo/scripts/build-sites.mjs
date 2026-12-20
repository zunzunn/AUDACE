import { build } from 'vite'
import { buildClinic } from './build-clinic.mjs'

const clinicProject = process.env.VERCEL_PROJECT_PRODUCTION_URL === 'audace-clinic.vercel.app'
if (clinicProject) {
  buildClinic(new URL('../dist/', import.meta.url))
} else {
  await build()
}
// Preserve the established /clinic/ links in either deployment.
buildClinic(new URL('../dist/clinic/', import.meta.url))
