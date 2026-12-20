const byId = id => document.getElementById(id)
const photos = clinicMedia.slides
let slide = 0
function changePhoto(step) {
  slide = (slide + step + photos.length) % photos.length
  const {src, alt, caption} = photos[slide]
  byId('photo').src = src
  byId('photo').alt = alt
  byId('caption').textContent = caption
}
byId('prev').onclick = () => changePhoto(-1)
byId('next').onclick = () => changePhoto(1)

function render(rows) {
  byId('list').innerHTML = rows.map((b,i) => {
    const ranked = b.distance !== undefined
    const nearest = ranked && i === 0
    return `<a class="branch-link" href="${b.slug}.html">
      <svg viewBox="0 0 24 24"><path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></svg>
      <span>${b.name}<span class="branch-meta"><strong data-status="${b.slug}">${isOpen(b) ? 'Open now' : 'Closed now'}</strong> · ${b.hours}</span></span>
      ${ranked ? '<b>'+(nearest?'Nearest · ':'')+b.distance.toFixed(1)+' km</b>' : b.slug==='talur-road'?'<b>Main lab</b>':''}
    </a>`
  }).join('')
}
render(branches)

function distance({latitude,longitude}, {lat,lng}) {
  const rad = Math.PI / 180
  const a = Math.sin((lat-latitude)*rad/2)**2 +
    Math.cos(latitude*rad)*Math.cos(lat*rad)*Math.sin((lng-longitude)*rad/2)**2
  return 12742*Math.asin(Math.sqrt(Math.min(1,a)))
}
const locate = byId('locate')
function finish(message, rows = branches) {
  locate.disabled = false
  byId('status').textContent = message
  render(rows)
  byId('branches').focus({preventScroll:true})
  byId('branches').scrollIntoView()
}
locate.onclick = () => {
  const fallback = () => finish('Location unavailable. Choose a branch below or allow location access and try again.')
  if (!navigator.geolocation) return fallback()
  locate.disabled = true
  byId('status').textContent = 'Checking your location…'
  navigator.geolocation.getCurrentPosition(({coords}) => {
    const rows = branches.map(b => ({...b,distance:distance(coords,b)}))
    rows.sort((a,b) => a.distance-b.distance)
    finish('Sorted by approximate straight-line distance. Driving distances may vary.',rows)
  },fallback,{timeout:10000,enableHighAccuracy:true})
}

setInterval(() => {
  for (const row of branches) {
    document.querySelector(`[data-status="${row.slug}"]`).textContent = isOpen(row) ? 'Open now' : 'Closed now'
  }
}, 60000)

byId('specialties').innerHTML = services.map(([title, description]) =>
  `<div><strong>${title}</strong><br>${description}</div>`).join('')
byId('equipment').textContent = equipment
byId('policies').innerHTML = [
  ['Do I need to fast?', fasting],
  ['What payments do you accept?', payments],
  ['How do I arrange home collection?', homeCollection],
  ['How do I get my reports?', reports + ' For report queries, call ' + reportContacts + '.'],
  ['How do I raise a concern?', 'Contact ' + complaints + '.'],
].map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')
