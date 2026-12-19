const branch = branches.find(row => location.pathname.endsWith('/'+row.slug+'.html'))
const {slug, name, phone, address, lat, lng} = branch
const main = slug === 'talur-road'
const pete = slug === 'sn-pete'
const hours = main ? 'Open 24 hours' : pete ? 'Mon–Sat 7 am – 9 pm · Sun 7 am – 4 pm' : 'Daily 7 am – 11 pm'
const collection = pete ? '7 am – 4 pm' : '7 am – 11 pm'
const maps = 'https://www.google.com/maps/dir/?api=1&destination='+lat+','+lng
const chat = 'https://wa.me/91'+(main ? '9900553734' : phone)+'?text='+encodeURIComponent('Hello Siri Diagnostic Lab, I would like to ask about testing at '+name+'.')
const call = `<a class="link-underline" href="tel:+91${phone}">+91 ${phone.slice(0,5)} ${phone.slice(5)}</a>`
const back = '<a class="btn btn--neutral btn--compact" href="index.html#branches">All branches</a>'
const images = [0,1,2].map(i => `photos/${slug}-${i}.webp`)
const labels = [slug==='sindhanur'?'Reception':'Branch entrance','Inside the branch','Laboratory interior']
const doctors = [
  ['Dr. Sneha S',main?'Consultant pathologist':'Visiting pathologist','MBBS, MD (Pathology), PDCC (Onco-Pathology)',main?'9 am – 6 pm':'By arrangement']
]
if(main) doctors.push(
  ['Dr. Bindu Rai K M','Consultant pathologist','MBBS, MD (Pathology), Fellowship in Onco-Pathology (Kidwai)','By arrangement'],
  ['Dr. Bhavana S Nath','Consultant microbiologist','MBBS, MD (Microbiology)','By arrangement']
)
const services=['Hematology','Clinical biochemistry','Clinical pathology','Immunology','Serology','Microbiology','Histopathology','Cytology','Oncopathology','Molecular biology']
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
<a class="brand" href="index.html"><span class="brand__mark" aria-hidden="true">+</span>
<span class="brand__text"><span class="brand__name">Siri Diagnostic Lab</span><span class="brand__meta">${name}</span></span></a>
<nav class="site-nav">${Object.entries({services:'Services',specialists:'Specialists',visit:'First visit',gallery:'Gallery',timings:'Timings',faq:'FAQ'}).map(([id,text])=>`<a class="nav-link" href="#${id}">${text}</a>`).join('')}</nav>
<div class="header-actions">${back}</div></div></header>
<div class="mobile-clinic-strip"><div class="container mobile-clinic-strip__inner">
<div class="mobile-clinic-strip__row">${call}<a class="mobile-clinic-strip__map" href="${maps}">Google Maps →</a></div>
<div class="mobile-clinic-strip__address">${address}</div></div></div>
<main id="main"><section class="hero">
<div class="hero__tonal-panel"></div><div class="hero__noise"></div>
<div class="container hero__container grid-12 hero__grid"><div class="hero__content">
<div class="hero__top-row"><div class="hero__badge"><span class="hero__badge-dot"></span>${main?'National Reference Laboratory':'Siri Diagnostic Lab'}</div>
<div class="clinic-status-badge" id="status"><span class="clinic-status-badge__dot"></span><span id="state"></span></div></div>
<h1 class="display-title">${name}</h1>
<p class="lead-text">Walk in for laboratory testing and sample collection at our ${main?'main laboratory in Ballari':name+' branch'}. For test availability or preparation instructions, speak to reception.</p>
<div class="hero__actions"><a class="btn btn--primary" href="#book">Plan your visit</a>
<a class="btn btn--neutral" href="${chat}">WhatsApp</a>${call}</div>
<div class="hero-credentials">${credential('Branch hours',hours,'Local time · IST')}${credential('Sample collection',collection,'Every day')}
${credential('Pathologist',doctors[0][0],doctors[0][3])}${credential('Access','Ground floor','Walk-ins welcome')}</div>
<div class="hero__meta-bar"><div style="grid-column:span 2"><span class="hero__meta-label">Branch address</span>${address}</div>
<div><span class="hero__meta-label">Directions</span><a class="link-underline" href="${maps}">Google Maps →</a></div></div></div>
<div class="hero__media ${pete||slug==='gangavathi'?'wide':''}"><figure class="hero-plate">
<div class="media-frame hero__portrait"><img src="${images[0]}" alt="${labels[0]} at ${name}"></div>
<figcaption class="hero-plate__footer"><span class="hero-plate__name">Siri Diagnostic Lab</span><span class="hero-plate__sub">${name} · Karnataka</span></figcaption></figure></div>
</div></section>
${section('services','Our services','Laboratory testing',`
<p>These services are available across the Siri network. Select a specialty to ask the ${name} team about a test.</p>
<ul class="services-list">${services.map((service,i)=>`<li class="service-row"><a class="service-row__link" href="${chat+encodeURIComponent(' Do you offer '+service+' tests here?')}">
<span class="service-row__num">${String(i+1).padStart(2,'0')}</span><span class="service-row__name">${service}</span><span class="service-row__arrow">↗</span></a></li>`).join('')}</ul>`)}
${section('technology','Technology','Our equipment','<p>Siri laboratories use instruments from Roche, Beckman Coulter, Thermo Fisher, Mindray, ERBA, Sensacore, Tosoh and Agappe. Contact the branch for equipment and test availability.</p>')}
${section('specialists','Our team','Specialists',doctors.map(([person,role,qual,time])=>`
<article class="specialist-row"><div><span class="specialist-row__role">${role}</span>
<h3 class="specialist-row__name">${person}</h3><div class="specialist-row__qual">${qual}</div></div>
<div><p class="specialist-row__bio">Kannada, English, Hindi and Telugu</p><div class="specialist-row__schedule">${time}</div></div></article>`).join(''))}
${section('visit','First visit','What to bring',`<p>Bring your doctor’s prescription and a phone number for registration. Check with reception before travelling if your test requires preparation.</p><p>Walk in between ${collection} for sample collection. Ask reception for the cost of your tests. Cash, cards and UPI are accepted.</p>`)}
${section('legacy','Since 2020','Our story','<p>Satish Kumar M and Prabhu Kumar P founded Siri in a 600 sq ft lab near Durgamma Gudi in Ballari. Dr. Sneha S later joined the team and helped expand its histopathology services.</p><p>Today, the network’s reference laboratory occupies 4,000 sq ft on Talur Road in Ballari.</p>')}
${section('gallery','Branch gallery','Inside '+name,`<div class="branch-gallery">${images.map((src,i)=>`<a href="${src}"><img loading="lazy" src="${src}" alt="${labels[i]} at ${name}"></a>`).join('')}</div>`)}
${section('timings','Hours & directions',name,`<p>${address}</p><p>Branch hours · ${hours}<br>Sample collection · ${collection} daily</p>
<p>Reception · ${call}${main?' or <a href="tel:08392450581">08392 450581</a><br>Home collection · <a href="tel:+919625436080">9625436080</a><br>Complaints · <a href="tel:+919740806017">9740806017</a>':'<br>24-hour emergency on-call service'}</p>
<a class="btn btn--primary" href="${maps}">Get directions ↗</a>`)}
${section('book','Enquiries','Plan your visit',`<p>Walk-ins are welcome. To arrange a visit, message the ${name} team with your preferred date and time. Wait for the team to confirm any requested appointment.</p>
<a class="btn btn--primary" href="${chat+encodeURIComponent(' I would like to arrange a visit.')}">Request via WhatsApp ↗</a>
<a class="btn btn--neutral" href="mailto:admin@siridiagnostics.com?subject=${encodeURIComponent(name+' visit request')}">Email the lab</a>`)}
${section('faq','Patient information','Common questions',`
<details><summary>Do I need an appointment?</summary><p>No. You can walk in during sample collection hours.</p></details>
<details><summary>How will I receive my report?</summary><p>WhatsApp reports go only to the number you provided at registration.</p></details>
<details><summary>Do I need to fast?</summary><p>Preparation depends on the test. Call ${call} for instructions before your visit.</p></details>`)}
</main><footer class="site-footer"><div class="container"><span>Siri Diagnostic Lab · ${name}</span><a href="index.html#branches">Choose another branch →</a></div></footer>`

function updateHours() {
  const now = new Date()
  const hour = (now.getUTCHours() + 5 + (now.getUTCMinutes() >= 30 ? 1 : 0)) % 24
  const sunday = new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:'Asia/Kolkata'}).format(now)==='Sun'
  const closing = pete ? (sunday ? 16 : 21) : 23
  const open = main || (hour >= 7 && hour < closing)
  document.querySelector('#status').dataset.state = open ? 'open' : 'closed'
  document.querySelector('#state').textContent = open ? 'Open now' : 'Closed now'
}
updateHours()
setInterval(updateHours,60000)
