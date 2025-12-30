// Comprehensive UK Guide Data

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

export const guideCategories: GuideSection[] = [
  { id: 'visa', title: 'Visa & Immigration', icon: 'card-account-details', color: '#4F46E5', description: 'Share codes, visa types, and immigration info' },
  { id: 'housing', title: 'Housing', icon: 'home-city', color: '#059669', description: 'Find accommodation, utilities, council tax' },
  { id: 'healthcare', title: 'Healthcare', icon: 'hospital-box', color: '#DC2626', description: 'NHS, GP registration, prescriptions' },
  { id: 'banking', title: 'Banking', icon: 'bank', color: '#7C3AED', description: 'Bank accounts, money transfers' },
  { id: 'work', title: 'Work & Employment', icon: 'briefcase', color: '#EA580C', description: 'NI number, DBS checks, tax system' },
  { id: 'transport', title: 'Transport', icon: 'train-car', color: '#0891B2', description: 'Getting around UK affordably' },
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
  {
    id: 'housing-rent-buy',
    category: 'housing',
    title: 'Rent vs Buy',
    icon: 'home-analytics',
    summary: 'Deciding whether to rent or buy in the UK',
    content: [
      'Renting Pros: Flexibility to move, no maintenance costs, lower upfront costs, easier for newcomers without UK credit history.',
      'Renting Cons: No asset building, rent can increase, less stability, restrictions on decorating.',
      'Buying Pros: Building equity, stable monthly payments, freedom to modify, potential appreciation.',
      'Buying Cons: Large deposit needed (usually 5-20%), stamp duty tax, maintenance costs, less flexibility.',
      'Most newcomers start by renting to build credit history and understand the market before buying.',
    ],
    tips: [
      'Build UK credit history before applying for mortgage',
      'Save for at least 10% deposit for better mortgage rates',
      'Consider Help to Buy schemes for first-time buyers',
      'Factor in solicitor fees, surveys, and stamp duty when buying',
    ],
    links: [
      { title: 'Help to Buy', url: 'https://www.gov.uk/help-to-buy-equity-loan' },
      { title: 'Stamp Duty Calculator', url: 'https://www.gov.uk/stamp-duty-land-tax' },
      { title: 'First Homes Scheme', url: 'https://www.gov.uk/first-homes-scheme' },
    ],
  },
  {
    id: 'housing-agents',
    category: 'housing',
    title: 'Finding an Agent & Other Ways',
    icon: 'account-tie',
    summary: 'How to find accommodation in the UK',
    content: [
      'Letting Agents: Professional agencies that manage properties. They handle viewings, contracts, and often property maintenance.',
      'Direct from Landlord: Platforms like OpenRent allow renting directly, often with lower fees.',
      'Social Media Groups: Facebook groups for your city can have good deals.',
      'University Accommodation: If you are a student, check university-managed options.',
      'Relocation Services: Some employers offer relocation assistance.',
    ],
    tips: [
      'Be wary of scams - never pay before viewing',
      'Check agent reviews on Google/Trustpilot',
      'Letting agents cannot charge tenant fees (banned in 2019)',
      'Get everything in writing',
    ],
    links: [
      { title: 'OpenRent (No Agent Fees)', url: 'https://www.openrent.com' },
      { title: 'SpareRoom', url: 'https://www.spareroom.co.uk' },
      { title: 'Rightmove', url: 'https://www.rightmove.co.uk' },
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
      { title: 'NI Number Application Line', url: 'tel:08000141079' },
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
    id: 'work-ni-refund',
    category: 'work',
    title: 'NI Refund When Leaving UK',
    icon: 'cash-refund',
    summary: 'Getting your NI contributions back',
    content: [
      'If you permanently leave the UK, you may be able to claim back some National Insurance contributions.',
      'This applies mainly to people who have paid into the system but will not be eligible for UK state pension.',
      'The rules are complex and depend on social security agreements between UK and your home country.',
      'Alternatively, you can leave your NI contributions in the UK system and claim state pension later.',
      'Minimum 10 qualifying years needed for any state pension.',
    ],
    tips: [
      'Check if your country has a social security agreement with UK',
      'Get a state pension forecast before deciding',
      'Consider voluntary NI contributions to build pension entitlement',
      'Consult a tax advisor for complex situations',
    ],
    links: [
      { title: 'State Pension Forecast', url: 'https://www.gov.uk/check-state-pension' },
      { title: 'Social Security Agreements', url: 'https://www.gov.uk/government/publications/national-insurance-for-workers-from-abroad-and-டா' },
      { title: 'Leaving UK', url: 'https://www.gov.uk/tax-right-retire-abroad-return-to-uk' },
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

  // TRANSPORT SECTION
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
      'Cycling: Many cities have bike sharing schemes. Good for short trips.',
    ],
    tips: [
      'Split tickets can save money on longer journeys',
      'Check for student discounts if applicable',
      'Consider car sharing apps like BlaBlaCar',
      'Walk for short journeys - good for health too!',
    ],
    links: [
      { title: 'Railcards', url: 'https://www.railcard.co.uk' },
      { title: 'Megabus', url: 'https://uk.megabus.com' },
      { title: 'National Express', url: 'https://www.nationalexpress.com' },
      { title: 'Split Tickets', url: 'https://www.splitmyfare.co.uk' },
    ],
  },
  {
    id: 'transport-driving',
    category: 'transport',
    title: 'Driving in the UK',
    icon: 'car',
    summary: 'Using a car and getting a UK license',
    content: [
      'You can drive with a valid foreign license for 12 months from when you became resident.',
      'After 12 months, you need a UK driving license. Some countries have exchange agreements.',
      'UK drives on the LEFT side of the road.',
      'Car insurance is compulsory. Compare quotes online.',
      'MOT (roadworthiness test) required annually for cars over 3 years old.',
    ],
    tips: [
      'Build up no-claims bonus for cheaper insurance',
      'Consider black box insurance as a new driver',
      'Check if your country has license exchange agreement',
      'Register your car for road tax immediately',
    ],
    links: [
      { title: 'Exchange Foreign License', url: 'https://www.gov.uk/exchange-foreign-driving-licence' },
      { title: 'Apply for UK License', url: 'https://www.gov.uk/apply-first-provisional-driving-licence' },
      { title: 'Car Tax', url: 'https://www.gov.uk/vehicle-tax' },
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
