const branch = branches.find(row => location.pathname.endsWith('/'+row.slug+'.html'))
const {slug, name, phone, address, lat, lng, hours, collection, profile, registration, waste} = branch
const main = slug === 'talur-road'
const pete = slug === 'sn-pete'
const maps = 'https://www.google.com/maps/dir/?api=1&destination='+lat+','+lng
const chat = whatsappLink(branch, 'I would like to ask about testing.')
const call = `<a class="link-underline" href="tel:+91${phone}">+91 ${phone.slice(0,5)} ${phone.slice(5)}</a>`
const back = '<a class="btn btn--neutral btn--compact" href="index.html#branches">All branches</a>'
const images = clinicMedia.galleries[slug]
const doctors = [
  ['sneha', main ? 'Full-time consultant pathologist' : 'Visiting pathologist',
    'MBBS, MD (Pathology), PDCC (Onco-Pathology)', main ? '9 am – 6 pm' : 'As scheduled', 'Over 10 years · Medical council registration 90240']
]
if (main) doctors.push(
  ['bindu', 'Consultant pathologist', 'MBBS, MD (Pathology), Fellowship in Onco-Pathology (Kidwai)', 'As scheduled', 'Over 25 years'],
  ['bhavana', 'Consultant microbiologist', 'MBBS, MD (Microbiology)', 'As scheduled', 'Over 25 years']
)
const packageURL = 'packages.html?branch=' + slug
const floorGuide = `<details><summary>Talur Road floor directory</summary>
  <p><strong>Ground floor</strong> — Reception, waiting area, phlebotomy, FNAC, biochemistry, immunology, hematology, clinical pathology, manager and managing director offices and washrooms.</p>
  <p><strong>First floor</strong> — Advanced microbiology, infectious serology, histopathology, oncopathology and consultant rooms for pathology and microbiology. Staff areas include inoculation, media preparation, sterilisation, sectioning, staining, grossing, slide storage, marketing, accounts, telephone support, stores and staff room.</p>
  <p><strong>Second floor</strong> — Immunofluorescence dark room, molecular genetics (changing areas, nucleic acid extraction, master mix, template addition and RT-PCR), chairman, CFO, CEO, administrator and accounts offices.</p>
</details>`
const records = `<p><strong>Karnataka Private Medical Establishment (KPME)</strong><br>
  Medical diagnostic laboratory · ${branch.district} district<br>
  Registration ${registration[0]} · Issued ${registration[1]} · Valid until ${registration[2]}</p>
  ${waste ? `<p><strong>Karnataka State Pollution Control Board</strong><br>
  Biomedical waste authorisation ${waste[0]} · PCB ID ${waste[1]}<br>
  ${waste[3]} · Issued ${waste[2]}</p>
  <p>For monthly biomedical waste records and annual reports, contact <a href="mailto:admin@siridiagnostics.com">admin@siridiagnostics.com</a>.</p>` : ''}`
function section(id,label,title,body) {
  return `<section id="${id}" class="section"><div class="container grid-12">
    <div class="section-intro"><span class="eyebrow">${label}</span><h2 class="section-title">${title}</h2></div>
    <div class="section-body">${body}</div></div></section>`
}
function credential(label,value,note) {
  return `<div class="hero-credentials__item"><div class="hero-credentials__label">${label}</div>
  <div class="hero-credentials__value">${value}</div><div class="hero-credentials__note">${note}</div></div>`
}
document.querySelector('#branch').innerHTML = `
<a class="skip-link" href="#main">Skip to content</a>
<div class="top-utility-bar"><div class="container top-utility-bar__inner">
<span>${name} · ${hours}</span><span>Reception &nbsp; ${call}</span></div></div>
<header class="site-header"><div class="container header-inner">
<a class="brand" href="index.html"><img width="182" src="${clinicMedia.logo.src}" alt="${clinicMedia.logo.alt}"></a>
<nav class="site-nav"><a class="nav-link" href="${packageURL}">Packages</a>${Object.entries({services:'Services',specialists:'Specialists',visit:'First visit',gallery:'Gallery',timings:'Timings',faq:'FAQ'}).map(([id,text])=>`<a class="nav-link" href="#${id}">${text}</a>`).join('')}</nav>
<div class="header-actions">${back}</div></div></header>
<div class="mobile-clinic-strip"><div class="container mobile-clinic-strip__inner">
<div class="mobile-clinic-strip__row">${call}<a class="mobile-clinic-strip__map" href="${maps}">Google Maps →</a></div>
<div class="mobile-clinic-strip__address">${address}</div></div></div>
<main id="main"><section class="hero">
<div class="hero__tonal-panel"></div><div class="hero__noise"></div>
<div class="container hero__container grid-12 hero__grid"><div class="hero__content">
<div class="hero__top-row"><div class="hero__badge"><span class="hero__badge-dot"></span>${branch.facility}</div>
<div class="clinic-status-badge" id="status"><span class="clinic-status-badge__dot"></span><span id="state"></span></div></div>
<h1 class="display-title">${name}</h1>
<p class="lead-text">Walk in for laboratory testing and sample collection at our ${main?'main laboratory in Ballari':name+' branch'}. ${main ? 'For test availability or preparation instructions, speak to reception.' : 'Emergency on-call service is available 24 hours a day. For walk-ins, follow the branch hours below.'}</p>
<div class="hero__actions"><a class="btn btn--primary" href="#book">Plan your visit</a>
<a class="btn btn--neutral" href="${chat}">WhatsApp</a>${call}</div>
<a class="link-underline" href="${packageURL}">Compare health check packages →</a>
<div class="hero-credentials">${credential('Branch hours',hours,'Local time · IST')}${credential('Sample collection',collection,'Every day')}
${credential('Pathologist',clinicMedia.portraits.sneha.caption,doctors[0][3])}${credential('Access','Ground floor','Walk-ins welcome')}</div>
<div class="hero__meta-bar"><div style="grid-column:span 2"><span class="hero__meta-label">Branch address</span>${address}</div>
<div><span class="hero__meta-label">Directions</span><a class="link-underline" href="${maps}">Google Maps →</a></div></div></div>
<div class="hero__media ${pete||slug==='gangavathi'?'wide':''}"><figure class="hero-plate">
<div class="media-frame hero__portrait"><img src="${images[0].src}" alt="${images[0].alt} at ${name}"></div>
<figcaption class="hero-plate__footer"><span class="hero-plate__name">Siri Diagnostic Lab</span><span class="hero-plate__sub">${name} · Karnataka</span></figcaption></figure></div>
</div></section>
${section('services','Our services','Laboratory testing',`
<p>These specialties are available across our network. Choose one to ask the ${name} team about local tests on WhatsApp.</p>
<ul class="services-list">${services.map(([service, description], i) => `
  <li class="service-row"><a class="service-row__link" href="${whatsappLink(branch, 'do you offer ' + service + ' tests here?')}">
  <span class="service-row__num">${String(i + 1).padStart(2,'0')}</span>
  <span class="service-row__content"><span class="service-row__name">${service}</span><span class="service-row__desc">${description}</span></span>
  <span class="service-row__arrow">↗</span></a></li>`).join('')}</ul>
<a class="btn btn--primary" href="${packageURL}">Compare all 11 packages →</a>`)}
${section('technology','Technology','Our equipment',`<p>${equipment} Contact the branch for equipment and test availability.</p>${main ? floorGuide : ''}`)}
${section('specialists','Our team','Specialists',doctors.map(([key, role, qual, time, experience]) => {
  const person = clinicMedia.portraits[key]
  return `<article class="specialist-row"><div><img class="portrait" src="${person.src}" loading="lazy" width="100" height="100" alt="">
  <span class="specialist-row__role">${role}</span><h3 class="specialist-row__name">${person.caption}</h3>
  <div class="specialist-row__qual">${qual}</div></div>
  <div><p class="specialist-row__bio">${experience}<br>Kannada, English, Hindi and Telugu</p>
  <p class="specialist-row__schedule">${time}</p>
  <a class="link-underline" href="team.html#${key}">View profile →</a></div></article>`
}).join(''))}
${section('visit','First visit','What to bring',`
<p>Bring your doctor’s prescription and a phone number for registration. Walk in between ${collection} for sample collection.</p>
<p>${fasting}</p><p>${payments}</p>${main ? `<p>${homeCollection}</p>` : ''}`)}
${section('legacy','Since 2020','Our story',`
<p>Satish Kumar M and Prabhu Kumar P founded Siri in October 2020 in a 600 sq ft lab at City Centre, near Durgamma Gudi in Ballari. Dr. Sneha S later helped expand its histopathology services.</p>
<p>Today, our reference laboratory occupies 4,000 sq ft on Talur Road. Siri has operated under Vijayanagara Health Care Private Limited since 2024.</p>
<a class="btn btn--neutral" href="team.html">Meet the team →</a>`)}
${section('gallery','Branch gallery','Inside '+name,`
<div class="branch-gallery">${images.map(({src, alt}) => `
  <a href="${src}"><img loading="lazy" src="${src}" alt="${alt} at ${name}"></a>`).join('')}</div>
<dialog aria-label="Branch photos" id="viewer">
  <button type="button" id="dismiss">Close ×</button><img id="large" alt="">
  <div class="viewer-controls"><button aria-label="Previous photo" id="previous">←</button>
  <span aria-live="polite" id="description"></span><button aria-label="Next photo" id="following">→</button></div>
</dialog>
${main ? `<details><summary>Take a video tour of Talur Road</summary>
<div class="tours">${clinicMedia.tours.map(({src, caption}) => `<figure>
<video aria-label="${caption}" controls muted playsinline preload="none" src="${src}"></video>
<figcaption>${caption}</figcaption></figure>`).join('')}</div></details>` : ''}`)}
${section('timings','Hours & directions',name,`
<p>${address}<br>${branch.district} district · Ground floor<br>Landmark — ${branch.landmark}</p>
<p>Branch hours · ${hours}<br>Sample collection · ${collection} daily${main ? '' : '<br>24-hour emergency on-call service'}</p>
<p>Reception · ${call}${branch.landline ? ` or <a href="tel:+91${branch.landline.slice(1).replace(' ', '')}">${branch.landline}</a>` : ''}<br>
WhatsApp · <a href="${chat}">+91 ${branch.whatsapp.slice(0,5)} ${branch.whatsapp.slice(5)}</a></p>
<p>Report queries · ${reportContacts}<br>Complaints · ${complaints}</p>
<a class="btn btn--primary" href="${maps}">Get directions ↗</a>
<a class="btn btn--neutral" href="${profile}">Google profile & reviews ↗</a>`)}
${section('book','Enquiries','Plan your visit',`<p>Walk-ins are welcome. Choose your branch and a preferred time to draft a request. Send it in your email or WhatsApp app and wait for the lab to confirm.</p>
<div class="request">
<label>Branch<select id="destination">${branches.map(row => `<option value="${row.slug}" ${row === branch ? 'selected' : ''}>${row.name}</option>`).join('')}</select></label>
<label>Preferred time (IST)<select id="preference"><option>Any time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>
</div>
<p id="request-hours"></p>
<a id="request-chat" class="btn btn--primary">Request via WhatsApp ↗</a>
<a id="request-mail" class="btn btn--neutral">Email the lab</a>
<p>Appointment inboxes<br>${appointmentEmails.map(email => `<a href="mailto:${email}">${email}</a>`).join('<br>')}</p>`)}
${section('faq','Patient information','Common questions',`
<details><summary>Do I need an appointment?</summary><p>No. You can walk in during sample collection hours.</p></details>
<details><summary>How will I receive my report?</summary><p>${reports} For queries, call ${reportContacts}.</p></details>
<details><summary>Do I need to fast?</summary><p>${fasting} Call ${call} for instructions.</p></details>
<details><summary>Can I arrange home collection?</summary><p>${homeCollection} For other areas, ask your branch about coverage.</p></details>
<details><summary>How can I pay?</summary><p>${payments}</p></details>`)}
${section('records','Branch records','Registration',records)}
</main><footer class="site-footer"><div class="container"><span>Siri Diagnostic Lab · ${name}</span><a href="index.html#branches">Choose another branch →</a></div></footer>`

function updateHours() {
  const open = isOpen(branch)
  document.querySelector('#status').dataset.state = open ? 'open' : 'closed'
  document.querySelector('#state').textContent = open ? 'Open now' : 'Closed now'
}
updateHours()
setInterval(updateHours, 60000)

const destination = document.querySelector('#destination')
const preference = document.querySelector('#preference')
function updateRequest() {
  const row = branches[destination.selectedIndex]
  const evening = preference.options[3]
  evening.disabled = row.slug === 'sn-pete'
  if (evening.disabled && evening.selected) preference.selectedIndex = 0
  const message = `I would like to arrange a visit at ${row.name}. Preferred time (IST): ${preference.value}. Please confirm availability.`
  document.querySelector('#request-hours').textContent = row.name + ' · Daily sample collection ' + row.collection
  document.querySelector('#request-chat').href = whatsappLink(row, message)
  document.querySelector('#request-mail').href = 'mailto:' + appointmentEmails.join(',') +
    '?subject=' + encodeURIComponent(row.name + ' visit request') + '&body=' + encodeURIComponent(message)
}
destination.onchange = preference.onchange = updateRequest
window.addEventListener('pageshow', updateRequest)
updateRequest()

const viewer = document.querySelector('#viewer')
let photoIndex = 0
function showPhoto(index) {
  photoIndex = (index + images.length) % images.length
  const {src, alt} = images[photoIndex]
  const preview = viewer.querySelector('#large')
  preview.src = src
  preview.alt = alt + ' at ' + name
  viewer.querySelector('#description').textContent = `${photoIndex + 1} / ${images.length} · ${alt}`
}
document.querySelectorAll('.branch-gallery a').forEach((link, i) => {
  link.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || !viewer.showModal) return
    event.preventDefault()
    showPhoto(i)
    viewer.showModal()
  }
})
viewer.querySelector('#dismiss').onclick = () => viewer.close()
viewer.querySelector('#previous').onclick = () => showPhoto(photoIndex - 1)
viewer.querySelector('#following').onclick = () => showPhoto(photoIndex + 1)
viewer.onkeydown = event => {
  if (event.key === 'ArrowRight') showPhoto(photoIndex + 1)
  if (event.key === 'ArrowLeft') showPhoto(photoIndex - 1)
}
document.querySelector('.tours')?.closest('details').addEventListener('toggle', event => {
  if (!event.target.open) event.target.querySelectorAll('video').forEach(video => video.pause())
})
