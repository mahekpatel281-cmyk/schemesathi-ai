import type { Scheme, SchemeCategory, SchemeDocumentRequirement } from '../types';

export const SCHEME_CATEGORIES: Array<{
  id: SchemeCategory;
  label: Record<'en' | 'hi' | 'mr', string>;
}> = [
  { id: 'education', label: { en: 'Education & Scholarships', hi: 'शिक्षा एवं छात्रवृत्ति', mr: 'शिक्षण आणि शिष्यवृत्ती' } },
  { id: 'women_empowerment', label: { en: 'Women Empowerment', hi: 'महिला सशक्तिकरण', mr: 'महिला सक्षमीकरण' } },
  { id: 'agriculture', label: { en: 'Agriculture', hi: 'कृषि', mr: 'कृषी' } },
  { id: 'employment', label: { en: 'Employment & Artisans', hi: 'रोजगार एवं कारीगर', mr: 'रोजगार व कारागीर' } },
  { id: 'disability_support', label: { en: 'Disability Assistance', hi: 'दिव्यांग सहायता', mr: 'दिव्यांग सहाय्य' } },
  { id: 'senior_welfare', label: { en: 'Senior Citizens', hi: 'वरिष्ठ नागरिक', mr: 'ज्येष्ठ नागरिक' } },
  { id: 'healthcare', label: { en: 'Healthcare', hi: 'स्वास्थ्य सेवा', mr: 'आरोग्य सेवा' } },
  { id: 'financial_assistance', label: { en: 'Financial & Pension', hi: 'वित्तीय एवं पेंशन', mr: 'आर्थिक व निवृत्तीवेतन' } },
  { id: 'housing', label: { en: 'Housing', hi: 'आवास', mr: 'गृहनिर्माण' } },
];

export const COMMON_DOCUMENTS: Record<string, SchemeDocumentRequirement> = {
  aadhaar: {
    id: 'doc-aadhaar',
    name: {
      en: 'Aadhaar Card (with linked mobile number)',
      hi: 'आधार कार्ड (लिंक्ड मोबाइल नंबर सहित)',
      mr: 'आधार कार्ड (लिंक्ड मोबाईल क्रमांकासह)',
    },
    description: {
      en: 'Mandatory identity proof for e-KYC and Aadhaar-seeded Direct Benefit Transfer (DBT).',
      hi: 'ई-केवाईसी और आधार-लिंक्ड प्रत्यक्ष लाभ अंतरण (DBT) के लिए अनिवार्य पहचान प्रमाण।',
      mr: 'ई-केवायसी आणि आधार-लिंक्ड थेट लाभ हस्तांतरणासाठी (DBT) अनिवार्य ओळखपत्र.',
    },
    whereToObtain: {
      en: 'UIDAI Aadhaar Seva Kendra / Post Office / Authorized Bank',
      hi: 'यूआईडीएआई आधार सेवा केंद्र / डाकघर / अधिकृत बैंक',
      mr: 'UIDAI आधार सेवा केंद्र / टपाल कार्यालय / अधिकृत बँक',
    },
    isMandatory: true,
  },
  bank_passbook: {
    id: 'doc-bank',
    name: {
      en: 'Aadhaar-Seeded Bank / Post Office Account Passbook',
      hi: 'आधार-सीडेड बैंक / डाकघर खाता पासबुक',
      mr: 'आधार-सीडेड बँक / पोस्ट ऑफिस खाते पासबुक',
    },
    description: {
      en: 'Active savings account with IFSC code enabled for Direct Benefit Transfer (DBT).',
      hi: 'प्रत्यक्ष लाभ अंतरण (DBT) के लिए आईएफएससी कोड सहित सक्रिय बचत खाता।',
      mr: 'थेट लाभ हस्तांतरणासाठी (DBT) IFSC कोड असलेले सक्रिय बचत खाते.',
    },
    whereToObtain: {
      en: 'Your Bank Branch / India Post Payments Bank',
      hi: 'आपकी बैंक शाखा / इंडिया पोस्ट पेमेंट्स बैंक',
      mr: 'तुमची बँक शाखा / इंडिया पोस्ट पेमेंट्स बँक',
    },
    isMandatory: true,
  },
  income_cert: {
    id: 'doc-income',
    name: {
      en: 'Income Certificate (Competent Authority)',
      hi: 'आय प्रमाण पत्र (सक्षम प्राधिकारी द्वारा जारी)',
      mr: 'उत्पन्नाचा दाखला (सक्षम प्राधिकाऱ्याकडून)',
    },
    description: {
      en: 'Official annual family income certificate issued by Tehsildar / Revenue Authority.',
      hi: 'तहसीलदार / राजस्व प्राधिकारी द्वारा जारी आधिकारिक वार्षिक पारिवारिक आय प्रमाण पत्र।',
      mr: 'तहसीलदार / महसूल अधिकाऱ्याने दिलेला अधिकृत वार्षिक कौटुंबिक उत्पन्न दाखला.',
    },
    whereToObtain: {
      en: 'Tehsil Office / State e-District Portal / Common Service Centre (CSC)',
      hi: 'तहसील कार्यालय / राज्य ई-डिस्ट्रिक्ट पोर्टल / कॉमन सर्विस सेंटर (CSC)',
      mr: 'तहसील कार्यालय / राज्य ई-डिस्ट्रिक्ट पोर्टल / महा-ई-सेवा केंद्र (CSC)',
    },
    isMandatory: true,
  },
  land_record: {
    id: 'doc-land',
    name: {
      en: 'Cultivable Land Ownership Record (Khatauni / Khasra / 7-12)',
      hi: 'कृषि भूमि स्वामित्व अभिलेख (खतौनी / खसरा / 7-12)',
      mr: 'शेती जमीन मालकी अभिलेख (७/१२ उतारा / खसरा)',
    },
    description: {
      en: 'Official landholding record verifying cultivable agricultural land in the farmer family name.',
      hi: 'किसान परिवार के नाम पर कृषि योग्य भूमि की पुष्टि करने वाला आधिकारिक भूमि अभिलेख।',
      mr: 'शेतकरी कुटुंबाच्या नावावर लागवडीयोग्य जमीन असल्याची पुष्टी करणारा अधिकृत उतारा.',
    },
    whereToObtain: {
      en: 'State Revenue / Bhulekh Portal / Talathi or Lekhpal Office',
      hi: 'राज्य राजस्व / भूलेख पोर्टल / लेखपाल या पटवारी कार्यालय',
      mr: 'राज्य महसूल / महाभूलेख पोर्टल / तलाठी कार्यालय',
    },
    isMandatory: true,
  },
  udid_cert: {
    id: 'doc-udid',
    name: {
      en: 'UDID Card / Disability Certificate (40% or above)',
      hi: 'यूडीआईडी कार्ड / दिव्यांगता प्रमाण पत्र (40% या अधिक)',
      mr: 'UDID कार्ड / दिव्यांग प्रमाणपत्र (४०% किंवा अधिक)',
    },
    description: {
      en: 'Unique Disability ID card or enrolment showing benchmark disability of at least 40%.',
      hi: 'कम से कम 40% बेंचमार्क दिव्यांगता दर्शाने वाला विशिष्ट दिव्यांगता पहचान (UDID) कार्ड।',
      mr: 'किमान ४०% दिव्यांगत्व दर्शवणारे युनिक डिसेबिलिटी आयडी (UDID) कार्ड.',
    },
    whereToObtain: {
      en: 'Swavlamban Portal (swavlambancard.gov.in) / District Medical Board',
      hi: 'स्वावलंबन पोर्टल (swavlambancard.gov.in) / जिला मेडिकल बोर्ड',
      mr: 'स्वावलंबन पोर्टल (swavlambancard.gov.in) / जिल्हा वैद्यकीय मंडळ',
    },
    isMandatory: true,
  },
  age_bpl_proof: {
    id: 'doc-age-bpl',
    name: {
      en: 'Age Proof & BPL Ration Card / State BPL List Proof',
      hi: 'आयु प्रमाण एवं बीपीएल राशन कार्ड / राज्य बीपीएल सूची प्रमाण',
      mr: 'वयाचा पुरावा व BPL रेशन कार्ड / राज्य BPL यादी पुरावा',
    },
    description: {
      en: 'Verifies senior citizen age (60+) and household Below Poverty Line (BPL) status.',
      hi: 'वरिष्ठ नागरिक आयु (60+) और गरीबी रेखा से नीचे (BPL) परिवार की स्थिति की पुष्टि करता है।',
      mr: 'ज्येष्ठ नागरिक वय (६०+) आणि दारिद्र्यरेषेखालील (BPL) कुटुंबाची पुष्टी करते.',
    },
    whereToObtain: {
      en: 'Gram Panchayat / Municipal Office / Food & Civil Supplies Department',
      hi: 'ग्राम पंचायत / नगर पालिका कार्यालय / खाद्य एवं नागरिक आपूर्ति विभाग',
      mr: 'ग्रामपंचायत / नगरपालिका कार्यालय / अन्न व नागरी पुरवठा विभाग',
    },
    isMandatory: true,
  },
  marksheet_bonafide: {
    id: 'doc-marksheet',
    name: {
      en: 'Class 12 Marksheet & Regular College Enrolment Proof',
      hi: 'कक्षा 12 अंकतालिका एवं नियमित कॉलेज नामांकन प्रमाण',
      mr: 'इयत्ता १२ वी गुणपत्रिका आणि नियमित महाविद्यालय प्रवेश पुरावा',
    },
    description: {
      en: 'Confirms above 80th percentile in Class 12 board exams and full-time regular degree admission.',
      hi: 'कक्षा 12 बोर्ड परीक्षा में 80वें पर्सेंटाइल से अधिक अंक और नियमित डिग्री प्रवेश की पुष्टि करता है।',
      mr: 'इयत्ता १२ वी मध्ये ८०व्या पर्सेंटाइलपेक्षा जास्त गुण व नियमित पदवी प्रवेशाची पुष्टी करते.',
    },
    whereToObtain: {
      en: 'Education Board / Current College or University Administration',
      hi: 'शिक्षा बोर्ड / वर्तमान कॉलेज या विश्वविद्यालय प्रशासन',
      mr: 'शिक्षण मंडळ / सध्याचे महाविद्यालय किंवा विद्यापीठ प्रशासन',
    },
    isMandatory: true,
  },
  mcp_card: {
    id: 'doc-mcp',
    name: {
      en: 'Mother & Child Protection (MCP) Card',
      hi: 'मातृ एवं शिशु सुरक्षा (MCP) कार्ड',
      mr: 'माता व बाल संरक्षण (MCP) कार्ड',
    },
    description: {
      en: 'Tracks pregnancy registration and antenatal/postnatal health milestones.',
      hi: 'गर्भावस्था पंजीकरण और प्रसवपूर्व/प्रसवोत्तर स्वास्थ्य जांच का रिकॉर्ड रखता है।',
      mr: 'गर्भधारणा नोंदणी व आरोग्य तपासणीच्या नोंदी ठेवते.',
    },
    whereToObtain: {
      en: 'Nearest Anganwadi Centre / Primary Health Centre (PHC) / ASHA Worker',
      hi: 'निकटतम आंगनवाड़ी केंद्र / प्राथमिक स्वास्थ्य केंद्र / आशा कार्यकर्ता',
      mr: 'जवळचे अंगणवाडी केंद्र / प्राथमिक आरोग्य केंद्र / आशा सेविका',
    },
    isMandatory: true,
  },
  ration_family_id: {
    id: 'doc-ration',
    name: {
      en: 'Ration Card / Family ID / Address Proof',
      hi: 'राशन कार्ड / परिवार पहचान पत्र / निवास प्रमाण',
      mr: 'रेशन कार्ड / कुटुंब ओळखपत्र / पत्ता पुरावा',
    },
    description: {
      en: 'Verifies household family composition, residence, or socio-economic category.',
      hi: 'परिवार के सदस्यों, निवास और सामाजिक-आर्थिक श्रेणी की पुष्टि करता है।',
      mr: 'कुटुंबातील सदस्य, वास्तव्य किंवा सामाजिक-आर्थिक गटाची पुष्टी करते.',
    },
    whereToObtain: {
      en: 'State Food & Civil Supplies Portal / Municipal or Tehsil Office',
      hi: 'राज्य खाद्य एवं नागरिक आपूर्ति पोर्टल / नगर पालिका या तहसील कार्यालय',
      mr: 'राज्य अन्न व नागरी पुरवठा पोर्टल / नगरपालिका किंवा तहसील कार्यालय',
    },
    isMandatory: false,
  },
};

/**
 * Authentic Indian Government Schemes verified against official .gov.in / .nic.in portals.
 * Verification timestamp: 2026-12-18.
 */
export const VERIFIED_SCHEMES_CATALOG: Scheme[] = [
  {
    id: 'scheme-pm-kisan',
    code: 'PM-KISAN',
    slug: 'pm-kisan-samman-nidhi',
    category: 'agriculture',
    title: {
      en: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
      hi: 'प्रधानमंत्री किसान सम्मान निधि (PM-KISAN)',
      mr: 'प्रधानमंत्री किसान सन्मान निधी (PM-KISAN)',
    },
    shortDescription: {
      en: 'Central sector income support scheme providing ₹6,000 per year to eligible landholding farmer families in three equal installments.',
      hi: 'पात्र भूमिधारक किसान परिवारों को तीन समान किस्तों में ₹6,000 प्रति वर्ष प्रदान करने वाली केंद्रीय आय सहायता योजना।',
      mr: 'पात्र जमीनधारक शेतकरी कुटुंबांना तीन समान हप्त्यांत वार्षिक ₹६,००० देणारी केंद्रीय उत्पन्न सहाय्य योजना.',
    },
    detailedDescription: {
      en: 'PM-KISAN supplements the financial needs of landholding farmer families in procuring agricultural inputs and meeting domestic needs. Funds are transferred directly to Aadhaar-seeded bank accounts via Direct Benefit Transfer (DBT).',
      hi: 'PM-KISAN भूमिधारक किसान परिवारों को कृषि आदान खरीदने और घरेलू आवश्यकताओं को पूरा करने के लिए वित्तीय सहायता प्रदान करती है। राशि सीधे आधार-लिंक्ड बैंक खाते में भेजी जाती है।',
      mr: 'PM-KISAN योजनेद्वारे जमीनधारक शेतकरी कुटुंबांना शेतीसाठी निविष्ठा खरेदी व घरगुती गरजांसाठी थेट आधार-लिंक्ड बँक खात्यात निधी दिला जातो.',
    },
    benefitSummary: {
      en: '₹6,000 per year paid in 3 equal installments of ₹2,000 every 4 months directly via DBT.',
      hi: 'प्रत्येक 4 माह में ₹2,000 की 3 समान किस्तों में ₹6,000 प्रति वर्ष सीधे DBT द्वारा।',
      mr: 'दर ४ महिन्यांनी ₹२,००० च्या ३ समान हप्त्यांत वार्षिक ₹६,००० थेट DBT द्वारे.',
    },
    administeringAuthority: {
      en: 'Ministry of Agriculture & Farmers Welfare, Government of India',
      hi: 'कृषि एवं किसान कल्याण मंत्रालय, भारत सरकार',
      mr: 'कृषी आणि शेतकरी कल्याण मंत्रालय, भारत सरकार',
    },
    rules: {
      minAge: 18,
      allowedOccupations: ['farmer'],
      eligibleStates: ['ALL'],
      additionalConditions: {
        en: [
          'Farmer family must hold cultivable land in their name.',
          'Institutional landholders, serving/retired govt officers, income-tax payers, and registered professionals (doctors, engineers, lawyers, CAs, architects) are excluded.',
          'Mandatory Aadhaar e-KYC must be completed.',
        ],
        hi: [
          'किसान परिवार के नाम पर कृषि योग्य भूमि होनी चाहिए।',
          'संस्थागत भूमिधारक, सेवारत/सेवानिवृत्त सरकारी अधिकारी, आयकरदाता और पेशेवर (डॉक्टर, इंजीनियर, वकील आदि) पात्र नहीं हैं।',
          'आधार ई-केवाईसी पूरा होना अनिवार्य है।',
        ],
        mr: [
          'शेतकरी कुटुंबाच्या नावावर लागवडीयोग्य शेतजमीन असावी.',
          'संस्थात्मक जमीनधारक, सरकारी अधिकारी, आयकरदाते आणि व्यावसायिक (डॉक्टर, इंजिनिअर, वकील इ.) अपात्र आहेत.',
          'आधार ई-केवायसी पूर्ण करणे अनिवार्य आहे.',
        ],
      },
    },
    ruleSummary: {
      en: 'Landholding farmer families (18+ yrs) meeting exclusion rules with cultivable land records.',
      hi: 'कृषि योग्य भूमि अभिलेख वाले पात्र भूमिधारक किसान परिवार (18+ वर्ष)।',
      mr: 'लागवडीयोग्य जमीन नोंदी असलेली पात्र जमीनधारक शेतकरी कुटुंबे (१८+ वर्षे).',
    },
    requiredDocuments: [
      COMMON_DOCUMENTS.aadhaar,
      COMMON_DOCUMENTS.land_record,
      COMMON_DOCUMENTS.bank_passbook,
    ],
    applicationProcedure: {
      en: [
        'Visit the official portal pmkisan.gov.in and open "Farmers Corner".',
        'Select "New Farmer Registration", enter Aadhaar number and state, and verify OTP.',
        'Fill land record details (Khatauni/Khasra) and Aadhaar-seeded bank account details.',
        'Complete mandatory e-KYC (OTP-based online or biometric via CSC) and save your registration acknowledgement.',
      ],
      hi: [
        'आधिकारिक पोर्टल pmkisan.gov.in पर जाएं और "Farmers Corner" खोलें।',
        '"New Farmer Registration" चुनें, आधार नंबर व राज्य दर्ज करें और ओटीपी सत्यापित करें।',
        'भूमि अभिलेख विवरण (खतौनी/खसरा) और आधार-लिंक्ड बैंक खाता विवरण भरें।',
        'अनिवार्य ई-केवाईसी (ऑनलाइन ओटीपी या CSC बायोमेट्रिक) पूरा करें और पावती सुरक्षित रखें।',
      ],
      mr: [
        'अधिकृत पोर्टल pmkisan.gov.in वर जाऊन "Farmers Corner" निवडा.',
        '"New Farmer Registration" वर क्लिक करून आधार क्रमांक व राज्य नोंदवा आणि OTP पडताळणी करा.',
        'जमीन अभिलेख तपशील (७/१२ किंवा खसरा) आणि आधार-लिंक्ड बँक खाते तपशील भरा.',
        'अनिवार्य ई-केवायसी पूर्ण करा आणि नोंदणी पावती जतन करा.',
      ],
    },
    importantConditions: {
      en: [
        'Pensioners receiving ₹10,000+ monthly pension (except Class IV/Group D) are excluded.',
        'Bank account must be seeded with Aadhaar for DBT credit.',
      ],
      hi: [
        '₹10,000 या अधिक मासिक पेंशन पाने वाले पेंशनभोगी (चतुर्थ श्रेणी को छोड़कर) अपात्र हैं।',
        'डीबीटी भुगतान के लिए बैंक खाता आधार से जुड़ा होना जरूरी है।',
      ],
      mr: [
        '₹१०,००० पेक्षा जास्त मासिक निवृत्तीवेतन घेणारे (चतुर्थ श्रेणी वगळून) अपात्र आहेत.',
        'DBT साठी बँक खाते आधारशी लिंक असणे आवश्यक आहे.',
      ],
    },
    officialSourceName: 'PM-KISAN Official Portal (Govt. of India)',
    officialSourceUrl: 'https://pmkisan.gov.in',
    officialApplyUrl: 'https://pmkisan.gov.in',
    lastVerifiedAt: '2026-12-18',
    verificationStatus: 'verified_source',
    isPublished: true,
  },
  {
    id: 'scheme-pm-usp-csss',
    code: 'PM-USP CSSS',
    slug: 'pm-usp-central-sector-scholarship',
    category: 'education',
    title: {
      en: 'PM-USP Central Sector Scheme of Scholarship for College & University Students',
      hi: 'पीएम-यूएसपी कॉलेज एवं विश्वविद्यालय छात्रों के लिए केंद्रीय क्षेत्र छात्रवृत्ति योजना',
      mr: 'पीएम-यूएसपी महाविद्यालय व विद्यापीठ विद्यार्थ्यांसाठी केंद्रीय क्षेत्र शिष्यवृत्ती योजना',
    },
    shortDescription: {
      en: 'Merit-cum-means scholarship by the Ministry of Education supporting full-time college and university students from families with annual income up to ₹4.5 Lakh.',
      hi: 'शिक्षा मंत्रालय की मेरिट-सह-साधन छात्रवृत्ति, जो ₹4.5 लाख तक की पारिवारिक आय वाले नियमित कॉलेज छात्रों को सहायता देती है।',
      mr: '₹४.५ लाखपर्यंत कौटुंबिक उत्पन्न असलेल्या नियमित महाविद्यालयीन विद्यार्थ्यांना शिक्षण मंत्रालयाची शिष्यवृत्ती.',
    },
    detailedDescription: {
      en: 'Implemented by the Department of Higher Education via the National Scholarship Portal (NSP), this scheme supports meritorious Class 12 graduates (above 80th percentile) pursuing regular full-time undergraduate or postgraduate courses.',
      hi: 'उच्च शिक्षा विभाग द्वारा राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) के माध्यम से संचालित यह योजना कक्षा 12 में 80वें पर्सेंटाइल से ऊपर अंक पाने वाले नियमित स्नातक/स्नातकोत्तर छात्रों को सहायता प्रदान करती है।',
      mr: 'उच्च शिक्षण विभागामार्फत राष्ट्रीय शिष्यवृत्ती पोर्टलवरून (NSP) राबवली जाणारी ही योजना इयत्ता १२ वी मध्ये ८०व्या पर्सेंटाइलवरील नियमित पदवी/पदव्युत्तर विद्यार्थ्यांना मदत करते.',
    },
    benefitSummary: {
      en: '₹12,000 per annum at graduation level (first 3 years) and ₹20,000 per annum at post-graduation / 4th–5th year professional level.',
      hi: 'स्नातक स्तर (प्रथम 3 वर्ष) पर ₹12,000 प्रति वर्ष और स्नातकोत्तर / 4थे-5वें वर्ष में ₹20,000 प्रति वर्ष।',
      mr: 'पदवी स्तरावर (पहिले ३ वर्षे) वार्षिक ₹१२,००० आणि पदव्युत्तर / ४थ्या-५व्या वर्षात वार्षिक ₹२०,०००.',
    },
    administeringAuthority: {
      en: 'Department of Higher Education, Ministry of Education, Govt. of India',
      hi: 'उच्च शिक्षा विभाग, शिक्षा मंत्रालय, भारत सरकार',
      mr: 'उच्च शिक्षण विभाग, शिक्षण मंत्रालय, भारत सरकार',
    },
    rules: {
      minAge: 16,
      maxAge: 30,
      maxAnnualIncome: 450000,
      allowedOccupations: ['student'],
      eligibleStates: ['ALL'],
      additionalConditions: {
        en: [
          'Must be above the 80th percentile in Class 12 board examination in the respective stream.',
          'Must be enrolled in a regular full-time degree course (correspondence, distance, and diploma courses are excluded).',
          'Must not be receiving any other scholarship or fee reimbursement.',
        ],
        hi: [
          'संबंधित संकाय की कक्षा 12 बोर्ड परीक्षा में 80वें पर्सेंटाइल से ऊपर होना आवश्यक है।',
          'नियमित पूर्णकालिक डिग्री पाठ्यक्रम में नामांकित होना चाहिए (पत्राचार/डिप्लोमा पात्र नहीं)।',
          'किसी अन्य छात्रवृत्ति या शुल्क प्रतिपूर्ति का लाभ नहीं ले रहे हों।',
        ],
        mr: [
          'संबंधित शाखेच्या इयत्ता १२ वी परीक्षेत ८०व्या पर्सेंटाइलपेक्षा जास्त गुण असावेत.',
          'नियमित पूर्णवेळ पदवी अभ्यासक्रमात प्रवेश असावा (दूरस्थ व डिप्लोमा अभ्यासक्रम अपात्र).',
          'इतर कोणतीही शिष्यवृत्ती किंवा शुल्क प्रतिपूर्ती घेत नसलेले असावेत.',
        ],
      },
    },
    ruleSummary: {
      en: 'Regular degree students (above 80th percentile in Class 12) with family income ≤ ₹4,50,000/year.',
      hi: 'नियमित डिग्री छात्र (कक्षा 12 में 80वें पर्सेंटाइल से ऊपर), पारिवारिक आय ≤ ₹4,50,000/वर्ष।',
      mr: 'नियमित पदवी विद्यार्थी (१२ वी मध्ये ८० पर्सेंटाइलपेक्षा जास्त), कौटुंबिक उत्पन्न ≤ ₹४,५०,०००/वर्ष.',
    },
    requiredDocuments: [
      COMMON_DOCUMENTS.aadhaar,
      COMMON_DOCUMENTS.marksheet_bonafide,
      COMMON_DOCUMENTS.income_cert,
      COMMON_DOCUMENTS.bank_passbook,
    ],
    applicationProcedure: {
      en: [
        'Visit scholarships.gov.in (National Scholarship Portal) and complete One Time Registration (OTR) for your 14-digit OTR ID.',
        'Log in with your OTR credentials and choose "PM-USP Central Sector Scheme of Scholarship for College and University Students".',
        'Enter Class 12 board roll number, current college admission details, and Aadhaar-seeded bank info.',
        'Upload required documents and submit before the NSP deadline for institution verification.',
      ],
      hi: [
        'scholarships.gov.in (NSP) पर जाएं और 14-अंकीय OTR ID के लिए वन टाइम रजिस्ट्रेशन (OTR) पूरा करें।',
        'OTR क्रेडेंशियल से लॉगिन करें और "PM-USP Central Sector Scheme" चुनें।',
        'कक्षा 12 रोल नंबर, कॉलेज प्रवेश विवरण और बैंक जानकारी दर्ज करें।',
        'दस्तावेज़ अपलोड करें और संस्थान सत्यापन के लिए अंतिम तिथि से पहले सबमिट करें।',
      ],
      mr: [
        'scholarships.gov.in (NSP) वर जाऊन १४-अंकी OTR ID साठी One Time Registration पूर्ण करा.',
        'OTR लॉगिन करून "PM-USP Central Sector Scheme" निवडा.',
        '१२ वी आसन क्रमांक, महाविद्यालय प्रवेश तपशील आणि बँक माहिती भरा.',
        'कागदपत्रे अपलोड करून संस्था पडताळणीसाठी मुदतीपूर्वी अर्ज सादर करा.',
      ],
    },
    importantConditions: {
      en: [
        'Drop-year students after Class 12 are generally ineligible for fresh applications.',
        'Renewal requires minimum 50% marks and 75% attendance.',
      ],
      hi: [
        'कक्षा 12 के बाद गैप वर्ष लेने वाले छात्र सामान्यतः नए आवेदन के लिए पात्र नहीं होते।',
        'नवीनीकरण के लिए न्यूनतम 50% अंक और 75% उपस्थिति आवश्यक है।',
      ],
      mr: [
        '१२ वी नंतर गॅप घेतलेले विद्यार्थी सामान्यतः नवीन अर्जासाठी पात्र नसतात.',
        'नूतनीकरणासाठी किमान ५०% गुण व ७५% उपस्थिती आवश्यक असते.',
      ],
    },
    officialSourceName: 'National Scholarship Portal (scholarships.gov.in)',
    officialSourceUrl: 'https://scholarships.gov.in',
    officialApplyUrl: 'https://scholarships.gov.in',
    lastVerifiedAt: '2026-12-18',
    verificationStatus: 'verified_source',
    isPublished: true,
  },
  {
    id: 'scheme-ayushman-pmjay',
    code: 'AB-PMJAY',
    slug: 'ayushman-bharat-pmjay',
    category: 'healthcare',
    title: {
      en: 'Ayushman Bharat – Pradhan Mantri Jan Arogya Yojana (AB-PMJAY)',
      hi: 'आयुष्मान भारत – प्रधानमंत्री जन आरोग्य योजना (AB-PMJAY)',
      mr: 'आयुष्मान भारत – प्रधानमंत्री जन आरोग्य योजना (AB-PMJAY)',
    },
    shortDescription: {
      en: 'Health coverage of up to ₹5 Lakh per family per year for secondary and tertiary hospitalization, plus coverage for all senior citizens aged 70+.',
      hi: 'द्वितीयक और तृतीयक अस्पताल में भर्ती के लिए प्रति परिवार ₹5 लाख प्रति वर्ष तक का कैशलेस स्वास्थ्य बीमा (70+ वरिष्ठ नागरिकों सहित)।',
      mr: 'दुय्यम व तृतीयक रुग्णालय उपचारांसाठी प्रति कुटुंब वार्षिक ₹५ लाखापर्यंतचे कॅशलेस आरोग्य कवच (७०+ ज्येष्ठ नागरिकांसह).',
    },
    detailedDescription: {
      en: 'AB-PMJAY provides cashless and paperless medical treatment across empaneled public and private hospitals nationwide with no cap on family size or age. All senior citizens aged 70 years and above are also covered up to ₹5 Lakh annually regardless of socio-economic status.',
      hi: 'AB-PMJAY देश भर के सूचीबद्ध सरकारी और निजी अस्पतालों में बिना परिवार आकार या आयु सीमा के कैशलेस उपचार प्रदान करती है। 70 वर्ष और उससे अधिक आयु के सभी वरिष्ठ नागरिक भी बिना आय सीमा के पात्र हैं।',
      mr: 'AB-PMJAY अंतर्गत देशभरातील नोंदणीकृत सरकारी व खाजगी रुग्णालयांमध्ये कुटुंबाच्या आकाराची किंवा वयाची मर्यादा न ठेवता कॅशलेस उपचार मिळतात. ७०+ वयाच्या सर्व ज्येष्ठ नागरिकांनाही लाभ मिळतो.',
    },
    benefitSummary: {
      en: 'Up to ₹5,00,000 per family per year cashless hospitalization coverage across 1,500+ treatment packages from Day 1.',
      hi: 'पहले दिन से 1,500+ उपचार पैकेजों में प्रति परिवार ₹5,00,000 प्रति वर्ष तक का कैशलेस अस्पताल कवर।',
      mr: 'पहिल्या दिवसापासून १,५००+ उपचार पॅकेजसाठी प्रति कुटुंब वार्षिक ₹५,००,००० पर्यंत कॅशलेस रुग्णालय संरक्षण.',
    },
    administeringAuthority: {
      en: 'National Health Authority (NHA), Ministry of Health & Family Welfare',
      hi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण (NHA), स्वास्थ्य एवं परिवार कल्याण मंत्रालय',
      mr: 'राष्ट्रीय आरोग्य प्राधिकरण (NHA), आरोग्य व कुटुंब कल्याण मंत्रालय',
    },
    rules: {
      eligibleStates: ['ALL'],
      additionalConditions: {
        en: [
          'Rural/Urban families must appear in SECC-2011 deprivation/occupational categories OR hold eligible ration card criteria.',
          'All senior citizens aged 70 years and above qualify irrespective of socio-economic status.',
        ],
        hi: [
          'ग्रामीण/शहरी परिवार SECC-2011 वंचित/व्यावसायिक श्रेणियों या पात्र राशन कार्ड मानदंड में शामिल होने चाहिए।',
          '70 वर्ष या उससे अधिक आयु के सभी वरिष्ठ नागरिक आय स्थिति की परवाह किए बिना पात्र हैं।',
        ],
        mr: [
          'ग्रामीण/शहरी कुटुंबे SECC-2011 निकषांमध्ये किंवा पात्र रेशन कार्ड यादीत असावीत.',
          '७० वर्षे किंवा अधिक वयाचे सर्व ज्येष्ठ नागरिक आर्थिक स्थितीचा विचार न करता पात्र आहेत.',
        ],
      },
    },
    ruleSummary: {
      en: 'SECC-2011 eligible vulnerable families, qualifying informal urban workers, and all seniors aged 70+.',
      hi: 'SECC-2011 पात्र परिवार, शहरी असंगठित श्रमिक और 70+ आयु के सभी वरिष्ठ नागरिक।',
      mr: 'SECC-2011 पात्र कुटुंबे, शहरी असंघटित कामगार आणि ७०+ वयाचे सर्व ज्येष्ठ नागरिक.',
    },
    requiredDocuments: [
      COMMON_DOCUMENTS.aadhaar,
      COMMON_DOCUMENTS.ration_family_id,
    ],
    applicationProcedure: {
      en: [
        'Visit beneficiary.nha.gov.in or pmjay.gov.in (or use the official Ayushman App).',
        'Verify your mobile number via OTP and search eligibility by Aadhaar, Ration Card, or SECC name.',
        'Complete Aadhaar e-KYC and download your Ayushman Bharat Health Card.',
        'Present the Ayushman Card at any empaneled hospital for cashless admission (Helpline: 14555).',
      ],
      hi: [
        'beneficiary.nha.gov.in या pmjay.gov.in पर जाएं (या आधिकारिक Ayushman App का उपयोग करें)।',
        'ओटीपी से मोबाइल नंबर सत्यापित करें और आधार या राशन कार्ड से पात्रता खोजें।',
        'आधार ई-केवाईसी पूरा करें और अपना आयुष्मान कार्ड डाउनलोड करें।',
        'कैशलेस उपचार के लिए किसी भी सूचीबद्ध अस्पताल में कार्ड दिखाएं (हेल्पलाइन: 14555)।',
      ],
      mr: [
        'beneficiary.nha.gov.in किंवा pmjay.gov.in वर जा (किंवा अधिकृत Ayushman App वापरा).',
        'OTP द्वारे मोबाईल क्रमांक पडताळून आधार किंवा रेशन कार्डद्वारे पात्रता तपासा.',
        'आधार ई-केवायसी पूर्ण करून तुमचे आयुष्मान कार्ड डाउनलोड करा.',
        'कॅशलेस उपचारासाठी नोंदणीकृत रुग्णालयात कार्ड दाखवा (हेल्पलाइन: १४५५५).',
      ],
    },
    importantConditions: {
      en: [
        'Pre-existing diseases are covered from Day 1.',
        'No enrolment fee is charged on the official NHA portal.',
      ],
      hi: [
        'पहले से मौजूद बीमारियां भी पहले दिन से कवर होती हैं।',
        'आधिकारिक NHA पोर्टल पर कोई पंजीकरण शुल्क नहीं लिया जाता।',
      ],
      mr: [
        'पूर्वीपासून असलेले आजारही पहिल्या दिवसापासून समाविष्ट आहेत.',
        'अधिकृत NHA पोर्टलवर कोणतेही नोंदणी शुल्क आकारले जात नाही.',
      ],
    },
    officialSourceName: 'Ayushman Bharat Official Portal (pmjay.gov.in)',
    officialSourceUrl: 'https://pmjay.gov.in',
    officialApplyUrl: 'https://beneficiary.nha.gov.in/',
    lastVerifiedAt: '2026-12-18',
    verificationStatus: 'verified_source',
    isPublished: true,
  },
  {
    id: 'scheme-ignoaps',
    code: 'NSAP-IGNOAPS',
    slug: 'indira-gandhi-national-old-age-pension',
    category: 'senior_welfare',
    title: {
      en: 'Indira Gandhi National Old Age Pension Scheme (IGNOAPS)',
      hi: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (IGNOAPS)',
      mr: 'इंदिरा गांधी राष्ट्रीय वृद्धापकाळ निवृत्तीवेतन योजना (IGNOAPS)',
    },
    shortDescription: {
      en: 'Central social assistance pension under NSAP providing monthly financial support to senior citizens aged 60+ belonging to Below Poverty Line (BPL) households.',
      hi: 'NSAP के अंतर्गत गरीबी रेखा से नीचे (BPL) के 60+ आयु वर्ग के वरिष्ठ नागरिकों को मासिक पेंशन सहायता।',
      mr: 'NSAP अंतर्गत दारिद्र्यरेषेखालील (BPL) ६०+ वयोगटातील ज्येष्ठ नागरिकांना मासिक निवृत्तीवेतन सहाय्य.',
    },
    detailedDescription: {
      en: 'Administered by the Ministry of Rural Development under the National Social Assistance Programme, IGNOAPS provides ₹200/month (ages 60–79) and ₹500/month (ages 80+) as the central share, often supplemented by additional state government top-ups.',
      hi: 'ग्रामीण विकास मंत्रालय द्वारा संचालित यह योजना 60–79 वर्ष के पात्र बुजुर्गों को ₹200/माह और 80+ वर्ष को ₹500/माह केंद्रीय अंश देती है, जिसमें कई राज्य सरकारें अतिरिक्त राशि भी जोड़ती हैं।',
      mr: 'ग्रामीण विकास मंत्रालयामार्फत राबवल्या जाणाऱ्या या योजनेत ६०–७९ वयासाठी ₹२००/महिना आणि ८०+ वयासाठी ₹५००/महिना केंद्रीय हिस्सा दिला जातो; राज्य सरकारे त्यात अतिरिक्त निधी देतात.',
    },
    benefitSummary: {
      en: 'Central share: ₹200/month (60–79 yrs) and ₹500/month (80+ yrs), plus applicable State matching top-up.',
      hi: 'केंद्रीय अंश: ₹200/माह (60–79 वर्ष) और ₹500/माह (80+ वर्ष), साथ ही राज्य का अतिरिक्त योगदान।',
      mr: 'केंद्रीय हिस्सा: ₹२००/महिना (६०–७९ वर्षे) आणि ₹५००/महिना (८०+ वर्षे), तसेच राज्याचा अतिरिक्त हिस्सा.',
    },
    administeringAuthority: {
      en: 'Ministry of Rural Development (NSAP), Government of India & State Welfare Departments',
      hi: 'ग्रामीण विकास मंत्रालय (NSAP), भारत सरकार एवं राज्य कल्याण विभाग',
      mr: 'ग्रामीण विकास मंत्रालय (NSAP), भारत सरकार आणि राज्य कल्याण विभाग',
    },
    rules: {
      minAge: 60,
      eligibleStates: ['ALL'],
      additionalConditions: {
        en: [
          'Applicant must belong to a Below Poverty Line (BPL) household as per Government norms.',
          'Applicant must not be receiving a parallel central government pension.',
        ],
        hi: [
          'आवेदक सरकारी मानकों के अनुसार गरीबी रेखा से नीचे (BPL) परिवार से होना चाहिए।',
          'आवेदक किसी अन्य समानांतर केंद्रीय पेंशन का लाभ नहीं ले रहा हो।',
        ],
        mr: [
          'अर्जदार सरकारी निकषांनुसार दारिद्र्यरेषेखालील (BPL) कुटुंबातील असावा.',
          'अर्जदार इतर कोणतेही समांतर केंद्रीय निवृत्तीवेतन घेत नसावा.',
        ],
      },
    },
    ruleSummary: {
      en: 'Indian citizens aged 60+ belonging to Below Poverty Line (BPL) households.',
      hi: 'गरीबी रेखा से नीचे (BPL) परिवारों के 60+ आयु वर्ग के भारतीय नागरिक।',
      mr: 'दारिद्र्यरेषेखालील (BPL) कुटुंबातील ६०+ वयोगटातील भारतीय नागरिक.',
    },
    requiredDocuments: [
      COMMON_DOCUMENTS.aadhaar,
      COMMON_DOCUMENTS.age_bpl_proof,
      COMMON_DOCUMENTS.bank_passbook,
    ],
    applicationProcedure: {
      en: [
        'Apply locally through your Gram Panchayat, Block Development Office (BDO), or Urban Municipal / Social Welfare Office.',
        'Alternatively, check digital submission options on your State Social Welfare portal or UMANG.',
        'Submit age proof, BPL verification, Aadhaar, and bank passbook copy for verification.',
      ],
      hi: [
        'अपने ग्राम पंचायत, ब्लॉक विकास कार्यालय (BDO) या नगर पालिका / समाज कल्याण कार्यालय में आवेदन करें।',
        'वैकल्पिक रूप से अपने राज्य के समाज कल्याण पोर्टल या UMANG ऐप पर डिजिटल विकल्प देखें।',
        'सत्यापन के लिए आयु प्रमाण, BPL प्रमाण, आधार और बैंक पासबुक की प्रति जमा करें।',
      ],
      mr: [
        'तुमच्या ग्रामपंचायत, पंचायत समिती (BDO) किंवा नगरपालिका / समाज कल्याण कार्यालयात अर्ज करा.',
        'पर्यायी म्हणून तुमच्या राज्याच्या समाज कल्याण पोर्टलवर किंवा UMANG वर ऑनलाइन सुविधा तपासा.',
        'पडताळणीसाठी वयाचा पुरावा, BPL पुरावा, आधार आणि बँक पासबुक प्रत जोडा.',
      ],
    },
    importantConditions: {
      en: [
        'Actual monthly payout varies by state due to state top-up contributions.',
      ],
      hi: [
        'राज्य सरकार के अतिरिक्त योगदान के कारण वास्तविक मासिक पेंशन राज्य के अनुसार भिन्न हो सकती है।',
      ],
      mr: [
        'राज्य सरकारच्या अतिरिक्त निधीमुळे प्रत्यक्ष मासिक निवृत्तीवेतन राज्यानुसार बदलू शकते.',
      ],
    },
    officialSourceName: 'NSAP Official Portal / myScheme',
    officialSourceUrl: 'https://www.myscheme.gov.in',
    officialApplyUrl: 'https://nsap.nic.in',
    lastVerifiedAt: '2026-12-18',
    verificationStatus: 'verified_source',
    isPublished: true,
  },
  {
    id: 'scheme-adip',
    code: 'DEPwD-ADIP',
    slug: 'adip-assistive-devices-scheme',
    category: 'disability_support',
    title: {
      en: 'ADIP Scheme – Assistance to Disabled Persons for Purchase/Fitting of Aids & Appliances',
      hi: 'एडिप (ADIP) योजना – दिव्यांगजनों को सहायक उपकरण खरीदने/लगाने हेतु सहायता',
      mr: 'ADIP योजना – दिव्यांग व्यक्तींना सहाय्यक उपकरणे खरेदी व बसविण्यासाठी सहाय्य',
    },
    shortDescription: {
      en: 'Provides durable, scientifically manufactured assistive aids and devices (100% free up to ₹22,500/month income; 50% subsidy up to ₹30,000/month) for citizens with ≥40% disability.',
      hi: '≥40% दिव्यांगता वाले नागरिकों को सहायक उपकरण प्रदान करने की योजना (₹22,500/माह तक 100% निःशुल्क, ₹30,000/माह तक 50% सब्सिडी)।',
      mr: '≥४०% दिव्यांगत्व असलेल्या नागरिकांना सहाय्यक उपकरणांसाठी मदत (₹२२,५००/महिना पर्यंत मोफत; ₹३०,०००/महिना पर्यंत ५०% अनुदान).',
    },
    detailedDescription: {
      en: 'Implemented by the Department of Empowerment of Persons with Disabilities (DEPwD), ADIP supports physical, social, and economic rehabilitation by providing modern mobility, visual, and hearing assistive devices through ALIMCO and implementing agencies.',
      hi: 'दिव्यांगजन सशक्तिकरण विभाग (DEPwD) द्वारा संचालित ADIP योजना ALIMCO और कार्यान्वयन एजेंसियों के माध्यम से आधुनिक गतिशीलता, दृष्टि एवं श्रवण सहायक उपकरण प्रदान करती है।',
      mr: 'दिव्यांगजन सक्षमीकरण विभागामार्फत (DEPwD) ALIMCO आणि अंमलबजावणी संस्थांद्वारे आधुनिक हालचाल, दृष्टी व श्रवण सहाय्यक उपकरणे दिली जातात.',
    },
    benefitSummary: {
      en: '100% free assistive devices for monthly income up to ₹22,500; 50% subsidy for monthly income ₹22,501–₹30,000.',
      hi: '₹22,500/माह तक आय पर 100% निःशुल्क उपकरण; ₹22,501–₹30,000/माह पर 50% सब्सिडी।',
      mr: '₹२२,५००/महिना उत्पन्नापर्यंत मोफत उपकरणे; ₹२२,५०१–₹३०,०००/महिना उत्पन्नावर ५०% अनुदान.',
    },
    administeringAuthority: {
      en: 'Department of Empowerment of Persons with Disabilities (DEPwD), Ministry of Social Justice & Empowerment',
      hi: 'दिव्यांगजन सशक्तिकरण विभाग, सामाजिक न्याय और अधिकारिता मंत्रालय',
      mr: 'दिव्यांगजन सक्षमीकरण विभाग, सामाजिक न्याय व सक्षमीकरण मंत्रालय',
    },
    rules: {
      requiresDisability: true,
      minDisabilityPercentage: 40,
      maxAnnualIncome: 360000, // ₹30,000/month = ₹3,60,000/year
      eligibleStates: ['ALL'],
      additionalConditions: {
        en: [
          'Must hold a UDID card or certificate showing at least 40% benchmark disability.',
          'Monthly income from all sources must not exceed ₹30,000/month (₹3,60,000/year).',
          'Should not have received similar assistance from govt/NGO in the last 3 years (1 year for children under 12).',
        ],
        hi: [
          'कम से कम 40% बेंचमार्क दिव्यांगता दर्शाने वाला UDID कार्ड या प्रमाण पत्र होना चाहिए।',
          'सभी स्रोतों से मासिक आय ₹30,000/माह (₹3,60,000/वर्ष) से अधिक नहीं होनी चाहिए।',
          'पिछले 3 वर्षों (12 वर्ष से कम बच्चों के लिए 1 वर्ष) में समान सहायता न ली हो।',
        ],
        mr: [
          'किमान ४०% दिव्यांगत्व दर्शवणारे UDID कार्ड किंवा प्रमाणपत्र आवश्यक आहे.',
          'सर्व स्रोतांमधून मासिक उत्पन्न ₹३०,०००/महिना (वार्षिक ₹३,६०,०००) पेक्षा जास्त नसावे.',
          'मागील ३ वर्षांत (१२ वर्षांखालील मुलांसाठी १ वर्ष) अशीच मदत घेतलेली नसावी.',
        ],
      },
    },
    ruleSummary: {
      en: 'Certified disability ≥ 40% (UDID) and monthly income ≤ ₹30,000 (₹3,60,000/year).',
      hi: 'प्रमाणित दिव्यांगता ≥ 40% (UDID) और मासिक आय ≤ ₹30,000 (₹3,60,000/वर्ष)।',
      mr: 'प्रमाणित दिव्यांगत्व ≥ ४०% (UDID) आणि मासिक उत्पन्न ≤ ₹३०,००० (वार्षिक ₹३,६०,०००).',
    },
    requiredDocuments: [
      COMMON_DOCUMENTS.aadhaar,
      COMMON_DOCUMENTS.udid_cert,
      COMMON_DOCUMENTS.income_cert,
    ],
    applicationProcedure: {
      en: [
        'Register on the official ARJUN portal (adip.depwd.gov.in) or attend an ALIMCO / PMD-VK assessment camp.',
        'Submit your UDID card, Aadhaar card, and monthly/annual income certificate.',
        'Undergo medical/technical assessment for the required assistive device and collect upon approval.',
      ],
      hi: [
        'आधिकारिक ARJUN पोर्टल (adip.depwd.gov.in) पर पंजीकरण करें या ALIMCO / PMD-VK शिविर में जाएं।',
        'अपना UDID कार्ड, आधार कार्ड और आय प्रमाण पत्र जमा करें।',
        'आवश्यक सहायक उपकरण के लिए मूल्यांकन कराएं और स्वीकृति के बाद उपकरण प्राप्त करें।',
      ],
      mr: [
        'अधिकृत ARJUN पोर्टल (adip.depwd.gov.in) वर नोंदणी करा किंवा ALIMCO / PMD-VK शिबिरात सहभागी व्हा.',
        'तुमचे UDID कार्ड, आधार कार्ड आणि उत्पन्नाचा दाखला सादर करा.',
        'आवश्यक उपकरणासाठी तपासणी पूर्ण करून मंजुरीनंतर सहाय्यक उपकरण प्राप्त करा.',
      ],
    },
    importantConditions: {
      en: [
        'Income ceiling is ₹30,000/month (₹22,500/month for 100% free aid).',
      ],
      hi: [
        'अधिकतम मासिक आय सीमा ₹30,000/माह है (100% निःशुल्क सहायता हेतु ₹22,500/माह)।',
      ],
      mr: [
        'कमाल मासिक उत्पन्न मर्यादा ₹३०,०००/महिना आहे (१००% मोफत मदतीसाठी ₹२२,५००/महिना).',
      ],
    },
    officialSourceName: 'DEPwD ARJUN Portal (adip.depwd.gov.in)',
    officialSourceUrl: 'https://adip.depwd.gov.in',
    officialApplyUrl: 'https://adip.depwd.gov.in',
    lastVerifiedAt: '2026-12-18',
    verificationStatus: 'verified_source',
    isPublished: true,
  },
  {
    id: 'scheme-pm-vishwakarma',
    code: 'PM-VISHWAKARMA',
    slug: 'pm-vishwakarma-artisan-support',
    category: 'employment',
    title: {
      en: 'PM Vishwakarma Scheme (Traditional Artisans & Craftspeople)',
      hi: 'पीएम विश्वकर्मा योजना (पारंपरिक कारीगर एवं शिल्पकार)',
      mr: 'पीएम विश्वकर्मा योजना (पारंपरिक कारागीर व हस्तकलाकार)',
    },
    shortDescription: {
      en: 'End-to-end support for artisans in 18 traditional trades: skill training with ₹500/day stipend, ₹15,000 toolkit e-voucher, and collateral-free credit up to ₹3 Lakh at 5% interest.',
      hi: '18 पारंपरिक व्यवसायों के कारीगरों के लिए ₹500/दिन प्रशिक्षण वजीफा, ₹15,000 टूलकिट वाउचर और 5% ब्याज पर ₹3 लाख तक ऋण सहायता।',
      mr: '१८ पारंपरिक व्यवसायांतील कारागिरांसाठी ₹५००/दिवस प्रशिक्षण भत्ता, ₹१५,००० टूलकिट व्हाउचर आणि ५% व्याजदराने ₹३ लाखापर्यंत कर्ज सहाय्य.',
    },
    detailedDescription: {
      en: 'PM Vishwakarma formally recognizes self-employed artisans and craftspeople across 18 traditional trades (such as carpenter, blacksmith, potter, cobbler, mason, tailor, barber, goldsmith, and washerman) with a Vishwakarma Certificate/ID, training stipend, toolkit grant, and concessional enterprise loans.',
      hi: 'पीएम विश्वकर्मा योजना बढ़ई, लोहार, कुम्हार, मोची, राजमिस्त्री, दर्जी, नाई, सुनार, धोबी आदि 18 पारंपरिक व्यवसायों के कारीगरों को पहचान पत्र, प्रशिक्षण वजीफा, टूलकिट अनुदान और रियायती ऋण प्रदान करती है।',
      mr: 'पीएम विश्वकर्मा योजनेद्वारे सुतार, लोहार, कुंभार, चर्मकार, गवंडी, शिंपी, न्हावी, सोनार, धोबी अशा १८ पारंपरिक व्यवसायांतील कारागिरांना ओळखपत्र, प्रशिक्षण भत्ता, टूलकिट अनुदान व सवलतीचे कर्ज मिळते.',
    },
    benefitSummary: {
      en: 'PM Vishwakarma ID, ₹500/day training stipend, up to ₹15,000 toolkit e-voucher, and up to ₹3 Lakh collateral-free credit at 5% interest.',
      hi: 'विश्वकर्मा प्रमाण पत्र, ₹500/दिन प्रशिक्षण वजीफा, ₹15,000 तक टूलकिट वाउचर, और 5% ब्याज पर ₹3 लाख तक बिना गारंटी ऋण।',
      mr: 'विश्वकर्मा ओळखपत्र, ₹५००/दिवस प्रशिक्षण भत्ता, ₹१५,००० पर्यंत टूलकिट व्हाउचर व ५% दराने ₹३ लाखापर्यंत तारणमुक्त कर्ज.',
    },
    administeringAuthority: {
      en: 'Ministry of Micro, Small & Medium Enterprises (MSME), Govt. of India',
      hi: 'सूक्ष्म, लघु और मध्यम उद्यम मंत्रालय (MSME), भारत सरकार',
      mr: 'सूक्ष्म, लघु आणि मध्यम उद्योग मंत्रालय (MSME), भारत सरकार',
    },
    rules: {
      minAge: 18,
      allowedOccupations: ['self_employed', 'daily_wage'],
      eligibleStates: ['ALL'],
      additionalConditions: {
        en: [
          'Must be engaged in one of the 18 covered traditional self-employed trades working with hands and tools.',
          'Restricted to one member per family.',
          'Persons in regular government service and their family members are not eligible.',
        ],
        hi: [
          '18 सूचीबद्ध पारंपरिक स्व-रोजगार व्यवसायों में से किसी एक में कार्यरत होना चाहिए।',
          'प्रति परिवार केवल एक सदस्य पात्र है।',
          'नियमित सरकारी सेवा में कार्यरत व्यक्ति और उनके परिवार के सदस्य पात्र नहीं हैं।',
        ],
        mr: [
          '१८ समाविष्ट पारंपरिक स्वयंरोजगार व्यवसायांपैकी एकात कार्यरत असावे.',
          'प्रति कुटुंब केवळ एकच सदस्य नोंदणी करू शकतो.',
          'नियमित सरकारी नोकरीतील व्यक्ती व त्यांचे कुटुंबीय अपात्र आहेत.',
        ],
      },
    },
    ruleSummary: {
      en: 'Self-employed artisans/craftspeople (18+ yrs) in 18 traditional trades; 1 per family.',
      hi: '18 पारंपरिक व्यवसायों में स्व-रोजगार कारीगर (18+ वर्ष); प्रति परिवार 1 सदस्य।',
      mr: '१८ पारंपरिक व्यवसायांतील स्वयंरोजगार कारागीर (१८+ वर्षे); प्रति कुटुंब १ सदस्य.',
    },
    requiredDocuments: [
      COMMON_DOCUMENTS.aadhaar,
      COMMON_DOCUMENTS.bank_passbook,
      COMMON_DOCUMENTS.ration_family_id,
    ],
    applicationProcedure: {
      en: [
        'Visit your nearest Common Service Centre (CSC) or access pmvishwakarma.gov.in.',
        'Complete Aadhaar biometric/OTP verification and select your traditional trade.',
        'Await three-step verification (Gram Panchayat/ULB, District Committee, Screening Committee).',
        'Receive PM Vishwakarma Certificate/ID and begin basic training for toolkit & loan access.',
      ],
      hi: [
        'निकटतम कॉमन सर्विस सेंटर (CSC) पर जाएं या pmvishwakarma.gov.in खोलें।',
        'आधार बायोमेट्रिक/ओटीपी सत्यापन पूरा करें और अपना पारंपरिक व्यवसाय चुनें।',
        'त्रि-स्तरीय सत्यापन (ग्राम पंचायत/शहरी निकाय, जिला समिति) की प्रतीक्षा करें।',
        'प्रमाण पत्र/आईडी प्राप्त करें और टूलकिट व ऋण लाभ के लिए प्रशिक्षण शुरू करें।',
      ],
      mr: [
        'जवळच्या महा-ई-सेवा केंद्राला (CSC) भेट द्या किंवा pmvishwakarma.gov.in वर जा.',
        'आधार बायोमेट्रिक/OTP पडताळणी पूर्ण करून तुमचा पारंपरिक व्यवसाय निवडा.',
        'त्रिस्तरीय पडताळणी (ग्रामपंचायत/नगरपालिका, जिल्हा समिती) पूर्ण होईपर्यंत प्रतीक्षा करा.',
        'विश्वकर्मा ओळखपत्र मिळवून टूलकिट व कर्जासाठी प्रशिक्षण सुरू करा.',
      ],
    },
    importantConditions: {
      en: [
        'Applicants with unpaid central credit loans (PMEGP/Mudra/PM SVANidhi) from the past 5 years are ineligible until repaid.',
      ],
      hi: [
        'पिछले 5 वर्षों में PMEGP/मुद्रा/स्वनिधि का बकाया ऋण होने पर चुकाने तक अपात्र रहेंगे।',
      ],
      mr: [
        'मागील ५ वर्षांत PMEGP/मुद्रा/स्वनिधी अंतर्गत थकित कर्ज असल्यास ते फेडल्याशिवाय अपात्र.',
      ],
    },
    officialSourceName: 'PM Vishwakarma Official Portal',
    officialSourceUrl: 'https://www.pmvishwakarma.gov.in',
    officialApplyUrl: 'https://www.pmvishwakarma.gov.in',
    lastVerifiedAt: '2026-12-18',
    verificationStatus: 'verified_source',
    isPublished: true,
  },
  {
    id: 'scheme-pmmvy',
    code: 'MWCD-PMMVY',
    slug: 'pradhan-mantri-matru-vandana-yojana',
    category: 'women_empowerment',
    title: {
      en: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
      hi: 'प्रधानमंत्री मातृ वंदना योजना (PMMVY)',
      mr: 'प्रधानमंत्री मातृ वंदना योजना (PMMVY)',
    },
    shortDescription: {
      en: 'Maternity benefit scheme under Mission Shakti providing ₹5,000 for the first child and ₹6,000 for a second girl child to eligible pregnant and lactating women.',
      hi: 'मिशन शक्ति के तहत पात्र गर्भवती एवं स्तनपान कराने वाली महिलाओं को पहले बच्चे पर ₹5,000 और दूसरी बालिका संतान पर ₹6,000 की सहायता।',
      mr: 'मिशन शक्ती अंतर्गत पात्र गर्भवती व स्तनदा मातांना पहिल्या अपत्यासाठी ₹५,००० आणि दुसरी मुलगी झाल्यास ₹६,००० अर्थसहाय्य.',
    },
    detailedDescription: {
      en: 'Implemented by the Ministry of Women & Child Development, PMMVY provides partial wage-loss compensation via DBT to support maternal nutrition and health-seeking behavior among economically and socially disadvantaged mothers.',
      hi: 'महिला एवं बाल विकास मंत्रालय द्वारा संचालित PMMVY पात्र माताओं को पोषण और स्वास्थ्य देखभाल सुनिश्चित करने हेतु DBT के माध्यम से आंशिक मजदूरी क्षतिपूर्ति प्रदान करती है।',
      mr: 'महिला व बाल विकास मंत्रालयामार्फत राबवल्या जाणाऱ्या PMMVY द्वारे पात्र मातांना पोषण व आरोग्य सेवेसाठी DBT द्वारे मजुरी भरपाई मदत दिली जाते.',
    },
    benefitSummary: {
      en: '₹5,000 DBT for first live birth and ₹6,000 DBT for second child if the second child is a girl.',
      hi: 'पहले जीवित जन्म पर ₹5,000 और दूसरी संतान बालिका होने पर ₹6,000 सीधे DBT द्वारा।',
      mr: 'पहिल्या अपत्यासाठी ₹५,००० आणि दुसरी मुलगी झाल्यास ₹६,००० थेट DBT द्वारे.',
    },
    administeringAuthority: {
      en: 'Ministry of Women & Child Development, Government of India',
      hi: 'महिला एवं बाल विकास मंत्रालय, भारत सरकार',
      mr: 'महिला व बाल विकास मंत्रालय, भारत सरकार',
    },
    rules: {
      minAge: 19,
      maxAnnualIncome: 800000,
      preferredGender: ['female'],
      eligibleStates: ['ALL'],
      additionalConditions: {
        en: [
          'For pregnant and lactating women belonging to eligible disadvantaged categories (SC/ST, Divyang, BPL, PMJAY, e-Shram, PM-KISAN, MGNREGA, or family income < ₹8 Lakh/year).',
          'Women in regular Central/State Government or PSU employment are excluded.',
        ],
        hi: [
          'पात्र वर्गों (SC/ST, दिव्यांग, BPL, PMJAY, ई-श्रम, PM-KISAN, मनरेगा या वार्षिक आय ₹8 लाख से कम) की गर्भवती व धात्री महिलाओं के लिए।',
          'केंद्र/राज्य सरकार या पीएसयू की नियमित कर्मचारी महिलाएं पात्र नहीं हैं।',
        ],
        mr: [
          'पात्र गटातील (SC/ST, दिव्यांग, BPL, PMJAY, ई-श्रम, PM-KISAN, मनरेगा किंवा कौटुंबिक उत्पन्न ₹८ लाखांपेक्षा कमी) गर्भवती व स्तनदा मातांसाठी.',
          'केंद्र/राज्य सरकारी किंवा PSU मधील नियमित नोकरदार महिला अपात्र आहेत.',
        ],
      },
    },
    ruleSummary: {
      en: 'Eligible pregnant/lactating women (family income < ₹8 Lakh/yr or priority category); not in govt/PSU service.',
      hi: 'पात्र गर्भवती/धात्री महिलाएं (पारिवारिक आय < ₹8 लाख/वर्ष या प्राथमिकता वर्ग); सरकारी सेवा अपवाद।',
      mr: 'पात्र गर्भवती/स्तनदा माता (कौटुंबिक उत्पन्न < ₹८ लाख/वर्ष किंवा प्राधान्य गट); सरकारी नोकरदार अपात्र.',
    },
    requiredDocuments: [
      COMMON_DOCUMENTS.aadhaar,
      COMMON_DOCUMENTS.mcp_card,
      COMMON_DOCUMENTS.bank_passbook,
      COMMON_DOCUMENTS.income_cert,
    ],
    applicationProcedure: {
      en: [
        'Visit your nearest Anganwadi Centre / ASHA worker or register online at pmmvy.wcd.gov.in.',
        'Provide your Aadhaar card, Mother & Child Protection (MCP) card, and eligibility category proof.',
        'Link your Aadhaar-seeded bank or post office passbook for DBT installments.',
      ],
      hi: [
        'निकटतम आंगनवाड़ी केंद्र / आशा कार्यकर्ता से संपर्क करें या pmmvy.wcd.gov.in पर ऑनलाइन पंजीकरण करें।',
        'अपना आधार कार्ड, MCP कार्ड और पात्रता श्रेणी प्रमाण प्रस्तुत करें।',
        'डीबीटी किस्तों के लिए आधार-लिंक्ड बैंक या डाकघर पासबुक जोड़ें।',
      ],
      mr: [
        'जवळच्या अंगणवाडी केंद्र / आशा सेविकेची भेट घ्या किंवा pmmvy.wcd.gov.in वर नोंदणी करा.',
        'आधार कार्ड, MCP कार्ड आणि पात्रता गटाचा पुरावा सादर करा.',
        'DBT हप्त्यांसाठी आधार-लिंक्ड बँक किंवा पोस्ट ऑफिस खाते जोडा.',
      ],
    },
    importantConditions: {
      en: [
        'Second child benefit of ₹6,000 applies strictly when the second child is a girl.',
      ],
      hi: [
        'दूसरी संतान पर ₹6,000 का लाभ केवल बालिका होने पर ही देय है।',
      ],
      mr: [
        'दुसऱ्या अपत्यासाठीचा ₹६,००० चा लाभ केवळ मुलगी झाल्यासच मिळतो.',
      ],
    },
    officialSourceName: 'PMMVY Official Portal (Ministry of WCD)',
    officialSourceUrl: 'https://pmmvy.wcd.gov.in',
    officialApplyUrl: 'https://pmmvy.wcd.gov.in',
    lastVerifiedAt: '2026-12-18',
    verificationStatus: 'verified_source',
    isPublished: true,
  },
  {
    id: 'scheme-pmay-u2',
    code: 'MoHUA-PMAY-U2',
    slug: 'pradhan-mantri-awas-yojana-urban-2',
    category: 'housing',
    title: {
      en: 'Pradhan Mantri Awas Yojana – Urban 2.0 (PMAY-U 2.0)',
      hi: 'प्रधानमंत्री आवास योजना – शहरी 2.0 (PMAY-U 2.0)',
      mr: 'प्रधानमंत्री आवास योजना – शहरी २.० (PMAY-U 2.0)',
    },
    shortDescription: {
      en: 'Urban affordable housing mission helping EWS (≤₹3L), LIG (₹3L–₹6L), and MIG (₹6L–₹9L) families without a pucca house to construct, buy, or rent an all-weather home.',
      hi: 'पक्का मकान न रखने वाले शहरी EWS (≤₹3 लाख), LIG (₹3–6 लाख) और MIG (₹6–9 लाख) परिवारों के लिए किफायती आवास सहायता।',
      mr: 'पक्के घर नसलेल्या शहरी EWS (≤₹३ लाख), LIG (₹३–६ लाख) आणि MIG (₹६–९ लाख) कुटुंबांसाठी परवडणारे घरकुल सहाय्य.',
    },
    detailedDescription: {
      en: 'PMAY-U 2.0 supports urban poor and middle-class families across four verticals: Beneficiary Led Construction (BLC, up to ₹2.5L for EWS), Affordable Housing in Partnership (AHP), Interest Subsidy Scheme (ISS for EWS/LIG/MIG home loans), and Affordable Rental Housing (ARH).',
      hi: 'PMAY-U 2.0 चार घटकों—BLC (EWS हेतु ₹2.5 लाख तक), AHP, ब्याज सब्सिडी योजना (ISS), और किफायती किराया आवास (ARH)—के माध्यम से शहरी परिवारों को आवास सहायता देती है।',
      mr: 'PMAY-U 2.0 ही योजना BLC (EWS साठी ₹२.५ लाखापर्यंत), AHP, व्याज अनुदान (ISS) आणि परवडणारे भाडे निवास (ARH) या चार घटकांद्वारे शहरी कुटुंबांना घरकुल मदत देते.',
    },
    benefitSummary: {
      en: 'Up to ₹2.5 Lakh central/state assistance under BLC/AHP for EWS (≤₹3L), or home-loan interest subsidy under ISS (up to ₹9L annual income).',
      hi: 'EWS (≤₹3 लाख) हेतु BLC/AHP में ₹2.5 लाख तक सहायता, या ISS में गृह ऋण ब्याज सब्सिडी (₹9 लाख तक आय)।',
      mr: 'EWS (≤₹३ लाख) साठी BLC/AHP अंतर्गत ₹२.५ लाखापर्यंत मदत, किंवा ISS मध्ये गृहकर्ज व्याज अनुदान (₹९ लाखांपर्यंत उत्पन्न).',
    },
    administeringAuthority: {
      en: 'Ministry of Housing & Urban Affairs (MoHUA), Government of India',
      hi: 'आवासन और शहरी कार्य मंत्रालय (MoHUA), भारत सरकार',
      mr: 'गृहनिर्माण व शहरी व्यवहार मंत्रालय (MoHUA), भारत सरकार',
    },
    rules: {
      minAge: 18,
      maxAnnualIncome: 900000,
      eligibleStates: ['ALL'],
      additionalConditions: {
        en: [
          'Beneficiary family must NOT own a pucca house anywhere in India.',
          'Annual household income tiers: EWS ≤ ₹3,00,000; LIG ₹3,00,001–₹6,00,000; MIG ₹6,00,001–₹9,00,000.',
          'Must not have previously availed central/state housing scheme benefits.',
        ],
        hi: [
          'लाभार्थी परिवार के नाम पर भारत में कहीं भी पक्का मकान नहीं होना चाहिए।',
          'वार्षिक आय वर्ग: EWS ≤ ₹3,00,000; LIG ₹3–6 लाख; MIG ₹6–9 लाख।',
          'पूर्व में किसी केंद्र/राज्य आवास योजना का लाभ न लिया हो।',
        ],
        mr: [
          'लाभार्थी कुटुंबाच्या नावावर भारतात कोठेही पक्के घर नसावे.',
          'वार्षिक उत्पन्न गट: EWS ≤ ₹३,००,०००; LIG ₹३–६ लाख; MIG ₹६–९ लाख.',
          'पूर्वी केंद्र/राज्य आवास योजनेचा लाभ घेतलेला नसावा.',
        ],
      },
    },
    ruleSummary: {
      en: 'Urban families without a pucca house; annual income up to ₹9,00,000 (EWS/LIG/MIG tiers).',
      hi: 'बिना पक्के मकान वाले शहरी परिवार; वार्षिक आय ₹9,00,000 तक (EWS/LIG/MIG)।',
      mr: 'पक्के घर नसलेली शहरी कुटुंबे; वार्षिक उत्पन्न ₹९,००,००० पर्यंत (EWS/LIG/MIG).',
    },
    requiredDocuments: [
      COMMON_DOCUMENTS.aadhaar,
      COMMON_DOCUMENTS.income_cert,
      COMMON_DOCUMENTS.bank_passbook,
      COMMON_DOCUMENTS.ration_family_id,
    ],
    applicationProcedure: {
      en: [
        'Visit pmay-urban.gov.in and select "Apply for PMAY-U 2.0".',
        'Check eligibility and select your vertical (BLC, AHP, ISS, or ARH).',
        'Verify Aadhaar, enter family income & urban local body details, and submit with supporting proofs.',
      ],
      hi: [
        'pmay-urban.gov.in पर जाएं और "Apply for PMAY-U 2.0" चुनें।',
        'पात्रता जांचें और अपना घटक (BLC, AHP, ISS, या ARH) चुनें।',
        'आधार सत्यापित करें, आय व शहरी निकाय विवरण भरें और दस्तावेज़ सहित सबमिट करें।',
      ],
      mr: [
        'pmay-urban.gov.in वर जाऊन "Apply for PMAY-U 2.0" निवडा.',
        'पात्रता तपासा आणि तुमचा घटक (BLC, AHP, ISS, किंवा ARH) निवडा.',
        'आधार पडताळणी करून उत्पन्न व नगरपालिका तपशील भरा आणि कागदपत्रांसह सादर करा.',
      ],
    },
    importantConditions: {
      en: [
        'Priority is accorded to widows, single women, PwDs, senior citizens, SCs/STs, street vendors, and Vishwakarma artisans.',
      ],
      hi: [
        'विधवा, एकल महिला, दिव्यांगजन, वरिष्ठ नागरिक, SC/ST, स्ट्रीट वेंडर और विश्वकर्मा कारीगरों को प्राथमिकता दी जाती है।',
      ],
      mr: [
        'विधवा, एकल महिला, दिव्यांग, ज्येष्ठ नागरिक, SC/ST, पथारी विक्रेते आणि विश्वकर्मा कारागिरांना प्राधान्य दिले जाते.',
      ],
    },
    officialSourceName: 'PMAY-Urban 2.0 Official Portal (pmay-urban.gov.in)',
    officialSourceUrl: 'https://pmay-urban.gov.in/',
    officialApplyUrl: 'https://pmay-urban.gov.in/',
    lastVerifiedAt: '2026-12-18',
    verificationStatus: 'verified_source',
    isPublished: true,
  },
  {
    id: 'scheme-atal-pension-yojana',
    code: 'DFS-APY',
    slug: 'atal-pension-yojana',
    category: 'financial_assistance',
    title: {
      en: 'Atal Pension Yojana (APY)',
      hi: 'अटल पेंशन योजना (APY)',
      mr: 'अटल पेन्शन योजना (APY)',
    },
    shortDescription: {
      en: 'Government-guaranteed contributory pension scheme for citizens aged 18–40 (non-income-tax payers), providing ₹1,000 to ₹5,000 monthly pension after age 60.',
      hi: '18–40 वर्ष के गैर-आयकरदाता नागरिकों के लिए 60 वर्ष के बाद ₹1,000 से ₹5,000 मासिक गारंटीड पेंशन योजना।',
      mr: '१८–४० वयोगटातील आयकर न भरणाऱ्या नागरिकांसाठी वयाच्या ६० नंतर ₹१,००० ते ₹५,००० हमी मासिक निवृत्तीवेतन योजना.',
    },
    detailedDescription: {
      en: 'Focused on workers in the unorganized sector, APY guarantees a fixed monthly pension between ₹1,000 and ₹5,000 starting at age 60, lifetime continuation to the spouse after subscriber demise, and return of accumulated corpus to the nominee.',
      hi: 'असंगठित क्षेत्र के श्रमिकों पर केंद्रित APY 60 वर्ष की आयु से ₹1,000 से ₹5,000 मासिक पेंशन, जीवनसाथी को आजीवन पेंशन और नामित व्यक्ति को संचित धनराशि वापसी की गारंटी देती है।',
      mr: 'असंघटित क्षेत्रातील कामगारांसाठी APY मध्ये वयाच्या ६० नंतर ₹१,००० ते ₹५,००० निश्चित मासिक निवृत्तीवेतन, जोडीदारास आजीवन पेन्शन आणि वारसास संचित निधीची हमी दिली जाते.',
    },
    benefitSummary: {
      en: 'Guaranteed ₹1,000 to ₹5,000/month pension at age 60, spouse pension for life, and corpus return to nominee.',
      hi: '60 वर्ष पर ₹1,000 से ₹5,000/माह गारंटीड पेंशन, जीवनसाथी को आजीवन लाभ एवं नॉमिनी को कॉर्पस वापसी।',
      mr: 'वयाच्या ६० नंतर ₹१,००० ते ₹५,०००/महिना हमी पेन्शन, जोडीदारास आजीवन लाभ व वारसास निधी परतावा.',
    },
    administeringAuthority: {
      en: 'Pension Fund Regulatory and Development Authority (PFRDA) / Dept. of Financial Services',
      hi: 'पेंशन निधि विनियामक और विकास प्राधिकरण (PFRDA) / वित्तीय सेवा विभाग',
      mr: 'निवृत्तीवेतन निधी नियामक व विकास प्राधिकरण (PFRDA) / वित्तीय सेवा विभाग',
    },
    rules: {
      minAge: 18,
      maxAge: 40,
      eligibleStates: ['ALL'],
      additionalConditions: {
        en: [
          'Must hold a savings bank or post office savings account.',
          'Individuals who are or have been income-tax payers are NOT eligible (effective 1 October 2022).',
        ],
        hi: [
          'बचत बैंक खाता या डाकघर बचत खाता होना आवश्यक है।',
          '1 अक्टूबर 2022 से आयकरदाता (वर्तमान या पूर्व) इस योजना में शामिल होने के पात्र नहीं हैं।',
        ],
        mr: [
          'बचत बँक किंवा पोस्ट ऑफिस बचत खाते असणे आवश्यक आहे.',
          '१ ऑक्टोबर २०२२ पासून आयकरदाते (सध्याचे किंवा माजी) या योजनेत सहभागी होण्यास अपात्र आहेत.',
        ],
      },
    },
    ruleSummary: {
      en: 'Indian citizens aged 18–40 years with a savings bank/post office account who are non-income-tax payers.',
      hi: '18–40 वर्ष के गैर-आयकरदाता भारतीय नागरिक जिनके पास बचत बैंक/डाकघर खाता हो।',
      mr: 'बचत बँक/पोस्ट खाते असलेले १८–४० वयोगटातील आयकर न भरणारे भारतीय नागरिक.',
    },
    requiredDocuments: [
      COMMON_DOCUMENTS.aadhaar,
      COMMON_DOCUMENTS.bank_passbook,
    ],
    applicationProcedure: {
      en: [
        'Visit the bank or post office branch where you hold an active savings account (or use net banking / e-APY via Protean CRA).',
        'Choose your desired pension slab (₹1,000 / ₹2,000 / ₹3,000 / ₹4,000 / ₹5,000) and contribution frequency.',
        'Submit Aadhaar, mobile number, and nominee details and enable auto-debit.',
      ],
      hi: [
        'जिस बैंक या डाकघर में आपका बचत खाता है वहां जाएं (या नेट बैंकिंग / e-APY का उपयोग करें)।',
        'अपना वांछित पेंशन स्लैब (₹1,000 से ₹5,000) और योगदान आवृत्ति चुनें।',
        'आधार, मोबाइल नंबर और नॉमिनी विवरण दें तथा ऑटो-डेबिट सक्रिय करें।',
      ],
      mr: [
        'तुमचे बचत खाते असलेल्या बँक किंवा पोस्ट ऑफिस शाखेत जा (किंवा नेट बँकिंग / e-APY वापरा).',
        'इच्छित पेन्शन स्लॅब (₹१,००० ते ₹५,०००) आणि हप्ता कालावधी निवडा.',
        'आधार, मोबाईल क्रमांक व वारसाचा तपशील देऊन ऑटो-डेबिट सुरू करा.',
      ],
    },
    importantConditions: {
      en: [
        'Minimum contribution period is 20 years or more (maturity at age 60).',
      ],
      hi: [
        'न्यूनतम योगदान अवधि 20 वर्ष या उससे अधिक है (60 वर्ष की आयु पर परिपक्वता)।',
      ],
      mr: [
        'किमान योगदान कालावधी २० वर्षे किंवा अधिक आहे (वयाच्या ६० व्या वर्षी निवृत्तीवेतन सुरू होते).',
      ],
    },
    officialSourceName: 'Protean (NSDL) CRA / myScheme.gov.in',
    officialSourceUrl: 'https://www.myscheme.gov.in',
    officialApplyUrl: 'https://www.npscra.nsdl.co.in',
    lastVerifiedAt: '2026-12-18',
    verificationStatus: 'verified_source',
    isPublished: true,
  },
];
