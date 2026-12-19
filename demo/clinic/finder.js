const byId = id => document.getElementById(id)
const photos = [['lab7','Gangavathi'], ['lab33','Sindhanur'], ['lab14','Hospete']]
let slide = 0
function changePhoto(step) {
  slide = (slide + step + photos.length) % photos.length
  const [file, city] = photos[slide]
  byId('photo').src = file + '.webp'
  byId('photo').alt = 'Testing instruments at ' + city
  byId('caption').textContent = city + ' lab'
}
byId('prev').onclick = () => changePhoto(-1)
byId('next').onclick = () => changePhoto(1)

function render(rows) {
  byId('list').innerHTML = rows.map((b,i) => {
    const ranked = b.distance !== undefined
    const nearest = ranked && i === 0
    return `<details ${nearest ? 'open' : ''}>
      <summary><svg viewBox="0 0 24 24"><path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></svg>
      <span>${b.name}</span>
      ${ranked ? '<b>'+(nearest?'Nearest · ':'')+b.distance.toFixed(1)+' km</b>' : b===branches[0]?'<b>Main lab</b>':''}</summary>
      <div class="info">${b.address}<br>${b.hours || 'Daily 7 am – 11 pm'}
      <div><a href="tel:+91${b.phone}">Call ${b.phone}</a>
      <a href="https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}">Get directions ↗</a></div></div>
    </details>`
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
