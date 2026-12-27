/* Fund News: news and analysis on development finance — loan and grant approvals, signings, aid flows and donor policy.
   The weekly update (every Sunday) edits this file. Newest first.

   NEWS item shape:
   {
     id: 'n1', date: '2026-10-31',            // date of the event (or of the report if the event date is not given)
     dateText: '',                             // optional display text when the exact day is unknown, e.g. 'April 2026'
     kind: 'Signing',                          // 'Approval' | 'Signing' | 'Pipeline' | 'Disbursement data' | 'Policy' | 'Data'
     title, summary,                           // DevFund's own words
     why: '',                                  // why it matters for NGOs, firms and consultants
     country: 'Bangladesh', region: 'South Asia',
     lender: 'World Bank',                     // lender / donor short name ('' for general items)
     deal: {amount: 450, currency: 'USD', instrument: 'Loan', stage: 'Signed', project: '', agency: '', countedIn: ''} | null,
                                               // countedIn: id of a later item for the same money (excluded from tracker totals)
     sources: [['Title', 'url'], ...],         // first = main source
     trust: 'official' | 'media'
   }
   ANALYSES item shape: {id, date, title, standfirst, keynums:[[value,label]], body:[[heading, paragraph-with-[n]-refs]], watch:[...], sources:[[title,url]]}
*/
window.DF_NEWS = {
NEWS: [
{
  "id": "n102",
  "date": "2026-12-23",
  "dateText": "",
  "kind": "Approval",
  "title": "World Bank approves $378 million for Bangladesh's digital services and One Health disease preparedness",
  "summary": "The World Bank's Board approved two IDA-financed projects for Bangladesh worth a combined $378 million, BSS reported on 23 December. The $160 million Digital Service Transformation for Access and Resilience (DSTAR) project aims to bring broadband to about 47 million people, extend digital public services to about 120 million, connect 35 agencies through a national data exchange and train 6,500 young graduates in digital skills, including an AI sandbox pilot. The $218 million One Health project is meant to link disease surveillance across the health, livestock and environment agencies, expand laboratory capacity and improve emergency response in targeted upazilas, as well as cross-border surveillance. According to BSS, IDA credits carry a 25-year term with a five-year grace period.",
  "why": "Both projects will need consultants and suppliers for broadband, digital ID, data-exchange platforms, lab upgrades and surveillance systems. Firms with digital-government, public-health or One Health experience should watch World Bank and ministry procurement plans.",
  "country": "Bangladesh",
  "region": "South Asia",
  "lender": "World Bank",
  "deal": {
    "amount": 378,
    "currency": "USD",
    "instrument": "IDA credits (two investment projects)",
    "stage": "Approved",
    "project": "DSTAR ($160m) and Bangladesh One Health Project ($218m)",
    "agency": "",
    "countedIn": ""
  },
  "sources": [
    [
      "WB approves $378m to boost Bangladesh's health emergency response - BSS, 23 Dec 2026",
      "https://www.bssnews.net/business/459699"
    ]
  ],
  "trust": "media"
},
{
  "id": "n103",
  "date": "2026-12-13",
  "dateText": "",
  "kind": "Approval",
  "title": "IsDB board approves about $1.8 billion for nine countries, including $535 million for Bangladesh's railway workshops",
  "summary": "At its 369th meeting in Jeddah on 13 December, the Islamic Development Bank's Board of Executive Directors approved financing it put at about $1.8 billion for nine member countries. The largest single item is $535 million for Bangladesh to modernise the Saidpur Railway Workshop and the Central Locomotive Workshop. Pakistan gets $92.7 million for the first phase of a grid stability transmission programme. Other approvals include €376 million for a road in Kazakhstan, €245.35 million for primary healthcare in Burkina Faso, €128.23 million for Cameroon's health system, $268.09 million for teaching hospitals in Indonesia, $100.55 million for housing in Nigeria, $90.56 million for livestock in Mauritania and $95.66 million for a fishery harbour in Oman. The release mixes dollars and euros, so DevFund could not check the combined total.",
  "why": "The Bangladesh railway workshop modernisation and Pakistan grid project are large works and equipment packages. Rail engineering, rolling-stock and power-transmission firms should track the borrowers' tender portals.",
  "country": "Bangladesh; Pakistan; Kazakhstan; Burkina Faso; Cameroon; Indonesia; Nigeria; Mauritania; Oman",
  "region": "Global",
  "lender": "IsDB",
  "deal": {
    "amount": 535,
    "currency": "USD",
    "instrument": "IsDB development financing",
    "stage": "Approved",
    "project": "Saidpur Railway Workshop and Central Locomotive Workshop Modernization (Bangladesh)",
    "agency": "Bangladesh Railway (not named explicitly in release)",
    "countedIn": ""
  },
  "sources": [
    [
      "IsDB Board Approves US$1.8 Billion in Financing for Development Projects in Nine Member Countries - IsDB, 13 Dec 2026",
      "https://www.isdb.org/news/isdb-board-approves-us-18-billion-in-financing-for-development-projects-in-nine-member-countries"
    ]
  ],
  "trust": "official"
},
{
  "id": "n104",
  "date": "2026-12-22",
  "dateText": "",
  "kind": "Approval",
  "title": "World Bank approves about $1.85 billion for the Philippines: jobs reforms, disaster finance and technical training",
  "summary": "The World Bank approved three operations for the Philippines worth about $1.85 billion, Manila Bulletin reported on 23 December, citing a 22 December Bank statement. They are the second and final Growth and Jobs Development Policy Loan (¥157.21 billion, about $1 billion), the sixth Disaster Risk Management DPL with a Catastrophe Deferred Drawdown Option (¥94.33 billion, about $600 million), both approved on 22 December, and a $250 million Boosting Employability in Strategic TVET Sectors (BEST) project approved on 18 December. The BEST project costs $275 million in total, including $25 million from the government, and will be run by TESDA until March 2032. The World Bank's Zafer Mustafaoğlu said the priority is making sure the economy creates enough good jobs and protects vulnerable families.",
  "why": "The two DPLs are budget support with little procurement. The TESDA-run BEST project will need TVET curriculum, training-provider, equipment and M&E services.",
  "country": "Philippines",
  "region": "East Asia and Pacific",
  "lender": "World Bank",
  "deal": {
    "amount": 1850,
    "currency": "USD",
    "instrument": "Two development policy loans (one with CAT-DDO) plus an investment project",
    "stage": "Approved",
    "project": "Second Growth and Jobs DPL; Sixth DRM DPL with CAT-DDO; BEST Project",
    "agency": "TESDA (BEST project)",
    "countedIn": ""
  },
  "sources": [
    [
      "Philippines secures $1.85 billion World Bank loans for jobs, economic reforms, disaster resilience days before Christmas - Manila Bulletin, 23 Dec 2026",
      "https://mb.com.ph/2026/12/23/philippines-secures-185-billion-world-bank-loans-for-jobs-economic-reforms-disaster-resilience-days-before-christmas"
    ]
  ],
  "trust": "media"
},
{
  "id": "n105",
  "date": "2026-12-24",
  "dateText": "",
  "kind": "Signing",
  "title": "Philippines signs $650 million ADB climate policy loan; full package with AIIB, Japan and France reaches about $1.07 billion",
  "summary": "The Philippines signed the third and final subprogramme of ADB's Climate Change Action Program, a $650 million policy-based loan denominated as ¥102.81 billion, Manila Bulletin reported on 24 December. ADB approved the loan on 7 December and the agreement is dated 18 December. It runs 15 years with a three-year grace period, priced at TONA plus 0.6 percentage points less a 0.1-point credit, and will be disbursed in one tranche as budget support. Cofinancing of $120 million from AIIB, $189.67 million from Japan and $112.37 million from France brings the package to about $1.07 billion, according to the report.",
  "why": "",
  "country": "Philippines",
  "region": "East Asia and Pacific",
  "lender": "ADB",
  "deal": {
    "amount": 650,
    "currency": "USD",
    "instrument": "Policy-based loan (OCR)",
    "stage": "Signed",
    "project": "Climate Change Action Program, Subprogram 3",
    "agency": "Department of Finance",
    "countedIn": ""
  },
  "sources": [
    [
      "Philippines to repay new $650 million ADB climate loan until 2041 - Manila Bulletin, 24 Dec 2026",
      "https://mb.com.ph/2026/12/24/philippines-to-repay-new-650-million-adb-climate-loan-until-2041"
    ]
  ],
  "trust": "media"
},
{
  "id": "n106",
  "date": "2026-12-22",
  "dateText": "",
  "kind": "Approval",
  "title": "World Bank approves $683.5 million for Viet Nam's growth reforms and a 500kV renewable transmission line",
  "summary": "The World Bank approved two loans for Viet Nam totalling $683.5 million, Nhan Dan reported on 22 December, citing VNA. A $500 million programme backs reforms to taxation, public investment management, debt transparency and access for private and foreign investors. According to the report, it targets $11 billion in private investment and 680,000 more quality jobs by 2030. The $183.5 million REACH1 project will build the 330-km double-circuit 500kV Krong Buk–Tay Ninh 1 line, adding 2,500 MW of transmission capacity in the south and letting nearly 2,000 MW of private wind and solar connect to the grid.",
  "why": "REACH1 means sizeable transmission works, supervision and environmental and social contracts. Power-sector contractors and safeguards consultants should watch the borrower's procurement plan.",
  "country": "Viet Nam",
  "region": "East Asia and Pacific",
  "lender": "World Bank",
  "deal": {
    "amount": 683.5,
    "currency": "USD",
    "instrument": "Policy programme loan ($500m) plus investment project loan ($183.5m)",
    "stage": "Approved",
    "project": "Sustainable growth policy programme; Renewable Energy Accelerating Change (REACH1)",
    "agency": "",
    "countedIn": ""
  },
  "sources": [
    [
      "World Bank approves two new loans to support Viet Nam's sustainable growth - Nhan Dan, 22 Dec 2026",
      "https://en.nhandan.vn/world-bank-approves-two-new-loans-to-support-viet-nams-sustainable-growth-post170652.html"
    ]
  ],
  "trust": "media"
},
{
  "id": "n107",
  "date": "2026-12-21",
  "dateText": "",
  "kind": "Approval",
  "title": "IMF approves a $2 billion credit facility for Senegal after waiving past misreporting",
  "summary": "On 21 December the IMF Executive Board approved a 36-month Extended Credit Facility for Senegal of SDR 1,537.1 million (about $2.0 billion), or 475% of quota, according to Les Afriques, citing IMF Press Release 26/426. About $365.6 million is available immediately for budget financing. The Board first granted a waiver over past data misreporting, which is tied to the hidden public debt disclosed in 2024. Partners are expected to provide about $3 billion in budget support over the programme. Senegal has also asked for debt treatment under the G20 Common Framework.",
  "why": "An IMF programme usually unlocks World Bank and AfDB budget support and steadies government payments, which matters for contractors and NGOs with arrears from the Senegalese state.",
  "country": "Senegal",
  "region": "Africa",
  "lender": "IMF",
  "deal": {
    "amount": 2000,
    "currency": "USD",
    "instrument": "Extended Credit Facility",
    "stage": "Approved",
    "project": "36-month ECF arrangement",
    "agency": "Government of Senegal",
    "countedIn": ""
  },
  "sources": [
    [
      "Senegal: IMF approves $2 billion Extended Credit Facility - Les Afriques, Dec 2026",
      "https://lesafriques.com/en/2026/12/senegal-imf-approves-2-billion-extended-credit-facility/"
    ]
  ],
  "trust": "media"
},
{
  "id": "n108",
  "date": "2026-12-22",
  "dateText": "",
  "kind": "Disbursement data",
  "title": "IMF completes Ukraine's second and third EFF reviews, releasing about $1.6 billion",
  "summary": "The IMF Executive Board completed the combined second and third reviews of Ukraine's four-year Extended Fund Facility on 22 December, releasing SDR 1.207 billion (about $1.6 billion), Disruption Banking reported. That brings total disbursements under the arrangement to about $3.9 billion. Ukraine met all end-September quantitative criteria and four of six structural benchmarks, though some reforms are delayed. The IMF projects real GDP falling 0.8% in 2026 and 1.0% in 2027, and puts partner financing at $165.5 billion for 2026–29.",
  "why": "",
  "country": "Ukraine",
  "region": "Europe and Central Asia",
  "lender": "IMF",
  "deal": {
    "amount": 1600,
    "currency": "USD",
    "instrument": "EFF disbursement",
    "stage": "Approved",
    "project": "Extended Fund Facility – 2nd and 3rd reviews",
    "agency": "Government of Ukraine",
    "countedIn": ""
  },
  "sources": [
    [
      "IMF Executive Board completes second and third reviews of Ukraine's Extended Fund Facility arrangement - Disruption Banking, 23 Dec 2026",
      "https://www.disruptionbanking.com/2026/12/23/imf-executive-board-completes-second-and-third-reviews-of-ukraines-extended-fund-facility-arrangement/"
    ]
  ],
  "trust": "media"
},
{
  "id": "n109",
  "date": "2026-12-15",
  "dateText": "",
  "kind": "Approval",
  "title": "AfDB approves $400 million for the first phase of Desert to Power in Nigeria",
  "summary": "The African Development Bank's board approved a $400 million loan on 15 December for the first phase of the Desert to Power programme in Nigeria, DevelopmentAid reported on 21 December. Nigeria's Rural Electrification Agency will implement it, using solar mini-grids and standalone systems, with selected hospitals and universities as power hubs. The AfDB expects to reach about 7.5 million people, including more than 1.5 million households and 250,000 small businesses, and to create 350,000 direct and indirect jobs. The programme uses performance-linked subsidies and aims to mobilise about $450 million in private and local-currency capital, contributing to Mission 300.",
  "why": "Mini-grid developers, solar EPC firms and training providers can bid for REA subsidy windows and contracts. The plan to train 2,500 young people and women in renewable-energy skills also creates openings for NGOs.",
  "country": "Nigeria",
  "region": "Africa",
  "lender": "AfDB",
  "deal": {
    "amount": 400,
    "currency": "USD",
    "instrument": "Loan",
    "stage": "Approved",
    "project": "Desert to Power Nigeria – Phase 1",
    "agency": "Rural Electrification Agency (REA)",
    "countedIn": ""
  },
  "sources": [
    [
      "AfDB approves US$400 million to expand electricity access for 7.5 million Nigerians - DevelopmentAid, 21 Dec 2026",
      "https://www.developmentaid.org/news-stream/post/216395/afdb-approves-us400-million-to-expand-electricity-access-for-7-5-million-nigerians"
    ]
  ],
  "trust": "media"
},
{
  "id": "n110",
  "date": "2026-12-21",
  "dateText": "",
  "kind": "Approval",
  "title": "IDB approves $100 million for River Plate Basin integration projects via FONPLATA",
  "summary": "On 21 December the Inter-American Development Bank approved a $100 million investment loan for regional integration in the River Plate Basin, covering Argentina, Bolivia, Brazil, Paraguay and Uruguay. It is the second operation under a $300 million conditional credit line approved in 2021, and the money is channelled through the FONPLATA development fund. Eligible projects include transport, logistics, border crossings, energy, water and sanitation, rural roads and digital connectivity, with an emphasis on those run by local governments. The loan has a 25-year term, a 5.5-year grace period and a SOFR-based rate. LatinFinance counted it among $613 million of new MDB financing for five South American countries that week.",
  "why": "Subnational governments in five countries will tender works and studies through FONPLATA-financed projects, which opens work for regional engineering and logistics consultancies.",
  "country": "Argentina; Bolivia; Brazil; Paraguay; Uruguay",
  "region": "Latin America and the Caribbean",
  "lender": "IDB",
  "deal": {
    "amount": 100,
    "currency": "USD",
    "instrument": "Investment loan (CCLIP second operation)",
    "stage": "Approved",
    "project": "Regional Integration of the River Plate Basin Countries II",
    "agency": "FONPLATA",
    "countedIn": ""
  },
  "sources": [
    [
      "IDB approves $100 million to boost economic integration among La Plata Basin countries - DevelopmentAid, 23 Dec 2026",
      "https://www.developmentaid.org/news-stream/post/216452/idb-approves-100-million-to-boost-economic-integration-among-la-plata-basin-countries"
    ],
    [
      "Southern Cone nations tap MDB funds - LatinFinance, 22 Dec 2026",
      "https://latinfinance.com/daily-brief/2026/12/22/southern-cone-nations-tap-mdb-funds/"
    ]
  ],
  "trust": "media"
},
{
  "id": "n111",
  "date": "2026-12-21",
  "dateText": "",
  "kind": "Approval",
  "title": "CAF approves $263 million for Paraguay's 500kV Emboscada–Horqueta line and up to $250 million for Argentina",
  "summary": "CAF, the development bank of Latin America, approved a $263 million loan for Paraguay to build the 260-km, 500kV Emboscada–Horqueta transmission line, LatinFinance reported on 22 December. CAF also approved a liquidity loan of up to $250 million to support Argentina's public debt management, but did not disclose its terms. Both were announced on Monday, 21 December.",
  "why": "The Paraguay line is a large EPC opportunity for transmission contractors and owner's-engineer consultants.",
  "country": "Paraguay; Argentina",
  "region": "Latin America and the Caribbean",
  "lender": "CAF",
  "deal": {
    "amount": 263,
    "currency": "USD",
    "instrument": "Loan",
    "stage": "Approved",
    "project": "Emboscada–Horqueta 500kV transmission line",
    "agency": "",
    "countedIn": ""
  },
  "sources": [
    [
      "Southern Cone nations tap MDB funds - LatinFinance, 22 Dec 2026",
      "https://latinfinance.com/daily-brief/2026/12/22/southern-cone-nations-tap-mdb-funds/"
    ]
  ],
  "trust": "media"
},
{
  "id": "n112",
  "date": "2026-12-23",
  "dateText": "",
  "kind": "Approval",
  "title": "IDB adds $60 million to modernise Argentina's foreign-trade single window",
  "summary": "On 23 December the IDB Board approved $60 million in additional financing for a programme, first approved in 2016, that implements Argentina's National Single Window for Foreign Trade, DevelopmentAid reported. The top-up brings the programme's total loan to $118.6 million. It will gradually replace the Malvina Computer System (SIM) used by customs. The terms are a 25-year repayment period, a 5.5-year grace period and five years to disburse.",
  "why": "Expect IT systems integration, customs software and change-management contracts.",
  "country": "Argentina",
  "region": "Latin America and the Caribbean",
  "lender": "IDB",
  "deal": {
    "amount": 60,
    "currency": "USD",
    "instrument": "Additional financing (loan)",
    "stage": "Approved",
    "project": "National Single Window for Foreign Trade programme",
    "agency": "",
    "countedIn": ""
  },
  "sources": [
    [
      "IDB approves $60 million in additional financing to modernize Argentina's foreign trade - DevelopmentAid, 25 Dec 2026",
      "https://www.developmentaid.org/news-stream/post/216622/idb-60-million-financing"
    ]
  ],
  "trust": "media"
},
{
  "id": "n113",
  "date": "2026-12-22",
  "dateText": "",
  "kind": "Signing",
  "title": "EBRD to buy all EGP 15 billion of QNB Egypt's debut sustainability bonds, its largest local-currency deal in Egypt",
  "summary": "The EBRD will invest up to EGP 15 billion (about €264.8 million) in sustainability development bonds issued by QNB Egypt, in two equal tranches. Enterprise reported that the tenors are three and five years and that the EBRD is taking the whole issue. The proceeds will finance or refinance green and social projects such as renewable energy, energy efficiency, green buildings, affordable housing and financial inclusion. The EBRD calls this its largest local-currency investment in Egypt. It is the first issue under QNB Egypt's programme of up to EGP 50 billion, and the EBRD says it has invested almost €17.5 billion in 249 Egyptian projects so far.",
  "why": "Egyptian small businesses and green-building and renewable-energy developers can expect more local-currency on-lending from QNB Egypt.",
  "country": "Egypt",
  "region": "Middle East and North Africa",
  "lender": "EBRD",
  "deal": null,
  "sources": [
    [
      "EBRD invests EGP 15 billion in QNB Egypt sustainability bonds - EBRD, Dec 2026",
      "https://www.ebrd.com/home/news-and-events/news/2026/ebrd-invests-egp-15-billion-in-qnb-egypt-sustainability-bonds.html"
    ],
    [
      "The EBRD is set to buy all EGP 15 bn of QNB Egypt's sustainability bonds - Enterprise, 23 Dec 2026",
      "https://enterpriseam.com/egypt/2026/12/23/the-ebrd-is-set-to-buy-all-egp-15-bn-of-qnb-egypts-sustainability-bonds/"
    ]
  ],
  "trust": "official"
},
{
  "id": "n114",
  "date": "2026-12-22",
  "dateText": "",
  "kind": "Data",
  "title": "AfDB reports record approvals of nearly $15 billion in 2026",
  "summary": "In its year-end review, reported by DevelopmentAid on 22 December, the African Development Bank said 2026 approvals reached a record of nearly $15 billion. The bank puts Africa's annual development-financing gap at more than $400 billion. It is promoting a new architecture that would draw on an estimated $4 trillion held by African institutional investors. The review also cites about €2.4 billion mobilised in its co-financing partnership with AFD, and more than $3 billion pledged for a Blue Fund for the Congo Basin, including $1 billion from the World Bank Group.",
  "why": "Record AfDB approvals mean a heavier 2027 implementation and procurement pipeline across African borrowers.",
  "country": "",
  "region": "Africa",
  "lender": "AfDB",
  "deal": null,
  "sources": [
    [
      "AfDB reviews 2026 milestones and advances new financial architecture for Africa - DevelopmentAid, 22 Dec 2026",
      "https://www.developmentaid.org/news-stream/post/216436/afdb-reviews-2026-milestones-and-advances-new-financial-architecture-for-africa"
    ]
  ],
  "trust": "media"
},
{
  "id": "n115",
  "date": "2026-12-18",
  "dateText": "",
  "kind": "Data",
  "title": "AIIB raises its 2027 borrowing programme to $15 billion as lending grows",
  "summary": "The Asian Infrastructure Investment Bank set its 2027 funding programme at about $15 billion, up from the $11 billion it raised in 2026. About $7.7 billion will refinance maturing debt, leaving net new borrowing of up to $7.3 billion. AIIB said its 10-year US dollar benchmark was 14 times oversubscribed. The bank has 111 approved members and $100 billion in capital.",
  "why": "AIIB's bigger balance sheet points to more cofinancing and standalone loans in Asia and beyond, and so more procurement under AIIB rules.",
  "country": "",
  "region": "Global",
  "lender": "AIIB",
  "deal": null,
  "sources": [
    [
      "AIIB Expands 2027 Bond Funding Program Reflecting Growing Financing Activities - AIIB, 18 Dec 2026",
      "https://aiib.org/en/news-events/news/2026/aiib-expands-2027-bond-funding-program-reflecting-growing-financing-activities.html"
    ]
  ],
  "trust": "official"
},
{
  "id": "n116",
  "date": "2026-12-18",
  "dateText": "",
  "kind": "Data",
  "title": "US global health appropriations total $9.42 billion for FY2026, a congressional research report shows",
  "summary": "A Congressional Research Service guide dated 18 December puts US Global Health Programs appropriations for FY2026 at $9.42 billion. HIV/AIDS accounts for $5.88 billion, or 62.5%, including $1.25 billion for the Global Fund. Maternal and child health gets $915 million, including $300 million for Gavi and $85 million for polio. Malaria receives $795 million, global health security $615.6 million, family planning $523.95 million and tuberculosis $378.7 million.",
  "why": "These lines set the ceiling for US-funded health grants that NGOs and implementing partners can compete for in 2027.",
  "country": "United States",
  "region": "Global",
  "lender": "United States (Congress)",
  "deal": null,
  "sources": [
    [
      "Global Health Programs Appropriations: A Guide to Component Subaccounts (R49537) - Congressional Research Service via EveryCRSReport, 18 Dec 2026",
      "https://www.everycrsreport.com/files/2026-12-18_R49537_0053be17cf8ccab27a1390968ac1e527b0df4624.pdf"
    ]
  ],
  "trust": "official"
},
{
  "id": "n94",
  "date": "2026-12-17",
  "dateText": "",
  "kind": "Signing",
  "title": "Bangladesh signs $795.19 million in ADB loans for schools, farms, town water and railway carriages",
  "summary": "ERD Secretary Md Shahriar Kader Siddiky and ADB Country Director Qingfeng Zhang signed four loan agreements in Dhaka. They cover $300 million for the NextGen education programme, $100 million for high-value crops, $150 million for water and sanitation in Cumilla and seven other towns, and $245.19 million for 200 metre-gauge passenger carriages. The crop loan includes a $60 million credit line for at least 800 agribusinesses, and a $50 million Global Partnership for Education grant accompanies the education loan. The water project is expected to serve about 900,000 people. ADB's sovereign commitments to Bangladesh in 2026 now stand at $2.69 billion.",
  "why": "Signing moves these projects towards recruitment and tendering. Watch for consulting, training and community work in the education, crop and town water projects; most of the railway money is for equipment supply.",
  "country": "Bangladesh",
  "region": "South Asia",
  "lender": "ADB",
  "deal": {
    "amount": 795.19,
    "currency": "USD",
    "instrument": "Four loans",
    "stage": "Signed",
    "project": "NextGen education ($300m); high-value crops ($100m); Cluster Towns Water Supply and Sanitation ($150m); Railway Rolling Stock Phase 2 ($245.19m)",
    "agency": "",
    "countedIn": ""
  },
  "sources": [
    [
      "ADB, Bangladesh sign $795m loans for agri, education (The Daily Star, 18 Dec 2026)",
      "https://www.thedailystar.net/business/economy/news/adb-bangladesh-sign-795m-loans-agri-education-4363546"
    ],
    [
      "ADB lends Bangladesh $795.19 million for education, agriculture, water and railways (Views Bangladesh, 17 Dec 2026)",
      "https://viewsbangladesh.com/adb-lends-bangladesh-79519-million-for-education-agriculture-water-and-railways/"
    ],
    [
      "Govt, ADB sign $800m loan agreement on four sectors (Daily Sun, 17 Dec 2026)",
      "https://www.daily-sun.com/business/915274"
    ]
  ],
  "trust": "media"
},
{
  "id": "n95",
  "date": "2026-12-18",
  "dateText": "",
  "kind": "Approval",
  "title": "AfDB approves $500 million loan to support Egypt's economic reforms",
  "summary": "The African Development Bank said on 18 December that it had approved a $500 million concessional loan to Egypt. It backs economic and fiscal reform, a larger role for the private sector and resilience to external shocks. Much of the report is behind a paywall, and DevFund could not open the bank's own release, so loan terms are not given here.",
  "why": "Reform lending goes to the budget, so few contracts follow directly. Advisory work is more likely in energy reform, public finance and private-sector development.",
  "country": "Egypt",
  "region": "Africa",
  "lender": "AfDB",
  "deal": {
    "amount": 500,
    "currency": "USD",
    "instrument": "Concessional loan",
    "stage": "Approved",
    "project": "Support for economic reforms",
    "agency": "",
    "countedIn": ""
  },
  "sources": [
    [
      "African Development Bank approves $500mn loan to support Egypt's economic reforms (IntelliNews, 18 Dec 2026)",
      "https://intellinews.com/african-development-bank-approves-500mn-loan-to-support-egypts-economic-reforms"
    ]
  ],
  "trust": "media"
},
{
  "id": "n96",
  "date": "2026-12-17",
  "dateText": "",
  "kind": "Approval",
  "title": "Loss and Damage fund approves its first $83.6 million, for five countries",
  "summary": "The board of the Fund for Responding to Loss and Damage, meeting in Manila, approved $83.6 million: $20 million each for Jamaica and Somalia, $19 million for Côte d'Ivoire, $18.2 million for Vanuatu and $6.4 million for Armenia. The money covers infrastructure repair, livelihoods, relocation, psychosocial support and cultural heritage. One request is the fund's first direct budget support to a national ministry. About 70% goes to small island states and least developed countries. The fund has received requests worth $2.9 billion from 119 countries.",
  "why": "These are the first projects under the fund, so implementing partners, assessors and community organisations in the five countries should contact the ministries involved. Demand is far larger than the money available, so later requests will face strong competition.",
  "country": "",
  "region": "Global",
  "lender": "FRLD",
  "deal": {
    "amount": 83.6,
    "currency": "USD",
    "instrument": "Fund allocations (terms not reported)",
    "stage": "Approved",
    "project": "First five country requests",
    "agency": "",
    "countedIn": ""
  },
  "sources": [
    [
      "Five Countries First to Receive Cash From UN Loss and Damage Climate Fund (ByteWire News, 17 Dec 2026)",
      "https://bytewire.news/five-countries-first-to-receive-cash-from-un-loss-and-damage-climate-fund/"
    ]
  ],
  "trust": "media"
},
{
  "id": "n97",
  "date": "2026-12-18",
  "dateText": "",
  "kind": "Approval",
  "title": "Sri Lanka's cabinet clears a $98 million ADB loan for digital infrastructure and public services",
  "summary": "Sri Lanka's cabinet approved the agreement for a $98 million ADB loan, which ADB approved in November. The Advancing Digital Transformation Project covers broadband in underserved areas, 4G and 5G upgrades, a new government cloud, cybersecurity monitoring and digital skills. Of the total, $15.24 million is to be on-lent to the telecoms regulator, and a $1 million technical assistance grant is included. The date is that of the report; no signing has been reported.",
  "why": "Expect work in cloud, cybersecurity, data protection and digital-skills training once the loan is signed.",
  "country": "Sri Lanka",
  "region": "South Asia",
  "lender": "ADB",
  "deal": {
    "amount": 98,
    "currency": "USD",
    "instrument": "Loan",
    "stage": "Approved",
    "project": "Advancing Digital Transformation Project",
    "agency": "Ministry of Digital Economy; TRCSL; Data Protection Authority; SLCERT; GovTech Sri Lanka",
    "countedIn": ""
  },
  "sources": [
    [
      "Sri Lanka approves US$98m ADB loan for digital economy programme (Developing Telecoms, 18 Dec 2026)",
      "https://developingtelecoms.com/telecom-business/telecom-investment-mergers/21303-sri-lanka-approves-us-98m-adb-loan-for-digital-economy-programme.html"
    ]
  ],
  "trust": "media"
},
{
  "id": "n98",
  "date": "2026-12-16",
  "dateText": "",
  "kind": "Approval",
  "title": "World Bank guarantee of up to €1 billion backs long-term loans to Turkish manufacturers",
  "summary": "Türkiye's Treasury and Finance Ministry says the World Bank board approved a guarantee of up to €1 billion for the Private Capital for Manufacturing and Jobs project. It is meant to help state-owned lender VakifBank raise about €2 billion ($2.15 billion) from commercial banks over 12 years, for loans to about 2,500 manufacturers. The ministry links the programme to about 180,000 jobs. The date is that of the report; the board date was not given.",
  "why": "Most of the money will reach firms as bank loans. Consulting work is likely to be limited to safeguards, monitoring and support to borrowers.",
  "country": "Türkiye",
  "region": "Europe and Central Asia",
  "lender": "World Bank",
  "deal": {
    "amount": 1075,
    "currency": "USD",
    "instrument": "Guarantee (up to €1 billion; dollar figure converted at the rate implied in the report)",
    "stage": "Approved",
    "project": "Private Capital for Manufacturing and Jobs",
    "agency": "VakifBank; Treasury and Finance Ministry",
    "countedIn": ""
  },
  "sources": [
    [
      "World Bank Guarantee Fuels Türkiye's Biggest Banking Deal Ever (MENAFN, 16 Dec 2026)",
      "https://menafn.com/1112123211/World-Bank-Guarantee-Fuels-T%C3%BCrkiyes-Biggest-Banking-Deal-Ever"
    ]
  ],
  "trust": "media"
},
{
  "id": "n99",
  "date": "2026-12-14",
  "dateText": "",
  "kind": "Approval",
  "title": "World Bank provides Samoa a $30 million package, two-thirds of it on standby for disasters",
  "summary": "The World Bank announced $30 million in IDA financing for Samoa: a $10 million grant paid upfront and a $20 million standby line that can be drawn once a state of emergency is declared. Linked reforms include climate and disaster-risk checks before new developments are approved, drought management and early warning, a national digital ID and a credit information register. The release does not give a board approval date.",
  "why": "The reforms point to technical-assistance needs in disaster-risk screening, early warning, digital ID and credit reporting in a small Pacific market.",
  "country": "Samoa",
  "region": "Pacific",
  "lender": "World Bank",
  "deal": {
    "amount": 30,
    "currency": "USD",
    "instrument": "IDA grant ($10m) and catastrophe standby line ($20m)",
    "stage": "Approved",
    "project": "Disaster resilience and private investment package",
    "agency": "Government of Samoa",
    "countedIn": ""
  },
  "sources": [
    [
      "World Bank Group Supports Samoa's Efforts to Boost Disaster Resilience and Promote Private Investment (World Bank, 14 Dec 2026)",
      "https://www.worldbank.org/en/news/press-release/2026/12/14/world-bank-group-supports-samoa-s-efforts-to-boost-disaster-resilience-and-promote"
    ]
  ],
  "trust": "official"
},
{
  "id": "n100",
  "date": "2026-12-11",
  "dateText": "",
  "kind": "Approval",
  "title": "World Bank approves $500 million more for off-grid power in Nigeria",
  "summary": "The World Bank approved a $500 million IDA credit on 11 December to expand Nigeria's DARES programme, according to a report on the bank's project record. DARES supports solar home systems, mini-grids and power for public institutions and businesses, and began with a $750 million credit in December 2023. The French Development Agency is listed for $116.2 million, against an estimated project cost of $750 million. No effectiveness date is listed yet.",
  "why": "Mini-grid developers, solar suppliers and firms in verification, community engagement and productive use of power should follow the Rural Electrification Agency's notices.",
  "country": "Nigeria",
  "region": "Africa",
  "lender": "World Bank",
  "deal": {
    "amount": 500,
    "currency": "USD",
    "instrument": "IDA credit",
    "stage": "Approved",
    "project": "DARES expansion (Distributed Access through Renewable Energy Scale-up)",
    "agency": "Rural Electrification Agency",
    "countedIn": ""
  },
  "sources": [
    [
      "World Bank Approves $500 Million for Nigeria's DARES Power Programme (Okay News, 18 Dec 2026)",
      "https://www.okaynews.com/world-bank-500-million-nigeria-dares-renewable-electricity/"
    ]
  ],
  "trust": "media"
},
{
  "id": "n101",
  "date": "2026-12-10",
  "dateText": "",
  "kind": "Approval",
  "title": "OPEC Fund approves a record $1.85 billion in the fourth quarter",
  "summary": "The OPEC Fund for International Development says it has approved more than $1.85 billion in new financing in the fourth quarter to date, its highest figure. It includes $100 million for Guyana, $60 million for electricity access in Angola and $50 million for drinking water in Kinshasa, DR Congo. Policy-based financing goes to Côte d'Ivoire, Fiji, Niger, the Philippines and South Africa, and a $3 million grant starts a joint project preparation facility with AIIB. Amounts for most other projects are not in the release.",
  "why": "The joint facility with AIIB is expected to support up to six operations, a possible source of feasibility and design work. The approvals also cover agriculture, water and skills projects in several African countries.",
  "country": "",
  "region": "Global",
  "lender": "OPEC Fund",
  "deal": {
    "amount": 1850,
    "currency": "USD",
    "instrument": "Loans, policy-based financing and grants",
    "stage": "Approved",
    "project": "Fourth-quarter 2026 approvals (several countries)",
    "agency": "",
    "countedIn": ""
  },
  "sources": [
    [
      "OPEC Fund approves record US$1.85 billion in fourth quarter financing (OPEC Fund via PR Newswire, 10 Dec 2026)",
      "https://www.prnewswire.com/news-releases/opec-fund-approves-record-us1-85-billion-in-fourth-quarter-financing-302963493.html"
    ]
  ],
  "trust": "official"
},
{
  "id": "n81",
  "date": "2026-12-11",
  "dateText": "",
  "kind": "Approval",
  "title": "IMF board completes Pakistan's EFF and RSF reviews, releasing about $1.2 billion",
  "summary": "The IMF Executive Board completed the fourth review of Pakistan's $7 billion Extended Fund Facility and the third review of its $1.4 billion Resilience and Sustainability Facility. This releases about $1.2 billion: about $1 billion under the EFF and about $205 million under the RSF. Total disbursements under the two arrangements now come to about $6 billion. The board waived a missed end-June 2026 performance criterion on new tax returns and changed some other criteria. It also called for a primary surplus of 2% of GDP in FY27 and for any energy price support to be limited, temporary, well targeted and budget neutral.",
  "why": "Staying on track with the IMF keeps World Bank and ADB budget support to Pakistan flowing. The focus on tax administration and energy subsidies points to continued demand for consultants in revenue reform, social protection targeting and power-sector governance.",
  "country": "Pakistan",
  "region": "South Asia",
  "lender": "IMF",
  "deal": {
    "amount": 1200,
    "currency": "USD",
    "instrument": "IMF EFF and RSF disbursement",
    "stage": "Approved",
    "project": "Fourth EFF review and third RSF review",
    "agency": "",
    "countedIn": ""
  },
  "sources": [
    [
      "IMF approves $1.2bn disbursement for Pakistan, urges reform momentum amid high economic risks (Dawn, 12 Dec 2026)",
      "https://www.dawn.com/news/2050661/imf-approves-12bn-disbursement-for-pakistan-urges-reform-momentum-amid-high-economic-risks"
    ]
  ],
  "trust": "media"
},
{
  "id": "n82",
  "date": "2026-12-11",
  "dateText": "",
  "kind": "Approval",
  "title": "AfDB approves $273.78 million for the second phase of Angola's economic governance and resilience programme",
  "summary": "The African Development Bank Group approved a $273.78 million loan for the second phase of Angola's Economic Governance and Resilience Support Programme. The first phase was approved in November 2024. Of the total, $164.27 million is budget support and $109.51 million is to help Angola cope with higher energy and fertiliser prices. The reforms cover domestic revenue collection, spending controls, procurement transparency and oversight of state-owned enterprises, along with fertiliser supply and distribution to raise food production.",
  "why": "Policy-based lending pays into the budget, so there is little procurement. Expect technical-assistance work in revenue administration, SOE oversight, public procurement and fertiliser market systems.",
  "country": "Angola",
  "region": "Africa",
  "lender": "AfDB",
  "deal": {
    "amount": 273.78,
    "currency": "USD",
    "instrument": "Policy-based loan",
    "stage": "Approved",
    "project": "Economic Governance and Resilience Support Programme, Phase 2",
    "agency": "",
    "countedIn": ""
  },
  "sources": [
    [
      "AfDB approves $273.78 million loan to support Angola's economy, agriculture (Channel Africa, 11 Dec 2026)",
      "https://www.channelafrica.co.za/channelafrica/news/afdb-approves-273-78-million-loan-to-support-angolas-economy-agriculture/"
    ]
  ],
  "trust": "media"
},
{
  "id": "n83",
  "date": "2026-12-10",
  "dateText": "",
  "kind": "Policy",
  "title": "Gavi board reverses vaccine programme cuts, adds $500 million to country budgets and commits $100 million to DR Congo's Ebola response",
  "summary": "Gavi's board met for two days, ending on 10 December, and reversed earlier cuts to meningitis, cholera, measles and measles-rubella, Japanese encephalitis and malaria programmes. It added $350 million to guaranteed country vaccine budgets, $100 million to discretionary budgets and $50 million to its Resilience Mechanism for fragile settings. Up to $214 million from GiveWell, funded by Coefficient Giving, brings malaria vaccine support back to 85% of high- and medium-transmission zones. The board also approved a further $50 million for the Ebola outbreak in DR Congo, taking the First Response Fund commitment to $100 million, the largest ever. Payments under the African Vaccine Manufacturing Accelerator were raised by a combined $110 million over five years, and dengue vaccine was added to Gavi's portfolio.",
  "why": "Reversing the cuts brings back planned vaccine introductions and campaigns. That means renewed work for NGOs and consultants in immunisation delivery, cold chain, demand generation and Ebola response in DR Congo, and for firms working with African vaccine manufacturers.",
  "country": "",
  "region": "Global",
  "lender": "Gavi",
  "deal": null,
  "sources": [
    [
      "Gavi Board restores support for critical vaccine programmes, deepens investment in health security and regional manufacturing (Gavi, 11 Dec 2026)",
      "https://www.gavi.org/news/media-room/gavi-board-restores-support-critical-vaccine-programmes-deepens-investment-health"
    ],
    [
      "Gavi restores malaria vaccine support and puts US$100m into Congo's Ebola fight (3News, 12 Dec 2026)",
      "https://3news.com/news/world/gavi-malaria-vaccine-ebola-funding"
    ]
  ],
  "trust": "official"
},
{
  "id": "n84",
  "date": "2026-12-10",
  "dateText": "",
  "kind": "Policy",
  "title": "UN Water Conference closes in Abu Dhabi with a $43.2 billion UAE package and 18 new World Bank water compacts",
  "summary": "The UN Water Conference, co-hosted by the UAE and Senegal, ran in Abu Dhabi from 8 to 10 December. The UAE announced $43.2 billion in water financing. The National reports this came from UAE institutions, but no breakdown has been published. Eighteen more countries signed World Bank 'Water Forward' compacts, taking the total to 37. Other announcements included $152 million from CIFF for water and sanitation in four African countries, two IFC equity deals ($125 million for Metito Utilities and a $100 million platform for Indian municipal water), and Water.org's Blue Access coalition, which aims to mobilise $10 billion over five years. Senegal, Mauritania, The Gambia and Guinea-Bissau also signed West Africa's first joint groundwater agreement. The global water spending gap is put at about $130 billion a year. The next conference is in Dushanbe in 2028.",
  "why": "The compacts and investor pipelines will turn into World Bank and IFC water projects across Africa, Central Asia and South Asia. Expect demand for utility reform, regulation, PPP transaction advice and transboundary groundwater governance.",
  "country": "",
  "region": "Global",
  "lender": "",
  "deal": null,
  "sources": [
    [
      "UN water conference draws billions in financing plans, but focus turns to delivery (Reuters via The Star, 11 Dec 2026)",
      "https://www.thestar.com.my/news/world/2026/12/11/un-water-conference-draws-billions-in-financing-plans-but-focus-turns-to-delivery"
    ],
    [
      "World Bank Group and Partners Mobilize New Investments to Expand Water Security and Support Jobs (World Bank, 9 Dec 2026)",
      "https://www.worldbank.org/en/news/press-release/2026/12/09/world-bank-group-and-partners-mobilize-investments-expand-water-security-and-jobs"
    ],
    [
      "UAE says UN water event a success but work to tackle crisis must go on (The National, 10 Dec 2026)",
      "https://www.thenationalnews.com/news/uae/2026/12/10/uae-says-un-water-event-a-success-but-work-to-tackle-crisis-must-go-on/"
    ]
  ],
  "trust": "media"
},
{
  "id": "n85",
  "date": "2026-12-09",
  "dateText": "",
  "kind": "Pipeline",
  "title": "Ukraine expects over $3.7 billion more in donor budget support through World Bank projects by year-end",
  "summary": "After meeting World Bank operations chief Anna Bjerde on 9 December, Ukraine's finance ministry said it expects more than $3.7 billion in additional donor budget support through World Bank projects by the end of 2026. It also expects about $1.3 billion from Japan in early 2027 under the ERA loans mechanism, channelled through the PEACE in Ukraine project. Partner contributions and announced commitments to the Bank's SPUR 2.0 recovery programme exceed $1 billion. The two sides are preparing new projects in railways, energy equipment, affordable housing, energy efficiency, digitalisation and agriculture.",
  "why": "The new projects in railways, housing, energy and agriculture will need feasibility, safeguards and supervision consultants. SPUR 2.0 and IFC deals point to more reconstruction contracts for firms that can work in Ukraine.",
  "country": "Ukraine",
  "region": "Europe and Central Asia",
  "lender": "World Bank",
  "deal": null,
  "sources": [
    [
      "Ukraine to receive over USD 3.7 billion in budget support from donors through World Bank projects by year-end (Government of Ukraine, 9 Dec 2026)",
      "https://www.kmu.gov.ua/en/news/do-kintsia-roku-ukrainy-otrymaie-shche-ponad-37-mlrd-dolariv-ssha-biudzhetnoi-pidtrymky-vid-donoriv-cherez-proiekty-svitovoho-banku"
    ]
  ],
  "trust": "official"
},
{
  "id": "n86",
  "date": "2026-12-08",
  "dateText": "",
  "kind": "Signing",
  "title": "Bangladesh signs $200 million ADB loan to upgrade rural power distribution around Dhaka",
  "summary": "ERD Secretary Md Shahriar Kader Siddiky and ADB Country Director Qingfeng Zhang signed a $200 million loan for the Power Distribution Network Enhancement Project, which ADB approved in September. The project will help the Bangladesh Rural Electrification Board upgrade networks in 13 rural electricity cooperatives (Palli Bidyut Samities) around Dhaka. It includes 1,150 MVA of new transformer capacity at 52 substations, 115 MVA more at 12 existing substations, and over 2,600 km of new or upgraded lines. The government is adding $107.95 million and BREB $141.39 million, and Korea's e-Asia and Knowledge Partnership Fund is providing a $1 million technical assistance grant.",
  "why": "Expect BREB tenders for substations, transformers, conductors, gas-insulated switchgear and fault locators. There will also be consulting roles in design supervision and in training on digital systems, cybersecurity and hazard resilience.",
  "country": "Bangladesh",
  "region": "South Asia",
  "lender": "ADB",
  "deal": {
    "amount": 200,
    "currency": "USD",
    "instrument": "Loan",
    "stage": "Signed",
    "project": "Power Distribution Network Enhancement Project",
    "agency": "Bangladesh Rural Electrification Board (BREB)",
    "countedIn": ""
  },
  "sources": [
    [
      "ADB, Bangladesh sign $200m loan deal to upgrade power distribution network around Dhaka (UNB, 8 Dec 2026)",
      "https://unb.com.bd/category/Business/adb-bangladesh-sign-200m-loan-deal-to-upgrade-power-distribution-network-around-dhaka/202305"
    ],
    [
      "ADB lends $200m to upgrade power distribution network around Dhaka (The Business Standard, 8 Dec 2026)",
      "https://www.tbsnews.net/bangladesh/adb-lends-200m-upgrade-power-distribution-network-around-dhaka-1627006"
    ],
    [
      "ADB approves $200 million loan to modernize power distribution network in Bangladesh (ADB, 23 Sep 2026)",
      "https://www.adb.org/news/adb-approves-200-million-loan-modernize-power-distribution-network-bangladesh"
    ]
  ],
  "trust": "media"
},
{
  "id": "n87",
  "date": "2026-12-08",
  "dateText": "",
  "kind": "Approval",
  "title": "World Bank Group backs $1 billion of NaBFID lending for solar and battery storage in India",
  "summary": "MIGA is guaranteeing up to $1 billion in commercial term loans to India's National Bank for Financing Infrastructure and Development (NaBFID), covering lenders for up to 15 years against non-payment by a state-owned enterprise. The lenders are Citi, HSBC, J.P. Morgan and MUFG Bank. Separately, IBRD is providing a $470 million guarantee and a $30 million loan to NaBFID for a credit enhancement facility under Project UPLIFT. NaBFID will lend on to about 2.4 GW of solar and 2 GWh of battery storage. ADB is considering a matching $470 million guarantee and $30 million loan. The source does not give a board approval date.",
  "why": "The money goes through NaBFID rather than to developers directly, so opportunities will be in project appraisal, environmental and social due diligence, and credit-enhancement structuring for Indian renewable projects.",
  "country": "India",
  "region": "South Asia",
  "lender": "World Bank",
  "deal": {
    "amount": 1000,
    "currency": "USD",
    "instrument": "Guarantee (MIGA cover on commercial loans; plus $470m IBRD guarantee and $30m IBRD loan)",
    "stage": "Approved",
    "project": "NaBFID solar and battery storage financing / Project UPLIFT",
    "agency": "National Bank for Financing Infrastructure and Development (NaBFID)",
    "countedIn": ""
  },
  "sources": [
    [
      "World Bank Backs NaBFID's $1 Billion Lending for Solar, Storage Projects in India (Mercom India, 8 Dec 2026)",
      "https://mercomindia.com/world-bank-backs-nabfids-1-billion-lending-for-solar-storage-projects-in-india"
    ],
    [
      "World Bank Group Backs $1 Billion Financing For India's Solar And Battery Storage Expansion (SolarQuarter, 10 Dec 2026)",
      "https://solarquarter.com/2026/12/10/world-bank-group-backs-1-billion-financing-for-indias-solar-and-battery-storage-expansion/"
    ]
  ],
  "trust": "media"
},
{
  "id": "n88",
  "date": "2026-12-08",
  "dateText": "",
  "kind": "Policy",
  "title": "World Bank launches $670 million Africa RISE irrigation programme for Eastern and Southern Africa",
  "summary": "The World Bank Group launched Africa RISE with an initial $670 million IDA envelope to expand resilient irrigation in Eastern and Southern Africa. The aims are to double access to resilient irrigation, triple agricultural output and benefit at least 40 million people. Ethiopia and Zambia have started implementing, and Kenya, Burundi and Malawi are expected to join over the next year. The African Union Development Agency (AUDA-NEPAD) will lead the regional phases, backed by a $10 million grant-funded Regional Acceleration Project. The release does not give per-country amounts or board approval dates.",
  "why": "Country irrigation projects in Ethiopia, Zambia, Kenya, Burundi and Malawi will need engineering design, water-user association and agricultural extension work. AUDA-NEPAD's regional project will hire technical advisers.",
  "country": "",
  "region": "Africa",
  "lender": "World Bank",
  "deal": null,
  "sources": [
    [
      "Africa RISE: World Bank Group Expands Irrigation in Eastern and Southern Africa to Boost Food Security, Jobs and Growth (World Bank, 8 Dec 2026)",
      "https://www.worldbank.org/en/news/press-release/2026/12/08/africa-rise-world-bank-group-expands-irrigation-in-eastern-and-southern-africa"
    ]
  ],
  "trust": "official"
},
{
  "id": "n89",
  "date": "2026-12-07",
  "dateText": "",
  "kind": "Signing",
  "title": "AIIB signs $1.25 billion with seven Indian lenders for climate mitigation on-lending",
  "summary": "AIIB signed financing agreements worth $1.25 billion with seven Indian financial institutions under its India Climate Mitigation On-Lending Program. They are NaBFID ($300 million), India Infrastructure Finance Company, NABARD and Union Bank of India ($200 million each), RBL Bank ($150 million), and AU Small Finance Bank and IDFC FIRST Bank ($100 million each). The money will be lent on for renewable energy, battery storage, sustainable transport and other mitigation projects.",
  "why": "Because the money goes through Indian banks, the opportunities are mainly for developers and for consultants who do climate-eligibility screening, environmental and social systems for financial intermediaries, and impact reporting.",
  "country": "India",
  "region": "South Asia",
  "lender": "AIIB",
  "deal": {
    "amount": 1250,
    "currency": "USD",
    "instrument": "Loan (on-lending through financial intermediaries)",
    "stage": "Signed",
    "project": "India Climate Mitigation On-Lending Program",
    "agency": "Seven Indian financial institutions",
    "countedIn": ""
  },
  "sources": [
    [
      "AIIB Commits USD1.25 Billion to Advance Climate Mitigation in India (AIIB, 7 Dec 2026)",
      "https://www.aiib.org/en/news-events/news/2026/aiib-commits-usd1-25-billion--advance-climate-mitigation--india.html"
    ]
  ],
  "trust": "official"
},
{
  "id": "n90",
  "date": "2026-12-07",
  "dateText": "",
  "kind": "Approval",
  "title": "ADB approves $290.47 million for district roads in Bihar and Sikkim, India",
  "summary": "ADB approved $200 million in additional financing for the Enhancing Connectivity and Sustainability in Bihar Roads Project, adding 225 km of major district roads to be widened and upgraded to state highways, on top of the original 265 km. It also approved $90.47 million for the Sikkim Major District Roads Upgradation Project, covering 76 km of roads and three climate-resilient two-lane bridges. Both projects include digital road-condition monitoring, road-safety awareness aimed especially at women, and roadside sanitation and bus shelters. ADB's original Bihar loan of $295 million was approved in June 2023.",
  "why": "Expect civil-works tenders and supervision consultancies in both states, plus smaller assignments in road safety, gender and asset-management systems.",
  "country": "India",
  "region": "South Asia",
  "lender": "ADB",
  "deal": {
    "amount": 290.47,
    "currency": "USD",
    "instrument": "Loan",
    "stage": "Approved",
    "project": "Bihar Roads Project additional financing ($200m) and Sikkim Major District Roads Upgradation Project ($90.47m)",
    "agency": "Governments of Bihar and Sikkim",
    "countedIn": ""
  },
  "sources": [
    [
      "ADB Approves $290 Million in Loans to Improve Road Connectivity in Bihar and Sikkim, India (ADB, 7 Dec 2026)",
      "https://www.adb.org/news/adb-approves-290-million-loans-improve-road-connectivity-bihar-and-sikkim-india"
    ]
  ],
  "trust": "official"
},
{
  "id": "n91",
  "date": "2026-12-07",
  "dateText": "",
  "kind": "Approval",
  "title": "ADB approves $175.5 million results-based loan for rooftop solar and storage in Tripura, India",
  "summary": "ADB approved a $175.5 million results-based loan for the Transforming Renewable Energy Acceleration in Tripura Program. It will support about 80 MW of rooftop solar, community-owned solar in at least 25 villages, and solar on public buildings through public-private arrangements. It also covers distributed battery storage with viability gap funding, smart metering and rural network upgrades. The programme includes green-skills training, support for women-led businesses and feasibility studies for pumped storage.",
  "why": "Results-based financing means the state will procure rooftop solar installers, battery and smart-meter suppliers. There is also scope for consultants in verification, community energy models and skills training.",
  "country": "India",
  "region": "South Asia",
  "lender": "ADB",
  "deal": {
    "amount": 175.5,
    "currency": "USD",
    "instrument": "Results-based loan",
    "stage": "Approved",
    "project": "Transforming Renewable Energy Acceleration in Tripura Program",
    "agency": "Government of Tripura",
    "countedIn": ""
  },
  "sources": [
    [
      "ADB Approves $175.5 Million Loan to Advance Renewable Energy Adoption in Tripura, India (ADB, 7 Dec 2026)",
      "https://www.adb.org/news/adb-approves-175-5-million-loan-advance-renewable-energy-adoption-tripura-india"
    ]
  ],
  "trust": "official"
},
{
  "id": "n92",
  "date": "2026-12-04",
  "dateText": "",
  "kind": "Approval",
  "title": "ADB approves $300 million policy-based loan for Uzbekistan's financial sector reforms",
  "summary": "ADB approved a $300 million policy-based loan as the first of three subprogrammes under Uzbekistan's Financial Sector Reform Program. It backs banking reforms, including stronger governance and competition, supervision in line with Basel III, and tighter oversight of non-performing loans. It also supports capital-market measures such as residential mortgage-backed securities, an international custodian bank and trading of foreign securities, along with steps to widen credit access and increase women's participation in finance. It follows the World Bank's $800 million reform package for Uzbekistan approved in late November.",
  "why": "A three-subprogramme series means several years of related technical assistance. Expect demand for banking supervision, capital-markets law and financial-inclusion specialists in Tashkent.",
  "country": "Uzbekistan",
  "region": "Europe and Central Asia",
  "lender": "ADB",
  "deal": {
    "amount": 300,
    "currency": "USD",
    "instrument": "Policy-based loan",
    "stage": "Approved",
    "project": "Financial Sector Reform Program, Subprogram 1",
    "agency": "Government of Uzbekistan",
    "countedIn": ""
  },
  "sources": [
    [
      "ADB Approves $300 Million Loan to Strengthen and Diversify Uzbekistan's Finance Sector (ADB, 4 Dec 2026)",
      "https://www.adb.org/news/adb-approves-300-million-loan-strengthen-and-diversify-uzbekistan-finance-sector"
    ]
  ],
  "trust": "official"
},
{
  "id": "n93",
  "date": "2026-12-02",
  "dateText": "",
  "kind": "Approval",
  "title": "ADB approves $350 million, including a $50 million GPE grant, for Bangladesh's NextGen education programme",
  "summary": "ADB approved $350 million for the Supporting NextGen Education Program, covering pre-primary, primary and secondary schooling. This is a $300 million results-based loan plus a $50 million grant from the Global Partnership for Education. The programme will build or refurbish classrooms in at least 1,540 secondary institutions, with STEM labs and vocational workshops, and supply digital learning equipment to at least 1,000 government primary schools. It will train at least 35,000 secondary and 60,000 primary teachers. The government is contributing $572.28 million, and the programme runs from 2027 to 2031 with a target of raising secondary completion by 10 percentage points (12 for girls).",
  "why": "One of the largest education operations in Bangladesh this year. Expect contracts for school construction and ICT equipment, and consulting roles in teacher training, formative assessment and education management information systems.",
  "country": "Bangladesh",
  "region": "South Asia",
  "lender": "ADB",
  "deal": {
    "amount": 350,
    "currency": "USD",
    "instrument": "Results-based loan ($300m) and GPE grant ($50m)",
    "stage": "Approved",
    "project": "Supporting NextGen Education Program",
    "agency": "",
    "countedIn": "n94"
  },
  "sources": [
    [
      "ADB Approves $350 Million Financial Package to Advance Modern Education in Bangladesh (ADB, 2 Dec 2026)",
      "https://www.adb.org/news/adb-approves-350-million-financial-package-advance-modern-education-bangladesh"
    ]
  ],
  "trust": "official"
},
{
  "id": "n67",
  "date": "2026-12-04",
  "dateText": "",
  "kind": "Approval",
  "title": "ADB approves $245.19 million for 200 new passenger carriages for Bangladesh Railway",
  "summary": "ADB approved a $245.19 million loan for the Railway Rolling Stock Project Phase 2. It will pay for 200 new metre-gauge passenger carriages, four relief cranes and four underfloor wheel lathes, plus upgrades to maintenance, safety and asset-management systems. ADB says at least 85% of the new carriages will run on the Dhaka–Cumilla–Chattogram–Cox's Bazar section of the SASEC rail corridor. The government is adding $94.62 million, for a total cost of $339.81 million, and implementation runs from December 2026 to June 2031. ADB's targets for 2032 include raising metre-gauge on-time performance from 65% to 85% and annual passengers from 52 million to 65 million.",
  "why": "The money is mostly for rolling stock and equipment, so most of the opportunities will be large supply contracts. Expect smaller consulting roles in maintenance systems, asset management, accessibility standards and project supervision.",
  "country": "Bangladesh",
  "region": "South Asia",
  "lender": "ADB",
  "deal": {
    "amount": 245.19,
    "currency": "USD",
    "instrument": "Loan",
    "stage": "Approved",
    "project": "Railway Rolling Stock Project Phase 2",
    "agency": "Bangladesh Railway",
    "countedIn": "n94"
  },
  "sources": [
    [
      "ADB approves $245 million loan to improve passenger rail services in Bangladesh (ADB, 4 Dec 2026)",
      "https://www.adb.org/news/adb-approves-245-million-loan-improve-passenger-rail-services-bangladesh"
    ],
    [
      "ADB approves $245m loan to modernise passenger rail services in Bangladesh (The Business Standard, 4 Dec 2026)",
      "https://www.tbsnews.net/economy/adb-approves-245m-loan-modernise-passenger-rail-services-bangladesh-1622831"
    ]
  ],
  "trust": "official"
},
{
  "id": "n68",
  "date": "2026-12-03",
  "dateText": "",
  "kind": "Approval",
  "title": "ADB approves $100 million for high-value crops and agribusiness in Bangladesh",
  "summary": "ADB approved a $100 million concessional loan and a $700,000 technical assistance grant for the High-Value Crop Commercialization and Productivity Improvement Project (55095-002). The project includes a $60 million credit line for at least 800 small and medium-sized agricultural enterprises to invest in cold storage, processing, grading, packaging and other post-harvest facilities. At least 20% of the enterprises supported must be owned or managed by women, and at least 14,000 women are to be trained in home-based processing. The government adds $5.72 million, for a total cost of $105.72 million. ADB's targets for 2031 include a 10% yield increase for the listed crops.",
  "why": "Agribusiness SMEs could get credit through the $60 million credit line. NGOs working on women's enterprise and post-harvest training are possible partners for the training of 14,000 women. Consultants can expect work on credit-line administration, value-chain development and monitoring.",
  "country": "Bangladesh",
  "region": "South Asia",
  "lender": "ADB",
  "deal": {
    "amount": 100,
    "currency": "USD",
    "instrument": "Concessional loan",
    "stage": "Approved",
    "project": "High-Value Crop Commercialization and Productivity Improvement Project (55095-002)",
    "agency": "Government of Bangladesh (executing agency not named in ADB release)",
    "countedIn": "n94"
  },
  "sources": [
    [
      "ADB approves $100 million to transform high-value crops and agribusiness in Bangladesh (ADB, 3 Dec 2026)",
      "https://www.adb.org/news/adb-approves-100-million-transform-high-value-crops-agribusiness-bangladesh"
    ],
    [
      "ADB approves $100m financing to modernise Bangladesh's agribusiness sector (Daily Waadaa, 3 Dec 2026)",
      "https://www.dailywaadaa.com/economy/2026/12/03/adb-approves-100m-financing-to-modernise-bangladeshs-agribusiness-sector"
    ]
  ],
  "trust": "official"
},
{
  "id": "n69",
  "date": "2026-12-03",
  "dateText": "",
  "kind": "Signing",
  "title": "Viet Nam signs $500 million ADB policy-based loan for private-sector competitiveness",
  "summary": "ADB and the Government of Viet Nam signed a $500 million policy-based loan in Hanoi on 3 December. It is the first subprogramme of the Accelerating Competitiveness and Trade Program. ADB says the reforms cover three areas. The first is simpler business registration, more support for small and medium-sized enterprises and better access to digital finance. The second is stronger tax and investment frameworks and public-private partnerships. The third is modernised customs, e-commerce governance and digital trade. The programme supports Resolution 68 on private economic development, which aims for the private sector to contribute more than 60% of GDP by 2045. The release does not give the approval date.",
  "why": "Later subprogrammes and linked technical assistance on customs modernisation, SME support and PPP frameworks may bring consultancy assignments.",
  "country": "Viet Nam",
  "region": "East Asia and Pacific",
  "lender": "ADB",
  "deal": {
    "amount": 500,
    "currency": "USD",
    "instrument": "Policy-based loan",
    "stage": "Signed",
    "project": "Accelerating Competitiveness and Trade Program, Subprogram 1",
    "agency": "Government of Viet Nam",
    "countedIn": ""
  },
  "sources": [
    [
      "ADB, Viet Nam Sign $500 Million Loan to Boost Private Sector Growth and Competitiveness (ADB)",
      "https://www.adb.org/news/adb-viet-nam-sign-500-million-loan-boost-private-sector-growth-and-competitiveness"
    ]
  ],
  "trust": "official"
},
{
  "id": "n70",
  "date": "2026-12-02",
  "dateText": "",
  "kind": "Approval",
  "title": "ADB approves $150 million for rural water and sanitation in Sindh, co-financing the World Bank-led STAR WASH programme",
  "summary": "ADB approved a $150 million concessional loan for the Sindh Transformational Accelerated Rural Water Supply, Sanitation, and Hygiene Services Phase 1 Project (STAR WASH-1, 60066-001). ADB says the project will reach about 1.5 million people in 10 of Sindh's poorest rural districts, combining water and sanitation works with hygiene behaviour-change programmes, community engagement and training for local authorities. The World Bank is lead lender under the two banks' Full Mutual Reliance Framework. The Nation reported that the World Bank board had approved $300 million for the same project in mid-November, and that the total cost is $540 million, including $90 million from the Sindh government. Sindh People Housing for Flood Affectees (SPHF) will implement the project.",
  "why": "WASH NGOs in rural Sindh are likely partners for hygiene behaviour change and community engagement. Firms can expect supervision, design and capacity-building contracts, procured under World Bank rules because the World Bank is lead lender.",
  "country": "Pakistan",
  "region": "South Asia",
  "lender": "ADB",
  "deal": {
    "amount": 150,
    "currency": "USD",
    "instrument": "Concessional loan",
    "stage": "Approved",
    "project": "Sindh STAR WASH-1 (60066-001)",
    "agency": "Sindh People Housing for Flood Affectees (SPHF)",
    "countedIn": ""
  },
  "sources": [
    [
      "ADB approves $150 million loan for rural water and hygiene services in Sindh, Pakistan (ADB, 2 Dec 2026)",
      "https://www.adb.org/news/adb-approves-150-million-loan-rural-water-and-hygiene-services-sindh-pakistan"
    ],
    [
      "ADB approves $150 million loan for Pakistan (Pakistan Observer, 2 Dec 2026)",
      "https://pakobserver.net/?p=790817"
    ],
    [
      "World Bank approves $300 million loan for Pakistan (The Nation, 15 Nov 2026)",
      "https://www.nation.com.pk/15-Nov-2026/world-bank-approves-dollar-300-million-loan-pakistan"
    ]
  ],
  "trust": "official"
},
{
  "id": "n71",
  "date": "2026-12-02",
  "dateText": "",
  "kind": "Approval",
  "title": "ADB approves $92.1 million for urban infrastructure in eight towns in Nagaland, India",
  "summary": "ADB approved a $92.1 million loan for the Nagaland Urban Infrastructure Development Project, covering eight district headquarter towns. ADB says the project will lay or upgrade 200 km of water supply networks and build 10 service reservoirs serving over 16,000 households. It will also upgrade 73 km of roads, rehabilitate over 48 km of stormwater drains, stabilise landslide-prone areas, and support municipal revenue reforms and digital urban-management systems.",
  "why": "Expect design-and-supervision, municipal finance and digital-systems consulting, and possible community engagement roles in the eight towns.",
  "country": "India",
  "region": "South Asia",
  "lender": "ADB",
  "deal": {
    "amount": 92.1,
    "currency": "USD",
    "instrument": "Loan",
    "stage": "Approved",
    "project": "Nagaland Urban Infrastructure Development Project (54166-002)",
    "agency": "Government of Nagaland",
    "countedIn": ""
  },
  "sources": [
    [
      "ADB approves $92.1 million loan to improve urban infrastructure and services in Nagaland, India (ADB, 2 Dec 2026)",
      "https://www.adb.org/news/adb-approves-92-1-million-loan-improve-urban-infrastructure-and-services-nagaland-india"
    ]
  ],
  "trust": "official"
},
{
  "id": "n72",
  "date": "2026-12-02",
  "dateText": "",
  "kind": "Approval",
  "title": "IMF board completes Sri Lanka's seventh EFF review, releasing about $340 million",
  "summary": "The IMF Executive Board completed the seventh review of Sri Lanka's 48-month Extended Fund Facility, together with the 2026 Article IV consultation, releasing SDR 254 million (about $340 million), according to Sri Lankan media. That brings disbursements to about SDR 2.03 billion ($2.7 billion) under the roughly $3 billion arrangement, leaving one final review before the programme ends in March 2027. The Sunday Times reports that presenting a 2027 budget consistent with the programme was a prior action, and that the Board waived minor, temporary non-observances on end-June reserves, external payment arrears and import restrictions. Staff-level agreement on the review was reached on 4 October.",
  "why": "The programme ends in March 2027, so attention turns to whether Sri Lanka can borrow from markets without the IMF. Multilateral budget support and the 2027 budget will decide how much is left for social protection and public investment.",
  "country": "Sri Lanka",
  "region": "South Asia",
  "lender": "IMF",
  "deal": {
    "amount": 340,
    "currency": "USD",
    "instrument": "IMF Extended Fund Facility tranche (SDR 254 million)",
    "stage": "Approved",
    "project": "EFF seventh review",
    "agency": "Government of Sri Lanka / Central Bank of Sri Lanka",
    "countedIn": ""
  },
  "sources": [
    [
      "IMF unlocks $340 mn; Sri Lanka faces post-EFF test (Sunday Times Sri Lanka, 3 Dec 2026)",
      "https://sundaytimes.lk/online/news-online/IMF-unlocks-340-mn-Sri-Lanka-faces-post-EFF-Test/2-1152617"
    ],
    [
      "Sri Lanka passes seventh IMF review, unlocking US$340 million (Newswire, 3 Dec 2026)",
      "https://www.newswire.lk/zjnh"
    ],
    [
      "IMF reaches staff-level agreement; $345 m tranche hinges on 2027 Budget (Daily FT, 6 Oct 2026)",
      "https://www.ft.lk/top-story/IMF-reaches-staff-level-agreement-345-m-tranche-hinges-on-2027-Budget/26-798238"
    ]
  ],
  "trust": "media"
},
{
  "id": "n73",
  "date": "2026-12-02",
  "dateText": "",
  "kind": "Approval",
  "title": "AfDB approves $135.6 million for Ethiopia's economic reforms and youth jobs",
  "summary": "The African Development Bank approved $135.6 million for the first phase of Ethiopia's Economic Transformation and Inclusive Growth Support Program, covering fiscal years 2026-27 and 2027-28, according to a report published on 2 December. The package is an $83.2 million African Development Fund concessional loan, a $31.6 million ADF grant and a $20.8 million Transition Support Facility grant. It backs the Homegrown Economic Reform Agenda 2.0, with reforms in tax collection, public spending, debt transparency, trade and customs, financial inclusion and vocational training. Targets include raising tax revenue from 7.8% to 9.8% of GDP by 2027-28 and cutting urban youth unemployment from 26.5% to 24% by 2027.",
  "why": "The programme aims to protect spending on health, education, food security and social protection. NGOs working on skills and entrepreneurship may find openings in the vocational-training and AfCFTA trade components.",
  "country": "Ethiopia",
  "region": "Africa",
  "lender": "AfDB",
  "deal": {
    "amount": 135.6,
    "currency": "USD",
    "instrument": "Budget support (ADF loan and grants)",
    "stage": "Approved",
    "project": "Economic Transformation and Inclusive Growth Support Program, phase 1",
    "agency": "Government of Ethiopia",
    "countedIn": ""
  },
  "sources": [
    [
      "AfDB Approves $135.6 Million Concessional Loan, Grants to Support Ethiopia's Economic Reforms, Job Creation (allAfrica)",
      "https://allafrica.com/stories/202612020399.html"
    ]
  ],
  "trust": "media"
},
{
  "id": "n74",
  "date": "2026-12-01",
  "dateText": "",
  "kind": "Disbursement data",
  "title": "Bangladesh's aid commitments more than double in July–October, but disbursements fall 47% and debt service is nearly twice inflows",
  "summary": "Provisional Economic Relations Division (ERD) data show development partners committed $2.67 billion to Bangladesh in July–October of FY2026-27, up from $1.21 billion a year earlier. Disbursements fell to $894 million from $1.70 billion. Over the same four months the government paid $1.66 billion in debt service ($1.08 billion principal and $580 million interest), up from $1.59 billion. IDA committed $750 million, China $336 million and ADB $275 million; AIIB, India and Russia made no new commitments. ADB ($217 million) and IDA ($204 million) disbursed the most. Reports give different figures for Japan's commitment ($3.51 million in UNB and Dhaka Tribune, $35.1 million in bdnews24 and the Financial Express).",
  "why": "Agreements are being signed faster than the money is spent. NGOs and consultants working on donor-funded projects should expect slow cash flow and delayed contract starts in the short term, while the new commitments should turn into tenders over the next year or two.",
  "country": "Bangladesh",
  "region": "South Asia",
  "lender": "",
  "deal": null,
  "sources": [
    [
      "Foreign assistance pledged more than doubles year-on-year but disbursement slips (UNB, 1 Dec 2026)",
      "https://unb.com.bd/category/Bangladesh/foreign-assistance-pledged-more-than-doubles-year-on-year-but-disbursement-slips/201708"
    ],
    [
      "Foreign aid commitments double, disbursements fall 47% (The Daily Star, 2 Dec 2026)",
      "https://www.thedailystar.net/business/economy/news/foreign-aid-commitments-double-disbursements-fall-47-4337971"
    ],
    [
      "Foreign loan disbursements fall by half in four months (The Financial Express, 1 Dec 2026)",
      "https://thefinancialexpress.com.bd/bangladesh/foreign-loan-disbursements-fall-by-half-in-four-months"
    ],
    [
      "Foreign assistance commitments double in Jul-Oct FY27 (Dhaka Tribune, 1 Dec 2026)",
      "https://www.dhakatribune.com/business/426294/foreign-assistance-commitments-double-in"
    ]
  ],
  "trust": "media"
},
{
  "id": "n75",
  "date": "2026-12-01",
  "dateText": "",
  "kind": "Approval",
  "title": "AfDB approves up to $250 million for a green mobility facility in six African countries",
  "summary": "The African Development Bank Group approved up to $250 million of its own resources for the Green Mobility Financing Facility for Africa. The bank expects the blended-finance facility to mobilise nearly $600 million for low-carbon transport. Its investment window will finance electric buses, electric two- and three-wheelers, charging and battery-swapping infrastructure, local assembly and, as a transitional option, CNG buses, with $12.46 million in concessional GEF money alongside. An $8.45 million technical-assistance window funded by GEF, SEFA, FAPA, KOAFEC and the ADF Climate Action Window will pay for project preparation, policy reform and capacity building. The pilot countries are Kenya, Morocco, Nigeria, Rwanda, Senegal and South Africa. Partners include UNEP, UNIDO, DBSA and the Global Center on Adaptation.",
  "why": "The technical-assistance window is a likely source of consultancy work on e-mobility policy, project preparation and investment readiness in the six pilot countries.",
  "country": "",
  "region": "Africa",
  "lender": "AfDB",
  "deal": {
    "amount": 250,
    "currency": "USD",
    "instrument": "Blended-finance facility",
    "stage": "Approved",
    "project": "Green Mobility Financing Facility for Africa (GMFA)",
    "agency": "",
    "countedIn": ""
  },
  "sources": [
    [
      "African Development Bank Group Approves Up to U.S.$250 Million to Accelerate Green Mobility and Catalyse Private Investment (AfDB via allAfrica)",
      "https://allafrica.com/stories/202612020550.html"
    ]
  ],
  "trust": "official"
},
{
  "id": "n76",
  "date": "2026-12-01",
  "dateText": "",
  "kind": "Signing",
  "title": "EU and EIB back Vodafone with €433 million to extend mobile and fibre networks in five African countries",
  "summary": "On 1 December the EIB announced a €350 million loan to Vodafone Group and an €83 million European Commission grant under the EU's Global Gateway strategy. The money will expand networks in Egypt, Ethiopia, Mozambique, South Africa and Tanzania, with the rollout run by Vodacom. The bank says the package will pay for about 5,500 new mobile sites and upgrades in Egypt, Ethiopia and South Africa, and fibre access for 463,000 homes in Mozambique and Tanzania. It also says more than 65 million customers will get better service and the grant will bring internet access to more than four million people. The EIB project listing shows the agreement signed on 9 October 2026 and gives a different count of about 4,700 new sites. Ericsson and Nokia will supply the equipment.",
  "why": "The grant-funded rural coverage may create openings for digital-inclusion NGOs and for consultants working on rural connectivity and digital skills in the five countries.",
  "country": "",
  "region": "Africa",
  "lender": "EIB",
  "deal": null,
  "sources": [
    [
      "EU and EIB back Vodafone with €433 million to expand digital connectivity across Africa (EIB)",
      "https://www.eib.org/en/press/all/2026-455-eu-and-eib-back-vodafone-with-eur-433-million-to-expand-digital-connectivity-across-africa"
    ],
    [
      "EU and EIB back Vodafone with €433 million to expand digital connectivity across five African countries (fundsforNGOs News)",
      "https://news.fundsforngos.org/2026/12/03/eu-eib-vodafone-433m-digital-connectivity-five-african-countries/"
    ]
  ],
  "trust": "official"
},
{
  "id": "n77",
  "date": "2026-11-25",
  "dateText": "",
  "kind": "Approval",
  "title": "World Bank approves $800 million to back Uzbekistan's jobs and private-sector reforms",
  "summary": "On 25 November the World Bank's board approved an $800 million development policy operation for Uzbekistan (P511921), financed from IDA and IBRD. The release does not give the split between the two. The operation supports reforms to social insurance and social work, state-owned enterprises and competition rules, electricity and gas markets, cross-border data flows, agricultural insurance, trade digitalisation tied to WTO accession, and building energy efficiency. Targets for 2028 include 500,000 more broadband users, half of them women; 15% of electricity customers served by privately run distribution networks; agricultural insurance for 35% of farmers and livestock producers; and 3,000 MW of distributed renewable capacity. Kun.uz reports the Bank expects about 275,000 more and better jobs in 2029–2031.",
  "why": "Budget support pays for no contracts directly, but the reforms in energy markets, agricultural insurance, trade single-window and social work tend to bring technical-assistance and advisory work from the World Bank and other donors.",
  "country": "Uzbekistan",
  "region": "Europe and Central Asia",
  "lender": "World Bank",
  "deal": {
    "amount": 800,
    "currency": "USD",
    "instrument": "Development policy financing (IDA/IBRD)",
    "stage": "Approved",
    "project": "Uzbekistan development policy operation (P511921)",
    "agency": "Government of Uzbekistan",
    "countedIn": ""
  },
  "sources": [
    [
      "World Bank Group Supports Uzbekistan's Reforms for Jobs and Greener, Private Sector-led Growth (World Bank)",
      "https://www.worldbank.org/en/news/press-release/2026/11/25/world-bank-group-supports-uzbekistan-s-reforms-for-jobs-and-greener-private-sector"
    ],
    [
      "World Bank approves $800 million to back Uzbekistan's reforms and job creation (Kun.uz)",
      "https://kun.uz/en/news/2026/11/26/world-bank-approves-800-million-to-back-uzbekistans-reforms-and-job-creation-62330"
    ]
  ],
  "trust": "official"
},
{
  "id": "n78",
  "date": "2026-11-25",
  "dateText": "",
  "kind": "Approval",
  "title": "IDB approves $1 billion loan to BNDES for small businesses in four Brazilian biomes",
  "summary": "The IDB board approved a $1 billion investment loan to Brazil's development bank BNDES for the Pró-Biomas programme, which builds on Pró-Amazônia and is part of the IDB Group's Amazonia Forever initiative. BNDES will lend through accredited financial institutions to micro, small and medium-sized enterprises and small rural producers in the Amazon, Cerrado, Caatinga and Pantanal biomes. The programme covers 2,009 municipalities, and at least 80% of the money is to go to municipalities with a below-average Human Development Index. The IDB says the loan addresses a shortage of long-term credit. The programme must complete Brazilian legal and administrative steps before it starts. LatinFinance reported the approval was announced on Wednesday 25 November.",
  "why": "On-lending through Brazilian banks may create advisory work on environmental and social risk management and impact monitoring for participating banks. Small producers' groups in these biomes could also gain access to long-term credit.",
  "country": "Brazil",
  "region": "Latin America and the Caribbean",
  "lender": "IDB",
  "deal": {
    "amount": 1000,
    "currency": "USD",
    "instrument": "Investment loan (on-lending through BNDES)",
    "stage": "Approved",
    "project": "Pró-Biomas",
    "agency": "BNDES",
    "countedIn": ""
  },
  "sources": [
    [
      "IDB Approves $1 Billion Loan to Expand Long-Term Credit for Small Businesses in Four Brazilian Biomes (IDB)",
      "https://www.iadb.org/en/news/idb-approves-1-billion-loan-expand-long-term-credit-small-businesses-four-brazilian-biomes"
    ],
    [
      "IDB readies El Niño disaster funding (LatinFinance)",
      "https://latinfinance.com/daily-brief/2026/11/26/idb-readies-el-nino-disaster-funding/"
    ]
  ],
  "trust": "official"
},
{
  "id": "n79",
  "date": "2026-11-24",
  "dateText": "",
  "kind": "Pipeline",
  "title": "IDB prepares $2.2 billion in El Niño loans for five Latin American countries",
  "summary": "The IDB Group says it is preparing $2.2 billion in new operations for Bolivia, Colombia, Costa Rica, El Salvador and Peru to respond to El Niño-related extreme weather, with approvals expected between December 2026 and early 2027. It did not give amounts by country. LatinFinance reports that the loans fall under an existing programme of flexible financing for restoring essential services after disasters. The bank says $4 billion in contingent financing is already available to 14 countries and can start flowing within days of an emergency. It also says its disaster risk instruments could make more than $20 billion available if every eligible country takes them up.",
  "why": "Disaster-response loans of this kind usually fund repair of roads, water and health services after floods or drought. Engineering firms and humanitarian NGOs in the five countries should watch for procurement once the operations are approved.",
  "country": "",
  "region": "Latin America and the Caribbean",
  "lender": "IDB",
  "deal": {
    "amount": 2200,
    "currency": "USD",
    "instrument": "Disaster-response loans",
    "stage": "Pipeline",
    "project": "El Niño operations for Bolivia, Colombia, Costa Rica, El Salvador and Peru",
    "agency": "",
    "countedIn": ""
  },
  "sources": [
    [
      "IDB Group Gets Ahead of El Niño, With Over $20 Billion in Disaster Financing Tools (IDB)",
      "https://www.iadb.org/en/news/idb-group-gets-ahead-el-nino-over-20-billion-disaster-financing-tools"
    ],
    [
      "IDB readies El Niño disaster funding (LatinFinance)",
      "https://latinfinance.com/daily-brief/2026/11/26/idb-readies-el-nino-disaster-funding/"
    ]
  ],
  "trust": "official"
},
{
  "id": "n80",
  "date": "2026-11-22",
  "dateText": "",
  "kind": "Policy",
  "title": "COP31 closes in Antalya without a dollar target for tripling adaptation finance",
  "summary": "COP31 ended on 22 November, nearly 50 hours behind schedule, according to Carbon Brief. The final texts kept no baseline, target year or amount for tripling adaptation finance. The \"$120 billion by 2035\" figure from earlier drafts was dropped, and the presidency's cover decision was not adopted, UN Climate Change said. Parties agreed to renew efforts to scale up adaptation finance under the climate finance work programme, which now covers Article 9 as a whole and runs to 2028. The Adaptation Fund will move to serve only the Paris Agreement and will receive 5% of Article 6.4 carbon-market proceeds. On loss and damage, no new targets were set. Carbon Brief reports $342 million pledged to the loss and damage fund against about $2.8 billion in requests, with Spain's €15 million the only new money at the summit. Pledges announced in the Action Agenda included the EIB's target of more than €30 billion for adaptation in 2026–2030 and $8.3 billion in initial sponsor pledges to the Tropical Forest Forever Facility.",
  "why": "Without a numbers-based adaptation goal, NGOs and consultancies that depend on adaptation grants should expect funds such as the Adaptation Fund and the loss and damage fund to stay oversubscribed. The fund's first awards are expected at its December board meeting.",
  "country": "",
  "region": "Global",
  "lender": "",
  "deal": null,
  "sources": [
    [
      "COP31 delivers progress that advances implementation of the Paris Agreement, but stalls on range of key issues (UNFCCC)",
      "https://unfccc.int/node/665908"
    ],
    [
      "COP31: Key outcomes agreed at the UN climate talks in Antalya (Carbon Brief)",
      "https://www.carbonbrief.org/cop31-key-outcomes-agreed-at-the-un-climate-talks-in-antalya-"
    ]
  ],
  "trust": "official"
},
{
  "id": "n52",
  "date": "2026-11-21",
  "dateText": "",
  "kind": "Policy",
  "title": "COP31 runs into overtime as revised draft keeps a call to triple adaptation finance by 2035 but drops the $120 billion figure",
  "summary": "Talks at COP31 in Antalya ran past their 20 November close, with Reuters reporting on 21 November that the presidency said a final deal was close. The revised cover-decision draft released on 19 November asks countries to \"at least triple adaptation finance by 2035\" and proposes an \"Antalya-to-Addis Ababa Roadmap\" on adaptation finance reporting to COP32, but drops the at-least-$120 billion-a-year adaptation figure that appeared in the 16 November draft and leaves the baseline unresolved, according to Eco-Business and Premium Times. Earlier in the session, parties adopted a standalone climate finance work programme but dropped a separate agenda item on tripling adaptation finance, Down To Earth reported. As of the latest reports, no final text had been adopted.",
  "why": "Without a dollar figure or baseline, adaptation grant flows to NGOs and local implementers stay unpredictable into 2027; watch the final text and the Antalya-to-Addis roadmap for what donors actually commit.",
  "country": "",
  "region": "Global",
  "lender": "",
  "deal": null,
  "sources": [
    [
      "COP31 climate talks close to final deal, says summit president (Reuters via The Spokesman-Review)",
      "https://www.spokesman.com/stories/2026/nov/21/cop31-climate-talks-close-to-final-deal-says-summi/"
    ],
    [
      "COP31 draft retains adaptation finance pledge but leaves vulnerable countries without a clear funding figure (Eco-Business)",
      "https://www.eco-business.com/news/cop31-draft-retains-adaptation-finance-pledge-but-leaves-vulnerable-countries-without-a-clear-funding-figure/"
    ],
    [
      "COP31: New draft text calls for tripling adaptation finance by 2035 (Premium Times)",
      "https://www.premiumtimesng.com/business/business-news/926431-cop31-new-draft-text-calls-for-tripling-adaptation-finance-by-2035.html"
    ],
    [
      "COP31 adopts climate finance work programme; proposals for adaptation funding, trade measures dropped (Down To Earth)",
      "https://www.downtoearth.org.in/climate-change/cop31-adopts-climate-finance-work-programme-proposals-for-adaptation-funding-trade-measures-dropped"
    ]
  ],
  "trust": "media"
},
{
  "id": "n53",
  "date": "2026-11-17",
  "dateText": "",
  "kind": "Approval",
  "title": "ADB approves $500 million results-based loan for Pakistan's federal pension reforms",
  "summary": "ADB approved a $500 million results-based loan for the Transforming Public Sector Pension Program, which supports the first phase of Pakistan's Pension Reform Implementation Plan. ADB says federal pension spending has risen nearly fivefold since FY2016 to more than PKR 1 trillion a year under an unfunded, non-contributory scheme paid from the annual budget. The programme backs the move to a defined-contribution scheme for federal civil employees appointed from July 2024, plus better pension management, digital systems for transparency and improved service delivery and financial literacy for beneficiaries.",
  "why": "Expect advisory work on pension administration, actuarial analysis, digital systems and beneficiary financial literacy.",
  "country": "Pakistan",
  "region": "South Asia",
  "lender": "ADB",
  "deal": {
    "amount": 500,
    "currency": "USD",
    "instrument": "Results-based loan",
    "stage": "Approved",
    "project": "Transforming Public Sector Pension Program (58372-001)",
    "agency": "Government of Pakistan (federal pension reform)",
    "countedIn": ""
  },
  "sources": [
    [
      "ADB approves $500 million loan to support Pakistan's federal pension reforms (ADB)",
      "https://www.adb.org/news/adb-approves-500-million-loan-support-pakistan-federal-pension-reforms"
    ],
    [
      "ADB approves $500m loan for Pakistan's pension reforms (Radio Pakistan)",
      "https://radio.gov.pk/17-11-2026/adb-approves-500m-loan-for-pakistans-pension-reforms"
    ]
  ],
  "trust": "official"
},
{
  "id": "n54",
  "date": "2026-11-20",
  "dateText": "",
  "kind": "Approval",
  "title": "ADB approves $200 million to strengthen financing for Sri Lanka's small businesses",
  "summary": "ADB approved $200 million for the first subprogramme of the Building a Strong and Inclusive Financial Ecosystem for MSMEs Sector Development Program, split into a $100 million policy-based loan and a $100 million financial intermediation loan, of which $40 million is for green lending, according to reports. Participating financial institutions will on-lend to MSMEs, credit guarantees will be expanded, and at least 20% of MSMEs receiving climate-resilience support must be women-owned or women-led. EconomyNext reported that the policy tranche has a 12-year term with 3 years' grace and the intermediation tranche 15 years with 5 years' grace, and that the cabinet has cleared negotiations on up to $620 million across five subprogrammes.",
  "why": "The Microfinance and Credit Regulatory Authority, credit-information and financial-literacy work creates openings for financial-sector consultants and microfinance NGOs.",
  "country": "Sri Lanka",
  "region": "South Asia",
  "lender": "ADB",
  "deal": {
    "amount": 200,
    "currency": "USD",
    "instrument": "Policy-based loan and financial intermediation loan",
    "stage": "Approved",
    "project": "Building a Strong and Inclusive Financial Ecosystem for MSMEs Sector Development Program (Subprogram 1)",
    "agency": "Government of Sri Lanka / participating financial institutions",
    "countedIn": ""
  },
  "sources": [
    [
      "$200 Million ADB Program to Improve Credit Access for Sri Lanka's Small Businesses (Devdiscourse)",
      "https://www.devdiscourse.com/article/business/4010213-200-million-adb-program-to-improve-credit-access-for-sri-lankas-small-businesses"
    ],
    [
      "Sri Lanka Cabinet approves $200mn ADB loan for MSMEs (EconomyNext)",
      "https://economynext.com/sri-lanka-cabinet-approves-200mn-adb-loan-for-msmes-289592/"
    ],
    [
      "ADB news releases (listing, 20 Nov 2026 entry)",
      "https://www.adb.org/news"
    ]
  ],
  "trust": "media"
},
{
  "id": "n55",
  "date": "2026-11-15",
  "dateText": "",
  "kind": "Signing",
  "title": "Bangladesh signs $95 million in additional World Bank financing for urban and municipal services",
  "summary": "The Economic Relations Division and the World Bank signed $95 million in additional financing for the Resilient Urban and Territorial Development Project, implemented by LGED, The Business Standard reported. The money restores the $95 million that had earlier been moved from the project's original $400 million to its contingency emergency response component. According to TBS, $92 million comes from IDA's Scale-up Window as a shorter-maturity loan (12 years with 6 years' grace) and $3 million from the performance-based allocation at 1.5% over 25 years; the project runs to June 2030.",
  "why": "Pourashava and city-corporation capacity building in planning, procurement and revenue collection is steady work for municipal-governance consultants and urban NGOs.",
  "country": "Bangladesh",
  "region": "South Asia",
  "lender": "World Bank",
  "deal": {
    "amount": 95,
    "currency": "USD",
    "instrument": "IDA credit (additional financing)",
    "stage": "Signed",
    "project": "Resilient Urban and Territorial Development Project (RUTDP)",
    "agency": "LGED",
    "countedIn": ""
  },
  "sources": [
    [
      "World Bank provides additional $95m loan for urban development (The Business Standard)",
      "https://www.tbsnews.net/bangladesh/world-bank-provides-additional-95m-loan-urban-development-1604146"
    ]
  ],
  "trust": "media"
},
{
  "id": "n56",
  "date": "2026-11-18",
  "dateText": "",
  "kind": "Pipeline",
  "title": "ADB expands advisory support for over 1,000 MW of solar and battery storage in Bangladesh",
  "summary": "ADB, Invest Bangladesh and the Bangladesh Power Development Board signed an MoU for ADB to provide transaction advisory services on five more solar and battery-storage projects, making a three-phase programme of six projects with more than 1,000 MW of combined capacity, ADB said. The first phase is the 130 MW Sonagazi solar project in Feni with 26 MWh of battery storage, whose tender is expected to launch this year; ADB aims to mobilise more than $1 billion of private investment. The signing came during a 16–18 November ADB mission that also launched a PPP Monitor for Bangladesh with the finance ministry, according to UNB.",
  "why": "The tender pipeline matters for solar developers, EPC firms and technical, legal and environmental consultants; land-suitability assessments may involve social-safeguard work.",
  "country": "Bangladesh",
  "region": "South Asia",
  "lender": "ADB",
  "deal": null,
  "sources": [
    [
      "ADB, Bangladesh Expand Partnership to Develop 1,000 MW of Solar and Battery Storage (ADB)",
      "https://www.adb.org/news/adb-bangladesh-expand-partnership-develop-1000-mw-solar-and-battery-storage"
    ],
    [
      "ADB reaffirms support for boosting private investment in Bangladesh (UNB)",
      "https://unb.com.bd/category/Bangladesh/adb-reaffirms-support-for-boosting-private-investment-in-bangladesh/200653"
    ],
    [
      "ADB to help develop 1,000MW solar, battery projects in Bangladesh (bdnews24)",
      "https://bdnews24.com/business/vixdsu4p5s"
    ]
  ],
  "trust": "official"
},
{
  "id": "n57",
  "date": "2026-11-19",
  "dateText": "",
  "kind": "Approval",
  "title": "World Bank approves $45.4 million for Liberia's forest economy",
  "summary": "The World Bank Board approved the Liberia Forest Economy Project, combining a $40 million IDA credit with a $5.4 million PROGREEN grant, as the first operation in a planned 8–10-year series. It covers six counties, aims to bring about 892,600 hectares under better conservation or management, support 20 community forest management areas and reach about 110,000 people (at least 45% women). The Bank expects about 50,000 jobs and engagement with around 1,000 enterprises through forestry enterprise and skills programmes.",
  "why": "Community forestry, traceability and enterprise-grant schemes are classic NGO and forestry-consultant work in Liberia.",
  "country": "Liberia",
  "region": "Africa",
  "lender": "World Bank",
  "deal": {
    "amount": 45.4,
    "currency": "USD",
    "instrument": "IDA credit and PROGREEN grant",
    "stage": "Approved",
    "project": "Liberia Forest Economy Project (P508345)",
    "agency": "Forestry Development Authority",
    "countedIn": ""
  },
  "sources": [
    [
      "World Bank Group Approves $45.4 Million to Support Liberia's Forest Economy (World Bank)",
      "https://www.worldbank.org/en/news/press-release/2026/11/19/world-bank-group-approves-45-4-million-to-support-liberia-forest-economy"
    ]
  ],
  "trust": "official"
},
{
  "id": "n58",
  "date": "2026-11-17",
  "dateText": "",
  "kind": "Approval",
  "title": "AfDB doubles its final budget-support loan to Eswatini to $68.44 million",
  "summary": "The AfDB Board approved a $68.44 million loan for the second phase of Eswatini's Enhancing Economic Resilience and Competitiveness Programme, twice the $34.2 million originally planned, under its Global Energy and Fertiliser Crisis Response Framework. With the $47.5 million first phase approved in June 2025, AfDB support for the programme totals $115.94 million. The reforms cover public financial management and debt transparency, protection of social spending, cheaper business registration and energy security; the Bank expects about $150 million from other partners in 2026/27.",
  "why": "A linked grant funds a financial-inclusion baseline survey and MSME legislation work, small but relevant for local consultants.",
  "country": "Eswatini",
  "region": "Africa",
  "lender": "AfDB",
  "deal": {
    "amount": 68.44,
    "currency": "USD",
    "instrument": "Budget support loan",
    "stage": "Approved",
    "project": "Enhancing Economic Resilience and Competitiveness Programme, Phase II",
    "agency": "Government of Eswatini",
    "countedIn": ""
  },
  "sources": [
    [
      "African Development Bank Group approves US$68.44 million to complete Eswatini reform programme (AfDB)",
      "https://www.afdb.org/en/news-and-events/press-releases/african-development-bank-group-approves-us6844-98665"
    ]
  ],
  "trust": "official"
},
{
  "id": "n59",
  "date": "2026-11-17",
  "dateText": "",
  "kind": "Approval",
  "title": "AfDB approves $102 million package through Nigeria's Sterling Bank for SMEs and smallholder farmers",
  "summary": "The AfDB approved a $102 million package for Sterling Bank Nigeria: a $50 million line of credit, a $20 million sustainable loan, a $2 million concessional loan and a $30 million trade-finance guarantee, DevelopmentAid reported. At least 30% of the credit line goes to women- and youth-owned firms, and the bank expects to support at least 200 businesses and up to 6,000 jobs. Part of the concessional money flows through a microlending programme run with UNHCR to reach more than 5,000 smallholders and agri-SMEs hit by displacement and climate shocks.",
  "why": "The UNHCR-linked microlending scheme is relevant to NGOs working with displaced farming communities in Nigeria.",
  "country": "Nigeria",
  "region": "Africa",
  "lender": "AfDB",
  "deal": {
    "amount": 102,
    "currency": "USD",
    "instrument": "Line of credit, loans and trade-finance guarantee",
    "stage": "Approved",
    "project": "Sterling Bank Nigeria SME and agri-finance package",
    "agency": "Sterling Bank Nigeria",
    "countedIn": ""
  },
  "sources": [
    [
      "AfDB approves US$102 million package through Sterling Bank for SMEs and smallholder farmers (DevelopmentAid)",
      "https://www.developmentaid.org/news-stream/post/215000/afdb-approves-us102-million-package-through-sterling-bank-for-smes-and-smallholder-farmers"
    ]
  ],
  "trust": "media"
},
{
  "id": "n60",
  "date": "2026-11-17",
  "dateText": "",
  "kind": "Approval",
  "title": "EBRD lends $100 million to National Bank of Egypt for microenterprise finance",
  "summary": "The EBRD is lending up to $100 million (€87 million) to the National Bank of Egypt, which will on-lend to microfinance institutions serving microenterprises. The bank says the focus is on women-led businesses and firms outside the main cities. Technical assistance will come through the EBRD's Advice for Small Business programme.",
  "why": "Advice for Small Business typically hires local consultants for training and advisory work with microenterprises.",
  "country": "Egypt",
  "region": "Middle East and North Africa",
  "lender": "EBRD",
  "deal": {
    "amount": 100,
    "currency": "USD",
    "instrument": "Loan (credit line)",
    "stage": "Approved",
    "project": "NBE microfinance credit line",
    "agency": "National Bank of Egypt",
    "countedIn": ""
  },
  "sources": [
    [
      "EBRD lends US$ 100 million to National Bank of Egypt (EBRD)",
      "https://www.ebrd.com/home/news-and-events/news/2026/ebrd-lends-us--100-million-to-national-bank-of-egypt.html"
    ]
  ],
  "trust": "official"
},
{
  "id": "n61",
  "date": "2026-11-17",
  "dateText": "",
  "kind": "Approval",
  "title": "ADB approves $250 million policy-based loan for Armenia's fiscal and capital-market reforms",
  "summary": "ADB approved a $250 million policy-based loan for the first of three subprogrammes (2026–2028) under the Resilient Economic and Fiscal Outcomes through Robust Markets (REFORM) programme. It supports tax and customs administration, state-enterprise governance, updated capital-market and investor-protection rules, green and social financing instruments, and bringing environmental considerations into fiscal decisions. AFD is providing parallel cofinancing, ADB said.",
  "why": "Capital-market regulation and green-finance instrument design are niche advisory openings for financial-sector consultants.",
  "country": "Armenia",
  "region": "Europe and Central Asia",
  "lender": "ADB",
  "deal": {
    "amount": 250,
    "currency": "USD",
    "instrument": "Policy-based loan",
    "stage": "Approved",
    "project": "Resilient Economic and Fiscal Outcomes through Robust Markets (REFORM), Subprogram 1",
    "agency": "Government of Armenia",
    "countedIn": ""
  },
  "sources": [
    [
      "ADB Approves $250 Million Loan to Strengthen Armenia's Fiscal Resilience and Financial Markets (ADB)",
      "https://www.adb.org/news/adb-approves-250-million-loan-strengthen-armenia-fiscal-resilience-and-financial-markets"
    ]
  ],
  "trust": "official"
},
{
  "id": "n62",
  "date": "2026-11-17",
  "dateText": "",
  "kind": "Approval",
  "title": "ADB raises budget grant to Nauru to $8.56 million as Middle East conflict pushes up costs",
  "summary": "ADB approved an $8.56 million Asian Development Fund grant for the second and final subprogramme of Nauru's Improving Fiscal Sustainability Program, including $3.56 million in extra support reallocated from ADF resources to offset higher fuel, shipping and import costs. ADB puts Nauru's projected FY2027 deficit without grants at $43.7 million, or 20.7% of GDP. Reforms include a new Public Debt Act, a revised fiscal framework, revenue measures and a targeted 21.8% cut in transfers to state-owned enterprises.",
  "why": "",
  "country": "Nauru",
  "region": "Pacific",
  "lender": "ADB",
  "deal": {
    "amount": 8.56,
    "currency": "USD",
    "instrument": "ADF grant (policy-based)",
    "stage": "Approved",
    "project": "Improving Fiscal Sustainability Program, Subprogram 2",
    "agency": "Government of Nauru",
    "countedIn": ""
  },
  "sources": [
    [
      "ADB Increases Naoero Support as Middle East Conflict Drives Up Costs (ADB)",
      "https://www.adb.org/news/adb-increases-naoero-support-middle-east-conflict-drives-costs"
    ]
  ],
  "trust": "official"
},
{
  "id": "n63",
  "date": "2026-11-19",
  "dateText": "",
  "kind": "Approval",
  "title": "EIB Group approves €14 billion in new financing, about a third for energy",
  "summary": "The EIB and EIF boards approved €14 billion of new financing at meetings in Luxembourg, including €4.2 billion for clean-energy infrastructure in the EU and €3.8 billion for business competitiveness, the bank said. Outside the EU, EIB Global projects approved include waste management in Gabon, water infrastructure in Jordan and climate adaptation and rural development in Uzbekistan; the release does not give amounts for these.",
  "why": "Watch the EIB Global projects in Gabon, Jordan and Uzbekistan for implementation-support and environmental and social consultancy tenders.",
  "country": "",
  "region": "Europe and Central Asia",
  "lender": "EIB",
  "deal": null,
  "sources": [
    [
      "EIB Group approves €14 billion in new financing with focus on EU energy autonomy (EIB)",
      "https://www.eib.org/en/press/all/2026-424-eib-group-approves-eur14-billion-in-new-financing-with-focus-on-eu-energy-autonomy"
    ]
  ],
  "trust": "official"
},
{
  "id": "n64",
  "date": "2026-11-16",
  "dateText": "",
  "kind": "Approval",
  "title": "World Bank commits $30 million in results-based climate finance to Ecuador through TCAF",
  "summary": "The World Bank Group approved a $30 million firm commitment from the Transformative Carbon Asset Facility (TCAF) for Ecuador, paying for verified emission reductions rather than promises. The Bank says Ecuador is the first country in Latin America and the Caribbean, and the third worldwide, to run such a programme, and the first to apply policy crediting to transport. It includes technical assistance on carbon markets, MRV systems and climate governance, led by the Ministry of Environment and Energy.",
  "why": "MRV, carbon-market readiness and transport-emissions verification are specialist consulting areas likely to see demand.",
  "country": "Ecuador",
  "region": "Latin America and the Caribbean",
  "lender": "World Bank",
  "deal": {
    "amount": 30,
    "currency": "USD",
    "instrument": "Results-based climate finance (TCAF trust fund)",
    "stage": "Approved",
    "project": "TCAF Ecuador",
    "agency": "Ministry of Environment and Energy",
    "countedIn": ""
  },
  "sources": [
    [
      "Ecuador Opens New Climate Finance Opportunities with World Bank Group Support (World Bank)",
      "https://www.worldbank.org/en/news/press-release/2026/11/16/ecuador-opens-new-climate-finance-opportunities-with-world-bank-group-support"
    ]
  ],
  "trust": "official"
},
{
  "id": "n65",
  "date": "2026-11-17",
  "dateText": "",
  "kind": "Policy",
  "title": "Four governments pledge $200 million to GEF funds at COP31; GEF-9 pledges pass $4.5 billion",
  "summary": "Denmark, Korea, Belgium and Germany announced about $200 million for the GEF family of funds at COP31, the GEF said, taking pledges to GEF-9 (2026–2030) above $4.5 billion. Denmark plans DKK 800 million for the GEF Trust Fund, Korea KRW 10 billion, and Belgium €50 million for the Least Developed Countries Fund; Germany proposed €10 million for the LDCF and €8 million for the SCCF, subject to Bundestag approval. As of August 2026 the LDCF had provided $2.47 billion for 446 projects.",
  "why": "LDCF and SCCF money flows through accredited agencies into adaptation projects that NGOs and consultants often implement.",
  "country": "",
  "region": "Global",
  "lender": "GEF",
  "deal": null,
  "sources": [
    [
      "Governments announce additional $200 million to GEF family of funds at COP31 (GEF)",
      "https://www.thegef.org/newsroom/press-releases/governments-announce-additional-200-million-gef-family-funds-cop31"
    ]
  ],
  "trust": "official"
},
{
  "id": "n66",
  "date": "2026-11-17",
  "dateText": "",
  "kind": "Policy",
  "title": "Adaptation Fund raises only about $50 million in new pledges at COP31, against a $300 million annual target",
  "summary": "The Adaptation Fund received about $50.2 million in new pledges at COP31: Spain €25 million, Germany €10 million, Ireland €6 million, the Brussels region of Belgium €2.9 million, Portugal €1 million and first-time contributor Estonia €300,000, the fund said. Hürriyet Daily News noted this is about one-sixth of the fund's annual target of at least $300 million, and that the US, UK, Canada, France, Italy and Australia made no new commitments. The fund's 2026–2029 goal is at least $1.2 billion, and its active pipeline is a record of nearly $2.4 billion.",
  "why": "The Adaptation Fund offers grants and direct access for national entities, so the shortfall limits a key source of grant funding for local adaptation projects.",
  "country": "",
  "region": "Global",
  "lender": "Adaptation Fund",
  "deal": null,
  "sources": [
    [
      "Adaptation Fund Mobilizes $50 Million (Adaptation Fund)",
      "https://www.adaptation-fund.org/adaptation-fund-mobilizes-50-million/"
    ],
    [
      "COP31's Adaptation Fund receives lackluster support from wealthy nations (Hürriyet Daily News)",
      "https://www.hurriyetdailynews.com/cop31s-adaptation-fund-receives-lackluster-support-from-wealthy-nations-229596"
    ]
  ],
  "trust": "official"
},
{
  id: 'n41',
  date: '2026-11-14',
  kind: 'Pipeline',
  title: 'Bangladesh targets $1.86 billion in budget support from development partners in FY2026-27',
  summary: 'According to an updated Finance Division report cited by The Business Standard, the government aims to raise $1.86 billion in budget support from development partners in FY2026-27, down from $2.71 billion received in FY2025-26. The largest planned amount is $1 billion from AIIB, followed by ADB ($380 million), the World Bank ($300 million), the OPEC Fund ($100 million) and AFD ($77 million). No FY27 targets are set for JICA or the EU, and talks on a new IMF facility are still under way. The government is also seeking a $500 million IDA- and MIGA-backed credit guarantee for fertiliser imports by BADC and BCIC, the report says.',
  why: 'Budget support comes with policy-reform conditions, so expect TA and advisory work on revenue, banking and energy-subsidy reforms; the fertiliser guarantee would involve trade-finance and procurement advisory.',
  country: 'Bangladesh',
  region: 'South Asia',
  lender: '',
  deal: null,
  sources: [
    [
      'Govt targets $1.86b in budget support from dev partners in FY27 (The Business Standard)',
      'https://www.tbsnews.net/bangladesh/govt-targets-186b-budget-support-dev-partners-fy27-1601796'
    ]
  ],
  trust: 'media'
},
{
  id: 'n42',
  date: '2026-11-14',
  kind: 'Approval',
  title: 'IDB approves $450 million for Colombia\'s power-sector reforms, in an $842 million package with AFD and KfW',
  summary: 'The IDB Board approved a $450 million policy-based loan to back reforms in Colombia\'s electricity sector, reported on 14 November, with the French Development Agency adding $221 million and KfW $171 million. The reforms include long-term auctions for generation and storage, rules for grid batteries, freeing blocked connection capacity, new transmission in the Caribbean region and better rural electrification spending through Fonenergía, which targets about 1.3 million unserved households. The IDB estimates the reforms could enable 24 GW of capacity; the loan has a 20-year term with 5.5 years\' grace, according to La República.',
  why: 'Auction design, storage regulation and rural electrification work should open openings for energy-regulation consultants and off-grid/electrification NGOs in Colombia\'s Caribbean region.',
  country: 'Colombia',
  region: 'Latin America and the Caribbean',
  lender: 'IDB',
  deal: {
  amount: 450,
  currency: 'USD',
  instrument: 'Policy-based loan',
  stage: 'Approved',
  project: 'Power-sector energy security and financial sustainability reforms (co-financed by AFD $221m and KfW $171m)',
  agency: '',
  countedIn: ''
},
  sources: [
    [
      'La República: BID aprueba US$450 millones para impulsar reformas e inversiones en el sector eléctrico (14 Nov 2026)',
      'https://www.larepublica.co/economia/bid-aprueba-us-450-millones-para-impulsar-reformas-e-inversiones-en-el-sector-electrico-4525375'
    ],
    [
      'El Heraldo: BID aprueba crédito por US$849 millones para fortalecer el sector energético colombiano (14 Nov 2026)',
      'https://www.elheraldo.co/economia/2026/11/14/bid-aprueba-credito-por-us849-millones-para-fortalecer-el-sector-energetico-colombiano/'
    ]
  ],
  trust: 'media'
},
{
  id: 'n43',
  date: '2026-11-13',
  kind: 'Policy',
  title: 'Pacific leaders seek $500 million for the Pacific Resilience Facility; $200 million committed so far',
  summary: 'Palau\'s President Surangel Whipps Jr, chair of the Pacific Islands Forum, used COP31 on 13 November to appeal for $500 million to make the Pacific Resilience Facility fully operational. The Pacific-owned fund is designed to give grants directly to communities for locally identified resilience projects, so island states do not have to borrow to recover from disasters. Commitments have reached $200 million, including $100 million from Pacific countries, Australia and New Zealand, with Denmark, the Netherlands, Ireland and the UK also contributing, according to Australian ministers.',
  why: 'A grant facility that funds community-identified projects directly is a likely future funding window for Pacific NGOs and community organisations.',
  country: '',
  region: 'Pacific',
  lender: 'Pacific Resilience Facility',
  deal: null,
  sources: [
    [
      'PINA: Pacific leaders seek US$500m resilience fund as climate impacts worsen (13 Nov 2026)',
      'https://pina.com.fj/2026/11/13/pacific-leaders-seek-us500m-resilience-fund-as-climate-impacts-worsen/'
    ]
  ],
  trust: 'media'
},
{
  id: 'n44',
  date: '2026-11-13',
  kind: 'Policy',
  title: 'Germany\'s 2027 budget cuts development ministry funding for a fifth year, to €9.58 billion',
  summary: 'The Bundestag budget committee approved Germany\'s 2027 federal budget early on 13 November, keeping the development ministry (BMZ) at €9.579 billion, down from about €10.1 billion in 2026, according to the epd news agency. Humanitarian aid through the Foreign Office stays at €1.05 billion, about half its 2024 level, and funding for the UN and international NGOs falls to €443 million from about €516 million. The BMZ budget has fallen by about 30% since 2022; the committee did add €200 million in winter aid for Ukraine, and the full Bundestag is due to vote in about two weeks.',
  why: 'Less German money for UN agencies and international NGOs in 2027 means tighter GIZ/KfW-funded and NGO grant pipelines; organisations reliant on German funding should plan for it.',
  country: 'Germany',
  region: 'Global',
  lender: 'Germany (BMZ)',
  deal: null,
  sources: [
    [
      'evangelisch.de (epd): Bund hält an Kürzungen im Entwicklungsetat fest (13 Nov 2026)',
      'https://www.evangelisch.de/inhalte/260988/13-11-2026/bund-haelt-kuerzungen-im-entwicklungsetat-fest'
    ],
    [
      'Deutscher Bundestag: Bereinigungssitzung – Ausschuss beschließt Bundeshaushalt 2027',
      'https://www.bundestag.de/dokumente/textarchiv/2026/kw46-pa-haushalt-1231890'
    ]
  ],
  trust: 'media'
},
{
  id: 'n45',
  date: '2026-11-13',
  kind: 'Data',
  title: 'Private climate finance in Africa triples to $26.5 billion a year, but adaptation\'s share falls, CPI finds',
  summary: 'Climate Policy Initiative\'s Climate Finance in Africa 2026 report, released at COP31 on 13 November, puts total climate finance in Africa at $74 billion a year in 2023/24, more than double earlier levels but far below the $300–572 billion a year needed for mitigation alone. Private climate finance roughly tripled to $26.5 billion a year, 76% of it raised domestically, with household solar spending up nearly fivefold to $3.3 billion. Adaptation\'s share fell to 21% from 28% in 2021/22, and international public climate finance to low-income countries fell 11% while flows to middle-income countries rose 33%.',
  why: 'Falling adaptation shares and less money for low-income countries strengthen the case NGOs make in adaptation and climate-justice advocacy; household solar growth points to opportunities in off-grid energy programmes.',
  country: '',
  region: 'Africa',
  lender: '',
  deal: null,
  sources: [
    [
      'Climate Policy Initiative: Climate Finance in Africa 2026 press release (13 Nov 2026)',
      'https://www.climatepolicyinitiative.org/press-release/climate-finance-in-africa-2026-press-release/'
    ]
  ],
  trust: 'official'
},
{
  id: 'n46',
  date: '2026-11-13',
  kind: 'Policy',
  title: 'COP31: climate finance could fall $840 billion short of the $1.3 trillion goal, as UK, Norway and Canada DFIs pledge $10 billion',
  summary: 'An assessment presented at COP31 suggests annual climate finance could fall $840 billion short of the $1.3 trillion-a-year goal on current trends, UN News reported on 13 November. UN Secretary-General António Guterres said even tripling adaptation finance would meet less than 30% of needs and urged larger capital for development banks. Development finance institutions from Britain, Norway and Canada said they plan to mobilise $10 billion for climate projects in emerging markets by 2030. Negotiations on adaptation finance and loss and damage continue until COP31 closes on 20 November.',
  why: '',
  country: '',
  region: 'Global',
  lender: '',
  deal: null,
  sources: [
    [
      'UN News: COP31 – Climate finance falls short as calls grow for polluters to pay (13 Nov 2026)',
      'https://news.un.org/en/story/2026/11/1168802'
    ],
    [
      'Euronews: COP31 is once again shying away from a fossil fuel exit (14 Nov 2026)',
      'https://www.euronews.com/2026/11/14/cop31-is-once-again-shying-away-from-a-fossil-fuel-exit-but-one-european-country-is-taking'
    ]
  ],
  trust: 'official'
},
{
  id: 'n47',
  date: '2026-11-12',
  kind: 'Signing',
  title: 'Türkiye signs $5.1 billion in climate loans with four development banks at COP31, led by AIIB\'s record $1.6 billion',
  summary: 'Türkiye signed 10 financing agreements worth $5.1 billion with the AIIB, the World Bank Group, ADB and the Islamic Development Bank at COP31 in Antalya on 12 November, according to Finance Minister Mehmet Şimşek. The AIIB share includes a $1.6 billion climate policy-based package (an $800 million loan for the Türkiye Climate Action Acceleration Program plus $800 million from its Energy, Food Security and Economic Resilience Facility), which the bank calls its largest climate policy financing to date, and $300 million through Türk Eximbank. The World Bank Group\'s $1.5 billion covers three agreements for cities, agriculture and industry, while ADB is providing €620 million for disaster-resilient hospitals and $500 million through VakıfBank for small businesses, with a focus on women entrepreneurs and earthquake-hit provinces, according to reports. The AIIB package backs Türkiye\'s Climate Law, its emissions trading system and subnational adaptation planning.',
  why: 'Policy reforms tied to an emissions trading system and provincial adaptation plans, plus SME and resilient-hospital lending, should create advisory work for climate-policy, carbon-market and health-infrastructure consultants in Türkiye.',
  country: 'Türkiye',
  region: 'Europe and Central Asia',
  lender: 'AIIB, World Bank Group, ADB and IsDB',
  deal: {
  amount: 5100,
  currency: 'USD',
  instrument: 'Loans (policy-based and investment)',
  stage: 'Signed',
  project: 'Türkiye Climate Action Acceleration Program (AIIB) and nine other agreements',
  agency: 'Ministry of Treasury and Finance',
  countedIn: ''
},
  sources: [
    [
      'Hürriyet Daily News: Türkiye signs energy and finance deals at COP31 (12 Nov 2026)',
      'https://www.hurriyetdailynews.com/turkiye-signs-5-1-billion-in-deals-with-4-development-banks-at-cop31-229303'
    ],
    [
      'Eco-Business: AIIB signs record US$1.6 billion climate policy financing package with COP31 host Türkiye (12 Nov 2026)',
      'https://www.eco-business.com/news/aiib-signs-record-us16-billion-climate-policy-financing-package-with-cop31-host-turkiye/'
    ],
    [
      'Al-Monitor: Turkey inks $5.1B in climate loans at COP31 (12 Nov 2026)',
      'https://www.al-monitor.com/originals/2026/11/turkey-inks-51b-climate-loans-cop31-what-know'
    ]
  ],
  trust: 'media'
},
{
  id: 'n48',
  date: '2026-11-12',
  kind: 'Pipeline',
  title: 'ADB and GCF launch $1 billion Pacific climate programme at COP31',
  summary: 'ADB, the Green Climate Fund and Pacific governments launched the Regional Programmatic Approach for Climate Action (RPACA) at COP31 on 12 November, aiming to mobilise more than $1 billion across 14 Pacific economies. It is anchored by a $250 million GCF grant approved in October, with ADB grants and low-interest loans; earlier reporting put ADB co-financing at about $809 million over the next decade. Up to 26 sub-projects are planned for coastal and flood protection, water, transport, energy and health facilities, reaching about 3.7 million people, according to GCF. No individual projects were named at the launch.',
  why: 'Up to 26 sub-projects across 14 Pacific countries will need feasibility, safeguards and design consultants; SPC and SPREP are preparing companion programmes.',
  country: '',
  region: 'Pacific',
  lender: 'ADB',
  deal: null,
  sources: [
    [
      'PINA: ADB, GCF, and partners launch $1 billion programme to protect Pacific communities (12 Nov 2026)',
      'https://pina.com.fj/2026/11/12/adb-gcf-and-partners-launch-1-billion-programme-to-orotect-pacific-communities/'
    ],
    [
      'PINA: GCF approves US$250m grant for climate resilience in 14 Pacific countries (29 Oct 2026)',
      'https://pina.com.fj/?p=77823'
    ]
  ],
  trust: 'media'
},
{
  id: 'n49',
  date: '2026-11-11',
  kind: 'Approval',
  title: 'ADB approves $500 million in contingent disaster financing for Pakistan',
  summary: 'The Asian Development Bank approved up to $500 million in contingent disaster financing on 11 November under the second subprogramme of Pakistan\'s Climate and Disaster Resilience Enhancement Program. ADB says the money will provide quick budget support after eligible disasters. The subprogramme backs reforms in disaster preparedness and risk management, building resilience into development planning, and strengthening Pakistan\'s disaster risk financing framework. ADB puts Pakistan\'s average annual disaster losses at about $2 billion, according to Dawn.',
  why: 'Opens policy and TA work on disaster risk financing, preparedness and resilience planning with federal and provincial disaster management bodies; humanitarian NGOs should follow how post-disaster releases are triggered.',
  country: 'Pakistan',
  region: 'South Asia',
  lender: 'ADB',
  deal: {
  amount: 500,
  currency: 'USD',
  instrument: 'Contingent disaster financing (policy-based)',
  stage: 'Approved',
  project: 'Climate and Disaster Resilience Enhancement Program, Subprogram 2 (58054)',
  agency: 'Government of Pakistan',
  countedIn: ''
},
  sources: [
    [
      'ADB Approves $500 Million Loan to Strengthen Disaster Resilience in Pakistan (ADB)',
      'https://www.adb.org/news/adb-approves-500-million-loan-strengthen-disaster-resilience-pakistan-0'
    ],
    [
      'Asian Development Bank approves $500m loan to help Pakistan strengthen disaster preparedness (Dawn)',
      'https://www.dawn.com/news/2043774/asian-development-bank-approves-500m-loan-to-help-pakistan-strengthen-disaster-preparedness'
    ]
  ],
  trust: 'official'
},
{
  id: 'n50',
  date: '2026-11-11',
  kind: 'Approval',
  title: 'AfDB approves $503.75 million for South Africa\'s infrastructure governance reforms',
  summary: 'The African Development Bank Group\'s Board approved a $503.75 million loan for South Africa\'s Infrastructure Governance Reform Program, according to a report published on 11 November. The programme supports reforms to open the electricity, freight transport and water sectors to competition and private investment, and builds on earlier AfDB budget support. The report does not give the loan\'s terms.',
  why: 'Sector unbundling in power, rail/ports and water usually brings demand for regulatory, PPP-transaction and procurement advisers in South Africa.',
  country: 'South Africa',
  region: 'Africa',
  lender: 'AfDB',
  deal: {
  amount: 503.75,
  currency: 'USD',
  instrument: 'Loan (budget support)',
  stage: 'Approved',
  project: 'Infrastructure Governance Reform Program',
  agency: '',
  countedIn: ''
},
  sources: [
    [
      'allAfrica: African Development Bank Approves USD 503.75 Million to Back South Africa\'s Infrastructure Reforms (11 Nov 2026)',
      'https://allafrica.com/stories/202611120387.html'
    ]
  ],
  trust: 'media'
},
{
  id: 'n51',
  date: '2026-11-10',
  kind: 'Pipeline',
  title: 'Pakistan seeks full $1.7 billion World Bank fiscal reform package despite breaches of conditions',
  summary: 'According to The Express Tribune, Pakistan plans to draw the full multi-phase World Bank package of about $1.7 billion for Public Resource for Inclusive Development, which aims to widen the tax base and improve public spending. The first $700 million phase ($600 million federal, $100 million Sindh) became effective in May 2026, with a $164.5 million advance disbursed in June. Later phases are planned for Khyber-Pakhtunkhwa ($200 million), then Balochistan and Punjab. The report says the government breached tariff-policy and fiscal-pact commitments linked to the package, and the World Bank rates implementation \'moderately satisfactory\'.',
  why: 'Future provincial phases would bring advisory work on agricultural income tax, land-record digitisation, IFMIS and e-procurement for provincial finance departments.',
  country: 'Pakistan',
  region: 'South Asia',
  lender: 'World Bank',
  deal: null,
  sources: [
    [
      'Govt seeks $1.7b despite breaches (The Express Tribune)',
      'https://tribune.com.pk/story/2639486/govt-seeks-17b-despite-breaches'
    ]
  ],
  trust: 'media'
},
{
  id: 'n27',
  date: '2026-11-06',
  kind: 'Approval',
  title: 'World Bank approves $300 million for primary education in Bangladesh',
  summary: 'The World Bank Board approved $300 million in IDA financing on 6 November for the Learning Enhancement and Acceleration in Primary Education Programme, which backs the government\'s Fifth Primary Education Development Programme (PEDP-5). It funds a foundational literacy and numeracy package, leadership training for headteachers in 90% of government primary schools, remedial support in the weakest districts and better pre-primary classes. The World Bank says about 26 million children from pre-primary to Grade 5 will benefit; the credit runs 25 years with a five-year grace period, according to the report.',
  why: 'PEDP-5 runs through the Directorate of Primary Education; expect consultancies on teacher training, learning assessment, remedial learning and EMIS, and partnership openings for education NGOs in low-performing districts.',
  country: 'Bangladesh',
  region: 'South Asia',
  lender: 'World Bank',
  deal: {
    amount: 300,
    currency: 'USD',
    instrument: 'IDA credit',
    stage: 'Approved',
    project: 'Learning Enhancement and Acceleration in Primary Education Programme (P512645)',
    agency: 'Directorate of Primary Education',
    countedIn: ''
  },
  sources: [
      [
        'The Business Standard: World Bank approves $300m to improve learning for 2.6 crore Bangladeshi children (6 Nov 2026)',
        'https://www.tbsnews.net/bangladesh/education/world-bank-approves-300m-improve-learning-26-crore-bangladeshi-children-1595296'
      ],
      [
        'Early Warning System: P512645 project record',
        'https://ewsdata.rightsindevelopment.org/projects/p512645-learning-enhancement-and-acceleration-in-primary-e/'
      ]
    ],
  trust: 'media'
},
{
  id: 'n28',
  date: '2026-11-04',
  kind: 'Signing',
  title: 'Bangladesh signs $140 million in additional World Bank financing for Chattogram water supply',
  summary: 'The Economic Relations Division and the World Bank signed $140 million (SDR 102.3 million) in additional financing for the Chattogram Water Supply Improvement Project on 4 November. The money comes from IDA\'s Shorter Maturity Loan facility with a 12-year term and six-year grace period, according to the report. It restores funds after $140 million of the project\'s original $240 million was moved to its contingency emergency response component. Chattogram WASA implements the project, which runs to December 2030.',
  why: 'Restored funding for Chattogram WASA works through 2030; water engineering firms and utility-management consultants should watch for new procurement under the project.',
  country: 'Bangladesh',
  region: 'South Asia',
  lender: 'World Bank',
  deal: {
    amount: 140,
    currency: 'USD',
    instrument: 'IDA Shorter Maturity Loan (additional financing)',
    stage: 'Signed',
    project: 'Chattogram Water Supply Improvement Project (additional financing)',
    agency: 'Chattogram WASA',
    countedIn: ''
  },
  sources: [
      [
        'The Business Standard: World Bank provides additional $140m for Ctg water supply project (4 Nov 2026)',
        'https://www.tbsnews.net/economy/world-bank-provides-additional-140m-ctg-water-supply-project-1593791'
      ]
    ],
  trust: 'media'
},
{
  id: 'n29',
  date: '2026-11-08',
  kind: 'Data',
  title: 'Bangladesh\'s external debt nearly triples in a decade to $113 billion, World Bank data show',
  summary: 'The Daily Star, citing the World Bank\'s International Debt Report 2026, reports that Bangladesh\'s external debt stock reached $113 billion at the end of 2025, up from about $38 billion in 2015. External debt equals 24% of gross national income and 210% of exports, against South Asian averages of 21% and 95%. Government external debt service was $4.9 billion last fiscal year and is projected to reach $7.6 billion by 2029.',
  why: 'Rising repayments limit room for new borrowing and are likely to push the government and lenders towards concessional, grant and results-based finance, which shapes the projects and partner roles that come through.',
  country: 'Bangladesh',
  region: 'South Asia',
  lender: 'World Bank',
  deal: null,
  sources: [
      [
        'The Daily Star: Foreign debt nearly triples in a decade',
        'https://www.thedailystar.net/business/economy/news/foreign-debt-nearly-triples-decade-4317831'
      ]
    ],
  trust: 'media'
},
{
  id: 'n30',
  date: '2026-11-06',
  kind: 'Signing',
  title: 'Sri Lanka signs $200 million in ADB loans for skills training and water-sector reform',
  summary: 'Sri Lanka\'s Ministry of Finance and ADB signed two loans on 6 November: a $100 million results-based loan for the Skills Development System Transformation Program (2027–2031), approved by ADB on 29 September, and a $100 million policy-based loan for Subprogramme 2 of the Water Supply and Sanitation Reform Programme, split between concessional and regular resources. The skills programme will upgrade an automobile engineering institute, turn nine vocational centres into regional hubs and update 200 national competency standards.',
  why: 'Expect consultancy work on competency standards, instructor training, e-learning and training information systems, and policy and tariff advice in the water sector.',
  country: 'Sri Lanka',
  region: 'South Asia',
  lender: 'ADB',
  deal: {
    amount: 200,
    currency: 'USD',
    instrument: 'Loans (results-based $100m; policy-based $100m)',
    stage: 'Signed',
    project: 'Skills Development System Transformation Program; Water Supply and Sanitation Reform Programme, Subprogramme 2',
    agency: 'Ministry of Finance, Planning and Economic Development',
    countedIn: ''
  },
  sources: [
      [
        'OnLanka: Sri Lanka signs US$200 million ADB loans for skills and water reforms (6 Nov 2026)',
        'https://www.onlanka.com/news/sri-lanka-signs-us200-million-adb-loans-for-skills-and-water-reforms.html'
      ],
      [
        'Newswire: Sri Lanka signs USD 100 million loan agreement with ADB for skills development (6 Nov 2026)',
        'https://www.newswire.lk/2026/11/06/sri-lanka-signs-usd-100-million-loan-agreement-with-adb-for-skills-development/'
      ],
      [
        'ADB: ADB approves $100 million loan to boost skills development and jobs for youth in Sri Lanka',
        'https://www.adb.org/news/adb-approves-100-million-loan-boost-skills-development-and-jobs-youth-sri-lanka'
      ]
    ],
  trust: 'media'
},
{
  id: 'n31',
  date: '2026-11-04',
  kind: 'Disbursement data',
  title: 'Pakistan: development partners finance 40 ongoing energy projects, with about half of loans disbursed',
  summary: 'A National Assembly committee was told on 4 November that the World Bank, ADB, AFD, KfW and JICA are financing 40 ongoing energy and transmission projects in Pakistan under 17 loan agreements, and that about 52% of the agreed loan amount has been disbursed, according to officials. Another 38 projects are proposed, with completion dates running to 2036. No total amount was reported.',
  why: 'Slow disbursement and a long pipeline point to steady demand for transmission engineering, supervision and safeguards specialists in Pakistan\'s power sector.',
  country: 'Pakistan',
  region: 'South Asia',
  lender: '',
  deal: null,
  sources: [
      [
        'The Nation: Int\'l development partners financing 40 ongoing energy projects, NA panel informed (5 Nov 2026)',
        'https://www.nation.com.pk/05-Nov-2026/int-l-development-partners-financing-40-ongoing-energy-projects-na-panel-informed'
      ]
    ],
  trust: 'media'
},
{
  id: 'n32',
  date: '2026-11-05',
  kind: 'Data',
  title: 'Developing countries\' external debt hits a record $9.4 trillion, World Bank says',
  summary: 'The World Bank\'s International Debt Report 2026, released on 5 November, says developing countries\' external debt rose 5.5% to a record $9.4 trillion in 2025, with IDA-eligible countries\' debt up 8.1% to $1.3 trillion. IDA-eligible countries paid an average 8.2% on new loans from private creditors, the highest since 1989. From 2022 to 2025 developing countries paid $436 billion more in debt service than they received in new financing, although net long-term flows turned positive at $45 billion in 2025.',
  why: 'High debt service squeezes health, education and social spending; demand for debt management, public financial management and revenue advisory work is likely to stay strong.',
  country: '',
  region: 'Global',
  lender: 'World Bank',
  deal: null,
  sources: [
      [
        'World Bank: Developing Countries\' External Debt Surges to Record $9.4 Trillion (5 Nov 2026)',
        'https://www.worldbank.org/en/news/press-release/2026/11/05/developing-countries-external-debt-surges-to-record-9-4-trillion'
      ],
      [
        'The Irish Times: Debt of poorest countries hits record $9.4tn, World Bank reveals (6 Nov 2026)',
        'https://www.irishtimes.com/business/2026/11/06/world-bank-record-debt-developing-nations-interest-rates-essential-investment-bonds/'
      ]
    ],
  trust: 'official'
},
{
  id: 'n33',
  date: '2026-11-06',
  kind: 'Approval',
  title: 'World Bank approves $500 million more for climate resilience in northern Nigeria',
  summary: 'The World Bank approved $500 million in additional financing for Nigeria\'s Agro-Climatic Resilience in Semi-Arid Landscapes (ACReSAL) project, which helps northern states restore degraded land and build climate resilience, according to a report on 6 November. Financing terms were not reported.',
  why: 'ACReSAL works through federal and state project offices, so the top-up should mean more contracts for land restoration, watershed works, community grants and monitoring.',
  country: 'Nigeria',
  region: 'Africa',
  lender: 'World Bank',
  deal: {
    amount: 500,
    currency: 'USD',
    instrument: 'Additional financing (terms not reported)',
    stage: 'Approved',
    project: 'Agro-Climatic Resilience in Semi-Arid Landscapes (ACReSAL)',
    agency: '',
    countedIn: ''
  },
  sources: [
      [
        'CNBC Africa: World Bank approves $500 million for Nigeria climate resilience project',
        'https://www.cnbcafrica.com/2026/world-bank-approves-500-million-for-nigeria-climate-resilience-project'
      ]
    ],
  trust: 'media'
},
{
  id: 'n34',
  date: '2026-11-04',
  kind: 'Signing',
  title: 'AfDB guarantee brings in $1.2 billion of commercial bank loans for Tanzania\'s Tabora–Kigoma railway',
  summary: 'Tanzania closed a $1.2 billion commercial bank facility for the 411 km Tabora–Kigoma section of its standard gauge railway, announced on 4 November. Nine banks are lending; the AfDB arranged the deal and provides a partial credit guarantee of up to $800 million rather than lending directly. The facility is part of a $2.3 billion package, with about $1.1 billion still to come, according to the report.',
  why: 'A sign of development banks using guarantees to draw in commercial lenders; with construction already contracted, remaining openings are mainly in supervision, safeguards and resettlement monitoring.',
  country: 'Tanzania',
  region: 'Africa',
  lender: 'AfDB',
  deal: {
    amount: 1200,
    currency: 'USD',
    instrument: 'Commercial bank loans with AfDB partial credit guarantee (up to $800m)',
    stage: 'Signed',
    project: 'Standard Gauge Railway, Tabora–Kigoma section',
    agency: 'Government of Tanzania',
    countedIn: ''
  },
  sources: [
      [
        'The Rio Times: Tanzania signs US$1.2 billion for rail line (6 Nov 2026)',
        'https://www.riotimesonline.com/tanzania-us-1-2-billion-sgr-railway-financing-2026/'
      ]
    ],
  trust: 'media'
},
{
  id: 'n35',
  date: '2026-10-21',
  dateText: 'Approved 21 Oct, announced 4 Nov 2026',
  kind: 'Approval',
  title: 'AfDB lends Tanzania $60 million to recapitalise its agricultural development bank',
  summary: 'The AfDB Group announced on 4 November that it had approved a $60 million loan to Tanzania for the third phase of the Tanzania Agricultural Development Bank Equity Enhancement Project, to be invested as equity in the bank. The government adds $60 million from retained earnings. The AfDB says agriculture employs about 65% of Tanzania\'s workforce but gets about 12% of private-sector credit, and expects at least 30% of supported jobs to go to women and 30% to young people.',
  why: 'More long-term agribusiness credit; look for technical assistance on climate-smart lending and women- and youth-led enterprise portfolios.',
  country: 'Tanzania',
  region: 'Africa',
  lender: 'AfDB',
  deal: {
    amount: 60,
    currency: 'USD',
    instrument: 'Loan (invested as equity)',
    stage: 'Approved',
    project: 'TADB Equity Enhancement Project, Phase III',
    agency: 'Tanzania Agricultural Development Bank',
    countedIn: ''
  },
  sources: [
      [
        'allAfrica (AfDB release): African Development Bank Group commits $60 million to boost agricultural financing in Tanzania',
        'https://allafrica.com/stories/202611050699.html'
      ]
    ],
  trust: 'media'
},
{
  id: 'n36',
  date: '2026-11-05',
  kind: 'Approval',
  title: 'ADB approves $11.7 million grant to help the Marshall Islands absorb higher fuel and food costs',
  summary: 'ADB approved an $11.7 million policy-based grant, including $6.7 million in additional funding, for Subprogram 1 of the Marshall Islands Public Sector Reform Program, to help the government cope with fuel and food costs driven up by the Middle East conflict. Linked reforms include a consumption tax, online customs processing and cutting subsidies to state-owned enterprises from an average 6.2% of GDP to 3% by 2028.',
  why: 'Pacific budget support of this kind usually comes with tax, customs and state-enterprise reform assistance suited to public financial management consultants.',
  country: 'Marshall Islands',
  region: 'Pacific',
  lender: 'ADB',
  deal: {
    amount: 11.7,
    currency: 'USD',
    instrument: 'Policy-based grant',
    stage: 'Approved',
    project: 'Public Sector Reform Program, Subprogram 1',
    agency: 'Government of the Marshall Islands',
    countedIn: ''
  },
  sources: [
      [
        'ADB: ADB approves $11.7 million for Marshall Islands as Middle East conflict raises costs',
        'https://www.adb.org/news/adb-approves-11-7-million-marshall-islands-middle-east-conflict-raises-costs'
      ]
    ],
  trust: 'official'
},
{
  id: 'n37',
  date: '2026-11-04',
  kind: 'Policy',
  title: 'ADB aims to put 30% of its operations into cross-border projects by 2030',
  summary: 'ADB launched its operational approach for regional cooperation and integration at a conference in Manila, setting a target for 30% of its operations to support cross-border initiatives by 2030. Priorities include cross-border power, transport and digital links, trade facilitation, shared natural resources and disaster preparedness, with a plan to commit up to $10 billion to the ASEAN Power Grid. The approach works through regional programmes including SASEC, of which Bangladesh is a member.',
  why: 'Expect more regional technical assistance and multi-country studies on power interconnection, trade facilitation and transport corridors, suited to firms with regional experience.',
  country: '',
  region: 'Asia-Pacific',
  lender: 'ADB',
  deal: null,
  sources: [
      [
        'ADB: ADB targets nearly a third of its work for regional initiatives',
        'https://www.adb.org/news/adb-targets-nearly-third-its-work-regional-initiatives'
      ]
    ],
  trust: 'official'
},
{
  id: 'n38',
  date: '2026-11-05',
  kind: 'Policy',
  title: 'Education Cannot Wait raises $541.6 million towards its $600 million target for 2027–2030',
  summary: 'At a financing conference in Geneva on 5 November, Education Cannot Wait received $405.8 million in new pledges which, with $135.8 million in earlier commitments, brings $541.6 million, or 90% of its $600 million target for its 2027–2030 strategic plan. Switzerland pledged CHF 35 million. ECW aims to reach 10 million crisis-affected children and to channel at least half of programme funding through national and local partners by 2030.',
  why: 'The 50% localisation target means more ECW money going directly to national and local NGOs, including in crisis responses such as Bangladesh\'s Rohingya response.',
  country: '',
  region: 'Global',
  lender: 'Education Cannot Wait',
  deal: null,
  sources: [
      [
        'Education Cannot Wait: Global solidarity delivers major boost as Hope Starts Here campaign approaches its US$600 million goal',
        'https://www.educationcannotwait.org/news-stories/press-releases/global-solidarity-delivers-major-boost-education-cannot-wait-hope'
      ],
      [
        'Geneva Solutions: UN-backed Geneva fund raises $400m for education in emergencies',
        'https://genevasolutions.news/peace-humanitarian/un-backed-geneva-fund-raises-400m-for-education-in-emergencies'
      ]
    ],
  trust: 'official'
},
{
  id: 'n39',
  date: '2026-11-05',
  kind: 'Policy',
  title: 'Canada\'s 2026 budget makes no mention of foreign aid',
  summary: 'Canada\'s federal budget, tabled on 5 November, does not mention international assistance or development, according to a Canadian Press review reported by Global News, which said every budget since 2010 had done so. Aid groups said they expect the C$2.7 billion four-year cut announced last year to stand; the budget announced no new cuts.',
  why: 'NGOs that rely on Global Affairs Canada funding get no new signal and should plan around the cut already announced.',
  country: 'Canada',
  region: 'Global',
  lender: 'Canada',
  deal: null,
  sources: [
      [
        'Global News: Aid sector calls out omission of foreign aid in federal budget',
        'https://globalnews.ca/news/12141139/budget-2026-foreign-aid'
      ]
    ],
  trust: 'media'
},
{
  id: 'n40',
  date: '2026-11-04',
  kind: 'Data',
  title: 'UNEP: even tripling adaptation finance would meet only 20–29% of developing countries\' needs',
  summary: 'UNEP\'s Adaptation Gap Report 2026, released on 4 November, puts international public adaptation finance to developing countries at $28.2–31.7 billion in 2024 and needs at about $305 billion a year by 2035. The COP30 call to at least triple adaptation finance by 2035 would mean $85–120 billion a year, which after inflation would cover only 20–29% of needs, according to the report as summarised by Argus Media.',
  why: 'Adaptation money is the main finance fight at COP31; expect tight competition for adaptation grants and more blending with loans and private capital.',
  country: '',
  region: 'Global',
  lender: 'UNEP',
  deal: null,
  sources: [
      [
        'Argus Media: Adaptation too slow as world set to breach 1.5°C: Unep (4 Nov 2026)',
        'https://www.argusmedia.com/pt/news-and-insights/latest-market-news/2899890-adaptation-too-slow-as-world-set-to-breach-1.5degc-unep'
      ]
    ],
  trust: 'media'
},
{
  id: 'n23', date: '2026-11-03', kind: 'Data',
  title: 'Bangladesh: 92% of climate finance for energy since 2002 came as loans, study finds',
  summary: 'A study presented by the research group Change Initiative at a national dialogue in Dhaka on 3 November found that of $2.54 billion in climate finance for Bangladesh\'s energy sector in 2002–2023, 92% came as loans and 8% as grants. The study notes that renewables supply about 1% of grid electricity and more than 60% of generation relies on imported fuel. Speakers called for more grant-based and local-currency finance for renewables and for financing smaller renewable energy service providers.',
  why: 'The push for grants over loans in renewable energy is likely to feature in Bangladesh\'s positions at COP31 and in donor talks; NGOs and small renewable energy providers are named as under-financed.',
  country: 'Bangladesh', region: 'South Asia', lender: '',
  deal: null,
  sources: [['The Business Standard: Bangladesh needs to shift climate financing from loans to grants: study (3 Nov 2026)', 'https://www.tbsnews.net/economy/bangladesh-needs-shift-climate-financing-loans-grants-study-1591666']],
  trust: 'media'
},
{
  id: 'n24', date: '2026-11-03', kind: 'Pipeline',
  title: 'Nepal\'s cabinet clears $285 million ADB concessional loan and $20 million grant for roads',
  summary: 'Nepal\'s Cabinet on 3 November approved taking $285 million in concessional lending and $20 million in grant assistance from the Asian Development Bank, both earmarked for road improvement, according to a report from Kathmandu. The report does not give the loan\'s interest rate or repayment terms.',
  why: 'Road projects of this size usually bring design, supervision and safeguards consultancies once the financing agreement is signed.',
  country: 'Nepal', region: 'South Asia', lender: 'ADB',
  deal: {amount: 305, currency: 'USD', instrument: 'Concessional loan ($285m) and grant ($20m)', stage: 'Pipeline', project: 'Road improvement', agency: 'Government of Nepal'},
  sources: [['MakaluKhabar: Cabinet approves $285 million ADB loan, recommends two ordinances (3 Nov 2026)', 'https://english.makalukhabar.com/cabinet-approves-285-million-adb-loan-recommends-two-ordinances/']],
  trust: 'media'
},
{
  id: 'n25', date: '2026-11-02', kind: 'Approval',
  title: 'Zimbabwe launches $14.33 million Pandemic Fund grant for health security',
  summary: 'Zimbabwe launched a three-year (2026–2028) country project financed by a $14.33 million grant from the Pandemic Fund, hosted by the World Bank, with partners adding $49 million and the government co-investing $91.8 million. The African Development Bank, FAO and UNICEF implement the grant with the ministries. Plans include five public health emergency operations centres, upgrades to 25 laboratories, training for more than 10,000 health and related workers, and community campaigns aiming to reach up to two million people.',
  why: 'Laboratory upgrades, digital surveillance and large training programmes run through AfDB, FAO and UNICEF are likely to generate procurement and consultancy work.',
  country: 'Zimbabwe', region: 'Africa', lender: 'Pandemic Fund',
  deal: {amount: 14.33, currency: 'USD', instrument: 'Grant', stage: 'Approved', project: 'Pandemic Fund country project, Zimbabwe (2026–2028)', agency: 'Government of Zimbabwe, with AfDB, FAO and UNICEF'},
  sources: [['allAfrica: Zimbabwe launches US$14.33 million Pandemic Fund country project to strengthen health security (2 Nov 2026)', 'https://allafrica.com/stories/202611030056.html']],
  trust: 'media'
},
{
  id: 'n26', date: '2026-10-28', kind: 'Pipeline',
  title: 'Japan pledges two yen loans worth about $295.5 million to Bangladesh, and signs a ¥2.12 billion grant',
  summary: 'During the Bangladeshi Prime Minister\'s official visit to Japan, Japan pledged two yen loans: 15.88 billion yen (about $100.8 million) for an investment environment improvement project and 30.68 billion yen (about $194.7 million) for the second phase of the Upazila Governance and Development Project, according to a press briefing in Tokyo on 28 October. The two governments also signed a grant agreement of up to 2.12 billion yen (about $13.44 million) for a coastal patrol vessel, plus memoranda of cooperation on economic relations, agriculture, skills and fisheries.',
  why: 'Local governance programmes such as the Upazila Governance and Development Project typically hire capacity-building and monitoring consultants; loan agreements are still to be signed.',
  country: 'Bangladesh', region: 'South Asia', lender: 'Japan (JICA)',
  deal: {amount: 295.5, currency: 'USD', instrument: 'Yen loans (JPY 46.56 billion)', stage: 'Pipeline', project: 'Investment Environment Improvement Project; Upazila Governance and Development Project (Phase 2)', agency: 'Economic Relations Division'},
  sources: [['The Daily Star: Six deals signed, Japan pledges two loan projects (29 Oct 2026)', 'https://www.thedailystar.net/news/bangladesh/diplomacy/news/bangladesh-japan-sign-6-deals-pledge-two-loan-projects-humaiun-kobir-4309966']],
  trust: 'media'
},
{
  id: 'n18', date: '2026-11-01', kind: 'Signing',
  title: 'Egypt signs $1 billion World Bank development policy financing agreement',
  summary: 'Egypt and the World Bank signed the agreement for $1 billion in budget support, the second of three concessional development policy operations under the "Building Resilience, Opportunity, and Wealth for Egypt\'s Prosperity and Stability" programme approved by the Bank\'s board in May 2026. According to the government, the reforms target private-sector job creation, public finance management, protection for vulnerable groups and the shift to a green economy.',
  why: 'Budget support flows to the treasury rather than through projects, so it brings little direct procurement, but the policy reforms it backs often lead to technical-assistance work.',
  country: 'Egypt', region: 'Middle East and North Africa', lender: 'World Bank',
  deal: {amount: 1000, currency: 'USD', instrument: 'Development policy financing', stage: 'Signed', project: 'Building Resilience, Opportunity, and Wealth for Egypt\'s Prosperity and Stability (second operation)', agency: 'Ministry of Foreign Affairs (Governor to the World Bank)'},
  sources: [['Egypt Independent (MENA): FM signs $1 billion financing agreement with World Bank (2 Nov 2026)', 'https://www.egyptindependent.com/fm-signs-1-billion-financing-agreement-with-world-bank/']],
  trust: 'media'
},
{
  id: 'n19', date: '2026-11-02', kind: 'Pipeline',
  title: 'Honduras reaches agreement with IMF staff on final review, unlocking $120 million subject to board approval',
  summary: 'Honduras and IMF staff agreed on the final review of the country\'s three-year, $847 million programme agreed in September 2023. The last $120 million will be released once the IMF Executive Board approves the review, which is expected in December. Reported priorities include fiscal discipline with better-targeted social support, public financial management and external stability.',
  why: '',
  country: 'Honduras', region: 'Latin America and the Caribbean', lender: 'IMF',
  deal: {amount: 120, currency: 'USD', instrument: 'IMF arrangement (final tranche)', stage: 'Pipeline', project: 'Final review of the 2023 IMF-supported programme', agency: 'Government of Honduras'},
  sources: [['The Manila Times: IMF clears way for $120 million for Honduras in final bailout tranche (2 Nov 2026)', 'https://www.manilatimes.net/2026/11/02/world/americas-emea/imf-clears-way-for-120-million-for-honduras-in-final-bailout-tranche/2459679']],
  trust: 'media'
},
{
  id: 'n20', date: '2026-10-29', kind: 'Signing',
  title: 'EIB Global and Ethiopia\'s Dashen Bank launch €40 million credit line for agribusiness and women-led firms',
  summary: 'EIB Global signed a €20 million long-term loan with Dashen Bank on 27 October, matched by €20 million from Dashen, for Ethiopian small and medium-sized enterprises. At least 70% is for agriculture and related businesses, especially exporters of coffee, pulses, horticulture and cereals; at least 30% for climate action; and 30% for women-led enterprises. The EU funds technical assistance to the bank through the ACP Trust Fund.',
  why: 'Technical assistance on environmental and social due diligence and climate-finance reporting for partner banks is a recurring consultancy opportunity under EIB Global credit lines.',
  country: 'Ethiopia', region: 'Africa', lender: 'EIB',
  deal: null,
  sources: [['EIB press release: EIB Global and Dashen Bank to unlock €40 million for green agribusiness and women-led enterprises in Ethiopia (29 Oct 2026)', 'https://www.eib.org/en/press/all/2026-367-eib-global-and-ethiopian-lender-dashen-bank-to-unlock-eur40-million-for-green-agribusiness-and-women-led-enterprises-in-ethiopia']],
  trust: 'official'
},
{
  id: 'n21', date: '2026-10-27', kind: 'Pipeline',
  title: 'Japan to provide ¥50 billion (about $317 million) emergency loan to Bangladesh for economic resilience and energy supply',
  summary: 'Following talks in Tokyo between Prime Minister Tarique Rahman and Japanese Prime Minister Sanae Takaichi, Japan announced an "Emergency Support Loan for Enhancing Economic Resilience and Stable Energy Supply" of ¥50 billion, reported as $317 million and described as the first yen-loan project under Japan\'s POWERR Asia initiative. The joint statement also refers to developing the Matarbari–Maheshkhali area around the Matarbari deep-sea port under the BIG-B framework. Loan terms and the signing date were not reported.',
  why: 'Watch for the loan agreement with ERD and JICA; Matarbari-area development under BIG-B has historically generated large consultancy and works contracts.',
  country: 'Bangladesh', region: 'South Asia', lender: 'Japan (JICA)',
  deal: {amount: 317, currency: 'USD', instrument: 'Yen loan (budget support)', stage: 'Pipeline', project: 'Emergency Support Loan for Enhancing Economic Resilience and Stable Energy Supply', agency: 'Economic Relations Division'},
  sources: [['The Daily Star: Japan to provide $317m loan to Bangladesh for economic resilience, energy security (27 Oct 2026)', 'https://www.thedailystar.net/news/bangladesh/diplomacy/news/japan-provide-317m-loan-bangladesh-economic-resilience-energy-security-4308696']],
  trust: 'media'
},
{
  id: 'n22', date: '2026-10-21', kind: 'Approval',
  title: 'ADB approves $100 million for social protection and livelihoods in Sri Lanka',
  summary: 'ADB approved a $50 million policy-based loan and a $50 million project loan under the Promoting Resilience and Opportunity for Inclusive Recovery Sector Development Program. It supports the National Empowerment Program for 30,000 low-income households in six districts with livelihood grants, skills, financial-literacy training and market access, and sets up five model elderly day-care centres. It also funds social-protection data, case management and arrangements for responding to shocks.',
  why: 'Livelihood-grant delivery, skills training and eldercare pilots are typically run with NGOs and training providers; social-protection information systems bring IT and M&E consultancies.',
  country: 'Sri Lanka', region: 'South Asia', lender: 'ADB',
  deal: {amount: 100, currency: 'USD', instrument: 'Policy-based and project loans', stage: 'Approved', project: 'Promoting Resilience and Opportunity for Inclusive Recovery Sector Development Program (59337-001)', agency: 'Government of Sri Lanka'},
  sources: [['ADB news release: ADB Approves $100 Million Program to Strengthen Social Protection and Expand Economic Opportunities in Sri Lanka (21 Oct 2026)', 'https://www.adb.org/news/adb-approves-100-million-program-strengthen-social-protection-and-expand-economic']],
  trust: 'official'
},
{
  id: 'n11', date: '2026-10-30', kind: 'Approval',
  title: 'IDB approves $900 million for Argentina\'s Human Capital Strengthening Support Program',
  summary: 'The Inter-American Development Bank\'s board approved $900 million to strengthen Argentina\'s social protection system: keeping children in school, offering job training to up to 500,000 adults (about 300,000 expected to be certified) and modernising ANSES and SINIDE records so families can more easily meet the education requirements of the AUH child allowance.',
  why: 'Large training and records-modernisation components usually bring procurement for training providers and information-system consultants.',
  country: 'Argentina', region: 'Latin America and the Caribbean', lender: 'IDB',
  deal: {amount: 900, currency: 'USD', instrument: 'Loan', stage: 'Approved', project: 'Human Capital Strengthening Support Program', agency: 'ANSES'},
  sources: [['Devdiscourse: IDB backs Argentina with $900m to support education and job training access (30 Oct 2026)', 'https://www.devdiscourse.com/article/business/3999316-idb-backs-argentina-with-900m-to-support-education-and-job-training-access']],
  trust: 'media'
},
{
  id: 'n12', date: '2026-10-30', kind: 'Approval',
  title: 'World Bank approves $150 million results-based programme for property tax and municipal services in Sindh, Pakistan',
  summary: 'The World Bank board approved the Sindh Property Revenues Enhancement Program (Sindh PREP). Funding is tied to results, with a $40 million investment component. It aims to raise Karachi\'s annual property tax collection from about $8.5 million to $85 million and compliance from 20% to 50%, and to improve municipal services.',
  why: 'Property-tax reform programmes typically procure valuation, GIS and revenue-system consultants.',
  country: 'Pakistan', region: 'South Asia', lender: 'World Bank',
  deal: {amount: 150, currency: 'USD', instrument: 'Program-for-Results', stage: 'Approved', project: 'Sindh Property Revenues Enhancement Program (Sindh PREP)', agency: 'Government of Sindh'},
  sources: [['Daily Pakistan: World Bank approves $150m to help Karachi raise property tax revenue (1 Nov 2026)', 'https://en.dailypakistan.com.pk/01-Nov-2026/world-bank-approves-150m-to-help-karachi-raise-property-tax-revenue']],
  trust: 'media'
},
{
  id: 'n13', date: '2026-10-29', kind: 'Approval',
  title: 'Green Climate Fund approves a record $1.97 billion for 21 projects; 2026 approvals reach $3.2 billion',
  summary: 'At its 46th Board meeting the Green Climate Fund approved $1.97 billion for 21 projects, including $682 million for six private-sector initiatives, taking 2026 approvals to a record $3.2 billion. Algeria, Cameroon, Moldova and Yemen received their first single-country projects, and the Maldives gained its first national direct-access entity.',
  why: 'Approved GCF projects are delivered by accredited entities that hire executing partners, NGOs and consultants over the following years.',
  country: '', region: 'Global', lender: 'Green Climate Fund',
  deal: {amount: 1970, currency: 'USD', instrument: 'Grants and loans', stage: 'Approved', project: '21 projects approved at GCF B.46', agency: 'Accredited entities'},
  sources: [
    ['Reuters via Yahoo Finance: Green Climate Fund approves record near $2 billion funding (29 Oct 2026)', 'https://finance.yahoo.com/economy/policy/articles/green-climate-fund-approves-record-145521720.html'],
    ['PINA: GCF financing tops $3 billion for consecutive record year (30 Oct 2026)', 'https://pina.com.fj/2026/10/30/gcf-financing-tops-usd3-billion-for-consecutive-record-year-as-reforms-continue-to-deliver/']
  ],
  trust: 'media'
},
{
  id: 'n14', date: '2026-10-28', kind: 'Approval',
  title: 'GCF backs FAO-supported projects in Algeria and Mexico worth $128.3 million',
  summary: 'Among the B.46 approvals: a $43 million GCF grant, with $56.5 million from Algeria\'s government, to improve climate resilience across 454,138 hectares of steppe and dry forest in the Green Dam area; and an $85.3 million REDD+ results-based payment for Mexico, supporting silvopastoral systems, 1,200 farmer field schools and forest conservation.',
  why: '',
  country: '', region: 'Global', lender: 'Green Climate Fund',
  deal: {amount: 128.3, currency: 'USD', instrument: 'Grant; results-based payment', stage: 'Approved', project: 'Algeria Green Dam resilience ($43m); Mexico REDD+ ($85.3m)', agency: 'FAO', countedIn: 'n13'},
  sources: [['IndexBox: GCF approves $184.8 million in FAO-supported projects for Algeria and Mexico (28 Oct 2026)', 'https://www.indexbox.io/blog/green-climate-fund-approves-1848-million-in-fao-supported-projects-for-algeria-and-mexico/']],
  trust: 'media'
},
{
  id: 'n15', date: '2026-10-26', kind: 'Approval',
  title: 'AfDB lends Botswana $503.75 million to cushion energy shocks and expand jobs for women and youth',
  summary: 'The African Development Bank approved the first phase of the Economic Competitiveness and Transformation Support Program, with $170 million in co-financing from the OPEC Fund. It offsets the cost-of-living impact of the global energy shock and supports fiscal and private-sector reforms for private-led growth and jobs, especially for women and youth.',
  why: 'Policy-based support pays for reforms; watch for technical-assistance packages linked to the reform actions.',
  country: 'Botswana', region: 'Africa', lender: 'AfDB',
  deal: {amount: 503.75, currency: 'USD', instrument: 'Policy-based loan', stage: 'Approved', project: 'Economic Competitiveness and Transformation Support Program, phase 1', agency: 'Government of Botswana'},
  sources: [['Top Africa News: Botswana secures $503.75m African Development Bank financing (26 Oct 2026)', 'https://www.topafricanews.com/2026/10/26/botswana-secures-503-75m-african-development-bank-financing-to-cushion-energy-shocks-drive-jobs/']],
  trust: 'media'
},
{
  id: 'n16', date: '2026-10-22', kind: 'Approval',
  title: 'AfDB approves $487 million for Morocco\'s economic governance and climate resilience programme',
  summary: 'The AfDB board approved Phase III of the Economic Governance and Climate Change Resilience Support Program, covering tax and public-administration modernisation, digital investor procedures and SME support, water efficiency and desalination, and the energy transition including renewables and green hydrogen.',
  why: '',
  country: 'Morocco', region: 'Africa', lender: 'AfDB',
  deal: {amount: 487, currency: 'USD', instrument: 'Programme financing', stage: 'Approved', project: 'Economic Governance and Climate Change Resilience Support Program, Phase III', agency: 'Government of Morocco'},
  sources: [['Fes News Media: AfDB approves $487 million financing package for Morocco (22 Oct 2026)', 'https://fesnews.media/322933/2026/10/22/']],
  trust: 'media'
},
{
  id: 'n17', date: '2026-10-15', kind: 'Data',
  title: 'Cameroon: World Bank portfolio reaches $5.01 billion across 21 projects, $4.13 billion signed',
  summary: 'Cameroon\'s planning ministry (MINEPAT) said at the IMF–World Bank Annual Meetings that the World Bank has approved $5.01 billion for 21 projects (15 national, 6 regional), of which agreements worth $4.13 billion for 18 active projects have been signed, leaving about $881 million to sign. The Douala–Bangui Economic Corridor alone received $425 million.',
  why: 'A large signed portfolio means ongoing procurement across sectors; check project pages for open notices.',
  country: 'Cameroon', region: 'Africa', lender: 'World Bank',
  deal: null,
  sources: [['Business in Cameroon: World Bank approves $5 billion for Cameroon, $4.13 billion signed (16 Oct 2026)', 'https://www.businessincameroon.com/finance/1610-16987-world-bank-approves-5-billion-for-cameroon-with-4-13-billion-in-financing-deals-signed']],
  trust: 'media'
},
{
  id: 'n1', date: '2026-10-31', kind: 'Signing',
  title: 'Bangladesh signs $450 million World Bank deal for Financial Sector Support Project II',
  summary: 'The Economic Relations Division and the World Bank signed a $450 million (SDR 328 million) financing agreement to strengthen the financial safety net, improve banking supervision and support banking reforms. Bangladesh Bank will implement the five-year project (July 2026 – June 2031). Reported terms: 1.5% interest and 25-year repayment with a five-year grace period.',
  why: 'Bank-supervision and resolution projects usually hire consulting firms and individual experts for systems, legal and capacity work; watch Bangladesh Bank and BPPA notices.',
  country: 'Bangladesh', region: 'South Asia', lender: 'World Bank',
  deal: {amount: 450, currency: 'USD', instrument: 'Financing agreement', stage: 'Signed', project: 'Financial Sector Support Project II', agency: 'Bangladesh Bank'},
  sources: [['The Daily Star: World Bank gives $450 million to strengthen financial sector (31 Oct 2026)', 'https://www.thedailystar.net/business/news/world-bank-gives-450-million-strengthen-financial-sector-4312086']],
  trust: 'media'
},
{
  id: 'n2', date: '2026-10-26', kind: 'Disbursement data',
  title: 'Aid disbursements to Bangladesh fall 42% in July–September while debt repayments rise',
  summary: 'Provisional Economic Relations Division data show $662 million in foreign aid disbursed in the first quarter of FY2026-27, down about 42% from $1.15 billion a year earlier. Debt servicing rose 5.6% to $1.35 billion, about $2 repaid for every $1 received. New commitments rose by nearly 40% to $1.27 billion, led by an Islamic Development Bank agreement of $1 billion for Eastern Refinery.',
  why: 'Slow disbursement means fewer project contracts in the near term, but the rise in commitments points to procurement later in the year.',
  country: 'Bangladesh', region: 'South Asia', lender: '',
  deal: null,
  sources: [
    ['The Business Standard: Foreign debt repayments more than double aid inflows in Q1 FY27 (26 Oct 2026)', 'https://www.tbsnews.net/economy/bangladeshs-foreign-debt-repayments-more-double-aid-inflows-q1-fy27-1582971'],
    ['The Daily Star: Foreign loan disbursements fall 42% in Jul–Sept (27 Oct 2026)', 'https://www.thedailystar.net/business/economy/news/foreign-loan-disbursements-fall-42-jul-sept-4308141']
  ],
  trust: 'media'
},
{
  id: 'n3', date: '2026-10-07', kind: 'Signing',
  title: 'ADB loans of $275 million signed for affordable housing finance and Chattogram Hill Tracts power',
  summary: 'Bangladesh signed two ADB loans: $100 million for the Inclusive Affordable Housing Finance Project, implemented by PKSF to expand housing microfinance, and $175 million plus a $2.72 million Japan Fund for Prosperous and Resilient Asia and the Pacific (JFPR) grant for power distribution in the Chattogram Hill Tracts, implemented by the Bangladesh Power Development Board. Reported terms: 2% interest over 25 years including a five-year grace period.',
  why: 'PKSF channels housing finance through partner organisations; NGO-MFIs should watch for partner selection and capacity-building calls.',
  country: 'Bangladesh', region: 'South Asia', lender: 'ADB',
  deal: {amount: 275, currency: 'USD', instrument: 'Loan', stage: 'Signed', project: 'Inclusive Affordable Housing Finance ($100m); CHT Sustainable Energy ($175m)', agency: 'PKSF; BPDB'},
  sources: [['The Business Standard: Bangladesh signs $275m ADB loan deals for housing, power projects (7 Oct 2026)', 'https://www.tbsnews.net/economy/bangladesh-signs-275m-adb-loan-deals-housing-power-projects-1565786']],
  trust: 'media'
},
{
  id: 'n4', date: '2026-09-01', kind: 'Approval',
  title: 'ADB approves $175 million to modernise power networks in the Chattogram Hill Tracts',
  summary: 'The concessional loan will extend and upgrade distribution networks in 26 upazilas of the three hill districts: six new substations, 5,032 km of new lines and 1,874 km of upgraded lines, reaching at least 88,000 more households, including 35,000 from small ethnic communities. It also funds solar drinking-water facilities, livelihood training and business incubation. Co-financing includes a $2.72 million JFPR grant and contributions from the government and BPDB.',
  why: 'The community components (solar water, livelihoods, incubation) are typical NGO implementation work in the hill districts.',
  country: 'Bangladesh', region: 'South Asia', lender: 'ADB',
  deal: {amount: 175, currency: 'USD', instrument: 'Loan', stage: 'Approved', project: 'Sustainable Energy Development and Community Empowerment in the CHT', agency: 'BPDB', countedIn: 'n3'},
  sources: [['ADB news release (1 Sep 2026)', 'https://www.adb.org/news/adb-approves-175-million-loan-modernize-power-networks-boost-jobs-services-bangladesh-chattogram-hill-tracts']],
  trust: 'official'
},
{
  id: 'n5', date: '2026-06-27', kind: 'Approval',
  title: 'World Bank approves about $1.1 billion for food security and emergency response',
  summary: 'Two World Bank operations: $300 million, repurposed from unused financing, to import about 600,000 tonnes of fertiliser for the Aman and Boro seasons, and $713 million through a contingent emergency response for cash transfers, livelihood support and fuel and energy for essential services, in response to food, fertiliser and fuel price pressures.',
  why: 'Emergency cash-transfer programmes rely on targeting, payment and monitoring partners.',
  country: 'Bangladesh', region: 'South Asia', lender: 'World Bank',
  deal: {amount: 1100, currency: 'USD', instrument: 'Financing', stage: 'Approved', project: 'Food security support ($300m); contingent emergency response ($713m)', agency: ''},
  sources: [['The Daily Star: World Bank approves $1.1 billion emergency finance for Bangladesh (27 Jun 2026)', 'https://www.thedailystar.net/business/news/world-bank-approves-11-billion-emergency-finance-bangladesh-4209336']],
  trust: 'media'
},
{
  id: 'n6', date: '2026-06-01', kind: 'Approval',
  title: 'AIIB approves $250 million for economic management and governance, alongside $750 million from ADB',
  summary: 'AIIB approved sovereign financing for Subprogram 2 of the Strengthening Economic Management and Governance Program, to help Bangladesh absorb the economic and social impact of the Middle East conflict, ease fiscal pressure and support medium-term reforms. ADB is expected to provide $750 million in policy-based lending for the same programme.',
  why: 'Budget-support loans fund reforms rather than projects; consulting demand shows up later as technical assistance for the reform actions.',
  country: 'Bangladesh', region: 'South Asia', lender: 'AIIB',
  deal: {amount: 250, currency: 'USD', instrument: 'Policy-based loan', stage: 'Approved', project: 'Strengthening Economic Management and Governance Program, Subprogram 2', agency: 'Ministry of Finance'},
  sources: [['AIIB project page (approved 1 Jun 2026)', 'https://www.aiib.org/en/projects/details/2026/approved/bangladesh-strengthening-economic-management-and-governance-program-subprogram-2.html']],
  trust: 'official'
},
{
  id: 'n7', date: '2026-05-15', kind: 'Approval',
  title: 'World Bank approves $350 million more to back Bangladesh\'s LNG imports',
  summary: 'Additional financing for the Energy Sector Security Enhancement Project: an IDA payment-guarantee-backed facility providing standby letters of credit and short-term credit lines, so Petrobangla can secure longer-term LNG contracts and rely less on spot purchases. The original $350 million was approved in June 2025.',
  why: '',
  country: 'Bangladesh', region: 'South Asia', lender: 'World Bank',
  deal: {amount: 350, currency: 'USD', instrument: 'Guarantee', stage: 'Approved', project: 'Energy Sector Security Enhancement Project (additional financing)', agency: 'Petrobangla'},
  sources: [['The Business Standard: World Bank approves $350m additional financing to support LNG imports (18 May 2026)', 'https://www.tbsnews.net/bangladesh/energy/world-bank-approves-350m-additional-financing-support-bangladesh-lng-imports']],
  trust: 'media'
},
{
  id: 'n8', date: '2026-04-24', kind: 'Approval',
  title: 'ADB approves $250 million for social protection reforms',
  summary: 'Subprogram 2 of the Second Strengthening Social Resilience Program supports reforms to make Bangladesh\'s social protection system more efficient, wider in reach and better at protecting vulnerable groups, especially women.',
  why: 'Social protection reforms often bring work on beneficiary registries, digital payments and grievance systems.',
  country: 'Bangladesh', region: 'South Asia', lender: 'ADB',
  deal: {amount: 250, currency: 'USD', instrument: 'Policy-based loan', stage: 'Approved', project: 'Second Strengthening Social Resilience Program, Subprogram 2', agency: ''},
  sources: [['ADB news release (24 Apr 2026)', 'https://www.adb.org/news/adb-approves-250-million-loan-implement-social-protection-reforms-bangladesh']],
  trust: 'official'
},
{
  id: 'n9', date: '2026-04-01', dateText: 'April 2026', kind: 'Data',
  title: 'Global aid fell 23.1% in 2025, the largest drop on record',
  summary: 'Preliminary OECD data show official development assistance from DAC members fell 23.1% in real terms in 2025 compared with 2024, the largest annual decline in the history of ODA.',
  why: 'Bilateral grant funding for NGOs is shrinking; multilateral banks and foundations become a larger share of available money.',
  country: '', region: 'Global', lender: 'OECD DAC donors',
  deal: null,
  sources: [
    ['OECD press release: International aid fell sharply in 2025 (April 2026)', 'https://www.oecd.org/en/about/news/press-releases/2026/04/international-aid-fell-sharply-in-2025-says-oecd.html'],
    ['OECD data explainer: A historic decline in foreign aid', 'https://www.oecd.org/en/data/insights/data-explainers/2026/04/a-historic-decline-in-foreign-aid-preliminary-2025-oda-data.html']
  ],
  trust: 'official'
},
{
  id: 'n10', date: '2026-03-28', kind: 'Pipeline',
  title: 'AIIB agrees in principle to $164.57 million for Bangladesh Railway locomotives',
  summary: 'AIIB has consented to finance the Railway Capacity Expansion (RACE) project to buy 30 metre-gauge diesel-electric locomotives. The project costs $241.47 million, with $76.9 million from the government. The Ministry of Railways has sent the preliminary project proposal to the Planning Commission; the loan is not yet final.',
  why: '',
  country: 'Bangladesh', region: 'South Asia', lender: 'AIIB',
  deal: {amount: 164.57, currency: 'USD', instrument: 'Loan', stage: 'Pipeline', project: 'Railway Capacity Expansion (RACE)', agency: 'Bangladesh Railway'},
  sources: [['The Financial Express: AIIB to extend $164.57m loan (28 Mar 2026)', 'https://thefinancialexpress.com.bd/economy/bangladesh/aiib-to-extend-16457m-loan']],
  trust: 'media'
}
],

ANALYSES: [
{
  "id": "a9",
  "date": "2026-12-27",
  "title": "Record lending, shrinking aid: development banks closed 2026 at full speed while grant budgets kept falling",
  "standfirst": "In the last weeks of 2026, multilateral lenders approved billions in budget support and infrastructure loans, from Senegal and Ukraine to the Philippines, Viet Nam and South America. At the same time, official aid from rich-country donors is on course for a second year of decline. More development money now comes as loans, guarantees and bond purchases, and less as grants. That changes who gets hired, and for what.",
  "keynums": [
    [
      "~$15bn",
      "African Development Bank approvals in 2026, a record [1]"
    ],
    [
      "$2bn",
      "New IMF Extended Credit Facility for Senegal, approved 21 December [6]"
    ],
    [
      "−23.1%",
      "Real fall in aid from OECD DAC donors in 2025, the largest on record [10]"
    ],
    [
      "46%",
      "Share of the 2026 UN humanitarian appeal that was funded; the 2027 appeal seeks $37bn [13]"
    ]
  ],
  "body": [
    [
      "The short version",
      "Development banks and the IMF ended 2026 at high volume. The African Development Bank reported record approvals of nearly $15 billion for the year [1], the OPEC Fund a record of more than $1.85 billion in the fourth quarter alone [3], and the AIIB raised its 2027 bond programme to about $15 billion from $11 billion [2]. Grant aid moved the other way: OECD figures show aid from DAC donors fell 23.1% in real terms in 2025 [10], with a further 6.9% drop projected for 2026 [11]. The result is a development system that lends more and gives less."
    ],
    [
      "What happened",
      "In the week before Christmas, the World Bank approved about $1.85 billion for the Philippines, roughly $1.6 billion of it as fast-disbursing development policy loans in yen [4], and $683.5 million for Viet Nam, $500 million of it policy-based [5]. The IMF approved a $2.0 billion Extended Credit Facility for Senegal, with $365.6 million available up front, and other partners are expected to add about $3 billion of budget support, according to Les Afriques [6]. The IMF also completed two reviews of Ukraine's Extended Fund Facility, releasing about $1.6 billion and bringing the total under the arrangement to about $3.9 billion [7]. In South America, CAF and the IDB approved $613 million for five countries in one week, LatinFinance reported [8]. And the EBRD agreed to buy all EGP 15 billion (about €264.8 million) of QNB Egypt's first sustainability bonds, which the bank called its largest local-currency investment in Egypt [9]."
    ],
    [
      "The aid side of the ledger",
      "Bilateral grant budgets keep shrinking. The OECD projects bilateral aid to the least developed countries down 10.9% in 2026 and to sub-Saharan Africa down 11.6%, and warns that aid for health could end up 63% below its 2022 peak [11]. The Center for Global Development estimates UK programmed aid at £7.7 billion in 2026/27, 27% below 2024/25, falling to £7.0 billion in 2027/28, and US development-related spending at $29.18 billion in fiscal 2026, 23% below fiscal 2024 [12]. A Congressional Research Service report puts US global health programme funding for fiscal 2026 at $9.42 billion, including $1.25 billion for the Global Fund and $300 million for Gavi [14]. Humanitarian funding is the sharpest example: the 2026 UN appeal was only 46% funded, at $16.1 billion, and the 2027 appeal asks for $37 billion to reach about 148 million people [13]."
    ],
    [
      "What it means for NGOs, firms and consultants",
      "Policy loans and IMF programmes go straight to national budgets, so they create little direct contracting. The opportunities sit around them: public finance, energy-sector and social protection reforms that governments must deliver to unlock the next tranche, and the monitoring that goes with them. Investment loans such as Viet Nam's transmission line [5] or Africa's energy and infrastructure pipeline [1] bring engineering, safeguards and supervision contracts, usually tendered by government agencies rather than by the lender. For NGOs, the shift is harder. Grant windows for service delivery, health and humanitarian work are shrinking [11][13][14], and more civil society funding will come as sub-grants or service contracts inside government-run, loan-financed projects. Firms and consultants that understand borrower procurement rules, and NGOs that can work as implementing partners to ministries, are better placed than those that rely on direct donor grants."
    ],
    [
      "DevFund's assessment",
      "This is DevFund's view. The year-end figures point to a lasting change, not a temporary dip. Multilateral balance sheets are growing [1][2][3] while the grant budgets of several large donors are being cut for more than one year ahead [11][12]. Loans cannot replace grants for humanitarian response or for the poorest, most indebted countries, and the 46% funding rate of the 2026 appeal [13] shows where the gap hurts most. For the sector, the practical lesson is to follow the borrower: track government procurement portals, project implementation units and lender pipelines, not only donor calls for proposals. Readers should note that several figures here come from media reports of lender decisions, and that the OECD 2026 numbers are projections [11]."
    ]
  ],
  "watch": [
    "Preliminary OECD aid figures for 2026, usually published in April",
    "Procurement plans for the World Bank's new Philippines and Viet Nam projects and the AfDB's 2027 pipeline",
    "Whether Senegal's other partners confirm the expected budget support after the IMF approval",
    "Funding levels for the 2027 UN humanitarian appeal in its first quarter",
    "Final UK and US aid allocations for 2027 and their effect on NGO grant programmes"
  ],
  "sources": [
    [
      "AfDB reviews 2026 milestones and advances new financial architecture for Africa (DevelopmentAid, 22 Dec 2026)",
      "https://www.developmentaid.org/news-stream/post/216436/afdb-reviews-2026-milestones-and-advances-new-financial-architecture-for-africa"
    ],
    [
      "AIIB expands 2027 bond funding program (AIIB, 18 Dec 2026)",
      "https://aiib.org/en/news-events/news/2026/aiib-expands-2027-bond-funding-program-reflecting-growing-financing-activities.html"
    ],
    [
      "OPEC Fund approves record US$1.85 billion in fourth quarter financing (BeBeez, 10 Dec 2026)",
      "https://bebeez.eu/2026/12/10/opec-fund-approves-record-us1-85-billion-in-fourth-quarter-financing/"
    ],
    [
      "Philippines secures $1.85 billion World Bank loans (Manila Bulletin, 23 Dec 2026)",
      "https://mb.com.ph/2026/12/23/philippines-secures-185-billion-world-bank-loans-for-jobs-economic-reforms-disaster-resilience-days-before-christmas"
    ],
    [
      "World Bank approves two new loans to support Viet Nam's sustainable growth (Nhan Dan, 22 Dec 2026)",
      "https://en.nhandan.vn/world-bank-approves-two-new-loans-to-support-viet-nams-sustainable-growth-post170652.html"
    ],
    [
      "Senegal: IMF approves $2 billion Extended Credit Facility (Les Afriques, Dec 2026)",
      "https://lesafriques.com/en/2026/12/senegal-imf-approves-2-billion-extended-credit-facility/"
    ],
    [
      "IMF Executive Board completes second and third reviews of Ukraine's EFF (Disruption Banking, 23 Dec 2026)",
      "https://www.disruptionbanking.com/2026/12/23/imf-executive-board-completes-second-and-third-reviews-of-ukraines-extended-fund-facility-arrangement/"
    ],
    [
      "Southern Cone nations tap MDB funds (LatinFinance, 22 Dec 2026)",
      "https://latinfinance.com/daily-brief/2026/12/22/southern-cone-nations-tap-mdb-funds/"
    ],
    [
      "EBRD invests EGP 15 billion in QNB Egypt sustainability bonds (EBRD, Dec 2026)",
      "https://www.ebrd.com/home/news-and-events/news/2026/ebrd-invests-egp-15-billion-in-qnb-egypt-sustainability-bonds.html"
    ],
    [
      "International aid fell sharply in 2025, says OECD (OECD, April 2026)",
      "https://www.oecd.org/en/about/news/press-releases/2026/04/international-aid-fell-sharply-in-2025-says-oecd"
    ],
    [
      "ODA projections for 2026 and the near term (OECD, June 2026)",
      "https://www.oecd.org/en/publications/oda-projections-for-2026-and-the-near-term_d7c74fa2-en/full-report.html"
    ],
    [
      "UK aid cuts now deeper than US after Congress pushes back (Center for Global Development, Feb 2026)",
      "https://www.cgdev.org/blog/uk-aid-cuts-now-deeper-us-after-congress-pushes-back"
    ],
    [
      "December 2026 aid news (Devpolicy Blog, 15 Dec 2026)",
      "https://devpolicy.org/december-2026-aid-news/"
    ],
    [
      "Global Health Programs Appropriations, R49537 (Congressional Research Service, 18 Dec 2026)",
      "https://www.everycrsreport.com/files/2026-12-18_R49537_0053be17cf8ccab27a1390968ac1e527b0df4624.pdf"
    ]
  ]
},
{
  "id": "a8",
  "date": "2026-12-20",
  "title": "A $2.69 billion year: ADB is signing quickly in Bangladesh, but money is still arriving slowly",
  "standfirst": "Four loans signed on 17 December took ADB's 2026 commitments to Bangladesh to $2.69 billion. They bring real work in schools, farming, town water and railways. But official data show aid spending down by almost half in the first four months of the fiscal year, and debt service well above inflows. For NGOs, firms and consultants, the question is when these projects start to hire.",
  "keynums": [
    [
      "$795.19m",
      "Four ADB loans signed on 17 December 2026 [2]"
    ],
    [
      "$2.69bn",
      "ADB sovereign commitments to Bangladesh in 2026 [1][2][3]"
    ],
    [
      "$894.24m",
      "Aid received from all partners, July–October 2026, down about 47% on a year earlier [4][5][6]"
    ],
    [
      "1.86 times",
      "Debt repayment relative to aid received in the same four months [4]"
    ]
  ],
  "body": [
    [
      "The short version",
      "Bangladesh and ADB signed four loan agreements worth $795.19 million on 17 December [2]. The largest is $300 million for education, followed by $245.19 million for railway carriages, $150 million for town water and $100 million for high-value crops [2]. ADB's total for 2026 is now $2.69 billion [1][3]. Spending is another matter: in July–October, partners disbursed $894.24 million, against $1.70 billion in the same months of 2025 [5][6]. New agreements are a good guide to future work, but not to cash arriving soon."
    ],
    [
      "What happened",
      "The education loan supports the NextGen programme, with a further $50 million grant from the Global Partnership for Education [1][2]. It covers general, madrasa and technical schooling and is expected to reach more than 21 million students and help build the skills of 852,000 teachers, leaders and managers [2]. The crop loan is aimed at more than 190,000 farmers and includes a $60 million credit line for at least 800 agribusinesses [1][2]. The water loan covers Cumilla City Corporation and seven other towns, with 1,790 km of pipeline and 65,000 metered household connections for about 900,000 people [2]. The railway loan buys 200 passenger carriages, four relief cranes and four wheel lathes [1].\n\nReports do not agree on everything. The Daily Sun rounds the total to $800 million [3], and The Daily Star lists the $60 million credit line separately [1]. The Daily Star reports a 25-year repayment period with five years of grace, a 2% rate on most of the lending and a market-linked (SOFR-based) rate on $200 million of railway money [1]."
    ],
    [
      "The gap between signing and spending",
      "Economic Relations Division data show commitments of $2.67 billion in July–October, up from $1.21 billion a year earlier, while disbursements fell by about 47% [5][6]. ADB was the largest source of money received, at $216.71 million, followed by IDA at $203.70 million [5][6]. Together they made up about 47% of the total [5]. Over the same period the government repaid $1.66 billion, about 1.86 times what it received [4]. Zahid Hussain, former lead economist at the World Bank's Dhaka office, told bdnews24 that budget support reaches funds faster than project aid and that the government should give priority to low-interest loans [7].\n\nThe four new ADB loans are tied to projects, so their money will follow contracts and results over several years. The World Bank's $450 million Financial Sector Support Project II, signed in October, is similar: it runs to June 2031 [8]."
    ],
    [
      "What it means for NGOs, firms and consultants",
      "Each loan points to a different kind of work. Education is the broadest, with teacher training, assessment and school management. Town water combines design and supervision with customer connections and community outreach. The crop project needs partners for farmer training and for preparing small firms to borrow, with an emphasis on women entrepreneurs [2]. The railway loan is mostly equipment supply, with fewer openings for local consultants.\n\nTwo technical assistance grants, $1 million for water and $700,000 for crops [2], are small but may be used early, since advisory support often comes before works. Some government projects are already advertising: the national procurement list this week carries consultancy notices for a university teachers' academy, closing on 28 December, and a transport and logistics hub, closing on 12 January [9]."
    ],
    [
      "DevFund's assessment",
      "This section is DevFund's view. ADB's year in Bangladesh looks strong on commitments, and the mix is useful for the development sector because three of the four new loans reach schools, farms and households. We do not expect them to raise disbursements much in the current fiscal year, because projects usually need staff, procurement plans and approvals before they spend. Firms and NGOs should treat the next few months as time to prepare: build partnerships, update registrations and collect evidence of past work. Those that depend on donor-funded contracts should also plan for slow payments while disbursement remains weak. The main risk is that rising repayments narrow the room for the government's own share of project costs; the sources we read do not show this happening yet."
    ]
  ],
  "watch": [
    "When each of the four loans becomes effective, and the first procurement plans",
    "ERD's July–November aid data, which will show whether disbursement has recovered",
    "First recruitment notices for the NextGen education programme",
    "How the $60 million agribusiness credit line will be run and who can borrow",
    "Whether new budget support is agreed before the fiscal year ends in June 2027"
  ],
  "sources": [
    [
      "ADB, Bangladesh sign $795m loans for agri, education (The Daily Star, 18 Dec 2026)",
      "https://www.thedailystar.net/business/economy/news/adb-bangladesh-sign-795m-loans-agri-education-4363546"
    ],
    [
      "ADB lends Bangladesh $795.19 million for education, agriculture, water and railways (Views Bangladesh, 17 Dec 2026)",
      "https://viewsbangladesh.com/adb-lends-bangladesh-79519-million-for-education-agriculture-water-and-railways/"
    ],
    [
      "Govt, ADB sign $800m loan agreement on four sectors (Daily Sun, 17 Dec 2026)",
      "https://www.daily-sun.com/business/915274"
    ],
    [
      "Bangladesh's debt servicing outstrips foreign fund receipts (The Financial Express, 2 Dec 2026)",
      "https://today.thefinancialexpress.com.bd/metro-news/bangladeshs-debt-servicing-outstrips-foreign-fund-receipts-1796146509"
    ],
    [
      "Debt servicing reaches nearly double foreign loan disbursements in first 4 months (The Business Standard, 1 Dec 2026)",
      "https://www.tbsnews.net/bangladesh/debt-servicing-nearly-doubles-foreign-loan-disbursements-first-4-months-1619466"
    ],
    [
      "Foreign assistance commitments double in Jul-Oct'FY27 (Dhaka Tribune, 1 Dec 2026)",
      "https://www.dhakatribune.com/business/426294/foreign-assistance-commitments-double-in"
    ],
    [
      "Bangladesh's foreign loan disbursements fall by half in four months (bdnews24.com, 1 Dec 2026)",
      "https://bdnews24.com/economy/nk775hs8gh"
    ],
    [
      "World Bank signs $450 million agreement with Bangladesh to strengthen financial sector (The Daily Star, 31 Oct 2026)",
      "https://www.thedailystar.net/business/news/world-bank-signs-450-million-agreement-bangladesh-strengthen-financial-sector-4312086"
    ],
    [
      "Advertisements: services (Bangladesh Public Procurement Authority, read 20 Dec 2026)",
      "https://www.bppa.gov.bd/advertisement-notices/advertisement-services.html"
    ]
  ]
},
{
  "id": "a7",
  "date": "2026-12-13",
  "title": "Abu Dhabi's water money: big headline numbers, a $130 billion annual gap and a turn to compacts and private capital",
  "standfirst": "The UN Water Conference in Abu Dhabi ended on 10 December with a $43.2 billion financing figure from the host, 18 new World Bank country water compacts and a string of investor and foundation announcements. Behind the headlines, the annual water spending gap is still put at around $130 billion, aid budgets are shrinking and the emphasis has moved to country compacts, regulation and private capital. For NGOs, firms and consultants, the work is likely to follow the compacts and the investor pipelines rather than new grant windows.",
  "keynums": [
    [
      "$43.2bn",
      "Water financing the UAE says it secured at the conference; no breakdown by institution or timeframe has been published [2][3]"
    ],
    [
      "~$130bn",
      "Estimated annual gap in global water spending [3][4]"
    ],
    [
      "37",
      "Countries with World Bank Water Forward compacts after 18 joined in Abu Dhabi [5][9]"
    ],
    [
      "$24.6bn",
      "Water investments approved by multilateral development banks in 2025, up 26% on 2024 [5]"
    ]
  ],
  "body": [
    [
      "The short version",
      "Co-hosted by the UAE and Senegal, the conference ran from 8 to 10 December after almost three years of preparation [3]. The UAE announced $43.2 billion in water financing on the first day [2][4]. The World Bank added 18 countries to its Water Forward compact programme, bringing the total to 37 [5][9], and launched a $670 million IDA irrigation programme for Eastern and Southern Africa [6]. The money announced is large but loosely defined, and the estimated annual gap of about $130 billion [3][4] remains far larger than identified flows. Reuters summed up the mood as attention turning to delivery [1]."
    ],
    [
      "What happened",
      "The $43.2 billion UAE figure was presented by the conference leadership; The National reports it came from UAE institutions, but no list of institutions, instruments or years has been published [2][3]. The World Bank's 18 new compact countries are Armenia, Benin, Burundi, Egypt, Gabon, The Gambia, Guinea, Kazakhstan, Lao PDR, Lesotho, Liberia, Malawi, Morocco, Mozambique, Nigeria, Tanzania, Tunisia and Uganda [5]. The Bank says multilateral development banks approved $24.6 billion of water investments in 2025, 26% more than in 2024, expected to benefit about 190 million people [5]. IFC announced a $125 million capital raise for Metito Utilities and a $100 million platform for Indian municipal water, and presented 25 water PPP projects to investors [5]. A Water.org-led coalition, Blue Access, aims to mobilise $10 billion over five years to reach 100 million people [5][8], and the Children's Investment Fund Foundation committed $152 million for water and sanitation in four African countries [1].\n\nAfrica RISE starts with $670 million from IDA and aims to benefit at least 40 million people; Ethiopia and Zambia are implementing, with Kenya, Burundi and Malawi expected to join over the next year [6]. Senegal, Mauritania, The Gambia and Guinea-Bissau signed West Africa's first joint groundwater agreement, covering a reserve that supplies more than 20 million people [1][5]. Country pledges included Tanzania's aim to mobilise $4.6 billion by 2031 and Liberia's commitment to put 3% of its budget into water [4]. The next conference will be held in Dushanbe in 2028 [1][2]."
    ],
    [
      "Why the numbers need care",
      "Headline totals mix different things: loans, guarantees, equity, private targets and existing programmes. First Abu Dhabi Bank, for example, announced a target of about AED 100 billion for water and marine activities over 2026–2035 [8], and no source says whether that sits inside the UAE's $43.2 billion. Chatham House noted before the conference that the 830 voluntary commitments from the 2023 UN water conference had no review mechanism, and that aid for water cooperation has fallen by more than two-thirds in a decade [7]. Down To Earth points to weak budget execution in countries such as Zambia, which had released 38.7% of its WASH budget by mid-2026 [8]. The wider aid picture is also tighter: the OECD projects net ODA to fall a further 6.9% in 2026 after a 23.3% drop in 2025 [10]."
    ],
    [
      "What it means for NGOs, firms and consultants",
      "Most new work is likely to come through country compacts, development-bank lending and private deals rather than new grant windows. The 18 compact countries are the most likely places for new World Bank water operations to be prepared over the next one to two years; this is DevFund's reading, not an announced pipeline [5]. A World Bank official told Reuters that unpredictable regulation is investors' main complaint [1], which points to demand for tariff, regulation, utility-reform and PPP transaction advice. Africa RISE will need irrigation design, water-user association and extension work in Ethiopia and Zambia first, and later in Kenya, Burundi and Malawi, alongside a regional project led by AUDA-NEPAD [6]. WASH NGOs face a funding mix that leans more on blended finance and foundations [8][10]. Transboundary groundwater governance, a small but growing niche, gains attention from the West African and Central Asian aquifer agreements [1][5]."
    ],
    [
      "DevFund's assessment",
      "DevFund's view: Abu Dhabi produced more structure than new money. The compacts give the World Bank and partners a country-by-country framework, and the IFC and coalition announcements show a clear push towards private and blended capital. But the largest figure, the UAE's $43.2 billion, cannot yet be traced to specific projects, and the conference repeated 2023's weakness of having no binding review [2][7]. For implementers, the practical signal is the list of compact countries and the Africa RISE roll-out, not the headline total. Organisations working in water should track project preparation in those countries and position for regulation, utility performance and community-level delivery roles, while treating the announced totals with caution until they appear as approved projects."
    ]
  ],
  "watch": [
    "Whether the UAE publishes a breakdown of the $43.2 billion by institution, instrument and year",
    "World Bank board approvals for water projects in the 18 new compact countries",
    "Country amounts and procurement plans for Africa RISE in Ethiopia, Zambia, Kenya, Burundi and Malawi",
    "Which of the 25 IFC water PPP projects reach financial close",
    "Whether a review mechanism for commitments is agreed before the Dushanbe conference in 2028",
    "OECD preliminary 2026 ODA data, due around April 2027"
  ],
  "sources": [
    [
      "UN water conference draws billions in financing plans, but focus turns to delivery (Reuters via The Star, 11 Dec 2026)",
      "https://www.thestar.com.my/news/world/2026/12/11/un-water-conference-draws-billions-in-financing-plans-but-focus-turns-to-delivery"
    ],
    [
      "UAE says $43.2 billion in financing secured as UN Water Conference opens (Khaleej Times, 8 Dec 2026)",
      "https://www.khaleejtimes.com/environment/432-billion-financing-secured-un-water-conference"
    ],
    [
      "UAE says UN water event a success but work to tackle crisis must go on (The National, 10 Dec 2026)",
      "https://www.thenationalnews.com/news/uae/2026/12/10/uae-says-un-water-event-a-success-but-work-to-tackle-crisis-must-go-on/"
    ],
    [
      "UAE sets ambitions for UN water week with $43 billion pledge (The National, 8 Dec 2026)",
      "https://www.thenationalnews.com/news/uae/2026/12/08/uae-sets-ambitions-for-un-water-week-with-43-billion-pledge/"
    ],
    [
      "World Bank Group and Partners Mobilize New Investments to Expand Water Security and Support Jobs (World Bank, 9 Dec 2026)",
      "https://www.worldbank.org/en/news/press-release/2026/12/09/world-bank-group-and-partners-mobilize-investments-expand-water-security-and-jobs"
    ],
    [
      "Africa RISE: World Bank Group Expands Irrigation in Eastern and Southern Africa (World Bank, 8 Dec 2026)",
      "https://www.worldbank.org/en/news/press-release/2026/12/08/africa-rise-world-bank-group-expands-irrigation-in-eastern-and-southern-africa"
    ],
    [
      "UN Water Conference: Three key priorities to deliver results, not just promises (Chatham House, 7 Dec 2026)",
      "https://www.chathamhouse.org/2026/12/un-water-conference-three-key-priorities-deliver-results-not-just-promises"
    ],
    [
      "UN Water Conference opens amid calls to turn funding pledges into action (Down To Earth, 8 Dec 2026)",
      "https://www.downtoearth.org.in/amp/story/water/un-water-conference-opens-amid-calls-to-turn-funding-pledges-into-action"
    ],
    [
      "Eighteen countries announce national water compacts under the World Bank's water security coalition, bringing the total to 37 (Smart Water Magazine, 10 Dec 2026)",
      "https://smartwatermagazine.com/news/smart-water-magazine/eighteen-countries-announce-national-water-compacts-under-the-world-banks-water-security-coalition-bringing-the-total-to-37"
    ],
    [
      "ODA projections for 2026 and the near term (OECD, June 2026)",
      "https://www.oecd.org/en/publications/oda-projections-for-2026-and-the-near-term_d7c74fa2-en/full-report.html"
    ]
  ]
},
{
  "id": "a6",
  "date": "2026-12-06",
  "title": "More signed, less spent: Bangladesh is paying out more to lenders than it receives in aid",
  "standfirst": "New ERD data for July–October show development partners have more than doubled their commitments to Bangladesh, but actual disbursements have nearly halved and debt service is almost twice what came in. ADB's approvals this week add to the pipeline, but the gap between money promised and money spent is widening while the new IMF programme remains unsigned. For NGOs, firms and consultants, the money exists on paper; when it arrives depends on how fast projects are implemented and how budget support is timed.",
  "keynums": [
    [
      "$2.67bn",
      "Foreign aid committed to Bangladesh in July–October FY2026-27, up from $1.21bn a year earlier [1][3]"
    ],
    [
      "$894m",
      "Aid actually disbursed in the same four months, down from $1.70bn [1][3]"
    ],
    [
      "$1.66bn",
      "Debt service paid in July–October: $1.08bn principal and $580m interest [1][2]"
    ],
    [
      "$39.26bn",
      "Committed but undisbursed foreign loans at the end of FY2025-26 [5]"
    ]
  ],
  "body": [
    [
      "The short version",
      "Bangladesh signed far more new foreign financing in the first four months of FY2026-27 than a year earlier, with $2.67 billion committed against $1.21 billion [1][3]. Disbursements nearly halved to $894 million [1][3], while debt service rose to $1.66 billion [1][2]. Net of repayments, roughly $770 million more went out in debt service than arrived as aid [1]. ADB approved another $345 million this week for railways and agribusiness [9][10], which adds to the pipeline but will be disbursed over several years. The government still needs budget support and a new IMF programme to bring in money quickly [2][7][8]."
    ],
    [
      "What happened",
      "Provisional ERD data released on 1 December show loan commitments of $2.51 billion and grant commitments of $164 million in July–October [1]. Disbursements were $772 million in loans and $122 million in grants, and almost all of it was project aid. Food aid fell to $10 million from $40 million [1]. IDA committed $750 million, China $336 million and ADB $275 million, while AIIB, India and Russia made no new commitments [1]. China's figure matches the $335.78 million Exim Bank loan for Mongla port signed on 10 October [11]. On disbursements, ADB ($217 million) and IDA ($204 million) led, followed by Russia ($124 million) and India ($116 million) [1][13].\n\nThe four-month figures follow a weak first quarter. In July–September, disbursements fell 42.34% to $662 million, and six major partners, including the World Bank and ADB, made no fresh commitments [4]. With July–September commitments reported at $1.27 billion [3], October alone accounted for more than half of the four-month total [1][3]. Repayments are rising because grace periods on large loans signed around 2015–16 are ending [5]. In FY2025-26, debt service grew 10% to $4.49 billion, and the net inflow of foreign funds fell to about $3.58 billion [5]. The FY2026-27 budget assumes foreign assistance of $13.27 billion, including $3.59 billion in budget support [6]. By the end of October, less than 7% of that had been disbursed [1][6].\n\nNew approvals continued. On 3 December ADB approved a $100 million concessional loan for high-value crops, including a $60 million credit line for agricultural SMEs [10]. On 4 December it approved $245.19 million for 200 passenger carriages and maintenance equipment for Bangladesh Railway, to be implemented to June 2031 [9]. Germany concluded bilateral negotiations in November with new commitments of up to €246 million, and both sides called for administrative hurdles to project implementation to be removed [12]."
    ],
    [
      "What it means for NGOs, firms and consultants",
      "Signing a financing agreement does not mean money has reached a project. With $39.26 billion committed but undisbursed at the end of FY2025-26 [5], the main constraint is implementation, not the supply of finance. For contractors and consultants this cuts both ways. The new commitments, including ADB's railway and agribusiness loans [9][10] and Germany's planned renewable-energy, urban, vocational-training and Cox's Bazar programmes [12], will eventually produce tenders. Meanwhile, existing projects are disbursing slowly, which usually means delayed payments, extended contracts and staggered recruitment. Agencies that want to speed up disbursement may also create demand for project-management, procurement-support and fiduciary consultants. NGOs that depend on grant-funded humanitarian or food programmes should note that food aid has almost disappeared in the period [1] and that grants make up only a small share of new commitments [1]."
    ],
    [
      "DevFund's assessment",
      "This is DevFund's view, not a finding of the sources. The two figures to watch are not commitments but net transfers and budget support. When debt service is nearly twice disbursements [1], Bangladesh is paying more to its lenders than it receives in aid, and project lending that disburses over five or six years [9] will not change that quickly. Only fast-disbursing budget support can, which is why the timing of the new IMF programme matters. Officials have spoken of a deal of about $4.5 billion in December or January [7][8], and other lenders' budget support usually waits for it. We expect a large disbursement spike in the second half of the fiscal year if the IMF deal lands, as happened in June 2026 when about $3.5 billion arrived, mostly budget support [5]. If it slips, the shortfall against the $13.27 billion budget assumption [6] will grow. For implementers, the practical advice is to follow the projects that have been signed, not just announced, and to plan for slow cash flow until spring."
    ]
  ],
  "watch": [
    "Whether Bangladesh and the IMF reach a staff-level agreement on the new programme in December or January, and what banking and revenue conditions it contains",
    "ERD's July–November data, especially whether net transfers turn positive",
    "Budget-support approvals from the World Bank, ADB, AIIB and Japan that typically follow an IMF deal",
    "Signing dates and procurement plans for ADB's railway (Phase 2) and high-value crops loans",
    "Revisions to the FY2026-27 ADP and its foreign-aid allocation during the mid-year budget review"
  ],
  "sources": [
    [
      "UNB: Foreign assistance pledged more than doubles year-on-year but disbursement slips (1 Dec 2026)",
      "https://unb.com.bd/category/Bangladesh/foreign-assistance-pledged-more-than-doubles-year-on-year-but-disbursement-slips/201708"
    ],
    [
      "The Financial Express: Foreign loan disbursements fall by half in four months (1 Dec 2026)",
      "https://thefinancialexpress.com.bd/bangladesh/foreign-loan-disbursements-fall-by-half-in-four-months"
    ],
    [
      "The Daily Star: Foreign aid commitments double, disbursements fall 47% (2 Dec 2026)",
      "https://www.thedailystar.net/business/economy/news/foreign-aid-commitments-double-disbursements-fall-47-4337971"
    ],
    [
      "bdnews24: Foreign loans drop 42.34% as six development partners make no fresh commitments (26 Oct 2026)",
      "https://bdnews24.com/economy/bkt0jjy52i"
    ],
    [
      "The Daily Star: Foreign aid falls, debt repayments cut net inflows (3 Aug 2026)",
      "https://www.thedailystar.net/business/news/foreign-aid-falls-debt-repayments-cut-net-inflows-4238651"
    ],
    [
      "The Daily Star: Budget deficit financing: Govt to borrow more abroad, less at home (10 Jun 2026)",
      "https://www.thedailystar.net/business/bangladesh-budget-2026-27/news/budget-deficit-financing-govt-borrow-more-abroad-less-home-4195721"
    ],
    [
      "The Daily Star: For new loan, IMF may seek deadline for fixing weak banks (11 Oct 2026)",
      "https://www.thedailystar.net/business/economy/news/new-loan-imf-may-seek-deadline-fixing-weak-banks-4295336"
    ],
    [
      "Prothom Alo English: IMF's new $4.5b loan, deal may be signed in December (9 Oct 2026)",
      "https://en.prothomalo.com/business/local/m91fod7o23"
    ],
    [
      "ADB: ADB approves $245 million loan to improve passenger rail services in Bangladesh (4 Dec 2026)",
      "https://www.adb.org/news/adb-approves-245-million-loan-improve-passenger-rail-services-bangladesh"
    ],
    [
      "ADB: ADB approves $100 million to transform high-value crops and agribusiness in Bangladesh (3 Dec 2026)",
      "https://www.adb.org/news/adb-approves-100-million-transform-high-value-crops-agribusiness-bangladesh"
    ],
    [
      "The Business Standard: Bangladesh signs $336m China loan for Mongla Port expansion (12 Oct 2026)",
      "https://www.tbsnews.net/foreign-policy/bangladesh-signs-33578m-china-loan-mongla-port-1570336"
    ],
    [
      "The Daily Star: Germany pledges €246m in fresh funds (20 Nov 2026)",
      "https://www.thedailystar.net/business/global-economy/news/germany-pledges-eur246m-fresh-funds-4328496"
    ],
    [
      "Dhaka Tribune: Foreign assistance commitments double in Jul-Oct FY27 (1 Dec 2026)",
      "https://www.dhakatribune.com/business/426294/foreign-assistance-commitments-double-in"
    ]
  ]
},
{
  "id": "a5",
  "date": "2026-11-22",
  "title": "Triple, but from what? COP31's adaptation finance promise loses its number as the grant funds come up short",
  "standfirst": "COP31 in Antalya ran past its scheduled close with a draft that still asks countries to at least triple adaptation finance by 2035 but no longer says how much that is. The money actually pledged to the grant-based climate funds during the fortnight was modest. For NGOs, local implementers and consultants who rely on adaptation grants, the signal is that grant money will stay scarce and hard to predict into 2027.",
  "keynums": [
    [
      "$120bn",
      "Annual adaptation-finance figure in the 16 November COP31 draft, dropped from the 19 November text [2][4]"
    ],
    [
      "$50m",
      "New pledges to the Adaptation Fund at COP31, against a $300 million annual target [6][7]"
    ],
    [
      "$200m",
      "New pledges to the GEF family of funds at COP31; GEF-9 pledges now exceed $4.5 billion [8]"
    ],
    [
      "$152bn",
      "UNCTAD's projection for total ODA in 2026, the lowest since 2014 [13]"
    ]
  ],
  "body": [
    [
      "The short version",
      "The draft COP31 cover decision keeps the call to \"at least triple adaptation finance by 2035\" but drops the figure of at least $120 billion a year that appeared in an earlier draft, and leaves open the baseline against which tripling is measured [2][3][4]. The details are pushed into an \"Antalya-to-Addis Ababa\" roadmap that reports to COP32 in 2027 [3]. Meanwhile, new money pledged to the grant-based funds was small: about $50 million for the Adaptation Fund [6] and about $200 million for the GEF family of funds [8]. As of 22 November, reports said talks had run into overtime and a final text had not yet been confirmed as adopted [1][10][12]."
    ],
    [
      "What happened",
      "The 16 November draft spoke of at least $120 billion a year in adaptation finance; the 19 November revision removed the number [2][4]. The Least Developed Countries Group, which represents 44 countries, had pressed for 2025 as the baseline year, and the revised text instead asks the Standing Committee on Finance to report on baseline options [2]. The draft calls for adaptation finance that is \"adequate, predictable, grant-based and highly concessional\" [3], and puts adaptation needs at about $305 billion a year [3][4]. Earlier in the session, parties adopted a standalone climate finance work programme but dropped a separate agenda item on tripling adaptation finance [5]. UNEP's Adaptation Gap Report 2026 puts international public adaptation finance at $28.2–31.7 billion in 2024 [5].\n\nOn the funds: the Adaptation Fund said it mobilised about $50.2 million, led by Spain (€25 million), Germany (€10 million) and Ireland (€6 million), with Estonia contributing for the first time [6]. That is about one-sixth of its $300 million annual target, against a record pipeline of about $2.4 billion in requests [6][7]. Hürriyet Daily News reported that the US, UK, Canada, France, Italy and Australia made no new Adaptation Fund pledges [7]. The GEF reported about $200 million in new pledges to its family of funds, including Denmark's planned DKK 800 million for GEF-9 and Belgium's €50 million for the Least Developed Countries Fund [8]. The loss and damage fund has received $486 million against $2.8 billion in requests, with the EU pledging €25 million at COP31 [4]. The Green Climate Fund's third replenishment received its first pledge, $400,000 from Solomon Islands [9]."
    ],
    [
      "What it means for NGOs, firms and consultants",
      "Grant windows that fund local adaptation directly — the Adaptation Fund's direct-access and locally led windows, the GEF's Least Developed Countries Fund and the loss and damage fund — will keep competing for limited money. A record pipeline at the Adaptation Fund against a fraction of its target means more proposals chasing each dollar, so national implementing entities and NGO partners should expect longer waits and tougher selection [6][7]. The gap between needs of about $305 billion a year [3] and $28–32 billion of international public adaptation finance [5] is likely to be filled, where it is filled at all, by development-bank loans and policy-based lending rather than grants. That shifts consulting demand towards project preparation, climate-risk assessment and safeguards work inside loan-financed programmes. With total ODA projected to fall to $152 billion in 2026 and 16 of 33 DAC donors announcing cuts [13], few bilateral donors are likely to fill the grant gap in the near term."
    ],
    [
      "DevFund's assessment",
      "This is DevFund's view, not a finding of the sources. Dropping the number from the tripling pledge matters less for headline politics than for planning: without a baseline, no one can track whether a donor is on course, and adaptation budgets become easier to cut quietly. The useful signals for organisations that depend on adaptation grants are not the summit text but the pledge tables: the Adaptation Fund's $50 million [6], the GEF's $200 million [8] and the slow start to GCF-3 [9]. Until those numbers rise, NGOs should diversify towards loan-financed adaptation programmes, where implementation partners and consultants are still needed, and position early for the GCF-3 and GEF-9 programming cycles, while treating the Antalya-to-Addis roadmap as a process to watch rather than a source of money."
    ]
  ],
  "watch": [
    "Whether the final COP31 text, once adopted, restores a dollar figure or baseline for tripling adaptation finance",
    "The terms of reference for the Antalya-to-Addis Ababa roadmap and the Standing Committee on Finance's baseline report before COP32 in 2027",
    "GCF-3 replenishment pledges in 2027 and the final size of GEF-9",
    "Adaptation Fund board decisions on how to ration its $2.4 billion pipeline",
    "Donor 2027 budgets, especially countries that made no new adaptation pledges at COP31"
  ],
  "sources": [
    [
      "Reuters via The Spokesman-Review: COP31 climate talks close to final deal, says summit president (21 Nov 2026)",
      "https://www.spokesman.com/stories/2026/nov/21/cop31-climate-talks-close-to-final-deal-says-summi/"
    ],
    [
      "Eco-Business: COP31 draft retains adaptation finance pledge but leaves vulnerable countries without a clear funding figure (20 Nov 2026)",
      "https://www.eco-business.com/news/cop31-draft-retains-adaptation-finance-pledge-but-leaves-vulnerable-countries-without-a-clear-funding-figure/"
    ],
    [
      "Premium Times: COP31 new draft text calls for tripling adaptation finance by 2035 (19 Nov 2026)",
      "https://www.premiumtimesng.com/business/business-news/926431-cop31-new-draft-text-calls-for-tripling-adaptation-finance-by-2035.html"
    ],
    [
      "Health Policy Watch: COP31 draft deal drops fossil fuel references as final session goes into overtime (Nov 2026)",
      "https://healthpolicy-watch.news/cop31-draft-deal-drops-fossil-fuels-references-as-final-session-goes-into-overtime/"
    ],
    [
      "Down To Earth: COP31 adopts climate finance work programme; proposals for adaptation funding, trade measures dropped",
      "https://www.downtoearth.org.in/climate-change/cop31-adopts-climate-finance-work-programme-proposals-for-adaptation-funding-trade-measures-dropped"
    ],
    [
      "Adaptation Fund: Adaptation Fund mobilizes $50 million (17 Nov 2026)",
      "https://www.adaptation-fund.org/adaptation-fund-mobilizes-50-million/"
    ],
    [
      "Hürriyet Daily News: COP31's adaptation fund receives lackluster support from wealthy nations (19 Nov 2026)",
      "https://www.hurriyetdailynews.com/cop31s-adaptation-fund-receives-lackluster-support-from-wealthy-nations-229596"
    ],
    [
      "GEF: Governments announce additional $200 million for GEF family of funds at COP31 (17 Nov 2026)",
      "https://www.thegef.org/newsroom/press-releases/governments-announce-additional-200-million-gef-family-funds-cop31"
    ],
    [
      "Green Climate Fund: COP31 – GCF showcases climate impact amid calls for ambitious replenishment (12 Nov 2026)",
      "https://www.greenclimate.fund/about/news-and-updates/cop31-green-climate-fund-showcases-climate-impact-amidst-calls-ambitious-replenishment-fund"
    ],
    [
      "Hürriyet Daily News: COP31 talks in Antalya extended (21 Nov 2026)",
      "https://www.hurriyetdailynews.com/cop31-concludes-in-antalya-after-two-weeks-of-climate-talks-229651"
    ],
    [
      "Climate Home News: COP31 ministers and the second draft (19 Nov 2026)",
      "https://climatechangenews.com/2026/11/19/cop31-antalya-turkiye-australia-ministers-agremeent-fossil-fuels-electrification"
    ],
    [
      "Business Recorder / Reuters: Countries race to secure COP31 deal after fossil fuel row (22 Nov 2026)",
      "https://www.brecorder.com/news/40450186/countries-race-to-secure-cop31-deal-after-fossil-fuel-row"
    ],
    [
      "Down To Earth: Official development assistance to fall for third year in 2026, hitting $152 billion – UNCTAD (9 Oct 2026)",
      "https://www.downtoearth.org.in/economy/official-development-assistance-to-fall-for-third-year-in-2026-hitting-152-billion-unctad"
    ]
  ]
},
{
  id: 'a4',
  date: '2026-11-15',
  title: 'Budget support takes centre stage: Bangladesh\'s $1.86 billion ask, Pakistan\'s policy loans and what they mean for NGOs and consultants',
  standfirst: 'Bangladesh has set a lower target for budget support in FY2026-27, Pakistan secured contingent disaster financing and is pressing for a full World Bank reform package, and the week\'s largest approvals elsewhere were also policy-based loans. Money paid into government budgets against reform conditions creates a different kind of work from project lending.',
  keynums: [
    [
      '$1.86bn',
      'Bangladesh\'s FY2026-27 budget-support target, down from $2.71bn received in FY2025-26 [1]'
    ],
    [
      '$500m',
      'ADB contingent disaster financing approved for Pakistan on 11 November [2]'
    ],
    [
      '$1.6bn',
      'AIIB climate policy package for Türkiye, the bank\'s largest climate policy financing [5][6]'
    ],
    [
      '$450m',
      'IDB policy-based loan for Colombia\'s power sector, within an $842m package with AFD and KfW [8]'
    ]
  ],
  body: [
    [
      'The short version',
      'Much of this week\'s largest development-finance news was policy-based lending: money paid into a government\'s budget once agreed reforms are done, rather than money tied to a single project. In South Asia, Bangladesh\'s Finance Division plans to raise $1.86 billion in budget support from development partners in FY2026-27, with $1 billion from AIIB the largest single amount [1]. ADB approved $500 million in contingent disaster financing for Pakistan [2], and Pakistan is seeking the full World Bank fiscal reform package of about $1.7 billion [4]. Outside the region, policy loans for Türkiye [5][6], South Africa [7] and Colombia [8] were the week\'s biggest approvals and signings.'
    ],
    [
      'What happened in South Asia',
      'According to a Finance Division report cited by The Business Standard, Bangladesh\'s FY2026-27 target of $1.86 billion is made up of AIIB ($1 billion), ADB ($380 million), the World Bank ($300 million), the OPEC Fund ($100 million) and AFD ($77 million); it compares with $2.71 billion received in FY2025-26, no FY27 targets are set for JICA or the EU, and talks on a new IMF facility continue [1]. The government is also seeking a $500 million IDA- and MIGA-backed guarantee for fertiliser imports [1]. In Pakistan, ADB\'s $500 million is designed to reach the budget quickly after an eligible disaster and backs reforms in disaster preparedness, risk management and disaster risk financing [2]; ADB puts Pakistan\'s average annual disaster losses at about $2 billion, according to Dawn [3]. The Express Tribune reports that Pakistan wants to draw all of the World Bank\'s roughly $1.7 billion multi-phase package, whose first $700 million phase became effective in May 2026, even though the government breached tariff-policy and fiscal-pact commitments linked to it [4].'
    ],
    [
      'Beyond South Asia',
      'At COP31 in Antalya, Türkiye signed 10 agreements worth $5.1 billion with AIIB, the World Bank Group, ADB and the Islamic Development Bank [5]; AIIB\'s $1.6 billion climate policy package supports Türkiye\'s Climate Law and its emissions trading system [6]. The AfDB Board approved $503.75 million for South Africa\'s Infrastructure Governance Reform Program, which supports opening electricity, freight transport and water to competition and private investment [7]. The IDB approved a $450 million policy-based loan for Colombia\'s power sector, with AFD adding $221 million and KfW $171 million; the loan has a 20-year term with 5.5 years\' grace, according to La República [8]. This comes as grant budgets tighten: Germany\'s 2027 budget keeps its development ministry at €9.579 billion, down from about €10.1 billion in 2026 [9], and an assessment presented at COP31 suggests climate finance could fall $840 billion short of the $1.3 trillion-a-year goal [10].'
    ],
    [
      'What it means for NGOs, firms and consultants',
      'Budget support produces far fewer procurement notices than investment projects, because the money flows through the treasury. The work sits around the reforms: designing and costing them, technical assistance to finance ministries and regulators, and checking that conditions have been met. In Bangladesh, the reforms linked to the planned $1.86 billion are likely to involve revenue, banking and energy policy, so consultants in public financial management, tax and energy regulation should watch the lenders\' programme documents [1]. Contingent disaster financing such as Pakistan\'s raises demand for disaster risk financing, preparedness planning and early-warning advice, and humanitarian NGOs should learn how and when the money is released after a disaster [2][3]. In Türkiye, South Africa and Colombia the reforms point to work on carbon markets, adaptation planning, utility regulation, PPP transactions and rural electrification [6][7][8].'
    ],
    [
      'DevFund\'s assessment',
      'This is DevFund\'s view. Policy-based lending suits governments that need fast, flexible money and lenders that want to show large climate and reform numbers, but it moves little money directly to NGOs or project contractors. Bangladesh\'s smaller budget-support target than last year, and the absence of JICA, EU and IMF figures so far [1], suggest that the FY27 total could still change once the IMF talks conclude. For civil society, the most useful role is to follow the reform conditions themselves, such as energy-price changes, tax measures and social protection targeting, because these affect poor households more directly than most projects. With German and other bilateral grant budgets falling [9], organisations that relied on grant windows should look harder at technical-assistance contracts attached to these loans.'
    ]
  ],
  watch: [
    'Whether Bangladesh and the IMF agree a new facility, and whether that changes the FY27 budget-support target',
    'The policy conditions attached to AIIB\'s planned $1 billion and ADB\'s $380 million for Bangladesh',
    'Pakistan\'s next World Bank tranche decision and how its disaster financing is triggered',
    'COP31\'s final decisions on adaptation and loss-and-damage finance before it closes on 20 November'
  ],
  sources: [
    [
      'The Business Standard: Govt targets $1.86b in budget support from dev partners in FY27 (14 Nov 2026)',
      'https://www.tbsnews.net/bangladesh/govt-targets-186b-budget-support-dev-partners-fy27-1601796'
    ],
    [
      'ADB: ADB approves $500 million loan to strengthen disaster resilience in Pakistan (11 Nov 2026)',
      'https://www.adb.org/news/adb-approves-500-million-loan-strengthen-disaster-resilience-pakistan-0'
    ],
    [
      'Dawn: Asian Development Bank approves $500m loan to help Pakistan strengthen disaster preparedness',
      'https://www.dawn.com/news/2043774/asian-development-bank-approves-500m-loan-to-help-pakistan-strengthen-disaster-preparedness'
    ],
    [
      'The Express Tribune: Govt seeks $1.7b despite breaches (10 Nov 2026)',
      'https://tribune.com.pk/story/2639486/govt-seeks-17b-despite-breaches'
    ],
    [
      'Hürriyet Daily News: Türkiye signs $5.1 billion in deals with four development banks at COP31 (12 Nov 2026)',
      'https://www.hurriyetdailynews.com/turkiye-signs-5-1-billion-in-deals-with-4-development-banks-at-cop31-229303'
    ],
    [
      'Eco-Business: AIIB signs record US$1.6 billion climate policy financing package with COP31 host Türkiye (12 Nov 2026)',
      'https://www.eco-business.com/news/aiib-signs-record-us16-billion-climate-policy-financing-package-with-cop31-host-turkiye/'
    ],
    [
      'allAfrica: African Development Bank approves USD 503.75 million to back South Africa\'s infrastructure reforms (11 Nov 2026)',
      'https://allafrica.com/stories/202611120387.html'
    ],
    [
      'La República: BID aprueba US$450 millones para impulsar reformas e inversiones en el sector eléctrico (14 Nov 2026)',
      'https://www.larepublica.co/economia/bid-aprueba-us-450-millones-para-impulsar-reformas-e-inversiones-en-el-sector-electrico-4525375'
    ],
    [
      'evangelisch.de (epd): Bund hält an Kürzungen im Entwicklungsetat fest (13 Nov 2026)',
      'https://www.evangelisch.de/inhalte/260988/13-11-2026/bund-haelt-kuerzungen-im-entwicklungsetat-fest'
    ],
    [
      'UN News: COP31 – Climate finance falls short as calls grow for polluters to pay (13 Nov 2026)',
      'https://news.un.org/en/story/2026/11/1168802'
    ]
  ]
},
{
  id: 'a3',
  date: '2026-11-08',
  title: 'COP31 opens with climate finance short of the promises: what it means for NGOs and consultants',
  standfirst: 'As climate talks open in Antalya, public climate budgets in rich countries are flat or falling, adaptation and loss-and-damage funds are far below need, and much of the gap is being filled with loans and guarantees while developing-country debt service sits at a record.',
  keynums: [
      ['$300bn', 'a year by 2035: the Baku climate finance goal [1][6]'],
      ['$28–32bn', 'international public adaptation finance in 2024, against about $305bn a year needed by 2035 [3]'],
      ['$516m', 'paid in to the loss-and-damage fund, against $2.8bn in funding requests [4]'],
      ['$436bn', 'more paid by developing countries in debt service than received in new financing, 2022–2025 [7]']
    ],
  body: [
      [
        'The short version',
        'COP31 runs from 9 to 20 November in Antalya, Türkiye, and developed countries are expected to show how they will reach the goal agreed at Baku of mobilising at least $300 billion a year in climate finance by 2035, within a wider $1.3 trillion target from all sources [6][1]. The numbers going into the talks are weak: adaptation finance covers a fraction of need [3], the loss-and-damage fund is small [4], and the EU has said it will make no new commitments at the summit [5]. Development banks are lending more for climate [8], but mostly as loans, at a time when developing countries are paying record sums to service debt [7].'
      ],
      [
        'What happened',
        'UNEP\'s Adaptation Gap Report 2026, released on 4 November, put international public adaptation finance at $28.2–31.7 billion in 2024, against needs of about $305 billion a year by 2035; even the tripling called for at COP30, to $85–120 billion a year, would cover only 20–29% of 2035 needs after inflation [3]. The Center for Global Development notes that the baseline for that tripling is unclear, and that if it means tripling the $40 billion target for 2025 the result is $120 billion a year [1]. An analysis by the Heinrich Böll Foundation says Germany\'s budgetary climate finance fell from €6.1 billion in 2024 to €4.7 billion in 2025, that developed countries provided and mobilised $136.7 billion in 2024 by OECD figures with only about a quarter for adaptation and more than two-thirds of public climate finance as loans, and that the loss-and-damage fund has $516 million paid in against $2.8 billion in requests [4]. The EU climate commissioner was reported as saying the bloc will make no new climate finance pledges at COP31; the EU and its member states provided €32.3 billion in public climate finance in 2025 [5]. The chair of the African Group of Negotiators argued that $300 billion should be treated as a floor, noting that Africa produces about 4% of global emissions but loses 2–5% of GDP a year to climate extremes [2].'
      ],
      [
        'Where the money is coming from instead',
        'Multilateral development banks reported a record $163 billion in climate finance in 2025, of which $103 billion went to low- and middle-income countries, including $35 billion for adaptation [8]. Much of this is lending: the World Bank\'s International Debt Report, released on 5 November, shows developing countries\' external debt at a record $9.4 trillion and IDA-eligible countries paying an average 8.2% on new private loans, the highest since 1989 [7]. Guarantees are a growing tool: this week an AfDB partial credit guarantee of up to $800 million helped Tanzania raise $1.2 billion from nine commercial banks for a railway [9]. Bilateral aid is under pressure too: Canada\'s 5 November budget did not mention foreign aid, and aid groups expect its C$2.7 billion cut to stand [10].'
      ],
      [
        'What it means for NGOs, firms and consultants',
        'Grant money for adaptation and loss and damage will stay scarce and competitive, so NGOs should expect more calls that ask for co-financing, private-sector partners or links to bank-financed projects [3][4]. For consulting firms, the growth is in work around development bank lending and guarantees: project preparation, safeguards, monitoring and climate-finance structuring, including debt-for-nature swaps and similar instruments [8][9]. Debt pressure [7] also keeps demand high for public financial management, climate budget tagging and revenue advice.'
      ],
      [
        'DevFund\'s assessment',
        'This is DevFund\'s view. The headline risk from Antalya is not a collapse of the $300 billion goal but a slow drift in which the target is met largely through loans and mobilised private money, while grant-based adaptation and loss-and-damage funds stay small [1][4][8]. For organisations working with vulnerable communities, the practical response is to build partnerships with the larger lenders\' projects and with national climate finance bodies rather than wait for new grant windows. Bangladeshi and other South Asian organisations should watch closely whether COP31 produces a clearer adaptation baseline, because that will decide how much grant money reaches climate-vulnerable countries in the next few years.'
      ]
    ],
  watch: [
      'Whether COP31 agrees a clear baseline and pathway for tripling adaptation finance',
      'New pledges, or the lack of them, to the loss-and-damage fund and the Adaptation Fund',
      'Development bank announcements in Antalya on climate lending, guarantees and debt-for-nature swaps',
      'Donor budget decisions after Canada\'s, and the preparation of the Green Climate Fund\'s next replenishment'
    ],
  sources: [
      [
        'Center for Global Development: Implementing climate finance goals: where next for the UNFCCC and other multilateral processes (4 Nov 2026)',
        'https://www.cgdev.org/blog/implementing-climate-finance-goals-where-next-unfccc-and-other-multilateral-processes'
      ],
      [
        'Climate Home News: COP31 must deliver finance for Africa or there will be no implementation (4 Nov 2026)',
        'https://www.climatechangenews.com/2026/11/04/cop31-must-deliver-finance-for-africa-or-there-will-be-no-implementation/'
      ],
      [
        'Argus Media: Adaptation too slow as world set to breach 1.5°C: Unep (4 Nov 2026)',
        'https://www.argusmedia.com/pt/news-and-insights/latest-market-news/2899890-adaptation-too-slow-as-world-set-to-breach-1.5degc-unep'
      ],
      [
        'Heinrich Böll Stiftung: COP31: the sorry state of public climate finance will hamper needed ambition (29 Oct 2026)',
        'https://www.boell.de/en/2026/10/29/cop31-antalya-sorry-state-public-climate-finance-will-hamper-needed-ambition'
      ],
      [
        'OilPrice.com: EU rules out new climate finance pledges at COP31 (29 Oct 2026)',
        'https://oilprice.com/Latest-Energy-News/World-News/EU-Rules-Out-New-Climate-Finance-Pledges-at-COP31.amp.html'
      ],
      [
        'NewsMobile: COP31: seven major climate issues set to shape global talks in Türkiye (7 Nov 2026)',
        'https://www.newsmobile.in/climate/cop31-seven-major-climate-issues-set-to-shape-global-talks-in-turkiye/'
      ],
      [
        'World Bank: Developing countries\' external debt surges to record $9.4 trillion (5 Nov 2026)',
        'https://www.worldbank.org/en/news/press-release/2026/11/05/developing-countries-external-debt-surges-to-record-9-4-trillion'
      ],
      [
        'AIIB (on behalf of the MDBs): Multilateral development banks increase climate finance to record USD163 billion in 2025 (13 Jul 2026)',
        'https://www.aiib.org/en/news-events/news/2026/multilateral-development-banks-increase-climate-finance-record-usd163-billion-2025-supporting-climate-resilient-sustainable-growth.html'
      ],
      [
        'The Rio Times: Tanzania signs US$1.2 billion for rail line (6 Nov 2026)',
        'https://www.riotimesonline.com/tanzania-us-1-2-billion-sgr-railway-financing-2026/'
      ],
      [
        'Global News: Aid sector calls out omission of foreign aid in federal budget (7 Nov 2026)',
        'https://globalnews.ca/news/12141139/budget-2026-foreign-aid'
      ]
    ]
},
{
  id: 'a2', date: '2026-11-02',
  title: 'Budget support, social protection and climate: where development money moved in late October 2026',
  standfirst: 'With bilateral aid shrinking, the multilateral banks and climate funds are doing the heavy lifting. October\'s biggest approvals were policy-based loans, social-protection programmes and a record round of climate finance.',
  keynums: [['$3.2bn', 'GCF approvals in 2026, a record [1]'], ['$900m', 'IDB loan for Argentina\'s human capital programme [3]'], ['$990m', 'two AfDB policy-based approvals: Botswana and Morocco [4][5]'], ['23.1%', 'fall in global ODA in 2025 [7]']],
  body: [
    ['The short version', 'In the last two weeks of October 2026, the Green Climate Fund approved $1.97 billion for 21 projects, taking its 2026 total to a record $3.2 billion [1][2]. The IDB approved $900 million for Argentina [3], the AfDB approved $503.75 million for Botswana and $487 million for Morocco [4][5], and the World Bank approved a $150 million results-based programme in Pakistan\'s Sindh province [6]. This comes after official development assistance fell 23.1% in 2025 [7].'],
    ['What the money is for', 'Most of these operations finance reforms and social systems rather than construction. Botswana\'s programme offsets the energy-price shock and supports fiscal and private-sector reforms [4]; Morocco\'s covers tax administration, digital investor services, water and the energy transition [5]; Argentina\'s keeps children in school, trains up to 500,000 adults and modernises social-security records [3]; Sindh\'s pays on results for higher property-tax collection and better municipal services [6]. Climate finance is the exception: GCF approvals include $682 million for private-sector initiatives and first projects in Algeria, Cameroon, Moldova and Yemen [1][2].'],
    ['What it means for NGOs, firms and consultants', 'Policy-based and results-based operations create demand for technical assistance (tax, public financial management, social registries, digital services) rather than large implementation contracts. Social-protection and training programmes like Argentina\'s bring work for training providers and information-system consultants [3]. GCF projects are delivered through accredited entities over several years, so NGOs and consultants should approach the accredited entities and executing partners of newly approved projects [1][2].'],
    ['DevFund\'s assessment', 'DevFund\'s view: for implementers, the most reliable pipeline in 2027 sits with the climate funds and the regional development banks, not bilateral donors. Organisations that can deliver adaptation, social-protection systems or revenue and digital-government reforms, and that partner early with accredited entities or ministries, are best placed. Expect fewer stand-alone grant calls and more subcontracting under large programmes.']
  ],
  watch: ['Procurement notices and executing-partner calls for the 21 GCF B.46 projects', 'Technical-assistance packages linked to the AfDB policy-based programmes in Botswana and Morocco', 'Training-provider and systems procurement under Argentina\'s Human Capital Strengthening Support Program', 'Whether 2026 OECD aid data shows a further fall in bilateral ODA'],
  sources: [
    ['Reuters via Yahoo Finance: Green Climate Fund approves record near $2 billion funding', 'https://finance.yahoo.com/economy/policy/articles/green-climate-fund-approves-record-145521720.html'],
    ['PINA: GCF financing tops $3 billion for consecutive record year', 'https://pina.com.fj/2026/10/30/gcf-financing-tops-usd3-billion-for-consecutive-record-year-as-reforms-continue-to-deliver/'],
    ['Devdiscourse: IDB backs Argentina with $900m', 'https://www.devdiscourse.com/article/business/3999316-idb-backs-argentina-with-900m-to-support-education-and-job-training-access'],
    ['Top Africa News: Botswana secures $503.75m AfDB financing', 'https://www.topafricanews.com/2026/10/26/botswana-secures-503-75m-african-development-bank-financing-to-cushion-energy-shocks-drive-jobs/'],
    ['Fes News Media: AfDB approves $487 million for Morocco', 'https://fesnews.media/322933/2026/10/22/'],
    ['Daily Pakistan: World Bank approves $150m for Karachi property tax revenue', 'https://en.dailypakistan.com.pk/01-Nov-2026/world-bank-approves-150m-to-help-karachi-raise-property-tax-revenue'],
    ['OECD: International aid fell sharply in 2025', 'https://www.oecd.org/en/about/news/press-releases/2026/04/international-aid-fell-sharply-in-2025-says-oecd.html'],
    ['IndexBox: GCF approves FAO-supported projects for Algeria and Mexico', 'https://www.indexbox.io/blog/green-climate-fund-approves-1848-million-in-fao-supported-projects-for-algeria-and-mexico/']
  ]
},
{
  id: 'a1', date: '2026-11-02',
  title: 'More money promised, less money arriving: what Bangladesh\'s aid pipeline means for NGOs and consultants',
  standfirst: 'New commitments to Bangladesh are rising, but disbursements have fallen sharply and debt repayments now exceed inflows two to one. The money that is moving is mostly budget support and emergency finance, not projects.',
  keynums: [['$662m', 'aid disbursed Jul–Sep 2026, down about 42% [1]'], ['$1.35bn', 'debt servicing in the same quarter [1]'], ['$1.27bn', 'new commitments, up nearly 40% [1]'], ['23.1%', 'fall in global ODA in 2025, in real terms [2]']],
  body: [
    ['The short version', 'In the first quarter of FY2026-27, Bangladesh received $662 million in foreign aid and paid $1.35 billion in debt service [1]. Commitments rose to $1.27 billion, but most of that came from a single $1 billion Islamic Development Bank agreement for Eastern Refinery [3]. Globally, aid from OECD donors fell 23.1% in 2025 [2].'],
    ['Where the new money is going', 'The large 2026 approvals are dominated by policy-based and emergency finance: $250 million from AIIB alongside $750 million expected from ADB for economic management [4], $250 million from ADB for social protection reform [5], about $1.1 billion from the World Bank for fertiliser imports and emergency response [6], and $350 million in World Bank guarantees for LNG imports [7]. These operations pay for reforms and imports, not for long project-implementation contracts.'],
    ['Where project work will come from', 'Investment projects are fewer but more relevant to implementers: the World Bank\'s $450 million Financial Sector Support Project II with Bangladesh Bank [8]; ADB\'s $100 million housing finance project through PKSF and $175 million for power in the Chattogram Hill Tracts, which includes solar water, livelihoods and incubation components [9][10]; and AIIB\'s proposed $164.57 million railway locomotive project [11].'],
    ['DevFund\'s assessment', 'DevFund\'s view: for NGOs, the best near-term openings are partner roles in the PKSF housing finance and CHT community components, and social-protection delivery work linked to the ADB reform programme. For consulting firms and individual experts, technical assistance attached to the Bangladesh Bank, social protection and economic-governance reforms is the main source of demand. Slow disbursement suggests procurement will come later in the fiscal year rather than now.']
  ],
  watch: ['Procurement notices from Bangladesh Bank, PKSF and BPDB under the newly signed projects', 'Whether disbursements recover in October–December as signed loans become effective', 'Technical assistance packages attached to the ADB and AIIB policy-based loans'],
  sources: [
    ['The Business Standard: Foreign debt repayments more than double aid inflows in Q1 FY27', 'https://www.tbsnews.net/economy/bangladeshs-foreign-debt-repayments-more-double-aid-inflows-q1-fy27-1582971'],
    ['OECD: International aid fell sharply in 2025', 'https://www.oecd.org/en/about/news/press-releases/2026/04/international-aid-fell-sharply-in-2025-says-oecd.html'],
    ['The Daily Star: Foreign loan disbursements fall 42% in Jul–Sept', 'https://www.thedailystar.net/business/economy/news/foreign-loan-disbursements-fall-42-jul-sept-4308141'],
    ['AIIB: Strengthening Economic Management and Governance Program, Subprogram 2', 'https://www.aiib.org/en/projects/details/2026/approved/bangladesh-strengthening-economic-management-and-governance-program-subprogram-2.html'],
    ['ADB: $250 million for social protection reforms', 'https://www.adb.org/news/adb-approves-250-million-loan-implement-social-protection-reforms-bangladesh'],
    ['The Daily Star: World Bank approves $1.1 billion emergency finance', 'https://www.thedailystar.net/business/news/world-bank-approves-11-billion-emergency-finance-bangladesh-4209336'],
    ['The Business Standard: World Bank approves $350m additional financing for LNG imports', 'https://www.tbsnews.net/bangladesh/energy/world-bank-approves-350m-additional-financing-support-bangladesh-lng-imports'],
    ['The Daily Star: World Bank gives $450 million to strengthen financial sector', 'https://www.thedailystar.net/business/news/world-bank-gives-450-million-strengthen-financial-sector-4312086'],
    ['The Business Standard: Bangladesh signs $275m ADB loan deals', 'https://www.tbsnews.net/economy/bangladesh-signs-275m-adb-loan-deals-housing-power-projects-1565786'],
    ['ADB: $175 million for Chattogram Hill Tracts power networks', 'https://www.adb.org/news/adb-approves-175-million-loan-modernize-power-networks-boost-jobs-services-bangladesh-chattogram-hill-tracts'],
    ['The Financial Express: AIIB to extend $164.57m loan', 'https://thefinancialexpress.com.bd/economy/bangladesh/aiib-to-extend-16457m-loan']
  ]
}
]
};
