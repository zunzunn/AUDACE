// The undated two-page price list is distinct from the January 2026 campaign.
const commonChecks = [
  ['Liver', 'Bilirubin (total, direct and indirect), total proteins, albumin, globulin, SGPT, SGOT, GGT, ALP and A/G ratio'],
  ['Kidney', 'Urea, creatinine, uric acid, sodium, potassium, chloride, calcium and ionic calcium'],
  ['Lipids', 'Total cholesterol, triglycerides, direct HDL, LDL and VLDL cholesterol'],
  ['Urine', 'Complete urine examination'],
]
const thyroid = 'T3, T4 and TSH'
const fullThyroid = thyroid + ', plus free T3 (FT3) and free T4 (FT4)'
const masterChecks = [
  ['Blood', 'Complete haemogram and iron studies'],
  ['Diabetes', 'Fasting sugar, postprandial sugar and HbA1c'],
  ...commonChecks,
  ['Thyroid', fullThyroid],
  ['Vitamins', 'Total vitamin D and vitamin B12'],
]
const diabetes = 'Fasting and postprandial blood sugar, fasting and postprandial urine sugar, and HbA1c'
const packages = [
  ['Basic Health Check', 1250, 799, [
    ['Blood', 'Complete haemogram'], ['Diabetes', 'Fasting sugar'], ...commonChecks, ['Thyroid', thyroid],
  ], 58],
  ['Master Health Check', 2500, 1799, masterChecks, 65],
  ['Executive Health Check', 4100, 2499, [
    ...masterChecks, ['Additional tests', 'Male panel — total PSA, free PSA and % free/total PSA. Female panel — CA 125 and CEA.'],
  ], 78],
  ['Diabetic Basic Panel', 350, 249, [['Diabetes', diabetes]]],
  ['Diabetic Panel – Gold', 1350, 699, [['Diabetes', diabetes], ['Profiles', 'Kidney, liver and lipid profiles']]],
  ['Full Thyroid Panel', 550, 349, [['Thyroid function', fullThyroid]]],
  ['Vitamin Panel', 1050, 799, [['Tests', 'Total vitamin D, vitamin B12 and calcium']]],
  ['Fever Panel', 700, 499, [
    ['Blood', 'Complete blood count (CBC), C-reactive protein (CRP) and bilirubin (total, direct and indirect)'],
    ['Infection tests', 'Widal test (slide method), dengue rapid (NS1, IgG, IgM) and malaria rapid (MP)'],
    ['Urine', 'Complete urine examination'],
  ]],
  ['Arthritis Panel', 1300, 749, [['Tests', 'C-reactive protein, rheumatoid factor, anti-streptolysin O and anti-CCP']]],
  ['Fertility Panel', 3450, 1899, [
    ['Thyroid', 'T3 (triiodothyronine), T4 (thyroxine), TSH (thyroid stimulating hormone), FT3 (free triiodothyronine) and FT4 (free thyroxine)'],
    ['Other hormones', 'FSH (follicle-stimulating hormone), LH (luteinizing hormone), PRL (prolactin) and AMH (anti-Müllerian hormone)'],
  ], 9],
  ['PCOD Panel', 4500, 2549, [
    ['Hormones', 'AMH (anti-Müllerian hormone), fasting/random insulin and total testosterone'],
    ['Other tests', 'HOMA-IR, beta-cell function and lipid profile'],
  ]],
]

const branchChoice = document.querySelector('#location')
const search = document.querySelector('#search')
const results = document.querySelector('#results')
const query = new URLSearchParams(location.search)
branches.forEach(b => branchChoice.add(new Option(b.name, b.slug, false, query.get('branch') === b.slug)))
const rupees = value => '₹' + value.toLocaleString('en-IN')
results.innerHTML = packages.map(([title, mrp, special, checks, count], i) => `
  <details class="package">
    <summary><span>${title}<span class="package-note">${count ? count + ' parameters' : 'Targeted panel'}</span></span>
    <span class="price">${rupees(special)}<span class="package-note">MRP ${rupees(mrp)}</span></span></summary>
    <dl>${checks.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>
    <a class="action" data-package="${i}"></a>
  </details>`).join('')

function updateBranch() {
  const row = branches[branchChoice.selectedIndex]
  document.querySelector('#view-branch').href = row.slug + '.html'
  document.querySelector('#view-branch').textContent = 'Visit ' + row.name + ' →'
  results.querySelectorAll('a').forEach(link => {
    const title = packages[link.dataset.package][0]
    link.href = whatsappLink(row, 'please confirm the price, availability and preparation for the ' + title + '.')
    link.textContent = 'Ask ' + row.name + ' on WhatsApp ↗'
  })
}
function filterPackages() {
  const words = search.value.toLowerCase().trim().split(/\s+/)
  let matches = 0
  results.querySelectorAll('details').forEach((entry, i) => {
    const text = packages[i].flat(2).join(' ').toLowerCase()
    entry.hidden = !words.every(word => text.includes(word))
    if (!entry.hidden) matches++
  })
  document.querySelector('#count').textContent = matches
    ? matches + (matches === 1 ? ' package' : ' packages')
    : 'No matches. Try another test name or clear your search.'
}
branchChoice.onchange = updateBranch
search.oninput = filterPackages
window.addEventListener('pageshow', () => { updateBranch(); filterPackages() })
updateBranch()
filterPackages()
