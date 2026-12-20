// Place links from the clinic brief. Use the pin (3d/4d), not the map centre.
const branches = [
  {
    slug: 'talur-road', name: 'Ballari · Talur Road', district: 'Ballari',
    facility: 'National Reference Laboratory · Central processing lab',
    address: '236, Talur Road, opposite Shanthi Vidhya Kendra, near New Court Complex, Bhagath Singh Nagar, Gandhi Nagar, Ballari, Karnataka 583103',
    landmark: 'District and Sessions Court',
    phone: '7844998844', landline: '08392 450581', whatsapp: '9900553734',
    profile: 'https://www.google.com/maps/place/Siri+Diagnostic+Lab+-+National+Reference+Lab/@15.156469,76.9253336,1211m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bb711f2d46fd529:0xa41a247fe1a1ba66!8m2!3d15.156469!4d76.9279085!16s%2Fg%2F11ydm8__dh?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D',
    registration: ['BEL00787ALMDL', '06 Nov 2025', '05 Nov 2030'],
  },
  {
    slug: 'sn-pete', name: 'Ballari · S N Pete', district: 'Ballari',
    facility: 'Level 1 processing lab',
    address: 'Shop 1, Kinhal Square, 1st Cross Road, opposite Seven Hills Mart, near Cool Corner, S N Pete, Satya Narayana Pet, Gandhi Nagar, Ballari, Karnataka 583101',
    landmark: 'Ballari Live and Gastro Clinic',
    phone: '9482931334', profile: 'https://www.google.com/maps/place/Siri+Diagnostic+Lab+-+SN+Pete+Ballari/@15.1472417,76.9321528,1211m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bb7116b024c75a5:0x3f02003206a29b4d!8m2!3d15.1472417!4d76.9347277!16s%2Fg%2F11nr557944?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D',
    registration: ['BEL00763ALMDL', '06 May 2025', '05 May 2030'],
  },
  {
    slug: 'hospete', name: 'Hospete', district: 'Vijayanagara',
    facility: 'Level 2 processing lab',
    address: 'Sumukha Arcade Commercial Building, Bellary Road, near Geetha Ashram, MVS Area, Hosapete, Karnataka 583201',
    landmark: 'PM Jan Aushadhi',
    phone: '9900553734', landline: '08394 459135', profile: 'https://www.google.com/maps/place/SIRI+DIAGNOSTIC+LAB/@15.2658823,76.3934678,1211m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bb9d766d7514e95:0x2ac84cc7d5564463!8m2!3d15.2658823!4d76.3960427!16s%2Fg%2F11w1rn410f?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D',
    registration: ['VIJ00361ALMDL', '27 Nov 2024', '26 Nov 2029'],
    waste: ['209010', '215078', '14 Jun 2024', 'Generation, storage and disposal'],
  },
  {
    slug: 'gangavathi', name: 'Gangavathi', district: 'Koppal',
    facility: 'Level 2 processing lab',
    address: 'Majjige Basavaraj Complex, Julai Nagar Circle, Kampli–Bellary Road, opposite IDFC Bank, near Udbhava Lakshmi Temple, July Nagar, Amar Bhagat Singh Nagar, Gangavathi, Karnataka 583227',
    landmark: 'Mallikarjuna Hospital',
    phone: '9482330735', profile: 'https://www.google.com/maps/place/Siri+Diagnostic+Lab+-+Gangavathi/@15.4350429,76.5339744,1210m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bb78100665397c5:0x407ac0ece19373e4!8m2!3d15.4350429!4d76.5365493!16s%2Fg%2F11z99dc_sq?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D',
    registration: ['KPL00457ALMDL', '12 Jun 2026', '11 Jun 2031'],
    waste: ['212154', '252610', '29 Nov 2024', 'Generation, storage and disposal'],
  },
  {
    slug: 'sindhanur', name: 'Sindhanur', district: 'Raichur',
    facility: 'Sample collection facility',
    address: 'Ramakishore Colony, 2nd Cross Road, Ward 19, Gangavathi Road, behind Ratnam Motors, Sindhnur Rural, Karnataka 584128',
    landmark: 'Rathnam Motors',
    phone: '9900213195', profile: 'https://www.google.com/maps/place/Siri+Diagnostic+Lab+-+Sindhanur/@15.76424,76.7534981,1208m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bb7eb0386d8ed03:0xe5b42ad3f007c900!8m2!3d15.76424!4d76.756073!16s%2Fg%2F11zgvsz5ng?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D',
    registration: ['RCR00922ALMDL', '01 Jul 2026', '30 Jun 2031'],
    waste: ['221630', '326860', '20 Jun 2026', 'Generation, collection and disposal'],
  },
].map(row => {
  const [, lat, lng] = row.profile.match(/!3d([\d.]+)!4d([\d.]+)/)
  const pete = row.slug === 'sn-pete'
  const main = row.slug === 'talur-road'
  return {
    ...row, lat: Number(lat), lng: Number(lng),
    whatsapp: row.whatsapp || row.phone,
    hours: main ? 'Open 24 hours daily' : pete ? 'Mon–Sat 7 am – 9 pm · Sun 7 am – 4 pm' : 'Daily 7 am – 11 pm',
    collection: pete ? '7 am – 4 pm' : '7 am – 11 pm',
    close: main ? 24 : pete ? 21 : 23,
    sundayClose: main ? 24 : pete ? 16 : 23,
  }
})

function isOpen(row, now = new Date()) {
  // IST is UTC+05:30 year-round. Shift the date too for Sundays.
  const local = new Date(now.getTime() + 330 * 60000)
  const closing = local.getUTCDay() === 0 ? row.sundayClose : row.close
  return closing === 24 || (local.getUTCHours() >= 7 && local.getUTCHours() < closing)
}

const appointmentEmails = ['siridiagnosticlab@gmail.com', 'admin@siridiagnostics.com']
const fasting = 'Fast only if your clinician or the lab instructs you to. Siri requests 8–10 hours for fasting samples and 12 hours for a fasting lipid profile. Confirm your test instructions before your visit.'
const payments = 'We accept all payment methods, including cash, cards and UPI. GST is not applicable.'
const reports = 'We send WhatsApp reports only to the number you provided at registration.'
const reportContacts = '<a href="tel:+918197812535">81978 12535</a> or <a href="tel:+917676561809">76765 61809</a>'
const homeCollection = 'For home collection in Ballari, call <a href="tel:+919625436080">96254 36080</a> or <a href="tel:+917844998844">78449 98844</a>. Home collection excludes urine samples.'
const complaints = '<a href="tel:+919740806017">97408 06017</a> or <a href="mailto:director.sdl@outlook.com">director.sdl@outlook.com</a>'
const equipment = 'Siri laboratories use instruments from Roche, Beckman Coulter, Thermo Fisher, Mindray, ERBA, Sensacore, Tosoh and Agappe.'
const services = [
  ['Hematology', 'Blood counts, peripheral smears and ESR'],
  ['Clinical biochemistry', 'Glucose, liver, kidney and lipid profiles'],
  ['Clinical pathology', 'Routine examinations, including urine testing'],
  ['Immunology', 'Tests for immune markers such as anti-CCP'],
  ['Serology', 'Tests for antibodies and other markers of infection'],
  ['Microbiology', 'Laboratory examination of bacteria, fungi and viruses'],
  ['Histopathology', 'Microscopic examination of tissue specimens'],
  ['Cytology', 'Examination of individual cells and cell samples'],
  ['Oncopathology', 'Pathology assessment of suspected tumours'],
  ['Molecular biology', 'Molecular testing, including RT-PCR'],
]
function whatsappLink(row, message) {
  return 'https://wa.me/91' + row.whatsapp + '?text=' +
    encodeURIComponent('Hello Siri Diagnostic Lab (' + row.name + '), ' + message)
}
