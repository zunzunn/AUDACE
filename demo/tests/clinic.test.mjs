import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { clinicMedia } from '../src/media.ts'

const clinic = file => new URL('../clinic/' + file, import.meta.url)
const read = file => readFileSync(clinic(file), 'utf8')
const { branches, isOpen, whatsappLink } = runInNewContext(
  read('branches.js') + '\n;({ branches, isOpen, whatsappLink })'
)
const [main, pete, ...others] = branches

test('Five Siri profiles retain the supplied map pins, mobile numbers and branch registrations', () => {
  const expected = [
    ['talur-road', '7844998844', '7844998844', 15.156469, 76.9279085, 'BEL00787ALMDL', undefined],
    ['sn-pete', '9482931334', '9482931334', 15.1472417, 76.9347277, 'BEL00763ALMDL', undefined],
    ['hospete', '9900553734', '9900553734', 15.2658823, 76.3960427, 'VIJ00361ALMDL', '209010'],
    ['gangavathi', '9482330735', '9482330735', 15.4350429, 76.5365493, 'KPL00457ALMDL', '212154'],
    ['sindhanur', '9900213195', '9900213195', 15.76424, 76.756073, 'RCR00922ALMDL', '221630'],
  ]
  assert.equal(branches.length, expected.length)
  branches.forEach((b, index) => {
    assert.deepEqual([b.slug, b.phone, b.whatsapp, b.lat, b.lng, b.registration[0], b.waste?.[0]], expected[index])
    assert.ok(read(b.slug + '.html').includes('tel:+91' + b.phone))
    const url = new URL(whatsappLink(b, 'Please confirm.'))
    assert.equal(url.pathname, '/91' + expected[index][2])
    assert.ok(url.searchParams.get('text').includes(b.name))
  })
})

test('IST branch hours respect Sunday closing, midnight and separate sample collection windows', () => {
  const at = time => new Date('2026-12-20T' + time + ':00+05:30')
  for (const time of ['00:00', '06:59', '07:00', '15:59', '16:00', '22:59', '23:00', '23:59']) {
    assert.equal(isOpen(main, at(time)), true)
    assert.equal(isOpen(pete, at(time)), time >= '07:00' && time < '16:00')
    for (const b of others) assert.equal(isOpen(b, at(time)), time >= '07:00' && time < '23:00')
  }
  assert.equal(isOpen(pete, new Date('2026-12-19T20:59:00+05:30')), true)
  assert.equal(isOpen(pete, new Date('2026-12-19T21:00:00+05:30')), false)
  assert.equal(pete.collection, '7 am – 4 pm')
  for (const b of [main, ...others]) assert.equal(b.collection, '7 am – 11 pm')
})

test('Standalone media matches the manifest, stays branch-specific and exists on disk', () => {
  assert.equal(JSON.stringify(runInNewContext(read('media.js') + '\n;clinicMedia')), JSON.stringify(clinicMedia))
  for (const b of branches) {
    for (const photo of clinicMedia.galleries[b.slug]) assert.ok(photo.src.startsWith('photos/' + b.slug + '-'))
  }
  assert.deepEqual(clinicMedia.slides.map(s => [s.src, s.caption]), [
    ['lab7.webp', 'Gangavathi laboratory'], ['lab33.webp', 'Sindhanur laboratory'],
    ['lab14.webp', 'Hospete laboratory'], ['photos/talur-road-2.webp', 'Talur Road reference lab'],
    ['photos/sn-pete-1.webp', 'S N Pete testing bench'],
  ])
  function checkMedia(obj) {
    if (obj.src) assert.ok(existsSync(clinic(obj.src)), obj.src)
    else Object.values(obj).forEach(checkMedia)
  }
  checkMedia(clinicMedia)
})
