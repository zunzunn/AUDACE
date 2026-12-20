# Siri Diagnostic Lab website inventory and clarification report

**Reviewed 20 December 2026** · [Open the clinic homepage](../demo/clinic/index.html) · [Test record](QA.md)

The site has **eight public pages**, including five branch pages, a package comparison and a team directory. The comparison below uses the local `Website Details` folder and the site as it stood at Git revision `577f07f`. All 154 source files are accounted for in the [source register](#source-register).

“Checked” means that the website matches the supplied material. A document match does not independently establish present licensing, prices, professional credentials, telephone ownership or service availability. Nothing was sent to patients, clinics or external inboxes.

## Clarifications before publication

These are the questions to send to the clinic. The last column records exactly how the site handles each open point.

| Priority | What needs confirmation | Evidence and current treatment |
| --- | --- | --- |
| High | What is Dr. Bindu’s full registered name? Please supply separate council records for Dr. Bindu and Dr. Bhavana S Nath. | Both general briefs say **Bindu Rai K M**. The trifold says **Bindu Rani K M**. Both consultants have **59077** in the brief. The site uses **Dr. Bindu K M** and omits both disputed numbers. Dr. Sneha’s 90240 is shown as supplied. |
| High | Are the two identical sets of degrees intentional? Confirm each person’s degree, subject and university. | Trifold p. 2 repeats MSc Microbiology, PhD Biochemistry (Amity), PGDIPR and MSc Psychology for Dr. Prabhu Kumar P and Dr. Ravikiran K R. Dr. Prabhu’s entry follows his profile. Dr. Ravikiran’s repeated line is withheld. Both professional histories are shown. |
| High | Which offers, prices, test lists and branch restrictions are valid now? What do the asterisk and eligibility terms for the thyroid offer mean? | The undated leaflet supplies 11 price pairs, a separate ₹200 T3/T4/TSH test and 20% thyroid medication discount. The page labels them as brochure information and asks patients to confirm. Verify parameter counts, especially the Executive sex-specific tests. The ₹400/₹900/₹1,900 campaign **ended 31 January 2026** and appears only as an expired offer. |
| High | Which Gangavathi landline is correct? Is the S N Pete landline still active? | Trifold p. 1 gives **08855 450235**, January flyer p. 4 gives **08533 450235**. S N Pete **08392 452312** appears only on the expired flyer. None of these landlines is used for calls. Both branches use their brief’s mobiles. |
| High | Should Talur Road WhatsApp go to the Hospete reception number? Are both report lines and the older complaints inbox still monitored? | The general brief explicitly gives **9900553734** for both routes. It remains in place, with the selected location in every draft. Report numbers come from the trifold. The complaints email comes from the package leaflet. No owner was contacted. |
| High | Please provide current NABL scope, covered sites, certificate and expiry, and evidence for any other accreditation logos to display. | The scanned leaflet shows MC-4621 and NABL ISO 15189:2012. The January flyer includes additional marks such as ISO 9001:2015 and ICMR. No standalone supporting accreditation certificates were supplied. No new accreditation badge or network-wide claim was added. Individual training is listed separately. |
| High | Please provide the Talur Road and S N Pete waste authorisations, monthly waste records and annual reports for the applicable sites. Confirm which documents can be made public. | Three board forms were supplied. Conditions 20 and 22 mention website publication of monthly records and annual reports. The authorisations are not those reports. Only the supplied reference details and an enquiries link are shown. No figures were fabricated. |
| High | Can the clinic confirm the legal names, registration categories and current status of each record? | Talur Road KPME says “SIRI DIAGNOSTICS LAB”. The brand brief says “Siri Diagnostic Lab”. KPME lists medical diagnostic laboratories. Hospete and Gangavathi board forms use “Forensic laboratory”, Sindhanur “Clinical Establishment”. The site uses the brand and displays registration data without reclassifying services. Digital signatures and revocation status have not been independently validated. |
| Location | Which additional locations are active? Are they collection centres or full laboratories? Please give pins, hours and contacts. | Adoni appears in the general history and trifold. Kappagal Road, Ballari appears on the trifold. Rayadurgam appears in the package leaflet only. They are mentioned on the story page with a confirmation prompt and excluded from the five-branch finder. |
| Location | Confirm exact door numbers, spellings and landmarks. | Sindhanur KPME says **6-1**, PCB says **6-1/A**. The site uses Ward 19 and the supplied pin without a door number. Brief uses both Ratnam and Rathnam Motors. Gangavathi KPME says Majjage, PCB and flyer say Majjige. S N Pete uses “Ballari Live and Gastro Clinic” verbatim. Confirm “Live” versus “Liver”. Hospete/Hosapete and Bellary/Ballari spellings follow the supplied branch title and address respectively. |
| Operations | Are after-hours calls, collection windows and visiting schedules still as stated? Confirm home coverage, fees, turnaround and holiday hours. | S N Pete signage says 24 hours. The brief distinguishes emergency on-call from shorter walk-in and collection hours. The site follows the brief. Free home collection, same-day reports and 24/7 support are confined to the expired campaign. Only Ballari has an explicit home number. No specialist weekdays or holiday closures were supplied. |
| Operations | Confirm the fasting protocol, all-payment and GST wording, available equipment by branch, insurance, and accessibility. | The FAQ follows the general brief, conditional on clinical instructions. No guaranteed test availability, insurance coverage, consultation prices, parking, lift, ramp or step-free access is claimed. “Ground floor” alone does not establish step-free access. The equipment list normalises the brief’s “AGGAPPE” to Agappe. |
| Content | Confirm consent for portraits, award photography and any additional footage. Supply approved social links or review excerpts if desired. | The site uses trifold portraits, facility views and the award artwork. No procedure clips or patient testimonials were added. The clinic requested links to Google Business profiles. Ratings, review counts and social profile URLs were not supplied. |
| Content | Is a full profile needed for Dr. Madhu Jumla K? Is Dr. Ravikiran part of the current team? | The directors list includes Dr. Madhu, who has no supplied biography. Dr. Ravikiran is profiled in the trifold and is not listed as a director. Neither has an inferred consultation schedule. |

## What was already present and what changed

| Area | Previously present | Implemented after the comparison |
| --- | --- | --- |
| [Home and branch finder](../demo/clinic/index.html) | Logo, intro, three photos, manual selection, optional nearest-branch sorting with fallback, main phone, short services and visit notes | Embedded DOCX logo, official tagline, five slides, branch hours and live status, service descriptions, equipment, policy accordions, story, second appointment inbox and package links |
| Five location pages | Separate URLs, phone and WhatsApp, pin directions, status, collection times, specialties, brief staff and history, three gallery photos, simple enquiries and FAQs | Full addresses, landmarks, district, facility type, profile/review links, qualifications and experience, local records, expanded galleries and a branch/time selector for contact drafts |
| [Packages](../demo/clinic/packages.html) | No package catalogue | Search by test or package, expand inclusions, compare leaflet prices, choose a branch and open a package-specific WhatsApp draft. Separate expired campaign details |
| [Team and history](../demo/clinic/team.html) | Founders and a short paragraph on each branch page | Seven illustrated profiles, founder history, directors, award, network context and direct profile links |
| Media | Three homepage photos plus 15 gallery entries | 37 branch gallery entries, five homepage slides, seven portraits, one award graphic and four silent video tours. Some images are reused on the homepage and branch pages. |
| Distribution | Separate static clinic files outside the main Vite output | The build includes the eight public pages under `demo/dist/clinic/`. Private intake notes, unrelated mockups and raw documents are excluded. |

### Locations and patient contacts

The finder sorts by approximate straight-line distance after the visitor grants permission. Manual selection remains available. Status is based on the weekly schedule in India time and updates every minute. Directions use the place pin, separate from the original Google listing and review link. All five facilities list ground-floor access. All four non-main branches list 24-hour emergency on-call service.

| Branch | Reception | WhatsApp | Walk-in hours, IST | Daily sample collection |
| --- | --- | --- | --- | --- |
| [Ballari, Talur Road](../demo/clinic/talur-road.html) | 78449 98844 or 08392 450581 | 99005 53734 | 24 hours, every day | 7 am–11 pm |
| [Ballari, S N Pete](../demo/clinic/sn-pete.html) | 94829 31334 | 94829 31334 | Mon–Sat 7 am–9 pm, Sun 7 am–4 pm | 7 am–4 pm |
| [Hospete](../demo/clinic/hospete.html) | 99005 53734 or 08394 459135 | 99005 53734 | Daily 7 am–11 pm | 7 am–11 pm |
| [Gangavathi](../demo/clinic/gangavathi.html) | 94823 30735 | 94823 30735 | Daily 7 am–11 pm | 7 am–11 pm |
| [Sindhanur](../demo/clinic/sindhanur.html) | 99002 13195 | 99002 13195 | Daily 7 am–11 pm | 7 am–11 pm |

- **Appointment requests** go to `siridiagnosticlab@gmail.com` and `admin@siridiagnostics.com` via an email draft or to the selected branch via WhatsApp. The visitor sends the message and awaits confirmation. No server booking or patient records are created.
- **Ballari home collection** uses 96254 36080 or 78449 98844. Urine samples are excluded from home collection.
- **Report enquiries** use 81978 12535 or 76765 61809. WhatsApp reports go only to the number supplied during registration.
- **Complaints** use 97408 06017 or `director.sdl@outlook.com`. The handwritten, unlabelled number on the package scan was excluded.
- **First visit** welcomes walk-ins with the consultant’s prescription and a phone number for registration. The clinic specifies 8–10 hours only when fasting is requested and 12 hours for a fasting lipid profile. Confirm with the care team. The site lists all payment methods including cash, cards and UPI, and the clinic’s statement that GST is not applicable.

### Facilities and registrations

The site displays KPME registration, issue and expiry dates for each site. The three KSPCB entries include the authorisation number, PCB ID, date and activity. The forms describe validity until cancellation, withdrawal or suspension. No expiry dates were inferred. The raw forms contain personal contacts and signatures and stay out of the public build.

| Facility and district | KPME number | Issue through expiry | KSPCB authorisation / PCB ID / date |
| --- | --- | --- | --- |
| Talur Road, Ballari · National Reference Laboratory, central processing | BEL00787ALMDL | 06 Nov 2025 – 05 Nov 2030 | Not supplied |
| S N Pete, Ballari · Level 1 processing | BEL00763ALMDL | 06 May 2025 – 05 May 2030 | Not supplied |
| Hospete, Vijayanagara · Level 2 processing | VIJ00361ALMDL | 27 Nov 2024 – 26 Nov 2029 | 209010 / 215078 / 14 Jun 2024 |
| Gangavathi, Koppal · Level 2 processing | KPL00457ALMDL | 12 Jun 2026 – 11 Jun 2031 | 212154 / 252610 / 29 Nov 2024 |
| Sindhanur, Raichur · Sample collection | RCR00922ALMDL | 01 Jul 2026 – 30 Jun 2031 | 221630 / 326860 / 20 Jun 2026 |

Hospete and Gangavathi list generation, storage and disposal. Sindhanur lists generation, collection and disposal. The Talur Road directory from videos IMG_8264 and IMG_8265 covers reception and phlebotomy on the ground floor, specialist rooms on the first floor and molecular genetics on the second floor.

## Laboratory and team inventory

**Siri Diagnostic Lab — Reliable Diagnostics at Affordable Prices.** Satish Kumar M and Prabhu Kumar P started in October 2020 at City Centre near Durgamma Gudi in Ballari, in 600 sq ft. Dr. Sneha S helped expand histopathology. The Talur Road reference laboratory occupies 4,000 sq ft. The story page includes the clinic philosophy and the Karnataka Business Achievers Awards 2025 recognition for Best Diagnostic Centre (Tier 2 & Tier 3 Cities).

In 2024 the company began operating under Vijayanagara Health Care Private Limited. The six directors listed are Dr. Prabhu Kumar P, Mr. Satish Kumar M, Dr. Sneha S, Dr. Bhavana S Nath, Dr. Omkar Babu K and Dr. Madhu Jumla K.

| Profile | Website coverage |
| --- | --- |
| Dr. Sneha S | Full-time consultant pathologist at Talur Road, 9 am–6 pm, over 10 years, registration 90240. Visiting pathologist elsewhere as scheduled. MBBS, MD Pathology, PDCC Oncopathology |
| Dr. Bindu K M | Talur Road consultant pathologist as scheduled, over 25 years. MBBS, MD Pathology, Kidwai fellowship in oncopathology |
| Dr. Bhavana S Nath | Talur Road consultant microbiologist as scheduled, over 25 years. MBBS, MD Microbiology |
| Dr. Prabhu Kumar P | Co-founder, clinical biochemistry, microbiology, molecular diagnostics, research and memberships |
| Satish Kumar M | Co-founder, marketing and finance, DMLT, BSc, MBA |
| Dr. Omkar Babu K | Genetics, genomics, genetic counselling and precision medicine |
| Dr. Ravikiran K R | Biochemistry, microbiology and laboratory experience |

All three scheduled specialists list Kannada, English, Hindi and Telugu. The team page gives the detailed qualifications, interests, experience and training supplied in the trifold, with the exceptions listed above.

**Network specialties** include hematology, clinical biochemistry, clinical pathology, immunology, serology, microbiology, histopathology, cytology, oncopathology and molecular biology. Each has a short description and branch-specific WhatsApp enquiry. The equipment list includes Roche, Beckman Coulter, Thermo Fisher, Mindray, ERBA, Sensacore, Tosoh and Agappe.

## Package price check

The following is a transcription of the undated `Siri Packages.pdf`. The website gives the detailed test lists. The two numbers represent the printed MRP and special price in rupees.

| Package | MRP | Special | Coverage summary |
| --- | ---: | ---: | --- |
| Basic Health Check | 1,250 | 799 | 58 parameters, haemogram, fasting sugar, liver, kidney, lipids, thyroid and urine |
| Master Health Check | 2,500 | 1,799 | 65 parameters, adds iron, postprandial sugar, HbA1c, free thyroid hormones and vitamins D and B12 |
| Executive Health Check | 4,100 | 2,499 | 78 parameters, Master plus PSA tests for men or CA 125 and CEA for women |
| Diabetic Basic | 350 | 249 | Fasting and postprandial blood and urine sugar, HbA1c |
| Diabetic Gold | 1,350 | 699 | Diabetic Basic plus kidney, liver and lipid profiles |
| Full Thyroid | 550 | 349 | T3, T4, TSH, FT3, FT4 |
| Vitamin | 1,050 | 799 | Total vitamin D, B12 and calcium |
| Fever | 700 | 499 | CBC, CRP, Widal, dengue, malaria, urine and bilirubin |
| Arthritis | 1,300 | 749 | CRP, rheumatoid factor, anti-streptolysin O, anti-CCP |
| Fertility | 3,450 | 1,899 | Nine parameters, T3, T4, TSH, FT3, FT4, FSH, LH, PRL, AMH |
| PCOD | 4,500 | 2,549 | AMH, insulin, testosterone, HOMA-IR, beta-cell function and lipid profile |

**Expired campaign.** The four January flyers refer to Talur Road, S N Pete, Hospete and Gangavathi. The archived Basic (₹1,250 → ₹400), Executive (₹2,500 → ₹900) and Advanced (₹5,500 → ₹1,900) packages ran 1–31 January 2026. The archive preserves the campaign’s distinct test matrix and benefits. It has no booking action. Sindhanur was mentioned in the footer with an asterisk and had no separate flyer.

## Addresses and map pins

These are the addresses used on the branch pages. The coordinates link to the exact supplied profile URLs. The finder reads the place coordinates from those URLs.

| Branch | Address | Landmark | Google pin |
| --- | --- | --- | --- |
| Ballari · Talur Road | 236, Talur Road, opposite Shanthi Vidhya Kendra, near New Court Complex, Bhagath Singh Nagar, Gandhi Nagar, Ballari, Karnataka 583103 | District and Sessions Court | [15.156469, 76.9279085](https://www.google.com/maps/place/Siri+Diagnostic+Lab+-+National+Reference+Lab/@15.156469,76.9253336,1211m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bb711f2d46fd529:0xa41a247fe1a1ba66!8m2!3d15.156469!4d76.9279085!16s%2Fg%2F11ydm8__dh?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D) |
| Ballari · S N Pete | Shop 1, Kinhal Square, 1st Cross Road, opposite Seven Hills Mart, near Cool Corner, S N Pete, Satya Narayana Pet, Gandhi Nagar, Ballari, Karnataka 583101 | Ballari Live and Gastro Clinic | [15.1472417, 76.9347277](https://www.google.com/maps/place/Siri+Diagnostic+Lab+-+SN+Pete+Ballari/@15.1472417,76.9321528,1211m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bb7116b024c75a5:0x3f02003206a29b4d!8m2!3d15.1472417!4d76.9347277!16s%2Fg%2F11nr557944?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D) |
| Hospete | Sumukha Arcade Commercial Building, Bellary Road, near Geetha Ashram, MVS Area, Hosapete, Karnataka 583201 | PM Jan Aushadhi | [15.2658823, 76.3960427](https://www.google.com/maps/place/SIRI+DIAGNOSTIC+LAB/@15.2658823,76.3934678,1211m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bb9d766d7514e95:0x2ac84cc7d5564463!8m2!3d15.2658823!4d76.3960427!16s%2Fg%2F11w1rn410f?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D) |
| Gangavathi | Majjige Basavaraj Complex, Julai Nagar Circle, Kampli–Bellary Road, opposite IDFC Bank, near Udbhava Lakshmi Temple, July Nagar, Amar Bhagat Singh Nagar, Gangavathi, Karnataka 583227 | Mallikarjuna Hospital | [15.4350429, 76.5365493](https://www.google.com/maps/place/Siri+Diagnostic+Lab+-+Gangavathi/@15.4350429,76.5339744,1210m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bb78100665397c5:0x407ac0ece19373e4!8m2!3d15.4350429!4d76.5365493!16s%2Fg%2F11z99dc_sq?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D) |
| Sindhanur | Ramakishore Colony, 2nd Cross Road, Ward 19, Gangavathi Road, behind Ratnam Motors, Sindhnur Rural, Karnataka 584128 | Rathnam Motors | [15.76424, 76.756073](https://www.google.com/maps/place/Siri+Diagnostic+Lab+-+Sindhanur/@15.76424,76.7534981,1208m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bb7eb0386d8ed03:0xe5b42ad3f007c900!8m2!3d15.76424!4d76.756073!16s%2Fg%2F11zgvsz5ng?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D) |

## Source register

The folder contained **154 files**. Two DOCX files, one TXT and 11 PDFs (31 pages) supplied the written material. The five branch folders also contained 50 HEIC and 37 JPEG images and 53 MOV clips. Branch media counts were Ballari 51 photos and 53 clips, Gangavathi 8 photos, Hospete 13, S N Pete 7 and Sindhanur 8.

Each still was reviewed. Published facility images were compared against the originals using small pixel previews, including orientation checks. Each video was visually sampled across its duration. The review did not include a complete frame-by-frame or audio transcription. The four selected clips have no audio. Alternate takes, close-ups of documents, clinical procedures and identifiable patient footage were kept out of the public site. Originals remain in the source folder.

The table gives paths relative to `Website Details/`. Gallery files are under `demo/clinic/photos/`, clips under `demo/clinic/tours/` and the three original slideshow files directly under `demo/clinic/`. “Reviewed only” indicates an unselected media asset, not an unreviewed requirement.

| Source file | Use or disposition |
| --- | --- |
| `1 month special packages .pdf` | Expired campaign, four flyers, inclusions, benefits and offer dates checked |
| `Ballari/IMG_4844.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_6520.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_6527.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_6528.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_6529.HEIC` | `talur-road-instruments.webp` |
| `Ballari/IMG_6535.HEIC` | `talur-road-microbiology.webp` |
| `Ballari/IMG_6572.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_6574.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_6575.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_6576.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7941.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7944.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7958.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7959.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7961.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7962.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7963.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7964.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7965.HEIC` | `talur-road-mindray.webp` |
| `Ballari/IMG_7966.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7967.HEIC` | `talur-road-2.webp` |
| `Ballari/IMG_7968.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7969.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7970.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7971.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7972.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7973.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7979.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7981.HEIC` | `talur-road-collection.webp` |
| `Ballari/IMG_7983.HEIC` | `talur-road-1.webp` |
| `Ballari/IMG_7985.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7986.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7987.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7988.HEIC` | `talur-road-corridor.webp` |
| `Ballari/IMG_7990.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7991.HEIC` | `talur-road-workroom.webp` |
| `Ballari/IMG_7992.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7993.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7995.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7996.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_7997.HEIC` | `talur-road-meeting.webp` |
| `Ballari/IMG_8029.HEIC` | Award event, represented by IMG_8104 |
| `Ballari/IMG_8030.HEIC` | Award event, represented by IMG_8104 |
| `Ballari/IMG_8031.heic` | Award event, represented by IMG_8104 |
| `Ballari/IMG_8033.HEIC` | Award event, represented by IMG_8104 |
| `Ballari/IMG_8037.jpg` | Award event, represented by IMG_8104 |
| `Ballari/IMG_8065.heic` | Award event, represented by IMG_8104 |
| `Ballari/IMG_8093.HEIC` | Reviewed only, alternate facility view |
| `Ballari/IMG_8097 2.HEIC` | `talur-road-evening.webp` |
| `Ballari/IMG_8104.jpg` | `talur-road-award.webp` |
| `Ballari/IMG_8208.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8211.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8213.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8215.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8216.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8217.MOV` | `laboratories.mp4` |
| `Ballari/IMG_8223.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8224.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8240.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8241.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8247.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8248.MOV` | `workbenches.mp4` |
| `Ballari/IMG_8249.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8250.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8251.MOV` | `departments.mp4` |
| `Ballari/IMG_8256.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8259.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8260.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8263.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8264.MOV` | Floor directory transcribed for Talur Road |
| `Ballari/IMG_8265.MOV` | Floor directory transcribed for Talur Road |
| `Ballari/IMG_8267.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8268.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8270.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8271.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8273.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8274.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8275.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8277.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8278.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8284.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8285.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8286.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8287.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8288.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8289.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8290.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8291.MOV` | Reviewed only, patient encounter excluded |
| `Ballari/IMG_8292.MOV` | Reviewed only, patient encounter excluded |
| `Ballari/IMG_8294.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8295.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8296.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8297.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8300.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8301.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8302.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8303.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8304.MOV` | `exterior.mp4` |
| `Ballari/IMG_8305.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8306 2.HEIC` | `talur-road-0.webp` |
| `Ballari/IMG_8307.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8308.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8342.MOV` | Reviewed only, additional footage |
| `Ballari/IMG_8346.MOV` | Reviewed only, additional footage |
| `Ballari/kpme talur road.pdf` | Talur Road KPME record |
| `Discussion File.docx` | Discussion prompt only. No decisions or additional requirements |
| `GENERAL CLINIC DETAILS.docx` | Clinic brief and embedded PNG logo |
| `GENERAL CLINIC DETAILS.txt` | Matches DOCX text after ignoring whitespace and direction marks |
| `Gangavathi/Gvt PCB.pdf` | Gangavathi KSPCB form, six pages |
| `Gangavathi/IMG-20260224-WA0009.jpg` | `gangavathi-approach.webp` |
| `Gangavathi/IMG-20260224-WA0015.jpg` | `gangavathi-0.webp` |
| `Gangavathi/IMG-20261216-WA0014.jpg` | `gangavathi-2.webp` |
| `Gangavathi/IMG-20261216-WA0018.jpg` | `gangavathi-desk.webp` |
| `Gangavathi/IMG-20261216-WA0025.jpg` | `gangavathi-1.webp` |
| `Gangavathi/IMG-20261216-WA0026.jpg` | `lab7.webp`, `gangavathi-testing.webp` |
| `Gangavathi/IMG-20261216-WA0030.jpg` | `gangavathi-samples.webp` |
| `Gangavathi/IMG-20261216-WA0036.jpg` | Reviewed only, alternate facility view |
| `Gangavathi/kpme.pdf` | Gangavathi KPME record |
| `Hospete/Hospete KPME.pdf` | Hospete KPME record |
| `Hospete/IMG-20261216-WA0030.jpg` | `hospete-1.webp` |
| `Hospete/IMG_20261216_091101.jpg` | `hospete-bench.webp` |
| `Hospete/IMG_20261216_091242.jpg` | `hospete-analyser.webp` |
| `Hospete/IMG_20261216_091502.jpg` | Reviewed only, alternate facility view |
| `Hospete/IMG_20261216_091942.jpg` | `lab14.webp` |
| `Hospete/IMG_20261216_092020.jpg` | Reviewed only, alternate facility view |
| `Hospete/IMG_20261216_092056.jpg` | `hospete-seating.webp` |
| `Hospete/IMG_20261216_092133.jpg` | `hospete-draw.webp` |
| `Hospete/IMG_20261216_092156.jpg` | `hospete-2.webp` |
| `Hospete/IMG_20261216_092205.jpg` | `hospete-closeup.webp` |
| `Hospete/IMG_20261216_092223.jpg` | Reviewed only, alternate facility view |
| `Hospete/IMG_20261216_110040.jpg` | `hospete-street.webp` |
| `Hospete/IMG_20261216_110046.jpg` | `hospete-0.webp` |
| `Hospete/Pollution control board.pdf` | Hospete KSPCB form, six pages |
| `SN Pete/20261216_083323.jpg` | `sn-pete-0.webp` |
| `SN Pete/20261216_084204.jpg` | `sn-pete-1.webp` |
| `SN Pete/20261216_084823.jpg` | `sn-pete-chair.webp` |
| `SN Pete/20261216_084829.jpg` | `sn-pete-2.webp` |
| `SN Pete/IMG-20261216-WA0034.jpg` | Reviewed only, alternate facility view |
| `SN Pete/IMG-20261216-WA0059.jpg` | `sn-pete-seating.webp` |
| `SN Pete/PHOTO-2026-12-16-11-18-10.jpg` | Reviewed only, alternate facility view |
| `SN Pete/Siri SN Pete KPME.pdf` | S N Pete KPME record |
| `Sindhanur/IMG_1187 2.jpg` | `sindhanur-0.webp` |
| `Sindhanur/IMG_1188 2.jpg` | `sindhanur-1.webp` |
| `Sindhanur/IMG_1189 2.jpg` | Reviewed only, alternate facility view |
| `Sindhanur/IMG_1195 2.heic` | `sindhanur-entrance.webp` |
| `Sindhanur/IMG_1199 3.jpg` | `lab33.webp` |
| `Sindhanur/IMG_1199 4.jpg` | Reviewed only, alternate facility view |
| `Sindhanur/IMG_1200 2.jpg` | `sindhanur-2.webp` |
| `Sindhanur/IMG_1202 2.jpg` | `sindhanur-counters.webp` |
| `Sindhanur/KPME.pdf` | Sindhanur KPME record |
| `Sindhanur/Pollutipon control board.pdf` | Sindhanur KSPCB form, six pages |
| `Siri Dr_s Info Trifold (1).pdf` | Facilities, processing levels, contacts, seven portraits and biographies on two pages |
| `Siri Packages.pdf` | Two scanned pages, 11 packages, thyroid promotion, home collection and contact details |

## Maintenance and verification

- [Branch records and common patient information](../demo/clinic/branches.js) drive the finder and location pages. [Branch template](../demo/clinic/branch.js) controls hours, specialists, FAQs, galleries, record summaries and requests.
- [Packages](../demo/clinic/packages.js) and [team](../demo/clinic/team.js) are maintained independently. The expired campaign lives in [the packages page](../demo/clinic/packages.html).
- Edit [the media manifest](../demo/src/media.ts), then run `node scripts/clinic-media.mjs` from `demo/`. The generated classic script keeps the static pages usable without a development server.
- Run `npm test` and `npm run build` from `demo/`. Serve `dist/clinic/` over localhost or HTTPS for location access. Use the built directory for distribution. The older local gallery, mockup, assets and original intake notes are outside the public build.
- See [QA](QA.md) for the browser coverage and limits. Checking a link’s destination does not verify delivery to that recipient.
