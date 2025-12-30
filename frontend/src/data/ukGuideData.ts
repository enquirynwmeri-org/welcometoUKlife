// Comprehensive UK Guide Data - Extended

export interface GuideSection {
  id: string;
  title: string;
  icon: string;
  color: string;
  description: string;
}

export interface GuideItem {
  id: string;
  category: string;
  title: string;
  icon: string;
  summary: string;
  content: string[];
  tips: string[];
  links: { title: string; url: string }[];
}

export interface EnrollmentTask {
  id: string;
  category: string;
  title: string;
  description: string;
  steps: {
    id: string;
    title: string;
    description: string;
    link?: string;
    documentRequired?: string;
  }[];
  estimatedTime: string;
  cost?: string;
  icon: string;
}

export const guideCategories: GuideSection[] = [
  { id: 'visa', title: 'Visa & Immigration', icon: 'card-account-details', color: '#4F46E5', description: 'Share codes, visa types, and immigration info' },
  { id: 'housing', title: 'Housing', icon: 'home-city', color: '#059669', description: 'Find accommodation, utilities, council tax' },
  { id: 'healthcare', title: 'Healthcare', icon: 'hospital-box', color: '#DC2626', description: 'NHS, GP registration, prescriptions' },
  { id: 'banking', title: 'Banking', icon: 'bank', color: '#7C3AED', description: 'Bank accounts, money transfers' },
  { id: 'work', title: 'Work & Employment', icon: 'briefcase', color: '#EA580C', description: 'NI number, DBS checks, tax system' },
  { id: 'education', title: 'Education', icon: 'school', color: '#0D9488', description: 'Schools, universities, adult learning' },
  { id: 'family', title: 'Family & Children', icon: 'account-child', color: '#DB2777', description: 'Childcare, schools, family support' },
  { id: 'transport', title: 'Transport & Driving', icon: 'train-car', color: '#0891B2', description: 'Driving licence, transport options' },
  { id: 'daily', title: 'Daily Life', icon: 'cart', color: '#84CC16', description: 'Shopping, communication, culture' },
  { id: 'community', title: 'Community', icon: 'account-group', color: '#F97316', description: 'Integration, libraries, support' },
  { id: 'legal', title: 'Legal System', icon: 'scale-balance', color: '#BE185D', description: 'Police, solicitors, your rights' },
  { id: 'useful', title: 'Useful Info', icon: 'information', color: '#4338CA', description: 'Embassy, settlement, business' },
];

export const guideItems: GuideItem[] = [
  // VISA SECTION
  {
    id: 'visa-share-code',
    category: 'visa',
    title: 'Share Code (Prove Your Status)',
    icon: 'qrcode',
    summary: 'How to get and use your immigration share code',
    content: [
      'A share code is a unique code that allows you to prove your immigration status to employers, landlords, and public services in the UK.',
      'You can get a share code if you have: a biometric residence permit (BRP), a biometric residence card (BRC), status under the EU Settlement Scheme, or eVisa status.',
      'The share code is valid for 90 days and can be regenerated as many times as needed.',
      'To generate your share code, you need your date of birth and either your passport details or BRP/BRC number.',
    ],
    tips: [
      'Always generate a fresh share code before sharing with employers',
      'Keep your immigration documents updated',
      'Your share code is different from your visa or BRP number',
      'Employers must check your right to work - share code makes this easy',
    ],
    links: [
      { title: 'Get Share Code (GOV.UK)', url: 'https://www.gov.uk/prove-right-to-rent' },
      { title: 'View Immigration Status', url: 'https://www.gov.uk/view-prove-immigration-status' },
    ],
  },
  {
    id: 'visa-types',
    category: 'visa',
    title: 'Visa Types Overview',
    icon: 'passport',
    summary: 'Common visa types for living and working in the UK',
    content: [
      'Skilled Worker Visa: For people with a job offer from a UK employer with a sponsor licence. Valid for up to 5 years, can lead to settlement.',
      'Student Visa: For studying at a UK educational institution. Can work limited hours during term time.',
      'Graduate Visa: For international students who completed a UK degree. Allows 2-3 years to work or look for work.',
      'Family Visa: For joining family members who are British citizens or settled in the UK.',
      'Global Talent Visa: For leaders or potential leaders in academia, research, arts, culture, or digital technology.',
    ],
    tips: [
      'Check visa conditions for any work restrictions',
      'Keep track of your visa expiry date',
      'Apply for visa extensions at least 8 weeks before expiry',
      'Maintain good immigration history for future applications',
    ],
    links: [
      { title: 'Check UK Visa Options', url: 'https://www.gov.uk/check-uk-visa' },
      { title: 'Immigration Rules', url: 'https://www.gov.uk/guidance/immigration-rules' },
    ],
  },

  // HOUSING SECTION
  {
    id: 'housing-overview',
    category: 'housing',
    title: 'Housing Overview',
    icon: 'home',
    summary: 'Understanding UK housing market and options',
    content: [
      'The UK housing market offers various options: renting, buying, and shared accommodation.',
      'Common property types: Flat/Apartment, Terraced House, Semi-detached House, Detached House, Studio, HMO (House in Multiple Occupation).',
      'Rental costs vary significantly by location - London is most expensive, followed by South East.',
      'Most rentals require: deposit (usually 5 weeks rent), first month rent in advance, references, and proof of right to rent.',
      'Tenancy agreements are typically 6-12 months initially, then can become periodic (rolling monthly).',
    ],
    tips: [
      'Always get a written tenancy agreement',
      'Check the EPC (Energy Performance Certificate) rating',
      'Take photos of property condition when moving in',
      'Ensure deposit is protected in a government scheme',
    ],
    links: [
      { title: 'Rightmove', url: 'https://www.rightmove.co.uk' },
      { title: 'Zoopla', url: 'https://www.zoopla.co.uk' },
      { title: 'SpareRoom', url: 'https://www.spareroom.co.uk' },
      { title: 'OpenRent', url: 'https://www.openrent.com' },
    ],
  },
  {
    id: 'housing-utilities',
    category: 'housing',
    title: 'Utility Bills',
    icon: 'flash',
    summary: 'Setting up gas, electricity, water, and internet',
    content: [
      'Main utilities in the UK: Gas, Electricity, Water, Broadband/Internet, TV Licence.',
      'Gas & Electricity: You can choose your supplier. Use comparison sites to find best deals. Average monthly cost: £100-200 depending on usage.',
      'Water: Usually cannot choose supplier - it is based on your area. Average monthly cost: £30-50.',
      'Broadband: Many providers available. Average cost: £25-50/month for decent speeds.',
      'TV Licence: Required if you watch live TV or BBC iPlayer. Cost: £169.50/year (2024).',
    ],
    tips: [
      'Take meter readings when you move in',
      'Compare energy prices at least once a year',
      'Consider smart meters for accurate billing',
      'Check if utilities are included in rent before signing',
    ],
    links: [
      { title: 'Compare Energy (Uswitch)', url: 'https://www.uswitch.com/gas-electricity/' },
      { title: 'TV Licensing', url: 'https://www.tvlicensing.co.uk' },
      { title: 'Broadband Comparison', url: 'https://www.comparethemarket.com/broadband/' },
    ],
  },
  {
    id: 'housing-council-tax',
    category: 'housing',
    title: 'Council Tax',
    icon: 'office-building',
    summary: 'Understanding and paying council tax',
    content: [
      'Council Tax is a local tax that pays for local services like rubbish collection, police, fire services, and local roads.',
      'The amount depends on: your property band (A-H based on value), your local council, and any discounts you qualify for.',
      'You must register for council tax when you move to a new property.',
      'Discounts available: 25% for single occupants, exemptions for full-time students, reductions for people on low income.',
      'Payment can be spread over 10 or 12 monthly instalments.',
    ],
    tips: [
      'Register for council tax immediately when moving',
      'Apply for discounts if you live alone or are a student',
      'Set up Direct Debit for easier payments',
      'Check if you can appeal your property band',
    ],
    links: [
      { title: 'Find Your Council', url: 'https://www.gov.uk/find-local-council' },
      { title: 'Council Tax Bands', url: 'https://www.gov.uk/council-tax-bands' },
    ],
  },
  {
    id: 'housing-bins',
    category: 'housing',
    title: 'Bin Collection System',
    icon: 'delete',
    summary: 'How waste collection works in the UK',
    content: [
      'Most councils provide different bins for different types of waste. Common bins: General waste (black/grey), Recycling (blue/green), Garden waste (brown/green), Food waste (small caddy).',
      'Collection is usually weekly or fortnightly depending on your council.',
      'Recycling rules vary by council - check what can go in your recycling bin.',
      'Garden waste collection often requires an additional subscription (£30-50/year).',
      'Large items (bulky waste) usually require a special collection booking.',
    ],
    tips: [
      'Check your collection day on the council website',
      'Put bins out the night before collection',
      'Rinse containers before recycling',
      'Use the Recycle Now website to check what can be recycled',
    ],
    links: [
      { title: 'Find Collection Days', url: 'https://www.gov.uk/find-local-council' },
      { title: 'Recycle Now', url: 'https://www.recyclenow.com' },
    ],
  },

  // HEALTHCARE SECTION
  {
    id: 'healthcare-overview',
    category: 'healthcare',
    title: 'NHS Overview',
    icon: 'hospital',
    summary: 'Understanding the UK healthcare system',
    content: [
      'The NHS (National Health Service) provides healthcare that is mostly free at the point of use for UK residents.',
      'Services covered: GP visits, hospital treatment, A&E (emergency), maternity care, mental health services.',
      'Services with charges: Dental care, eye tests, prescriptions (in England - free in Scotland, Wales, NI).',
      'As a visa holder, you may have paid the Immigration Health Surcharge (IHS) which gives you access to NHS services.',
      'Private healthcare is also available for those who want faster access or additional services.',
    ],
    tips: [
      'Register with a GP as soon as you arrive',
      'Call 111 for non-emergency medical advice',
      'Call 999 only for life-threatening emergencies',
      'A&E is for emergencies - use GP or walk-in centres for non-urgent issues',
    ],
    links: [
      { title: 'NHS Website', url: 'https://www.nhs.uk' },
      { title: 'Find NHS Services', url: 'https://www.nhs.uk/service-search' },
    ],
  },
  {
    id: 'healthcare-gp',
    category: 'healthcare',
    title: 'GP Registration & Finder',
    icon: 'stethoscope',
    summary: 'How to find and register with a GP',
    content: [
      'GP (General Practitioner) is your first point of contact for non-emergency health issues.',
      'You can register with any GP surgery that covers your area and is accepting new patients.',
      'To register, you need: proof of address, photo ID (not always required), completed registration form (GMS1).',
      'You do NOT need proof of immigration status or NHS number to register.',
      'Once registered, you can book appointments online, by phone, or in person.',
    ],
    tips: [
      'Check GP surgery reviews before registering',
      'Many surgeries offer online appointment booking',
      'You can change GP surgery if you are not happy',
      'Register everyone in your household separately',
    ],
    links: [
      { title: 'Find a GP', url: 'https://www.nhs.uk/service-search/find-a-gp' },
      { title: 'Register with GP', url: 'https://www.nhs.uk/nhs-services/gps/how-to-register-with-a-gp-surgery/' },
    ],
  },
  {
    id: 'healthcare-prescriptions',
    category: 'healthcare',
    title: 'Medication & Prescriptions',
    icon: 'pill',
    summary: 'How prescriptions work in the UK',
    content: [
      'Prescriptions are issued by GPs, hospital doctors, or some pharmacists for certain conditions.',
      'England: £9.90 per item (2024). Prepayment certificates available for frequent prescriptions.',
      'Scotland, Wales, Northern Ireland: Prescriptions are FREE.',
      'Some people get free prescriptions: under 16, over 60, pregnant women, those on certain benefits.',
      'You can nominate a pharmacy to have prescriptions sent directly there.',
    ],
    tips: [
      'Get a Prescription Prepayment Certificate if you need 4+ items in 3 months',
      'Use the NHS app to order repeat prescriptions',
      'Some medications available in your home country may be restricted in UK',
      'Bring a copy of current prescriptions when moving to UK',
    ],
    links: [
      { title: 'Prescription Costs', url: 'https://www.nhs.uk/nhs-services/prescriptions-and-pharmacies/nhs-prescription-charges/' },
      { title: 'Prepayment Certificate', url: 'https://www.gov.uk/get-a-ppc' },
      { title: 'NHS App', url: 'https://www.nhs.uk/nhs-app/' },
    ],
  },

  // BANKING SECTION
  {
    id: 'banking-overview',
    category: 'banking',
    title: 'Banking Overview',
    icon: 'bank-outline',
    summary: 'Opening a bank account in the UK',
    content: [
      'You will need a UK bank account to receive salary, pay bills, and manage money.',
      'Types of accounts: Current Account (everyday use), Savings Account, Business Account.',
      'Requirements vary but typically: proof of ID, proof of address, visa/immigration status.',
      'Some banks are easier for newcomers than others - digital banks are often easiest.',
      'Building a UK credit history is important for future mortgages, loans, and contracts.',
    ],
    tips: [
      'Open a digital bank account first - easier requirements',
      'Get a proof of address from employer if you do not have bills yet',
      'Use credit builder products to build credit history',
      'Set up Direct Debits for regular payments to build credit',
    ],
    links: [
      { title: 'Compare Bank Accounts', url: 'https://www.moneysupermarket.com/current-accounts/' },
    ],
  },
  {
    id: 'banking-high-street',
    category: 'banking',
    title: 'High Street Banks',
    icon: 'bank',
    summary: 'Traditional banks with physical branches',
    content: [
      'HSBC: Good for international customers, global presence. Has specific accounts for newcomers.',
      'Barclays: Large branch network, good mobile app. Offers basic bank accounts.',
      'Lloyds: Established bank with good customer service. Offers current accounts with no monthly fee.',
      'NatWest: Part of RBS group, decent digital services. Offers accounts for new arrivals.',
      'Santander: Spanish bank with UK presence, competitive rates on savings.',
    ],
    tips: [
      'Book an appointment in advance to open account',
      'HSBC has dedicated newcomer accounts',
      'Bring all documents to avoid multiple visits',
      'Some branches have staff speaking other languages',
    ],
    links: [
      { title: 'HSBC UK', url: 'https://www.hsbc.co.uk/current-accounts/' },
      { title: 'Barclays', url: 'https://www.barclays.co.uk/current-accounts/' },
      { title: 'Lloyds Bank', url: 'https://www.lloydsbank.com/current-accounts.html' },
      { title: 'NatWest', url: 'https://www.natwest.com/current-accounts.html' },
    ],
  },
  {
    id: 'banking-digital',
    category: 'banking',
    title: 'Digital Banks',
    icon: 'cellphone-link',
    summary: 'Online-only banks - easier for newcomers',
    content: [
      'Monzo: Very popular, easy to open with just passport. Good app, free UK transfers.',
      'Starling: Award-winning bank, great app, accepts various visa types.',
      'Wise (formerly TransferWise): Excellent for international transfers, multi-currency account.',
      'Revolut: Good for travel and currency exchange, various subscription tiers.',
      'These banks often have easier ID requirements and can be opened within hours.',
    ],
    tips: [
      'Monzo and Starling are easiest to open as newcomer',
      'Wise is best for sending money internationally',
      'These count as proper UK bank accounts',
      'You can have accounts with multiple banks',
    ],
    links: [
      { title: 'Monzo', url: 'https://monzo.com' },
      { title: 'Starling Bank', url: 'https://www.starlingbank.com' },
      { title: 'Wise', url: 'https://wise.com' },
      { title: 'Revolut', url: 'https://www.revolut.com' },
    ],
  },
  {
    id: 'banking-money-transfer',
    category: 'banking',
    title: 'Sending Money Home',
    icon: 'bank-transfer',
    summary: 'Best ways to send money internationally',
    content: [
      'Wise: Usually best rates and lowest fees. Transparent pricing, fast transfers.',
      'Remitly: Good for specific corridors (India, Philippines, etc.), sometimes offers promotions.',
      'Western Union: Wide network for cash pickup, but higher fees.',
      'Bank transfers: Usually expensive, but some banks offer good rates.',
      'Always compare rates before sending - they can vary significantly.',
    ],
    tips: [
      'Check the mid-market rate before transferring',
      'Avoid sending on weekends for faster processing',
      'Set up recurring transfers if you send regularly',
      'Keep records for tax purposes',
    ],
    links: [
      { title: 'Wise', url: 'https://wise.com' },
      { title: 'Remitly', url: 'https://www.remitly.com' },
      { title: 'Compare Rates', url: 'https://www.monito.com' },
    ],
  },

  // WORK SECTION
  {
    id: 'work-overview',
    category: 'work',
    title: 'Work Overview',
    icon: 'briefcase-outline',
    summary: 'Understanding UK employment',
    content: [
      'Before working in the UK, you need the right to work. This depends on your visa type.',
      'Most employees have rights from day one: minimum wage, paid holidays, protection from discrimination.',
      'Employment types: Full-time, Part-time, Zero-hours contract, Self-employed, Agency worker.',
      'Important documents: Contract of employment, payslips, P45/P60 for tax.',
      'Employers must check your right to work before hiring you.',
    ],
    tips: [
      'Keep copies of all employment documents',
      'Check your payslip for correct tax code',
      'Know your notice period from your contract',
      'Join a trade union for additional support',
    ],
    links: [
      { title: 'Employment Rights', url: 'https://www.gov.uk/employment-status/employee' },
      { title: 'Check if You Can Work', url: 'https://www.gov.uk/check-job-applicant-right-to-work' },
    ],
  },
  {
    id: 'work-ni-number',
    category: 'work',
    title: 'National Insurance Number',
    icon: 'card-account-details-outline',
    summary: 'What is NI and how to apply',
    content: [
      'National Insurance (NI) number is your personal account number for the UK tax system.',
      'You need it to work legally and pay the correct tax. It also tracks your contributions for benefits and state pension.',
      'You CAN start work without an NI number, but you should apply as soon as possible.',
      'To apply: Call the NI number application line, answer questions about your identity and immigration status.',
      'You may need to attend an Evidence of Identity interview.',
    ],
    tips: [
      'Apply as soon as you have permission to work',
      'Give your employer your NI number when you get it',
      'Keep your NI number safe - do not share unnecessarily',
      'Your NI number stays the same for life',
    ],
    links: [
      { title: 'Apply for NI Number', url: 'https://www.gov.uk/apply-national-insurance-number' },
    ],
  },
  {
    id: 'work-dbs',
    category: 'work',
    title: 'DBS Check',
    icon: 'shield-check',
    summary: 'Criminal record checks for employment',
    content: [
      'DBS (Disclosure and Barring Service) checks are criminal record checks required for certain jobs.',
      'Types: Basic (shows unspent convictions), Standard (spent and unspent convictions), Enhanced (includes police information).',
      'Required for: Healthcare, education, childcare, security, financial services, and other regulated roles.',
      'The employer usually arranges and pays for the DBS check.',
      'If you have lived abroad, you may need a police certificate from those countries too.',
    ],
    tips: [
      'DBS checks take 1-8 weeks depending on type',
      'You can get an online DBS certificate that can be shared with multiple employers',
      'Having old convictions does not always prevent employment',
      'Ask employer which level of check is needed',
    ],
    links: [
      { title: 'DBS Checks Explained', url: 'https://www.gov.uk/government/organisations/disclosure-and-barring-service' },
      { title: 'Basic DBS Check', url: 'https://www.gov.uk/request-copy-criminal-record' },
    ],
  },
  {
    id: 'work-tax',
    category: 'work',
    title: 'UK Tax System',
    icon: 'calculator',
    summary: 'Understanding income tax and deductions',
    content: [
      'Income Tax Bands (2024-25): Personal allowance £12,570 (0%), Basic rate £12,571-50,270 (20%), Higher rate £50,271-125,140 (40%), Additional rate over £125,140 (45%).',
      'National Insurance: Employees pay 8% on earnings £12,570-50,270, 2% above that.',
      'PAYE (Pay As You Earn): Tax is deducted automatically from salary by employer.',
      'Tax Year: 6 April to 5 April. You receive a P60 at year end.',
      'Self-employed: Must register for Self Assessment and file tax returns.',
    ],
    tips: [
      'Check your tax code is correct on your payslip',
      'You may be owed a refund if you leave UK mid-year',
      'Keep records if you have additional income',
      'Use HMRC app to check tax and manage affairs',
    ],
    links: [
      { title: 'Check Your Tax', url: 'https://www.gov.uk/check-income-tax' },
      { title: 'Income Tax Rates', url: 'https://www.gov.uk/income-tax-rates' },
      { title: 'HMRC App', url: 'https://www.gov.uk/government/publications/the-official-hmrc-app' },
    ],
  },
  {
    id: 'work-rights',
    category: 'work',
    title: 'Employment Rights',
    icon: 'account-check',
    summary: 'Know your rights as a worker in the UK',
    content: [
      'Minimum Wage (2024): £11.44/hour (23+), £8.60 (18-20), £6.40 (under 18), £6.40 (apprentice).',
      'Holiday: At least 28 days paid holiday (including bank holidays) for full-time workers.',
      'Sick Pay: Statutory Sick Pay (SSP) after 4 days illness - £116.75/week.',
      'Maternity/Paternity: Up to 52 weeks maternity leave, 2 weeks paternity leave.',
      'Protection: Cannot be discriminated against based on race, religion, gender, disability, etc.',
    ],
    tips: [
      'Your contract cannot give you less than statutory rights',
      'Keep records of hours worked',
      'Report concerns to ACAS for free advice',
      'Know your notice period for resignation',
    ],
    links: [
      { title: 'ACAS (Free Advice)', url: 'https://www.acas.org.uk' },
      { title: 'Citizens Advice Work', url: 'https://www.citizensadvice.org.uk/work/' },
      { title: 'Minimum Wage Rates', url: 'https://www.gov.uk/national-minimum-wage-rates' },
    ],
  },

  // TRANSPORT SECTION - EXPANDED
  {
    id: 'transport-overview',
    category: 'transport',
    title: 'Transport Overview',
    icon: 'bus',
    summary: 'Getting around the UK',
    content: [
      'Public Transport: Buses, trains, underground (London), trams in some cities.',
      'London: Oyster card or contactless payment for tube, buses, trains. Daily/weekly caps apply.',
      'National Rail: Connects cities across UK. Book in advance for cheaper tickets.',
      'Coaches: National Express and Megabus offer cheaper long-distance travel.',
      'Driving: You can use foreign license for 12 months, then need UK license.',
    ],
    tips: [
      'Off-peak travel is significantly cheaper',
      'Get a Railcard for 1/3 off train fares',
      'Use Trainline or National Rail app to find cheapest tickets',
      'Consider season tickets for regular commutes',
    ],
    links: [
      { title: 'TfL (London)', url: 'https://tfl.gov.uk' },
      { title: 'National Rail', url: 'https://www.nationalrail.co.uk' },
      { title: 'Trainline', url: 'https://www.thetrainline.com' },
    ],
  },
  {
    id: 'transport-provisional-licence',
    category: 'transport',
    title: 'Provisional Driving Licence',
    icon: 'card',
    summary: 'How to apply for your first UK driving licence',
    content: [
      'A provisional licence allows you to learn to drive in the UK. You must be at least 17 for cars, 16 for mopeds.',
      'Requirements: Be a UK resident, meet minimum eyesight requirements, provide identity documents.',
      'Apply online (fastest) or by post using form D1.',
      'Cost: £34 online, £43 by post. Valid for 10 years.',
      'You will receive a photocard licence and must display L plates when driving.',
      'With provisional: Must be supervised by qualified driver (21+, held licence 3+ years), cannot drive on motorways.',
    ],
    tips: [
      'Apply online - it is faster and cheaper',
      'You need a valid UK passport or share code for immigration status',
      'The photo must meet strict requirements',
      'Apply early as it can take 3 weeks to arrive',
    ],
    links: [
      { title: 'Apply for Provisional Licence', url: 'https://www.gov.uk/apply-first-provisional-driving-licence' },
      { title: 'Photo Requirements', url: 'https://www.gov.uk/photos-for-passports' },
      { title: 'D1 Application Form', url: 'https://www.gov.uk/government/publications/d1-application-for-a-driving-licence' },
    ],
  },
  {
    id: 'transport-theory-test',
    category: 'transport',
    title: 'Theory Test',
    icon: 'school',
    summary: 'Preparing for and taking the driving theory test',
    content: [
      'The theory test has two parts: Multiple choice questions (50 questions, 43 to pass) and Hazard perception (14 video clips, 44 out of 75 to pass).',
      'You must pass both parts in the same sitting.',
      'Cost: £23. Book online through GOV.UK.',
      'Test centers are located throughout the UK.',
      'Theory test pass is valid for 2 years - you must pass practical within this time.',
      'Study the Highway Code thoroughly - many questions come from it.',
    ],
    tips: [
      'Use official DVSA theory test apps to practice',
      'Focus on hazard perception - practice makes perfect',
      'Read the Highway Code cover to cover',
      'Book test early as popular slots fill up fast',
    ],
    links: [
      { title: 'Book Theory Test', url: 'https://www.gov.uk/book-theory-test' },
      { title: 'Highway Code', url: 'https://www.gov.uk/guidance/the-highway-code' },
      { title: 'DVSA Theory App', url: 'https://www.safedrivingforlife.info/shop/official-dvsa-theory-test-kit-app-car-drivers/' },
      { title: 'Practice Tests Free', url: 'https://www.gov.uk/take-practice-theory-test' },
    ],
  },
  {
    id: 'transport-find-instructor',
    category: 'transport',
    title: 'Find a Driving Instructor',
    icon: 'teach',
    summary: 'How to find and choose a driving instructor',
    content: [
      'Approved Driving Instructors (ADIs) must display a green badge. Pink badge means trainee.',
      'Average cost: £30-45 per hour depending on location. London is most expensive.',
      'Block bookings (10+ hours) often give discounts.',
      'Most learners need 40-50 hours of professional lessons plus private practice.',
      'Intensive courses available for faster learning (1-2 weeks).',
      'Check instructor reviews and pass rates before committing.',
    ],
    tips: [
      'Book a single lesson first to check compatibility',
      'Ask about their pass rate and teaching style',
      'Female instructors available if preferred',
      'Compare prices but do not choose solely on cost',
    ],
    links: [
      { title: 'Find an Instructor (DVSA)', url: 'https://www.gov.uk/find-driving-schools-and-lessons' },
      { title: 'RED Driving School', url: 'https://www.reddrivingschool.com' },
      { title: 'AA Driving School', url: 'https://www.theaa.com/driving-school' },
      { title: 'BSM', url: 'https://www.bsm.co.uk' },
    ],
  },
  {
    id: 'transport-practical-test',
    category: 'transport',
    title: 'Practical Driving Test',
    icon: 'car-side',
    summary: 'Taking and passing your driving test',
    content: [
      'The test lasts about 40 minutes and includes: eyesight check, "show me tell me" questions, general driving, independent driving (20 mins), and one reversing manoeuvre.',
      'You can make up to 15 minor faults but any serious or dangerous fault is an instant fail.',
      'Cost: £62 weekday, £75 weekends/evenings.',
      'You must bring your provisional licence and theory test pass certificate.',
      'If you fail, you can rebook after 10 working days.',
      'Pass rate is around 47% nationally.',
    ],
    tips: [
      'Practice the test routes in your area',
      'Get enough sleep the night before',
      'Arrive early and stay calm',
      'If you make a mistake, do not panic - continue driving safely',
    ],
    links: [
      { title: 'Book Practical Test', url: 'https://www.gov.uk/book-driving-test' },
      { title: 'What to Expect', url: 'https://www.gov.uk/driving-test/what-happens-during-test' },
      { title: 'Show Me Tell Me Questions', url: 'https://www.gov.uk/government/publications/car-show-me-tell-me-vehicle-safety-questions' },
    ],
  },
  {
    id: 'transport-full-licence',
    category: 'transport',
    title: 'Getting Your Full Licence',
    icon: 'card-account-details',
    summary: 'After passing - your full driving licence',
    content: [
      'After passing your practical test, you will receive a pass certificate.',
      'Your full licence will be sent automatically within 3 weeks.',
      'Remove L plates immediately - you can now drive unsupervised.',
      'You can drive on motorways after passing.',
      'New Driver Act: If you get 6+ penalty points within 2 years of passing, your licence is revoked.',
      'Consider Pass Plus course for insurance discounts and motorway experience.',
    ],
    tips: [
      'Take it easy at first - new drivers have highest accident rates',
      'Consider a black box insurance policy for lower premiums',
      'Pass Plus can reduce insurance costs',
      'Keep your licence details updated',
    ],
    links: [
      { title: 'Pass Plus', url: 'https://www.gov.uk/pass-plus' },
      { title: 'New Driver Rules', url: 'https://www.gov.uk/new-driver' },
      { title: 'Update Licence Details', url: 'https://www.gov.uk/change-address-driving-licence' },
    ],
  },
  {
    id: 'transport-motorbike-cbt',
    category: 'transport',
    title: 'Motorbike CBT Training',
    icon: 'motorbike',
    summary: 'Compulsory Basic Training for motorcycles',
    content: [
      'CBT (Compulsory Basic Training) is required before riding on public roads.',
      'You can do CBT at 16 for mopeds (50cc), 17 for motorcycles.',
      'The course takes one day (about 6-8 hours) and covers: theory, basic bike controls, on-site riding, on-road riding.',
      'Cost: £100-180 depending on location.',
      'CBT certificate is valid for 2 years.',
      'With CBT you can ride up to 125cc, with L plates, no motorways, no passengers.',
    ],
    tips: [
      'Wear suitable clothing - boots, gloves, warm layers',
      'Book on a dry day if possible for easier learning',
      'Some schools provide bikes and equipment',
      'You do not need to own a bike to do CBT',
    ],
    links: [
      { title: 'About CBT', url: 'https://www.gov.uk/cbt-compulsory-basic-training' },
      { title: 'Find CBT Training', url: 'https://www.gov.uk/find-cbt-motorcycle-training' },
    ],
  },
  {
    id: 'transport-motorbike-full',
    category: 'transport',
    title: 'Full Motorbike Licence',
    icon: 'motorbike',
    summary: 'Path to full motorcycle licence',
    content: [
      'After CBT, to get a full licence you need: Theory test, Module 1 (off-road), Module 2 (on-road).',
      'Categories: A1 (125cc, age 17+), A2 (35kW, age 19+), A (unlimited, age 24+ or 21 if held A2 for 2 years).',
      'Module 1: Off-road manoeuvres including emergency stop, hazard avoidance. Cost: £15.50',
      'Module 2: On-road riding test similar to car test. Cost: £75',
      'Direct Access: If 24+, you can go straight to full A licence.',
      'Progressive Access: A2 at 19, then A at 21 after 2 years on A2.',
    ],
    tips: [
      'Most people take professional training for Mod 1 and 2',
      'Practice slow speed control for Module 1',
      'Book both modules together when ready',
      'You can use a school bike for tests',
    ],
    links: [
      { title: 'Motorcycle Licence Categories', url: 'https://www.gov.uk/motorcycle-licence' },
      { title: 'Book Module 1', url: 'https://www.gov.uk/book-driving-test' },
      { title: 'Book Module 2', url: 'https://www.gov.uk/book-driving-test' },
    ],
  },
  {
    id: 'transport-cycling',
    category: 'transport',
    title: 'Cycling in the UK',
    icon: 'bike',
    summary: 'Laws, safety, and cycling schemes',
    content: [
      'Cycling is popular and encouraged in UK cities. No licence required.',
      'Legal requirements: Front white light, rear red light (at night), red rear reflector, working brakes.',
      'Highway Code applies to cyclists - you can be fined for breaking rules.',
      'Cycle lanes: Use them where available, but not compulsory.',
      'Cycle to Work scheme: Tax-free bike purchase through employer (save up to 42%).',
      'Bike registration schemes like BikeRegister help recover stolen bikes.',
    ],
    tips: [
      'Always wear a helmet (not legally required but recommended)',
      'Use hand signals when turning',
      'Get good quality lights - be visible',
      'Lock your bike securely - bike theft is common',
    ],
    links: [
      { title: 'Cycle to Work', url: 'https://www.cyclescheme.co.uk' },
      { title: 'Highway Code for Cyclists', url: 'https://www.gov.uk/guidance/the-highway-code/rules-for-cyclists-59-to-82' },
      { title: 'BikeRegister', url: 'https://www.bikeregister.com' },
    ],
  },
  {
    id: 'transport-ebike',
    category: 'transport',
    title: 'E-Bikes & E-Scooters',
    icon: 'bicycle-electric',
    summary: 'Electric bikes and scooter laws in the UK',
    content: [
      'E-Bikes (EAPC): Legal if motor cuts out at 15.5mph, max 250W motor, has pedals. No licence needed.',
      'If e-bike exceeds these limits, it is classified as a motorcycle and needs registration, insurance, licence.',
      'E-Scooters: Currently ILLEGAL on public roads and pavements in UK.',
      'Exception: Rental e-scooters in government trial areas only (e.g., some parts of London, Midlands).',
      'Private e-scooters: Can only be used on private land with landowner permission.',
      'Penalties: Using illegal e-scooter can result in £300 fine, 6 points on licence.',
    ],
    tips: [
      'Check e-bike specifications before buying',
      'E-scooter trials may expand - check local schemes',
      'Rental e-scooters require driving licence to use',
      'Laws may change - government is reviewing e-scooter rules',
    ],
    links: [
      { title: 'E-Bike Rules', url: 'https://www.gov.uk/electric-bike-rules' },
      { title: 'E-Scooter Trials', url: 'https://www.gov.uk/guidance/e-scooter-trials-guidance-for-users' },
    ],
  },
  {
    id: 'transport-cost-effective',
    category: 'transport',
    title: 'Cost-Effective Travel',
    icon: 'piggy-bank',
    summary: 'Saving money on transport',
    content: [
      'Railcards: £30/year for 1/3 off train fares. Types: 16-25, 26-30, Senior, Two Together, Family, Disabled.',
      'Oyster/Contactless: Daily and weekly caps mean you never pay more than a set amount.',
      'Advance Tickets: Book train tickets 12 weeks ahead for up to 60% savings.',
      'Coaches: Megabus from £1, National Express often cheaper than trains.',
      'Car Sharing: BlaBlaCar for long journeys, Liftshare for commutes.',
    ],
    tips: [
      'Split tickets can save money on longer journeys',
      'Check for student discounts if applicable',
      'Walk or cycle for short journeys',
      'Season tickets save money for regular commuters',
    ],
    links: [
      { title: 'Railcards', url: 'https://www.railcard.co.uk' },
      { title: 'Megabus', url: 'https://uk.megabus.com' },
      { title: 'Split Tickets', url: 'https://www.splitmyfare.co.uk' },
      { title: 'BlaBlaCar', url: 'https://www.blablacar.co.uk' },
    ],
  },

  // LEGAL SECTION
  {
    id: 'legal-police',
    category: 'legal',
    title: 'Police System',
    icon: 'shield-account',
    summary: 'Understanding UK police and emergency services',
    content: [
      'UK police are generally approachable and here to help. They do not carry guns routinely.',
      'Emergency: Call 999 for immediate danger to life or ongoing crime.',
      'Non-emergency: Call 101 for reporting crimes or concerns that are not emergencies.',
      'Police can stop and search with reasonable suspicion. You can ask why you are being stopped.',
      'You have the right to know the officer\'s name and station.',
    ],
    tips: [
      'Save 101 in your phone for non-emergencies',
      'You can report crimes online for many forces',
      'Ask for an interpreter if you need one',
      'You have the right to a solicitor if arrested',
    ],
    links: [
      { title: 'Find Your Local Police', url: 'https://www.police.uk' },
      { title: 'Report Crime Online', url: 'https://www.police.uk/pu/contact-the-police/report-a-crime-online/' },
      { title: 'Know Your Rights', url: 'https://www.citizensadvice.org.uk/law-and-courts/legal-system/police/' },
    ],
  },
  {
    id: 'legal-solicitors',
    category: 'legal',
    title: 'Solicitors & Legal Help',
    icon: 'gavel',
    summary: 'Getting legal advice and representation',
    content: [
      'Solicitors handle legal matters: conveyancing (house buying), wills, immigration, employment disputes.',
      'Legal Aid: Free legal help available for those on low income or certain case types.',
      'Citizens Advice: Free advice on many legal and non-legal matters.',
      'Small Claims: For disputes under £10,000, you can handle yourself without a solicitor.',
      'Employment Tribunals: For workplace disputes, often no lawyer needed.',
    ],
    tips: [
      'Get multiple quotes for legal services',
      'Check if solicitor is regulated by SRA',
      'Many offer free initial consultations',
      'Citizens Advice is free and confidential',
    ],
    links: [
      { title: 'Find a Solicitor', url: 'https://solicitors.lawsociety.org.uk' },
      { title: 'Legal Aid', url: 'https://www.gov.uk/legal-aid' },
      { title: 'Citizens Advice', url: 'https://www.citizensadvice.org.uk' },
    ],
  },

  // USEFUL SECTION
  {
    id: 'useful-contacts',
    category: 'useful',
    title: 'Day-to-Day Contacts',
    icon: 'phone',
    summary: 'Essential numbers and contacts',
    content: [
      '999 - Emergency (Police, Fire, Ambulance)',
      '101 - Police non-emergency',
      '111 - NHS non-emergency health advice',
      '116 123 - Samaritans (mental health support)',
      '0300 123 1231 - Citizens Advice',
      '0800 111 6000 - ACAS (employment advice)',
    ],
    tips: [
      'Save important numbers in your phone',
      '999 can be reached even without phone credit',
      '111 is available 24/7',
      'Many services have online chat options',
    ],
    links: [
      { title: 'NHS 111 Online', url: 'https://111.nhs.uk' },
      { title: 'Citizens Advice', url: 'https://www.citizensadvice.org.uk' },
    ],
  },
  {
    id: 'useful-embassy',
    category: 'useful',
    title: 'Embassy Information',
    icon: 'flag',
    summary: 'Find your country\'s embassy or consulate',
    content: [
      'Your embassy or consulate can help with: passport renewal, emergency travel documents, notarization, registration of births/deaths abroad.',
      'They cannot: get you out of jail, pay bills, find work, or interfere in local legal matters.',
      'Register with your embassy if they have a registration system for citizens abroad.',
      'Most embassies are located in London.',
    ],
    tips: [
      'Keep embassy contact saved in your phone',
      'Register for travel advisories from your country',
      'Check opening hours before visiting',
      'Some services may require appointments',
    ],
    links: [
      { title: 'Find Embassy in UK', url: 'https://www.gov.uk/government/publications/foreign-embassies-in-the-uk' },
      { title: 'List of Embassies', url: 'https://embassy-finder.com/united-kingdom' },
    ],
  },
  {
    id: 'useful-settlement',
    category: 'useful',
    title: 'Route to Settlement',
    icon: 'home-account',
    summary: 'Path to permanent residence and citizenship',
    content: [
      'ILR (Indefinite Leave to Remain): Usually after 5 years on qualifying visa. Allows permanent stay.',
      'Requirements: Continuous residence, Life in the UK test, English language requirement, no excessive absences.',
      'British Citizenship: Can apply 1 year after ILR. Allows UK passport and voting rights.',
      'The 5-year clock starts from your visa start date, not arrival date.',
      'Some visas do not lead to settlement - check your visa type.',
    ],
    tips: [
      'Keep records of all UK absences',
      'Book Life in the UK test early',
      'Prepare English language evidence',
      'Apply before your current visa expires',
    ],
    links: [
      { title: 'Apply for ILR', url: 'https://www.gov.uk/indefinite-leave-to-remain' },
      { title: 'Life in UK Test', url: 'https://www.gov.uk/life-in-the-uk-test' },
      { title: 'British Citizenship', url: 'https://www.gov.uk/apply-citizenship-indefinite-leave-to-remain' },
    ],
  },
  {
    id: 'useful-business',
    category: 'useful',
    title: 'Starting a Business',
    icon: 'store',
    summary: 'How to open a business in the UK',
    content: [
      'Check your visa allows self-employment or business activity.',
      'Business types: Sole Trader (simplest), Limited Company (separate legal entity), Partnership.',
      'Register with HMRC for tax. Limited companies register with Companies House.',
      'You may need specific licenses depending on your business type.',
      'Business bank accounts are separate from personal accounts.',
    ],
    tips: [
      'Start as sole trader if testing an idea',
      'Keep business and personal finances separate',
      'Consider an accountant for tax compliance',
      'Check if you need professional indemnity insurance',
    ],
    links: [
      { title: 'Set Up Business', url: 'https://www.gov.uk/set-up-business' },
      { title: 'Companies House', url: 'https://www.gov.uk/government/organisations/companies-house' },
      { title: 'Self Assessment', url: 'https://www.gov.uk/register-for-self-assessment' },
    ],
  },
];

// Enrollment Tasks - Step by step with tracking
export const enrollmentTasks: EnrollmentTask[] = [
  {
    id: 'task-provisional-licence',
    category: 'transport',
    title: 'Get Provisional Driving Licence',
    description: 'Complete process to get your UK provisional driving licence',
    icon: 'card',
    estimatedTime: '3-4 weeks',
    cost: '£34 online',
    steps: [
      {
        id: 'prov-1',
        title: 'Check eligibility',
        description: 'You must be 15 years and 9 months old and a UK resident',
        link: 'https://www.gov.uk/apply-first-provisional-driving-licence',
      },
      {
        id: 'prov-2',
        title: 'Gather documents',
        description: 'UK passport or valid visa/share code, National Insurance number (if you have one)',
        documentRequired: 'Passport/Visa',
      },
      {
        id: 'prov-3',
        title: 'Prepare digital photo',
        description: 'Get a digital passport photo ready (use phone or photo booth)',
      },
      {
        id: 'prov-4',
        title: 'Apply online',
        description: 'Complete the application on GOV.UK website',
        link: 'https://www.gov.uk/apply-first-provisional-driving-licence',
      },
      {
        id: 'prov-5',
        title: 'Pay fee',
        description: 'Pay £34 by debit/credit card',
      },
      {
        id: 'prov-6',
        title: 'Receive licence',
        description: 'Wait for provisional licence to arrive (usually within 3 weeks)',
        documentRequired: 'Provisional Licence',
      },
    ],
  },
  {
    id: 'task-theory-test',
    category: 'transport',
    title: 'Pass Theory Test',
    description: 'Study and pass the driving theory test',
    icon: 'school',
    estimatedTime: '2-6 weeks study',
    cost: '£23',
    steps: [
      {
        id: 'theory-1',
        title: 'Download study materials',
        description: 'Get the official DVSA theory test app or book',
        link: 'https://www.safedrivingforlife.info/shop/',
      },
      {
        id: 'theory-2',
        title: 'Study Highway Code',
        description: 'Read the Highway Code thoroughly - many questions come from it',
        link: 'https://www.gov.uk/guidance/the-highway-code',
      },
      {
        id: 'theory-3',
        title: 'Practice multiple choice',
        description: 'Do practice tests until you consistently score 45+ out of 50',
        link: 'https://www.gov.uk/take-practice-theory-test',
      },
      {
        id: 'theory-4',
        title: 'Practice hazard perception',
        description: 'Practice clicking early when you spot developing hazards',
      },
      {
        id: 'theory-5',
        title: 'Book theory test',
        description: 'Book your test at a local test centre',
        link: 'https://www.gov.uk/book-theory-test',
      },
      {
        id: 'theory-6',
        title: 'Pass the test',
        description: 'Attend and pass both parts (43/50 multiple choice, 44/75 hazard)',
        documentRequired: 'Theory Test Certificate',
      },
    ],
  },
  {
    id: 'task-driving-lessons',
    category: 'transport',
    title: 'Take Driving Lessons',
    description: 'Learn to drive with a qualified instructor',
    icon: 'car',
    estimatedTime: '3-6 months',
    cost: '£1,200-2,000',
    steps: [
      {
        id: 'lesson-1',
        title: 'Find an instructor',
        description: 'Search for ADI-approved instructors in your area',
        link: 'https://www.gov.uk/find-driving-schools-and-lessons',
      },
      {
        id: 'lesson-2',
        title: 'Book first lesson',
        description: 'Start with a single lesson to check compatibility',
      },
      {
        id: 'lesson-3',
        title: 'Book block of lessons',
        description: 'If happy, book 10+ lessons for discount',
      },
      {
        id: 'lesson-4',
        title: 'Practice between lessons',
        description: 'Practice with family/friends who can supervise (if available)',
      },
      {
        id: 'lesson-5',
        title: 'Instructor confirms readiness',
        description: 'Your instructor will tell you when you are ready for the test',
      },
    ],
  },
  {
    id: 'task-practical-test',
    category: 'transport',
    title: 'Pass Practical Test',
    description: 'Book and pass your driving test',
    icon: 'car-side',
    estimatedTime: '4-8 weeks wait',
    cost: '£62 weekday',
    steps: [
      {
        id: 'prac-1',
        title: 'Check test availability',
        description: 'Check earliest available slots at nearby test centres',
        link: 'https://www.gov.uk/book-driving-test',
      },
      {
        id: 'prac-2',
        title: 'Book driving test',
        description: 'Book and pay for your practical test',
        link: 'https://www.gov.uk/book-driving-test',
      },
      {
        id: 'prac-3',
        title: 'Learn Show Me Tell Me',
        description: 'Study the vehicle safety questions',
        link: 'https://www.gov.uk/government/publications/car-show-me-tell-me-vehicle-safety-questions',
      },
      {
        id: 'prac-4',
        title: 'Practice test routes',
        description: 'Practice around the test centre area with your instructor',
      },
      {
        id: 'prac-5',
        title: 'Attend test',
        description: 'Bring provisional licence, theory certificate. Stay calm!',
      },
      {
        id: 'prac-6',
        title: 'Pass and get certificate',
        description: 'Receive pass certificate - full licence arrives in 3 weeks',
        documentRequired: 'Driving Test Pass Certificate',
      },
    ],
  },
  {
    id: 'task-motorbike-cbt',
    category: 'transport',
    title: 'Complete CBT (Motorbike)',
    description: 'Compulsory Basic Training for motorcycles',
    icon: 'motorbike',
    estimatedTime: '1 day',
    cost: '£100-180',
    steps: [
      {
        id: 'cbt-1',
        title: 'Get provisional licence',
        description: 'You need a provisional licence with motorcycle entitlement',
      },
      {
        id: 'cbt-2',
        title: 'Find CBT provider',
        description: 'Search for approved CBT training centres',
        link: 'https://www.gov.uk/find-cbt-motorcycle-training',
      },
      {
        id: 'cbt-3',
        title: 'Book CBT course',
        description: 'Book a course date - bring suitable clothing',
      },
      {
        id: 'cbt-4',
        title: 'Complete training',
        description: 'Attend and complete the full day course',
      },
      {
        id: 'cbt-5',
        title: 'Receive certificate',
        description: 'Get your CBT certificate (DL196) - valid for 2 years',
        documentRequired: 'CBT Certificate (DL196)',
      },
    ],
  },
  {
    id: 'task-ni-number',
    category: 'work',
    title: 'Apply for NI Number',
    description: 'Get your National Insurance number for work',
    icon: 'card-account-details',
    estimatedTime: '6-16 weeks',
    cost: 'Free',
    steps: [
      {
        id: 'ni-1',
        title: 'Check if you need one',
        description: 'You need an NI number to work in the UK and pay correct tax',
        link: 'https://www.gov.uk/apply-national-insurance-number',
      },
      {
        id: 'ni-2',
        title: 'Gather documents',
        description: 'Prepare: passport, BRP/visa, proof of address',
        documentRequired: 'ID Documents',
      },
      {
        id: 'ni-3',
        title: 'Apply online',
        description: 'Start your application on GOV.UK',
        link: 'https://www.gov.uk/apply-national-insurance-number',
      },
      {
        id: 'ni-4',
        title: 'Attend interview (if required)',
        description: 'Some applicants need to attend an identity verification interview',
      },
      {
        id: 'ni-5',
        title: 'Receive NI number',
        description: 'Your NI number will arrive by post',
        documentRequired: 'NI Number Letter',
      },
      {
        id: 'ni-6',
        title: 'Give to employer',
        description: 'Provide your NI number to your employer',
      },
    ],
  },
  {
    id: 'task-gp-register',
    category: 'healthcare',
    title: 'Register with GP',
    description: 'Register with a local doctor surgery',
    icon: 'stethoscope',
    estimatedTime: '1-2 weeks',
    cost: 'Free',
    steps: [
      {
        id: 'gp-1',
        title: 'Find local GPs',
        description: 'Search for GP surgeries accepting new patients in your area',
        link: 'https://www.nhs.uk/service-search/find-a-gp',
      },
      {
        id: 'gp-2',
        title: 'Check reviews',
        description: 'Read reviews and check opening hours',
      },
      {
        id: 'gp-3',
        title: 'Complete GMS1 form',
        description: 'Fill in the registration form (available at surgery or online)',
      },
      {
        id: 'gp-4',
        title: 'Submit registration',
        description: 'Submit form with proof of address (not always required)',
        documentRequired: 'Proof of Address',
      },
      {
        id: 'gp-5',
        title: 'Receive NHS number',
        description: 'You will be assigned an NHS number if you do not have one',
        documentRequired: 'NHS Number',
      },
    ],
  },
  {
    id: 'task-bank-account',
    category: 'banking',
    title: 'Open Bank Account',
    description: 'Open your first UK bank account',
    icon: 'bank',
    estimatedTime: '1-7 days',
    cost: 'Free',
    steps: [
      {
        id: 'bank-1',
        title: 'Choose bank type',
        description: 'Digital bank (easier) or high street bank (traditional)',
      },
      {
        id: 'bank-2',
        title: 'Gather documents',
        description: 'Passport, BRP/visa, proof of address',
        documentRequired: 'ID and Address Proof',
      },
      {
        id: 'bank-3',
        title: 'Apply for account',
        description: 'Apply online (digital) or book appointment (high street)',
        link: 'https://monzo.com',
      },
      {
        id: 'bank-4',
        title: 'Verify identity',
        description: 'Complete ID verification process',
      },
      {
        id: 'bank-5',
        title: 'Receive card',
        description: 'Receive debit card and account details',
        documentRequired: 'Bank Card',
      },
      {
        id: 'bank-6',
        title: 'Set up online banking',
        description: 'Download app and activate online banking',
      },
    ],
  },
];

// Checklist items for newcomers
export const checklistItems = [
  { id: 'register-address', title: 'Register your address', category: 'arrival' },
  { id: 'open-bank', title: 'Open a bank account', category: 'arrival' },
  { id: 'get-sim', title: 'Get a UK SIM card', category: 'arrival' },
  { id: 'register-gp', title: 'Register with a GP', category: 'arrival' },
  { id: 'apply-ni', title: 'Apply for NI number', category: 'work' },
  { id: 'council-tax', title: 'Register for council tax', category: 'housing' },
  { id: 'setup-utilities', title: 'Set up utilities', category: 'housing' },
  { id: 'understand-bins', title: 'Understand bin collection', category: 'housing' },
  { id: 'get-transport', title: 'Get transport card (Oyster/Railcard)', category: 'transport' },
  { id: 'learn-emergency', title: 'Learn emergency numbers', category: 'essential' },
  { id: 'register-embassy', title: 'Register with your embassy', category: 'essential' },
  { id: 'understand-rights', title: 'Understand your employment rights', category: 'work' },
  { id: 'explore-area', title: 'Explore your local area', category: 'lifestyle' },
  { id: 'make-friends', title: 'Join local community groups', category: 'lifestyle' },
];

// Common phrases for translation helper
export const commonPhrases = [
  { english: 'Hello, how are you?', category: 'greeting' },
  { english: 'My name is...', category: 'introduction' },
  { english: 'I am new to the UK', category: 'introduction' },
  { english: 'Can you help me?', category: 'help' },
  { english: 'Where is the nearest...?', category: 'directions' },
  { english: 'How much does this cost?', category: 'shopping' },
  { english: 'I would like to...', category: 'request' },
  { english: 'I do not understand', category: 'communication' },
  { english: 'Can you speak slowly?', category: 'communication' },
  { english: 'Thank you very much', category: 'courtesy' },
  { english: 'Excuse me', category: 'courtesy' },
  { english: 'I need to see a doctor', category: 'health' },
  { english: 'This is an emergency', category: 'emergency' },
  { english: 'Please call the police', category: 'emergency' },
];
