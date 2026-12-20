import type { SampleDocumentRequirement, SampleScheme } from '../types';

export const SAMPLE_DOCUMENTS: Record<string, SampleDocumentRequirement> = {
  aadhaar: {
    id: 'doc-aadhaar',
    name: {
      en: 'Aadhaar Card / Identity Proof',
      hi: 'आधार कार्ड / पहचान प्रमाण',
      mr: 'आधार कार्ड / ओळखपत्र',
    },
    description: {
      en: 'Primary identity and demographic verification document (keep mobile number linked for OTP verification).',
      hi: 'प्राथमिक पहचान और जनसांख्यिकीय सत्यापन दस्तावेज़ (ओटीपी सत्यापन के लिए मोबाइल नंबर लिंक रखें)।',
      mr: 'प्राथमिक ओळख आणि लोकसंख्याशास्त्रीय पडताळणी दस्तऐवज (OTP पडताळणीसाठी मोबाईल क्रमांक लिंक ठेवा).',
    },
    whereToObtain: {
      en: 'Nearest Aadhaar Seva Kendra / Post Office',
      hi: 'निकटतम आधार सेवा केंद्र / डाकघर',
      mr: 'जवळचे आधार सेवा केंद्र / टपाल कार्यालय',
    },
    isMandatory: true,
  },
  income_cert: {
    id: 'doc-income',
    name: {
      en: 'Annual Family Income Certificate',
      hi: 'वार्षिक पारिवारिक आय प्रमाण पत्र',
      mr: 'वार्षिक कौटुंबिक उत्पन्न दाखला',
    },
    description: {
      en: 'Issued by local Tehsildar / Revenue Office confirming annual household income.',
      hi: 'वार्षिक पारिवारिक आय की पुष्टि के लिए तहसीलदार / राजस्व कार्यालय द्वारा जारी प्रमाण पत्र।',
      mr: 'वार्षिक कौटुंबिक उत्पन्नाची पुष्टी करण्यासाठी तहसीलदार / महसूल कार्यालयाने दिलेला दाखला.',
    },
    whereToObtain: {
      en: 'Tehsil Office / State e-District Portal / CSC',
      hi: 'तहसील कार्यालय / राज्य ई-डिस्ट्रिक्ट पोर्टल / सीएससी',
      mr: 'तहसील कार्यालय / राज्य ई-डिस्ट्रिक्ट पोर्टल / महा-ई-सेवा केंद्र',
    },
    isMandatory: true,
  },
  domicile: {
    id: 'doc-domicile',
    name: {
      en: 'Residence / Domicile Certificate',
      hi: 'निवास / अधिवास प्रमाण पत्र',
      mr: 'रहिवासी / अधिवास दाखला',
    },
    description: {
      en: 'Confirms state and district residency for regional welfare eligibility.',
      hi: 'क्षेत्रीय कल्याण पात्रता के लिए राज्य और जिले के निवास की पुष्टि करता है।',
      mr: 'प्रादेशिक कल्याण पात्रतेसाठी राज्य आणि जिल्ह्यातील वास्तव्याची पुष्टी करते.',
    },
    whereToObtain: {
      en: 'State e-Services Portal / Local Municipal or Gram Panchayat Office',
      hi: 'राज्य ई-सेवा पोर्टल / स्थानीय नगर पालिका या ग्राम पंचायत कार्यालय',
      mr: 'राज्य ई-सेवा पोर्टल / स्थानिक नगरपालिका किंवा ग्रामपंचायत कार्यालय',
    },
    isMandatory: true,
  },
  bank_passbook: {
    id: 'doc-bank',
    name: {
      en: 'Bank Passbook (Aadhaar-Seeded / DBT Ready)',
      hi: 'बैंक पासबुक (आधार-लिंक्ड / डीबीटी सक्षम)',
      mr: 'बँक पासबुक (आधार-लिंक्ड / DBT सक्षम)',
    },
    description: {
      en: 'Active savings bank account passbook showing IFSC code and account number for direct benefit transfer.',
      hi: 'प्रत्यक्ष लाभ अंतरण के लिए आईएफएससी कोड और खाता संख्या दर्शाती सक्रिय बचत बैंक खाते की पासबुक।',
      mr: 'थेट लाभ हस्तांतरणासाठी IFSC कोड आणि खाते क्रमांक असलेले सक्रिय बचत बँक पासबुक.',
    },
    whereToObtain: {
      en: 'Your Bank Branch / India Post Payments Bank',
      hi: 'आपकी बैंक शाखा / इंडिया पोस्ट पेमेंट्स बैंक',
      mr: 'तुमची बँक शाखा / इंडिया पोस्ट पेमेंट्स बँक',
    },
    isMandatory: true,
  },
  age_proof: {
    id: 'doc-age',
    name: {
      en: 'Age / Birth Proof Document',
      hi: 'आयु / जन्म प्रमाण दस्तावेज़',
      mr: 'वय / जन्मतारखेचा पुरावा',
    },
    description: {
      en: 'Birth certificate, school leaving certificate, or government-issued senior citizen ID showing date of birth.',
      hi: 'जन्म तिथि दर्शाने वाला जन्म प्रमाण पत्र, स्कूल छोड़ने का प्रमाण पत्र, या सरकारी वरिष्ठ नागरिक पहचान पत्र।',
      mr: 'जन्मतारीख दर्शवणारा जन्म दाखला, शाळा सोडल्याचा दाखला किंवा शासकीय ज्येष्ठ नागरिक ओळखपत्र.',
    },
    whereToObtain: {
      en: 'Municipal Corporation / Gram Panchayat / School Record',
      hi: 'नगर निगम / ग्राम पंचायत / विद्यालय रिकॉर्ड',
      mr: 'महानगरपालिका / ग्रामपंचायत / शाळेचा दाखला',
    },
    isMandatory: true,
  },
  udid_cert: {
    id: 'doc-udid',
    name: {
      en: 'Disability Certificate / UDID Card',
      hi: 'दिव्यांगता प्रमाण पत्र / यूडीआईडी कार्ड',
      mr: 'दिव्यांग प्रमाणपत्र / UDID कार्ड',
    },
    description: {
      en: 'Medical board disability assessment certificate or Unique Disability ID card.',
      hi: 'मेडिकल बोर्ड दिव्यांगता मूल्यांकन प्रमाण पत्र या विशिष्ट दिव्यांगता पहचान (UDID) कार्ड।',
      mr: 'वैद्यकीय मंडळाचे दिव्यांगत्व प्रमाणपत्र किंवा युनिक डिसेबिलिटी आयडी (UDID) कार्ड.',
    },
    whereToObtain: {
      en: 'District Medical Board / Government Hospital',
      hi: 'जिला मेडिकल बोर्ड / सरकारी अस्पताल',
      mr: 'जिल्हा वैद्यकीय मंडळ / शासकीय रुग्णालय',
    },
    isMandatory: true,
  },
  education_proof: {
    id: 'doc-education',
    name: {
      en: 'Academic Enrolment & Marksheet Proof',
      hi: 'शैक्षणिक नामांकन एवं अंकतालिका प्रमाण',
      mr: 'शैक्षणिक प्रवेश आणि गुणपत्रिका पुरावा',
    },
    description: {
      en: 'Current institution bonafide certificate, fee receipt, and previous examination marksheet.',
      hi: 'वर्तमान संस्थान का बोनाफाइड प्रमाण पत्र, शुल्क रसीद और पिछली परीक्षा की अंकतालिका।',
      mr: 'सध्याच्या संस्थेचे बोनाफाईड प्रमाणपत्र, शुल्क पावती आणि मागील परीक्षेची गुणपत्रिका.',
    },
    whereToObtain: {
      en: 'School / College / Polytechnic Administration Office',
      hi: 'स्कूल / कॉलेज / पॉलिटेक्निक प्रशासन कार्यालय',
      mr: 'शाळा / महाविद्यालय / पॉलिटेक्निक प्रशासन कार्यालय',
    },
    isMandatory: true,
  },
  occupation_proof: {
    id: 'doc-occupation',
    name: {
      en: 'Land Record / Occupation Registration Proof',
      hi: 'भूमि अभिलेख / व्यवसाय पंजीकरण प्रमाण',
      mr: 'जमीन अभिलेख / व्यवसाय नोंदणी पुरावा',
    },
    description: {
      en: 'Cultivator record (7/12 or Khatauni), worker registration card, or small enterprise registration (Udyam sample).',
      hi: 'कृषक अभिलेख (खतौनी/7-12), श्रमिक पंजीकरण कार्ड, या सूक्ष्म उद्यम पंजीकरण प्रमाण।',
      mr: 'शेतकरी नोंद (७/१२ उतारा), कामगार नोंदणी कार्ड किंवा सूक्ष्म उद्योग नोंदणी पुरावा.',
    },
    whereToObtain: {
      en: 'Talathi / Lekhpal Office / Labour Welfare Board / CSC',
      hi: 'तलाठी / लेखपाल कार्यालय / श्रम कल्याण बोर्ड / सीएससी',
      mr: 'तलाठी कार्यालय / कामगार कल्याण मंडळ / महा-ई-सेवा केंद्र',
    },
    isMandatory: false,
  },
};

/**
 * IMPORTANT: Clearly labelled SAMPLE PROTOTYPE schemes for UI & rule-engine validation.
 * Do NOT treat these as verified live government schemes, official links, or official criteria.
 */
export const SAMPLE_PROTOTYPE_SCHEMES: SampleScheme[] = [
  {
    id: 'sample-senior-pension',
    code: 'SAMPLE-SR-01',
    isSamplePrototype: true,
    category: 'senior_welfare',
    title: {
      en: 'Sample: Senior Citizen Social Security Support',
      hi: 'नमूना योजना: वरिष्ठ नागरिक सामाजिक सुरक्षा सहायता',
      mr: 'नमुना योजना: ज्येष्ठ नागरिक सामाजिक सुरक्षा सहाय्य',
    },
    shortDescription: {
      en: 'Prototype welfare model illustrating monthly financial support and healthcare linkage for elderly citizens from low-income households.',
      hi: 'कम आय वाले परिवारों के वरिष्ठ नागरिकों के लिए मासिक वित्तीय सहायता और स्वास्थ्य सेवा जुड़ाव दर्शाने वाला प्रोटोटाइप मॉडल।',
      mr: 'कमी उत्पन्न असलेल्या कुटुंबातील ज्येष्ठ नागरिकांसाठी मासिक आर्थिक मदत आणि आरोग्य सेवा जोडणी दर्शवणारे नमुना मॉडेल.',
    },
    benefitSummary: {
      en: 'Sample illustrative benefit: Monthly pension support & priority health check-up referral (verify actual amount on official state/central portal).',
      hi: 'नमूना लाभ विवरण: मासिक पेंशन सहायता एवं प्राथमिकता स्वास्थ्य जांच संदर्भ (वास्तविक राशि आधिकारिक पोर्टल पर सत्यापित करें)।',
      mr: 'नमुना लाभ तपशील: मासिक निवृत्तीवेतन सहाय्य व प्राधान्य आरोग्य तपासणी संदर्भ (अधिकृत पोर्टलवर प्रत्यक्ष रक्कम तपासा).',
    },
    administeringLevel: {
      en: 'Sample Prototype (Central / State Social Welfare Model)',
      hi: 'नमूना प्रोटोटाइप (केंद्र / राज्य समाज कल्याण मॉडल)',
      mr: 'नमुना प्रोटोटाइप (केंद्र / राज्य समाज कल्याण मॉडेल)',
    },
    rules: {
      minAge: 60,
      maxAnnualIncome: 250000,
    },
    ruleSummary: {
      en: 'Sample rule: Age 60 years or above; Annual family income up to ₹2,50,000.',
      hi: 'नमूना नियम: आयु 60 वर्ष या अधिक; वार्षिक पारिवारिक आय ₹2,50,000 तक।',
      mr: 'नमुना नियम: वय ६० वर्षे किंवा अधिक; वार्षिक कौटुंबिक उत्पन्न ₹२,५०,००० पर्यंत.',
    },
    requiredDocuments: [
      SAMPLE_DOCUMENTS.aadhaar,
      SAMPLE_DOCUMENTS.age_proof,
      SAMPLE_DOCUMENTS.income_cert,
      SAMPLE_DOCUMENTS.bank_passbook,
      SAMPLE_DOCUMENTS.domicile,
    ],
    officialReferenceNote: {
      en: 'Prototype Notice: Check your state Social Justice / Welfare Department .gov.in portal or local CSC for live senior citizen pension rules.',
      hi: 'प्रोटोटाइप सूचना: वास्तविक वरिष्ठ नागरिक पेंशन नियमों के लिए अपने राज्य के समाज कल्याण विभाग के .gov.in पोर्टल या सीएससी से जांच करें।',
      mr: 'प्रोटोटाइप सूचना: प्रत्यक्ष ज्येष्ठ नागरिक निवृत्तीवेतन नियमांसाठी तुमच्या राज्याच्या समाज कल्याण विभागाच्या .gov.in पोर्टलवर किंवा CSC वर तपासा.',
    },
  },
  {
    id: 'sample-student-scholarship',
    code: 'SAMPLE-EDU-02',
    isSamplePrototype: true,
    category: 'education',
    title: {
      en: 'Sample: Post-Matric & Skill Education Scholarship',
      hi: 'नमूना योजना: पोस्ट-मैट्रिक एवं कौशल शिक्षा छात्रवृत्ति',
      mr: 'नमुना योजना: मॅट्रिकोत्तर व कौशल्य शिक्षण शिष्यवृत्ती',
    },
    shortDescription: {
      en: 'Prototype education scheme supporting students from economically modest families pursuing higher secondary, diploma, or degree studies.',
      hi: 'उच्च माध्यमिक, डिप्लोमा या डिग्री अध्ययन करने वाले आर्थिक रूप से कमजोर परिवारों के छात्रों के लिए प्रोटोटाइप शिक्षा सहायता।',
      mr: 'उच्च माध्यमिक, डिप्लोमा किंवा पदवी शिक्षण घेणाऱ्या आर्थिकदृष्ट्या दुर्बल कुटुंबातील विद्यार्थ्यांसाठी नमुना शैक्षणिक सहाय्य.',
    },
    benefitSummary: {
      en: 'Sample illustrative benefit: Tuition assistance & annual academic allowance (aligned with SDG 4 Quality Education).',
      hi: 'नमूना लाभ विवरण: ट्यूशन शुल्क सहायता एवं वार्षिक शैक्षणिक भत्ता (SDG 4 गुणवत्तापूर्ण शिक्षा के अनुरूप)।',
      mr: 'नमुना लाभ तपशील: शिक्षण शुल्क सहाय्य व वार्षिक शैक्षणिक भत्ता (SDG 4 दर्जेदार शिक्षणाशी सुसंगत).',
    },
    administeringLevel: {
      en: 'Sample Prototype (Education & Youth Affairs Model)',
      hi: 'नमूना प्रोटोटाइप (शिक्षा एवं युवा मामले मॉडल)',
      mr: 'नमुना प्रोटोटाइप (शिक्षण व युवक कल्याण मॉडेल)',
    },
    rules: {
      minAge: 14,
      maxAge: 30,
      maxAnnualIncome: 400000,
      allowedOccupations: ['student'],
    },
    ruleSummary: {
      en: 'Sample rule: Occupation = Student; Age 14–30 years; Annual family income up to ₹4,00,000.',
      hi: 'नमूना नियम: व्यवसाय = छात्र; आयु 14–30 वर्ष; वार्षिक पारिवारिक आय ₹4,00,000 तक।',
      mr: 'नमुना नियम: व्यवसाय = विद्यार्थी; वय १४–३० वर्षे; वार्षिक कौटुंबिक उत्पन्न ₹४,००,००० पर्यंत.',
    },
    requiredDocuments: [
      SAMPLE_DOCUMENTS.aadhaar,
      SAMPLE_DOCUMENTS.education_proof,
      SAMPLE_DOCUMENTS.income_cert,
      SAMPLE_DOCUMENTS.bank_passbook,
      SAMPLE_DOCUMENTS.domicile,
    ],
    officialReferenceNote: {
      en: 'Prototype Notice: Verify live scholarship windows and eligibility criteria on official National/State Scholarship .gov.in portals.',
      hi: 'प्रोटोटाइप सूचना: वास्तविक छात्रवृत्ति तिथियों और पात्रता की पुष्टि आधिकारिक राष्ट्रीय/राज्य छात्रवृत्ति .gov.in पोर्टल पर करें।',
      mr: 'प्रोटोटाइप सूचना: प्रत्यक्ष शिष्यवृत्ती कालावधी व पात्रता निकष अधिकृत राष्ट्रीय/राज्य शिष्यवृत्ती .gov.in पोर्टलवर तपासा.',
    },
  },
  {
    id: 'sample-divyang-assistive',
    code: 'SAMPLE-DIV-03',
    isSamplePrototype: true,
    category: 'disability_support',
    title: {
      en: 'Sample: Divyangjan Assistive Aid & Accessibility Grant',
      hi: 'नमूना योजना: दिव्यांगजन सहायक उपकरण एवं सुगम्यता अनुदान',
      mr: 'नमुना योजना: दिव्यांगजन सहाय्यक उपकरण व सुलभता अनुदान',
    },
    shortDescription: {
      en: 'Prototype empowerment model providing assistive devices, mobility aids, and livelihood allowance for persons with disabilities.',
      hi: 'दिव्यांगजनों को सहायक उपकरण, गतिशीलता सहायता और आजीविका भत्ता प्रदान करने वाला प्रोटोटाइप सशक्तिकरण मॉडल।',
      mr: 'दिव्यांग व्यक्तींना सहाय्यक उपकरणे, हालचाल साधने आणि उपजीविका भत्ता देणारे नमुना सक्षमीकरण मॉडेल.',
    },
    benefitSummary: {
      en: 'Sample illustrative benefit: Assistive equipment voucher & monthly support allowance (aligned with SDG 10 Reduced Inequalities).',
      hi: 'नमूना लाभ विवरण: सहायक उपकरण वाउचर एवं मासिक सहायता भत्ता (SDG 10 असमानता में कमी के अनुरूप)।',
      mr: 'नमुना लाभ तपशील: सहाय्यक उपकरण व्हाउचर व मासिक सहाय्य भत्ता (SDG 10 असमानता कमी करण्याशी सुसंगत).',
    },
    administeringLevel: {
      en: 'Sample Prototype (Disability Empowerment Model)',
      hi: 'नमूना प्रोटोटाइप (दिव्यांगजन सशक्तिकरण मॉडल)',
      mr: 'नमुना प्रोटोटाइप (दिव्यांग सक्षमीकरण मॉडेल)',
    },
    rules: {
      requiresDisability: true,
      maxAnnualIncome: 500000,
    },
    ruleSummary: {
      en: 'Sample rule: Citizen with certified disability status; Annual family income up to ₹5,00,000.',
      hi: 'नमूना नियम: प्रमाणित दिव्यांगता स्थिति; वार्षिक पारिवारिक आय ₹5,00,000 तक।',
      mr: 'नमुना नियम: प्रमाणित दिव्यांग स्थिती; वार्षिक कौटुंबिक उत्पन्न ₹५,००,००० पर्यंत.',
    },
    requiredDocuments: [
      SAMPLE_DOCUMENTS.aadhaar,
      SAMPLE_DOCUMENTS.udid_cert,
      SAMPLE_DOCUMENTS.income_cert,
      SAMPLE_DOCUMENTS.bank_passbook,
      SAMPLE_DOCUMENTS.domicile,
    ],
    officialReferenceNote: {
      en: 'Prototype Notice: Verify live UDID and disability welfare programs through official Department of Empowerment of Persons with Disabilities (.gov.in) resources.',
      hi: 'प्रोटोटाइप सूचना: वास्तविक यूडीआईडी और दिव्यांग कल्याण योजनाओं की जानकारी आधिकारिक दिव्यांगजन सशक्तिकरण विभाग (.gov.in) संसाधनों से सत्यापित करें।',
      mr: 'प्रोटोटाइप सूचना: प्रत्यक्ष UDID व दिव्यांग कल्याण योजनांची माहिती अधिकृत दिव्यांगजन सक्षमीकरण विभागाच्या (.gov.in) संकेतस्थळावरून तपासा.',
    },
  },
  {
    id: 'sample-farmer-resilience',
    code: 'SAMPLE-AGR-04',
    isSamplePrototype: true,
    category: 'agriculture',
    title: {
      en: 'Sample: Smallholder Farmer Input & Crop Resilience Support',
      hi: 'नमूना योजना: लघु किसान आदान एवं फसल सुरक्षा सहायता',
      mr: 'नमुना योजना: अल्पभूधारक शेतकरी निविष्ठा व पीक संरक्षण सहाय्य',
    },
    shortDescription: {
      en: 'Prototype agricultural assistance model supporting small and marginal cultivators with seasonal input grants and soil/crop advisory.',
      hi: 'लघु और सीमांत किसानों को मौसमी कृषि आदान अनुदान और फसल सलाह प्रदान करने वाला प्रोटोटाइप कृषि सहायता मॉडल।',
      mr: 'अल्प व अत्यल्प भूधारक शेतकऱ्यांना हंगामी कृषी निविष्ठा अनुदान व पीक सल्ला देणारे नमुना कृषी सहाय्य मॉडेल.',
    },
    benefitSummary: {
      en: 'Sample illustrative benefit: Seasonal direct input support & subsidized crop risk coverage.',
      hi: 'नमूना लाभ विवरण: मौसमी प्रत्यक्ष आदान सहायता एवं रियायती फसल जोखिम सुरक्षा।',
      mr: 'नमुना लाभ तपशील: हंगामी थेट निविष्ठा सहाय्य व सवलतीचे पीक जोखीम संरक्षण.',
    },
    administeringLevel: {
      en: 'Sample Prototype (Agriculture & Farmers Welfare Model)',
      hi: 'नमूना प्रोटोटाइप (कृषि एवं किसान कल्याण मॉडल)',
      mr: 'नमुना प्रोटोटाइप (कृषी व शेतकरी कल्याण मॉडेल)',
    },
    rules: {
      minAge: 18,
      maxAnnualIncome: 450000,
      allowedOccupations: ['farmer'],
    },
    ruleSummary: {
      en: 'Sample rule: Occupation = Farmer; Age 18+; Annual family income up to ₹4,50,000.',
      hi: 'नमूना नियम: व्यवसाय = किसान; आयु 18+; वार्षिक पारिवारिक आय ₹4,50,000 तक।',
      mr: 'नमुना नियम: व्यवसाय = शेतकरी; वय १८+; वार्षिक कौटुंबिक उत्पन्न ₹४,५०,००० पर्यंत.',
    },
    requiredDocuments: [
      SAMPLE_DOCUMENTS.aadhaar,
      SAMPLE_DOCUMENTS.occupation_proof,
      SAMPLE_DOCUMENTS.bank_passbook,
      SAMPLE_DOCUMENTS.domicile,
    ],
    officialReferenceNote: {
      en: 'Prototype Notice: Confirm official farmer registration requirements at your Krishi Vigyan Kendra, Agriculture Office, or official .gov.in agriculture portal.',
      hi: 'प्रोटोटाइप सूचना: आधिकारिक किसान पंजीकरण आवश्यकताओं की पुष्टि अपने कृषि विज्ञान केंद्र या आधिकारिक .gov.in कृषि पोर्टल पर करें।',
      mr: 'प्रोटोटाइप सूचना: अधिकृत शेतकरी नोंदणी अटी तुमच्या कृषी विज्ञान केंद्रावर किंवा अधिकृत .gov.in कृषी पोर्टलवर तपासा.',
    },
  },
  {
    id: 'sample-livelihood-skill',
    code: 'SAMPLE-LIV-05',
    isSamplePrototype: true,
    category: 'livelihood',
    title: {
      en: 'Sample: Youth & Artisan Skill-to-Livelihood Credit Support',
      hi: 'नमूना योजना: युवा एवं कारीगर कौशल-आजीविका ऋण सहायता',
      mr: 'नमुना योजना: युवक व कारागीर कौशल्य-उपजीविका कर्ज सहाय्य',
    },
    shortDescription: {
      en: 'Prototype livelihood model pairing certified vocational training with collateral-light working capital for artisans, daily wage earners, and micro-entrepreneurs.',
      hi: 'कारीगरों, दैनिक वेतनभोगी श्रमिकों और सूक्ष्म उद्यमियों के लिए प्रमाणित व्यावसायिक प्रशिक्षण और कार्यशील पूंजी सहायता का प्रोटोटाइप मॉडल।',
      mr: 'कारागीर, रोजंदारी कामगार आणि सूक्ष्म उद्योजकांसाठी प्रमाणित व्यावसायिक प्रशिक्षण व खेळत्या भांडवलाचे नमुना मॉडेल.',
    },
    benefitSummary: {
      en: 'Sample illustrative benefit: Training stipend & subsidized micro-enterprise toolkit/loan support (aligned with SDG 8 Decent Work).',
      hi: 'नमूना लाभ विवरण: प्रशिक्षण वजीफा एवं रियायती सूक्ष्म उद्यम टूलकिट/ऋण सहायता (SDG 8 सम्मानजनक कार्य के अनुरूप)।',
      mr: 'नमुना लाभ तपशील: प्रशिक्षण विद्यावेतन व सवलतीचे सूक्ष्म उद्योग टूलकिट/कर्ज सहाय्य (SDG 8 सन्मानजनक कामाशी सुसंगत).',
    },
    administeringLevel: {
      en: 'Sample Prototype (Skill Development & MSME Model)',
      hi: 'नमूना प्रोटोटाइप (कौशल विकास एवं एमएसएमई मॉडल)',
      mr: 'नमुना प्रोटोटाइप (कौशल्य विकास व MSME मॉडेल)',
    },
    rules: {
      minAge: 18,
      maxAge: 55,
      maxAnnualIncome: 600000,
      allowedOccupations: ['daily_wage', 'self_employed', 'unemployed'],
    },
    ruleSummary: {
      en: 'Sample rule: Age 18–55; Occupation = Daily Wage / Self-Employed / Job Seeker; Income up to ₹6,00,000.',
      hi: 'नमूना नियम: आयु 18–55; व्यवसाय = दैनिक श्रमिक / स्व-रोजगार / बेरोजगार; आय ₹6,00,000 तक।',
      mr: 'नमुना नियम: वय १८–५५; व्यवसाय = रोजंदारी / स्वयंरोजगार / बेरोजगार; उत्पन्न ₹६,००,००० पर्यंत.',
    },
    requiredDocuments: [
      SAMPLE_DOCUMENTS.aadhaar,
      SAMPLE_DOCUMENTS.age_proof,
      SAMPLE_DOCUMENTS.occupation_proof,
      SAMPLE_DOCUMENTS.bank_passbook,
      SAMPLE_DOCUMENTS.income_cert,
    ],
    officialReferenceNote: {
      en: 'Prototype Notice: Verify live skill and micro-credit portals via official Ministry of Skill Development / MSME .gov.in websites.',
      hi: 'प्रोटोटाइप सूचना: वास्तविक कौशल और सूक्ष्म ऋण योजनाओं की जानकारी आधिकारिक कौशल विकास / एमएसएमई .gov.in वेबसाइटों से सत्यापित करें।',
      mr: 'प्रोटोटाइप सूचना: प्रत्यक्ष कौशल्य व सूक्ष्म कर्ज योजनांची माहिती अधिकृत कौशल्य विकास / MSME .gov.in संकेतस्थळांवर तपासा.',
    },
  },
  {
    id: 'sample-women-enterprise',
    code: 'SAMPLE-WOM-06',
    isSamplePrototype: true,
    category: 'women_empowerment',
    title: {
      en: 'Sample: Women Self-Help & Household Enterprise Boost',
      hi: 'नमूना योजना: महिला स्व-सहायता एवं गृह उद्योग प्रोत्साहन',
      mr: 'नमुना योजना: महिला स्वयं-सहायता व गृहउद्योग प्रोत्साहन',
    },
    shortDescription: {
      en: 'Prototype women-centric livelihood initiative supporting homemakers and women entrepreneurs with seed grants and digital financial literacy.',
      hi: 'गृहिणियों और महिला उद्यमियों को प्रारंभिक अनुदान और डिजिटल वित्तीय साक्षरता प्रदान करने वाली प्रोटोटाइप पहल।',
      mr: 'गृहिणी आणि महिला उद्योजकांना प्रारंभिक अनुदान व डिजिटल आर्थिक साक्षरता देणारा नमुना उपक्रम.',
    },
    benefitSummary: {
      en: 'Sample illustrative benefit: Seed capital linkage & SHG market onboarding support.',
      hi: 'नमूना लाभ विवरण: प्रारंभिक पूंजी जुड़ाव एवं स्व-सहायता समूह बाजार सहायता।',
      mr: 'नमुना लाभ तपशील: प्रारंभिक भांडवल जोडणी व बचत गट बाजारपेठ सहाय्य.',
    },
    administeringLevel: {
      en: 'Sample Prototype (Women & Child Welfare Model)',
      hi: 'नमूना प्रोटोटाइप (महिला एवं बाल विकास मॉडल)',
      mr: 'नमुना प्रोटोटाइप (महिला व बाल कल्याण मॉडेल)',
    },
    rules: {
      minAge: 18,
      maxAge: 65,
      maxAnnualIncome: 500000,
      preferredGender: ['female'],
      allowedOccupations: ['homemaker', 'self_employed', 'unemployed', 'daily_wage', 'farmer'],
    },
    ruleSummary: {
      en: 'Sample rule: Women applicants (optional gender field); Age 18–65; Annual family income up to ₹5,00,000.',
      hi: 'नमूना नियम: महिला आवेदक (वैकल्पिक लिंग क्षेत्र); आयु 18–65; वार्षिक आय ₹5,00,000 तक।',
      mr: 'नमुना नियम: महिला अर्जदार (ऐच्छिक लिंग पर्याय); वय १८–६५; वार्षिक उत्पन्न ₹५,००,००० पर्यंत.',
    },
    requiredDocuments: [
      SAMPLE_DOCUMENTS.aadhaar,
      SAMPLE_DOCUMENTS.age_proof,
      SAMPLE_DOCUMENTS.income_cert,
      SAMPLE_DOCUMENTS.bank_passbook,
      SAMPLE_DOCUMENTS.domicile,
    ],
    officialReferenceNote: {
      en: 'Prototype Notice: Because gender is optional in SchemeSathi AI, women-focused sample schemes mark gender as "Needs Verification" if omitted.',
      hi: 'प्रोटोटाइप सूचना: चूंकि लिंग वैकल्पिक है, यदि इसे खाली छोड़ा गया है तो महिला-केंद्रित नमूना योजना "सत्यापन आवश्यक" दिखाएगी।',
      mr: 'प्रोटोटाइप सूचना: लिंग निवड ऐच्छिक असल्याने, ते न निवडल्यास महिला-केंद्रित नमुना योजना "पडताळणी आवश्यक" दाखवेल.',
    },
  },
];
