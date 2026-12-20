// Network profiles from the staff trifold. Branch schedules live on branch pages.
const profiles = {
  sneha: [
    'Consultant pathologist',
    'MBBS (VIMS), MD Pathology (KIMS, Hubli), PDCC Oncopathology (Basavatarakam Indo American Cancer HRI). Medical council registration 90240. More than 10 years of experience.',
    'Dr. Sneha specialises in oncopathology, gastrointestinal pathology, cytopathology and haematopathology. Her work includes RT-PCR, FISH, flow cytometry, immunohistochemistry, bone marrow aspirations and biopsies. Her interests include gynaecological and molecular oncology.',
    'She has taught at KIMS and NMC Raichur, trained at BICHRI and worked at Suyog Hospital in Mysore, Omega Hospital in Kurnool and Sanjeevini Diagnostics in Ballari. She has published research and lectured at national and international conferences.',
  ],
  bindu: [
    'Consultant pathologist',
    'MBBS, MD Pathology (JJMMC, Davangere), Fellowship in Oncopathology (Kidwai Memorial Institute of Oncology, Bengaluru). More than 25 years of experience.',
    'Dr. Bindu specialises in oncopathology, diagnostic pathology, blood centre services and laboratory medicine. Her interests include cytopathology, medical education and research.',
    'An associate professor of pathology at BMCRC, Ballari, she has over 18 years of teaching experience and 12 years of postgraduate mentorship. Her work includes oversight of the Regional Blood Centre and three years as nodal officer of the Central Diagnostic Laboratory. She has seven publications and has spoken at continuing medical education events.',
  ],
  bhavana: [
    'Consultant microbiologist',
    'MBBS (AJIMS, Mangalore), MD Microbiology (MMCRI, Mysore). More than 25 years of experience.',
    'Dr. Bhavana specialises in bacteriology, virology, mycology, RT-PCR and molecular biology. Her interests include antimicrobial resistance, molecular biology and bacteriology.',
    'She has worked with BMCRI Bangalore, RajaRajeswari MCH Bengaluru, Prima Diagnostics and Sagar Hospitals, and as a medical research scientist at VRDL, BMCRC (formerly VIMS), Ballari. She has published research and spoken at national and international conferences. Certification in IA & QM, ISO 15189:2012.',
  ],
  prabhu: [
    'Co-founder · Biochemistry and microbiology',
    'MSc Microbiology, PhD Biochemistry (Amity University), PGDIPR and MSc Psychology.',
    'Dr. Prabhu works in immunodiagnostics, molecular diagnostics, metagenomics, clinical biochemistry, protein structure, maternal markers, haemoglobinopathies, RT-PCR, DD-PCR and infectious serology. His research interests include bioinformatics, drug discovery, CRISPR-Cas, genomics, proteomics, BLAST and NGS analysis.',
    'His experience includes Apollo Diagnostics (NRL, Hyderabad), Dr. Remedies Labs (New Delhi), Pathcare Diagnostics (Hyderabad) and laboratories in Ballari. He has published research, holds IA & QM certification in ISO 15189:2022 and is a member of ASM, IAMM and ACBI.',
  ],
  satish: [
    'Co-founder · Marketing and finance',
    'DMLT, BSc and MBA.',
    'Satish specialises in marketing and finance. He has worked at Apollo Diagnostics in Mangalore and Ballari and at the Endocrine and Diabetes Care Centre in Hubli.',
  ],
  omkar: [
    'Genetics and genomics',
    'MSc Genetics and PhD Biotechnology.',
    'Dr. Omkar specialises in precision medicine, genetics, genomics and genetic counselling, with an interest in clinical genetics and genomics.',
    'His experience includes directing the Genetics and Genomics Lab at Global Gene Corp in Mumbai, consulting as a scientist at HealthPal Technologies and providing consultancy and internal auditing for NABL and CAP accreditation. His certifications cover environmental management, molecular phylogenetics (IISc Bangalore), CGGC (IGHGD Hyderabad) and IA & QM, ISO 15189:2012.',
  ],
  ravikiran: [
    'Biochemistry and microbiology',
    'MSc Microbiology, PhD Biochemistry (Amity University), PGDIPR and MSc Psychology.',
    'Dr. Ravikiran specialises in biochemistry and microbiology. His experience includes Medilab in Chikkamagalur and VRDL at VIMS.',
  ],
}
document.querySelector('#team').innerHTML = Object.entries(profiles).map(([key, [role, ...paragraphs]]) => {
  const {src, caption} = clinicMedia.portraits[key]
  return `<article id="${key}" class="profile"><img src="${src}" alt="" width="144" height="144" loading="${key === 'sneha' ? 'eager' : 'lazy'}">
    <div><small>${role}</small><h2>${caption}</h2>
    ${paragraphs.map(text => `<p>${text}</p>`).join('')}</div></article>`
}).join('')
