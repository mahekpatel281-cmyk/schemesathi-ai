import type { LanguageCode } from '../types';

export const LANGUAGE_LABELS: Record<LanguageCode, { native: string; short: string; locale: string }> = {
  en: { native: 'English', short: 'EN', locale: 'en-IN' },
  hi: { native: 'हिन्दी', short: 'हिन्दी', locale: 'hi-IN' },
  mr: { native: 'मराठी', short: 'मराठी', locale: 'mr-IN' },
};

export interface TranslationDictionary {
  brandName: string;
  brandTagline: string;
  nav: {
    home: string;
    findSchemes: string;
    profile: string;
    results: string;
    checklist: string;
    guide: string;
    about: string;
  };
  a11y: {
    skipToContent: string;
    textSize: string;
    normal: string;
    large: string;
    xlarge: string;
    highContrast: string;
    readPage: string;
    stopReading: string;
    voiceUnsupported: string;
  };
  prototypeBanner: {
    title: string;
    description: string;
  };
  home: {
    badge: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaFindSchemes: string;
    ctaVoiceAssistant: string;
    languagePrompt: string;
    trustNote1: string;
    trustNote2: string;
    trustNote3: string;
    howItWorksTitle: string;
    howItWorksSubtitle: string;
    steps: Array<{ title: string; description: string }>;
    featuresTitle: string;
    featuresSubtitle: string;
    features: Array<{ title: string; description: string }>;
    beneficiariesTitle: string;
    beneficiariesSubtitle: string;
    beneficiaries: Array<{ title: string; description: string }>;
    sdgTitle: string;
    sdgSubtitle: string;
    sdgs: Array<{ code: string; title: string; description: string }>;
  };
  findSchemes: {
    title: string;
    subtitle: string;
    assistantTab: string;
    questionnaireTab: string;
    micStart: string;
    micListening: string;
    micUnavailable: string;
    simulateVoice: string;
    inputPlaceholder: string;
    sendButton: string;
    quickPromptsLabel: string;
    quickPrompts: string[];
    clearChat: string;
    viewResultsBtn: string;
    quickProfileTitle: string;
    quickProfileSubtitle: string;
  };
  profile: {
    title: string;
    subtitle: string;
    ageLabel: string;
    agePlaceholder: string;
    incomeLabel: string;
    incomePlaceholder: string;
    occupationLabel: string;
    genderLabel: string;
    genderOptionalHint: string;
    stateLabel: string;
    districtLabel: string;
    districtPlaceholder: string;
    disabilityLabel: string;
    disabilityPercentLabel: string;
    saveAndCheckBtn: string;
    saveOnlyBtn: string;
    resetBtn: string;
    savedBanner: string;
    validationSummary: string;
  };
  results: {
    title: string;
    subtitle: string;
    sampleBadge: string;
    filterAll: string;
    filterEligible: string;
    filterPartial: string;
    filterVerify: string;
    searchPlaceholder: string;
    statusEligible: string;
    statusPartial: string;
    statusVerify: string;
    requiredDocsLabel: string;
    viewDetailsBtn: string;
    openChecklistBtn: string;
    emptyProfileTitle: string;
    emptyProfileDesc: string;
    fillProfileBtn: string;
    noMatchesTitle: string;
    noMatchesDesc: string;
    resetFiltersBtn: string;
    modalEligibilityTitle: string;
    modalBenefitTitle: string;
    modalDocsTitle: string;
    modalDisclaimerTitle: string;
    closeBtn: string;
  };
  checklist: {
    title: string;
    subtitle: string;
    progressLabel: string;
    docsReadyCount: string;
    allSchemesFilter: string;
    resetBtn: string;
    printBtn: string;
    mandatoryBadge: string;
    optionalBadge: string;
    whereToGetLabel: string;
    emptyTitle: string;
    emptyDesc: string;
  };
  guide: {
    title: string;
    subtitle: string;
    stepsTitle: string;
    steps: Array<{ title: string; summary: string; details: string[] }>;
    portalsTitle: string;
    portalsSubtitle: string;
    portalsDisclaimer: string;
    domainCheckerTitle: string;
    domainCheckerPlaceholder: string;
    domainCheckerBtn: string;
    scamTitle: string;
    scamSubtitle: string;
    scamRedFlags: Array<{ title: string; description: string }>;
  };
  about: {
    title: string;
    subtitle: string;
    objectiveTitle: string;
    objectiveBody: string;
    problemTitle: string;
    problemPoints: Array<{ title: string; description: string }>;
    sdgSectionTitle: string;
    architectureTitle: string;
    architectureBody: string;
  };
  footer: {
    tagline: string;
    quickLinksTitle: string;
    transparencyTitle: string;
    transparencyBody: string;
    accessibilityTitle: string;
    accessibilityBody: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    brandName: 'SchemeSathi AI',
    brandTagline: 'Find the schemes you deserve, in your language.',
    nav: {
      home: 'Home',
      findSchemes: 'Find Schemes',
      profile: 'User Profile',
      results: 'Scheme Results',
      checklist: 'Document Checklist',
      guide: 'Application Guide',
      about: 'About Us',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      textSize: 'Text size',
      normal: 'A',
      large: 'A+',
      xlarge: 'A++',
      highContrast: 'High Contrast',
      readPage: 'Read Aloud',
      stopReading: 'Stop Audio',
      voiceUnsupported: 'Browser speech synthesis is unavailable on this device.',
    },
    prototypeBanner: {
      title: 'Prototype Notice — Sample Data Only',
      description:
        'SchemeSathi AI is currently in Stage 1 (Frontend & Rule-Engine Prototype). Schemes shown are clearly labelled sample entries—always verify live eligibility and criteria on official .gov.in / .nic.in portals.',
    },
    home: {
      badge: 'Accessible Multilingual Civic Tech • Prototype',
      heroTitle: 'Government Schemes, Made Accessible to Everyone.',
      heroSubtitle:
        'SchemeSathi AI helps Indian citizens—including senior citizens, rural families, students, and persons with disabilities—discover potentially eligible welfare schemes in English, Hindi, and Marathi using voice or simple text.',
      ctaFindSchemes: 'Find Schemes',
      ctaVoiceAssistant: 'Voice Assistant',
      languagePrompt: 'Choose your preferred language:',
      trustNote1: 'English, हिन्दी & मराठी',
      trustNote2: 'Senior & Disability Friendly',
      trustNote3: 'Transparent Rule Matching',
      howItWorksTitle: 'How SchemeSathi AI Works',
      howItWorksSubtitle:
        'Three guided steps designed for clarity, dignity, and zero technical complexity.',
      steps: [
        {
          title: '1. Speak or Share Your Needs',
          description:
            'Use the voice microphone or simple text in English, Hindi, or Marathi—or fill out the guided citizen profile.',
        },
        {
          title: '2. Rule-Based Eligibility Matching',
          description:
            'Our transparent rule engine compares your age, income, occupation, state, and disability status against scheme criteria.',
        },
        {
          title: '3. Prepare Documents & Apply Safely',
          description:
            'Track required papers with an interactive checklist and follow verified anti-scam application steps.',
        },
      ],
      featuresTitle: 'Designed for Real Citizens',
      featuresSubtitle:
        'Every component prioritizes readability, assistive access, and trustworthy guidance.',
      features: [
        {
          title: 'Multilingual Voice & Text',
          description:
            'Switch seamlessly between English, Hindi, and Marathi with speech recognition and audio read-aloud support.',
        },
        {
          title: 'Senior & Divyang-First Accessibility',
          description:
            'Adjustable text scaling (A / A+ / A++), high-contrast toggle, large tap targets, and keyboard-navigable controls.',
        },
        {
          title: 'Interactive Document Checklist',
          description:
            'Know exactly which certificates you need, where to get them locally, and monitor your readiness progress.',
        },
        {
          title: 'Scam Prevention & Domain Safety',
          description:
            'Learn how to spot fake lookalike websites and verify authentic .gov.in and .nic.in portals before sharing details.',
        },
      ],
      beneficiariesTitle: 'Who We Serve',
      beneficiariesSubtitle:
        'Built to reduce exclusion for communities who need welfare access most.',
      beneficiaries: [
        {
          title: 'Senior Citizens',
          description:
            'Large readable text, voice guidance, and straightforward pension & healthcare support discovery.',
        },
        {
          title: 'Persons with Disabilities',
          description:
            'Screen-reader friendly landmarks, high contrast mode, and dedicated assistive-aid scheme matching.',
        },
        {
          title: 'Students & Youth',
          description:
            'Scholarship and vocational skill support matching with clear academic document checklists.',
        },
        {
          title: 'Farmers, Workers & Women',
          description:
            'Agricultural input support, artisan livelihood grants, and women self-help enterprise discovery.',
        },
      ],
      sdgTitle: 'Aligned with UN Sustainable Development Goals',
      sdgSubtitle:
        'Bridging the last-mile information gap so public welfare reaches every eligible citizen.',
      sdgs: [
        {
          code: 'SDG 4',
          title: 'Quality Education',
          description:
            'Helping students discover education scholarships and vocational skill fellowships without language barriers.',
        },
        {
          code: 'SDG 8',
          title: 'Decent Work & Economic Growth',
          description:
            'Connecting artisans, farmers, and micro-entrepreneurs to livelihood credit and self-employment support.',
        },
        {
          code: 'SDG 10',
          title: 'Reduced Inequalities',
          description:
            'Empowering senior citizens, rural households, and persons with disabilities through accessible civic technology.',
        },
      ],
    },
    findSchemes: {
      title: 'Find Potentially Eligible Schemes',
      subtitle:
        'Talk or type in your language, or complete the guided questionnaire to evaluate sample schemes.',
      assistantTab: 'Voice & Chat Assistant',
      questionnaireTab: 'Guided Profile Questionnaire',
      micStart: 'Speak Now',
      micListening: 'Listening… Tap to Stop',
      micUnavailable:
        'Live browser microphone speech recognition is unavailable here. Type below or try a sample voice prompt.',
      simulateVoice: 'Try Sample Voice Query',
      inputPlaceholder: 'Ask in English, Hindi, or Marathi (e.g., "I am a 64 year old retired citizen in Pune")...',
      sendButton: 'Send',
      quickPromptsLabel: 'Sample prompts to try:',
      quickPrompts: [
        'I am a 20 year old college student with family income ₹2,00,000',
        'I am a 65 year old senior citizen in Maharashtra',
        'Farmer aged 42 in Nashik looking for crop support',
        'Person with locomotor disability seeking assistive aid',
      ],
      clearChat: 'Reset Chat',
      viewResultsBtn: 'View Evaluated Schemes',
      quickProfileTitle: 'Live Citizen Profile Snapshot',
      quickProfileSubtitle: 'Update any field below and immediately evaluate sample scheme matches.',
    },
    profile: {
      title: 'Citizen Eligibility Profile',
      subtitle:
        'Enter your household and demographic details. Your data stays in your browser during this prototype stage.',
      ageLabel: 'Age (Years)',
      agePlaceholder: 'e.g. 34',
      incomeLabel: 'Annual Family Income (₹ INR)',
      incomePlaceholder: 'e.g. 240000',
      occupationLabel: 'Primary Occupation',
      genderLabel: 'Gender (Optional)',
      genderOptionalHint: 'Optional—used only when a scheme specifies demographic focus.',
      stateLabel: 'State / Union Territory',
      districtLabel: 'District',
      districtPlaceholder: 'Select or enter district',
      disabilityLabel: 'Disability Status',
      disabilityPercentLabel: 'Certified Disability Percentage (Optional %)',
      saveAndCheckBtn: 'Save & Check Eligible Schemes',
      saveOnlyBtn: 'Save Profile',
      resetBtn: 'Reset Form',
      savedBanner: 'Citizen profile saved locally and ready for eligibility evaluation.',
      validationSummary: 'Please fix the highlighted fields before continuing:',
    },
    results: {
      title: 'Sample Scheme Eligibility Results',
      subtitle:
        'Evaluated using our transparent rule-based engine against clearly labelled sample prototype schemes.',
      sampleBadge: 'Sample Prototype Scheme',
      filterAll: 'All Schemes',
      filterEligible: 'Potentially Eligible',
      filterPartial: 'Partial Match',
      filterVerify: 'Needs Verification',
      searchPlaceholder: 'Search sample schemes or documents...',
      statusEligible: 'Potentially Eligible',
      statusPartial: 'Partial Match',
      statusVerify: 'Needs Verification',
      requiredDocsLabel: 'Required Documents',
      viewDetailsBtn: 'View Details',
      openChecklistBtn: 'Document Checklist',
      emptyProfileTitle: 'No Citizen Profile Saved Yet',
      emptyProfileDesc:
        'Share a few details in User Profile or Find Schemes so our rule engine can match you with sample schemes.',
      fillProfileBtn: 'Complete Citizen Profile',
      noMatchesTitle: 'No Schemes Match Your Current Filters',
      noMatchesDesc: 'Try clearing the search term or switching back to "All Schemes".',
      resetFiltersBtn: 'Show All Sample Schemes',
      modalEligibilityTitle: 'Rule-by-Rule Eligibility Breakdown',
      modalBenefitTitle: 'Illustrative Sample Benefit',
      modalDocsTitle: 'Required Documents',
      modalDisclaimerTitle: 'Prototype Verification Reminder',
      closeBtn: 'Close Details',
    },
    checklist: {
      title: 'Interactive Document Readiness Checklist',
      subtitle:
        'Check off the documents you already have ready before visiting a Citizen Service Centre or official portal.',
      progressLabel: 'Overall Document Readiness',
      docsReadyCount: 'documents prepared',
      allSchemesFilter: 'All Sample Schemes',
      resetBtn: 'Reset Checkboxes',
      printBtn: 'Print Checklist',
      mandatoryBadge: 'Mandatory',
      optionalBadge: 'Supporting',
      whereToGetLabel: 'Where to obtain:',
      emptyTitle: 'No Checklist Items for Selected Filter',
      emptyDesc: 'Select a sample scheme above to view its required documents.',
    },
    guide: {
      title: 'Safe Application Guide & Scam Prevention',
      subtitle:
        'Follow these citizen-safe steps to prepare documents, verify authentic government domains, and avoid welfare fraud.',
      stepsTitle: 'Step-by-Step Application Roadmap',
      steps: [
        {
          title: 'Step 1: Verify Authentic Official Portal Only',
          summary: 'Never apply through forwarded social media links or unverified third-party apps.',
          details: [
            'Official Indian Central and State government portals strictly end in .gov.in or .nic.in.',
            'Cross-check scheme announcements through your local Gram Panchayat, Municipal Office, or District Collectorate notice board.',
            'If you prefer in-person assistance, visit an authorized Common Service Centre (CSC / Maha-e-Seva / e-Mitra).',
          ],
        },
        {
          title: 'Step 2: Prepare & Verify Your Documents',
          summary: 'Ensure names, dates of birth, and Aadhaar-bank seeding match across records.',
          details: [
            'Keep clear scans or photocopies of Aadhaar, income certificate, domicile, and bank passbook.',
            'Check that your bank account is active and seeded for Direct Benefit Transfer (DBT).',
            'Use the SchemeSathi Document Checklist page to track readiness before applying.',
          ],
        },
        {
          title: 'Step 3: Submit Application & Save Acknowledgement',
          summary: 'Always collect your official Application Reference Number / receipt.',
          details: [
            'Review every field carefully before clicking final submit.',
            'Download or print the acknowledgement receipt containing your application ID and submission date.',
            'Never share your login password or Aadhaar OTP with anyone after submission.',
          ],
        },
        {
          title: 'Step 4: Track Status & Official Grievance Redressal',
          summary: 'Monitor application progress directly on the same official portal.',
          details: [
            'Use your Application Reference Number on the official portal’s "Track Application" page.',
            'If delayed or rejected, raise a formal grievance through official public grievance channels rather than paying middlemen.',
          ],
        },
      ],
      portalsTitle: 'Official Portal Verification & Reference Guide',
      portalsSubtitle:
        'In accordance with our strict accuracy policy, SchemeSathi AI does not fabricate specific scheme URLs in prototype mode. Use the domain safety checker below to validate any link you receive.',
      portalsDisclaimer:
        'Always type official government directory addresses directly or verify via your District / State administration (.gov.in / .nic.in) before entering personal data.',
      domainCheckerTitle: 'Check if a Website URL Looks Like an Official Indian Government Domain',
      domainCheckerPlaceholder: 'Paste a URL to inspect (e.g. https://example.gov.in)',
      domainCheckerBtn: 'Verify Domain Format',
      scamTitle: 'Protect Yourself From Scheme Scams',
      scamSubtitle: 'Common fraud tactics targeting senior citizens, students, and rural families.',
      scamRedFlags: [
        {
          title: 'Requests for Registration Fees via Personal UPI',
          description:
            'Legitimate welfare schemes do not ask you to send money to personal UPI IDs or private mobile numbers to "unlock" benefits.',
        },
        {
          title: 'Asking for Aadhaar or Banking OTP Over Phone',
          description:
            'Government officials never call asking for your OTP, ATM PIN, or UPI PIN to credit scheme money.',
        },
        {
          title: 'Lookalike .com / .org / .in Domains on WhatsApp',
          description:
            'Fraudsters share fake links ending in .com, .online, or .xyz mimicking government logos. Always look for .gov.in or .nic.in.',
        },
        {
          title: 'Guaranteed Approval Promises by Middlemen',
          description:
            'Eligibility is determined solely by official rules and verified documents—never pay agents promising guaranteed approval.',
        },
      ],
    },
    about: {
      title: 'About SchemeSathi AI',
      subtitle:
        'Civic technology built to make public welfare discovery transparent, multilingual, and inclusive.',
      objectiveTitle: 'Project Objective',
      objectiveBody:
        'SchemeSathi AI aims to simplify how Indian citizens discover potentially eligible welfare schemes across age groups, income brackets, occupations, and disability needs—using conversational multilingual guidance, deterministic rule matching, and scam-aware application support.',
      problemTitle: 'The Problem We Are Solving',
      problemPoints: [
        {
          title: 'Language & Jargon Barriers',
          description:
            'Official scheme circulars are often dense and unavailable in citizens’ everyday regional languages.',
        },
        {
          title: 'Complex Scattered Eligibility Rules',
          description:
            'Citizens must visit dozens of portals just to find out whether age, income, or occupation criteria match.',
        },
        {
          title: 'Digital Accessibility Gaps',
          description:
            'Senior citizens and persons with disabilities frequently face tiny text, poor contrast, and inaccessible forms.',
        },
        {
          title: 'Misinformation & Welfare Fraud',
          description:
            'Fake messages and lookalike domains exploit confusion around scheme applications and required documents.',
        },
      ],
      sdgSectionTitle: 'UN Sustainable Development Goals Alignment',
      architectureTitle: 'Supabase-Ready & Transparent Prototype Architecture',
      architectureBody:
        'Stage 1 delivers the complete accessible React + TypeScript + Tailwind CSS + React Router frontend, an explainable client-side rule engine, and a clean Supabase schema & service layer ready for verified government scheme data integration in Stage 2.',
    },
    footer: {
      tagline: 'Find the schemes you deserve, in your language.',
      quickLinksTitle: 'Platform Navigation',
      transparencyTitle: 'Data Transparency Notice',
      transparencyBody:
        'This prototype displays clearly labelled sample scheme models only. No unverified government statistics or fabricated links are presented. Always confirm live terms on official .gov.in / .nic.in portals.',
      accessibilityTitle: 'Accessibility Commitment',
      accessibilityBody:
        'Designed for senior citizens and persons with disabilities with scalable typography, high-contrast mode, keyboard navigation, and voice assistance.',
      copyright: 'SchemeSathi AI • Stage 1 Prototype • Built for Inclusive Civic Access',
    },
  },
  hi: {
    brandName: 'SchemeSathi AI',
    brandTagline: 'अपनी भाषा में, अपने हक की सरकारी योजनाएं खोजें।',
    nav: {
      home: 'होम',
      findSchemes: 'योजना खोजें',
      profile: 'नागरिक प्रोफ़ाइल',
      results: 'पात्रता परिणाम',
      checklist: 'दस्तावेज़ सूची',
      guide: 'आवेदन गाइड',
      about: 'हमारे बारे में',
    },
    a11y: {
      skipToContent: 'मुख्य सामग्री पर जाएं',
      textSize: 'फ़ॉन्ट आकार',
      normal: 'अ',
      large: 'अ+',
      xlarge: 'अ++',
      highContrast: 'उच्च कंट्रास्ट',
      readPage: 'सुनें',
      stopReading: 'रोकें',
      voiceUnsupported: 'इस डिवाइस पर ब्राउज़र वॉइस रीडिंग उपलब्ध नहीं है।',
    },
    prototypeBanner: {
      title: 'प्रोटोटाइप सूचना — केवल नमूना डेटा',
      description:
        'SchemeSathi AI अभी स्टेज 1 (फ्रंटएंड एवं नियम-इंजन प्रोटोटाइप) में है। यहां दिखाई गई योजनाएं स्पष्ट रूप से नमूना प्रविष्टियां हैं—कृपया वास्तविक पात्रता हमेशा आधिकारिक .gov.in / .nic.in पोर्टल पर सत्यापित करें।',
    },
    home: {
      badge: 'सुलभ बहुभाषी सिविक टेक • प्रोटोटाइप',
      heroTitle: 'सरकारी योजनाएं, अब हर किसी के लिए सुलभ।',
      heroSubtitle:
        'SchemeSathi AI भारत के नागरिकों—वरिष्ठ नागरिकों, ग्रामीण परिवारों, छात्रों और दिव्यांगजनों—को अंग्रेजी, हिन्दी और मराठी में आवाज़ या सरल टेक्स्ट के माध्यम से संभावित सरकारी योजनाएं खोजने में मदद करता है।',
      ctaFindSchemes: 'योजना खोजें',
      ctaVoiceAssistant: 'वॉइस सहायक',
      languagePrompt: 'अपनी पसंदीदा भाषा चुनें:',
      trustNote1: 'English, हिन्दी एवं मराठी',
      trustNote2: 'वरिष्ठ एवं दिव्यांग अनुकूल',
      trustNote3: 'पारदर्शी नियम मिलान',
      howItWorksTitle: 'SchemeSathi AI कैसे काम करता है',
      howItWorksSubtitle: 'सरलता, सम्मान और स्पष्टता के लिए बनाए गए तीन आसान चरण।',
      steps: [
        {
          title: '1. बोलें या अपनी जानकारी साझा करें',
          description:
            'अंग्रेजी, हिन्दी या मराठी में माइक से बोलें, टाइप करें, या निर्देशित नागरिक प्रोफ़ाइल भरें।',
        },
        {
          title: '2. नियम-आधारित पात्रता मिलान',
          description:
            'हमारा पारदर्शी नियम इंजन आपकी आयु, आय, व्यवसाय, राज्य और दिव्यांगता स्थिति का योजना मानदंडों से मिलान करता है।',
        },
        {
          title: '3. दस्तावेज़ तैयार करें और सुरक्षित आवेदन करें',
          description:
            'इंटरैक्टिव चेकलिस्ट से जरूरी कागजात जांचें और धोखाधड़ी से बचाव के साथ आवेदन चरणों का पालन करें।',
        },
      ],
      featuresTitle: 'प्रत्येक नागरिक के लिए निर्मित',
      featuresSubtitle: 'पठनीयता, सुगम्यता और भरोसेमंद मार्गदर्शन को सर्वोच्च प्राथमिकता।',
      features: [
        {
          title: 'बहुभाषी वॉइस और टेक्स्ट',
          description:
            'स्पीच रिकग्निशन और ऑडियो रीड-अलाउड के साथ अंग्रेजी, हिन्दी और मराठी में सहजता से उपयोग करें।',
        },
        {
          title: 'वरिष्ठ एवं दिव्यांग-अनुकूल डिज़ाइन',
          description:
            'बड़ा टेक्स्ट स्केलिंग (A / A+ / A++), हाई-कंट्रास्ट मोड, बड़े बटन और कीबोर्ड नेविगेशन।',
        },
        {
          title: 'इंटरैक्टिव दस्तावेज़ चेकलिस्ट',
          description:
            'जानें कि कौन से प्रमाण पत्र चाहिए, वे कहां से बनेंगे, और अपनी तैयारी की प्रगति ट्रैक करें।',
        },
        {
          title: 'धोखाधड़ी से बचाव और डोमेन सुरक्षा',
          description:
            'जानकारी साझा करने से पहले नकली वेबसाइट पहचानना और असली .gov.in / .nic.in पोर्टल सत्यापित करना सीखें।',
        },
      ],
      beneficiariesTitle: 'हम किसकी सहायता करते हैं',
      beneficiariesSubtitle: 'जरूरतमंद समुदायों तक कल्याणकारी योजनाओं की पहुंच बढ़ाने के लिए।',
      beneficiaries: [
        {
          title: 'वरिष्ठ नागरिक',
          description: 'बड़ा पठनीय टेक्स्ट, वॉइस सहायता और पेंशन व स्वास्थ्य सहायता की सरल खोज।',
        },
        {
          title: 'दिव्यांगजन',
          description: 'स्क्रीन-रीडर अनुकूल संरचना, उच्च कंट्रास्ट और सहायक उपकरण योजना मिलान।',
        },
        {
          title: 'छात्र और युवा',
          description: 'स्पष्ट दस्तावेज़ सूची के साथ छात्रवृत्ति और कौशल विकास सहायता मिलान।',
        },
        {
          title: 'किसान, श्रमिक और महिलाएं',
          description: 'कृषि आदान सहायता, कारीगर आजीविका अनुदान और महिला स्व-सहायता उद्यम खोज।',
        },
      ],
      sdgTitle: 'संयुक्त राष्ट्र सतत विकास लक्ष्यों (SDG) के अनुरूप',
      sdgSubtitle: 'अंतिम छोर तक जानकारी पहुंचाकर हर पात्र नागरिक को सशक्त बनाना।',
      sdgs: [
        {
          code: 'SDG 4',
          title: 'गुणवत्तापूर्ण शिक्षा',
          description: 'बिना भाषा बाधा के छात्रों को छात्रवृत्ति और कौशल प्रशिक्षण योजनाओं से जोड़ना।',
        },
        {
          code: 'SDG 8',
          title: 'सम्मानजनक कार्य और आर्थिक विकास',
          description: 'कारीगरों, किसानों और सूक्ष्म उद्यमियों को आजीविका और स्व-रोजगार सहायता से जोड़ना।',
        },
        {
          code: 'SDG 10',
          title: 'असमानता में कमी',
          description: 'सुगम सिविक तकनीक द्वारा वरिष्ठ नागरिकों, ग्रामीण परिवारों और दिव्यांगजनों को सशक्त बनाना।',
        },
      ],
    },
    findSchemes: {
      title: 'संभावित पात्र योजनाएं खोजें',
      subtitle:
        'अपनी भाषा में बोलें या लिखें, अथवा नमूना योजनाओं का मूल्यांकन करने के लिए प्रश्नावली भरें।',
      assistantTab: 'वॉइस और चैट सहायक',
      questionnaireTab: 'निर्देशित प्रोफ़ाइल प्रश्नावली',
      micStart: 'बोलें',
      micListening: 'सुन रहा है… रोकने के लिए दबाएं',
      micUnavailable:
        'इस ब्राउज़र में लाइव माइक्रोफ़ोन स्पीच उपलब्ध नहीं है। नीचे टाइप करें या नमूना प्रश्न आज़माएं।',
      simulateVoice: 'नमूना वॉइस प्रश्न आज़माएं',
      inputPlaceholder: 'अंग्रेजी, हिन्दी या मराठी में पूछें (जैसे: "मैं पुणे से 64 वर्षीय वरिष्ठ नागरिक हूं")...',
      sendButton: 'भेजें',
      quickPromptsLabel: 'आज़माने के लिए नमूना प्रश्न:',
      quickPrompts: [
        'मैं 20 साल का छात्र हूं और परिवार की वार्षिक आय ₹2,00,000 है',
        'मैं महाराष्ट्र से 65 वर्षीय वरिष्ठ नागरिक हूं',
        'नासिक का 42 वर्षीय किसान फसल सहायता खोज रहा है',
        'दिव्यांग व्यक्ति सहायक उपकरण अनुदान की तलाश में है',
      ],
      clearChat: 'चैट रीसेट करें',
      viewResultsBtn: 'मूल्यांकित योजनाएं देखें',
      quickProfileTitle: 'त्वरित नागरिक प्रोफ़ाइल सारांश',
      quickProfileSubtitle: 'नीचे कोई भी विवरण अपडेट करें और तुरंत नमूना योजना मिलान देखें।',
    },
    profile: {
      title: 'नागरिक पात्रता प्रोफ़ाइल',
      subtitle:
        'अपने परिवार और व्यक्तिगत विवरण दर्ज करें। इस प्रोटोटाइप चरण में डेटा आपके ब्राउज़र में सुरक्षित रहता है।',
      ageLabel: 'आयु (वर्ष)',
      agePlaceholder: 'जैसे 34',
      incomeLabel: 'वार्षिक पारिवारिक आय (₹ रुपये)',
      incomePlaceholder: 'जैसे 240000',
      occupationLabel: 'मुख्य व्यवसाय',
      genderLabel: 'लिंग (वैकल्पिक)',
      genderOptionalHint: 'वैकल्पिक—केवल विशिष्ट जनसांख्यिकीय योजनाओं के मिलान हेतु उपयोग।',
      stateLabel: 'राज्य / केंद्र शासित प्रदेश',
      districtLabel: 'जिला',
      districtPlaceholder: 'जिला चुनें या लिखें',
      disabilityLabel: 'दिव्यांगता स्थिति',
      disabilityPercentLabel: 'प्रमाणित दिव्यांगता प्रतिशत (वैकल्पिक %)',
      saveAndCheckBtn: 'सहेजें और पात्र योजनाएं जांचें',
      saveOnlyBtn: 'प्रोफ़ाइल सहेजें',
      resetBtn: 'फ़ॉर्म रीसेट करें',
      savedBanner: 'नागरिक प्रोफ़ाइल स्थानीय रूप से सहेजी गई और पात्रता जांच के लिए तैयार है।',
      validationSummary: 'कृपया आगे बढ़ने से पहले चिह्नित त्रुटियों को सुधारें:',
    },
    results: {
      title: 'नमूना योजना पात्रता परिणाम',
      subtitle: 'स्पष्ट रूप से चिह्नित नमूना प्रोटोटाइप योजनाओं पर हमारे पारदर्शी नियम इंजन द्वारा मूल्यांकित।',
      sampleBadge: 'नमूना प्रोटोटाइप योजना',
      filterAll: 'सभी योजनाएं',
      filterEligible: 'संभावित रूप से पात्र',
      filterPartial: 'आंशिक मिलान',
      filterVerify: 'सत्यापन आवश्यक',
      searchPlaceholder: 'नमूना योजनाएं या दस्तावेज़ खोजें...',
      statusEligible: 'संभावित रूप से पात्र',
      statusPartial: 'आंशिक मिलान',
      statusVerify: 'सत्यापन आवश्यक',
      requiredDocsLabel: 'आवश्यक दस्तावेज़',
      viewDetailsBtn: 'विवरण देखें',
      openChecklistBtn: 'दस्तावेज़ सूची',
      emptyProfileTitle: 'अभी कोई नागरिक प्रोफ़ाइल सहेजी नहीं गई है',
      emptyProfileDesc:
        'नियम-आधारित मिलान देखने के लिए कृपया नागरिक प्रोफ़ाइल या योजना खोजें में अपना विवरण भरें।',
      fillProfileBtn: 'नागरिक प्रोफ़ाइल भरें',
      noMatchesTitle: 'वर्तमान फ़िल्टर से कोई योजना मेल नहीं खाती',
      noMatchesDesc: 'खोज शब्द हटाएं या "सभी योजनाएं" चुनें।',
      resetFiltersBtn: 'सभी नमूना योजनाएं दिखाएं',
      modalEligibilityTitle: 'नियम-दर-नियम पात्रता विश्लेषण',
      modalBenefitTitle: 'उदाहरणात्मक नमूना लाभ',
      modalDocsTitle: 'आवश्यक दस्तावेज़',
      modalDisclaimerTitle: 'प्रोटोटाइप सत्यापन अनुस्मारक',
      closeBtn: 'बंद करें',
    },
    checklist: {
      title: 'इंटरैक्टिव दस्तावेज़ तैयारी सूची',
      subtitle:
        'सीएससी केंद्र या आधिकारिक पोर्टल पर जाने से पहले अपने तैयार दस्तावेज़ों पर निशान लगाएं।',
      progressLabel: 'कुल दस्तावेज़ तैयारी',
      docsReadyCount: 'दस्तावेज़ तैयार',
      allSchemesFilter: 'सभी नमूना योजनाएं',
      resetBtn: 'चेकबॉक्स रीसेट करें',
      printBtn: 'सूची प्रिंट करें',
      mandatoryBadge: 'अनिवार्य',
      optionalBadge: 'सहायक',
      whereToGetLabel: 'कहां से प्राप्त करें:',
      emptyTitle: 'चयनित फ़िल्टर के लिए कोई दस्तावेज़ नहीं',
      emptyDesc: 'आवश्यक दस्तावेज़ देखने के लिए ऊपर एक नमूना योजना चुनें।',
    },
    guide: {
      title: 'सुरक्षित आवेदन गाइड एवं धोखाधड़ी से बचाव',
      subtitle:
        'दस्तावेज़ तैयार करने, असली सरकारी वेबसाइट पहचानने और ठगी से बचने के सुरक्षित चरण।',
      stepsTitle: 'चरण-दर-चरण आवेदन मार्गदर्शिका',
      steps: [
        {
          title: 'चरण 1: केवल आधिकारिक पोर्टल की पुष्टि करें',
          summary: 'व्हाट्सएप या सोशल मीडिया पर आए अनजान लिंक से कभी आवेदन न करें।',
          details: [
            'भारत के आधिकारिक केंद्रीय और राज्य सरकारी पोर्टल हमेशा .gov.in या .nic.in पर समाप्त होते हैं।',
            'ग्राम पंचायत, नगर पालिका या जिला कार्यालय से योजनाओं की पुष्टि करें।',
            'व्यक्तिगत सहायता के लिए अधिकृत कॉमन सर्विस सेंटर (CSC) पर जाएं।',
          ],
        },
        {
          title: 'चरण 2: दस्तावेज़ तैयार व सत्यापित करें',
          summary: 'आधार, बैंक पासबुक और प्रमाण पत्रों में नाम व जन्मतिथि एक समान रखें।',
          details: [
            'आधार, आय प्रमाण पत्र, निवास प्रमाण और बैंक पासबुक की स्पष्ट प्रतियां रखें।',
            'सुनिश्चित करें कि आपका बैंक खाता DBT (डायरेक्ट बेनिफिट ट्रांसफर) से जुड़ा है।',
            'तैयारी जांचने के लिए SchemeSathi दस्तावेज़ सूची का उपयोग करें।',
          ],
        },
        {
          title: 'चरण 3: आवेदन जमा करें और रसीद संभालें',
          summary: 'आवेदन संदर्भ संख्या (Application ID) हमेशा सुरक्षित रखें।',
          details: [
            'अंतिम सबमिट करने से पहले सभी विवरण ध्यान से जांचें।',
            'आवेदन संख्या और तिथि वाली पावती डाउनलोड या प्रिंट करें।',
            'आवेदन के बाद किसी को भी अपना पासवर्ड या आधार ओटीपी न बताएं।',
          ],
        },
        {
          title: 'चरण 4: स्थिति ट्रैक करें और आधिकारिक शिकायत दर्ज करें',
          summary: 'केवल उसी आधिकारिक पोर्टल पर आवेदन की स्थिति देखें।',
          details: [
            'आधिकारिक पोर्टल के "Track Application" पृष्ठ पर अपनी आवेदन संख्या दर्ज करें।',
            'देरी होने पर बिचौलियों को पैसे देने के बजाय आधिकारिक जन-शिकायत माध्यम का उपयोग करें।',
          ],
        },
      ],
      portalsTitle: 'आधिकारिक पोर्टल सत्यापन मार्गदर्शिका',
      portalsSubtitle:
        'हमारी सख्त सटीकता नीति के अनुसार, SchemeSathi AI प्रोटोटाइप मोड में नकली या अनुमानित सरकारी लिंक नहीं बनाता। किसी भी लिंक की जांच के लिए नीचे डोमेन चेकर का उपयोग करें।',
      portalsDisclaimer:
        'व्यक्तिगत जानकारी देने से पहले हमेशा .gov.in / .nic.in डोमेन की पुष्टि करें।',
      domainCheckerTitle: 'जांचें कि कोई वेबसाइट लिंक आधिकारिक सरकारी डोमेन जैसा दिखता है या नहीं',
      domainCheckerPlaceholder: 'जांचने के लिए URL पेस्ट करें (जैसे https://example.gov.in)',
      domainCheckerBtn: 'डोमेन प्रारूप जांचें',
      scamTitle: 'योजना से जुड़ी धोखाधड़ी से सावधान रहें',
      scamSubtitle: 'वरिष्ठ नागरिकों, छात्रों और परिवारों को निशाना बनाने वाले सामान्य ठगी के तरीके।',
      scamRedFlags: [
        {
          title: 'व्यक्तिगत UPI पर पंजीकरण शुल्क मांगना',
          description:
            'सरकारी कल्याण योजनाएं लाभ दिलाने के लिए किसी निजी मोबाइल नंबर या व्यक्तिगत UPI पर पैसे नहीं मांगतीं।',
        },
        {
          title: 'फोन पर आधार या बैंक OTP पूछना',
          description:
            'कोई भी सरकारी अधिकारी योजना का पैसा भेजने के लिए OTP या पिन नहीं मांगता।',
        },
        {
          title: 'व्हाट्सएप पर नकली .com / .online लिंक',
          description:
            'ठग सरकारी लोगो वाले नकली .com या .xyz लिंक भेजते हैं। हमेशा .gov.in या .nic.in देखें।',
        },
        {
          title: 'बिचौलियों द्वारा पक्की स्वीकृति का झूठा वादा',
          description:
            'पात्रता केवल नियमों और सत्यापित दस्तावेज़ों से तय होती है—पैसे लेकर गारंटी देने वालों से बचें।',
        },
      ],
    },
    about: {
      title: 'SchemeSathi AI के बारे में',
      subtitle: 'जन-कल्याणकारी योजनाओं को पारदर्शी, बहुभाषी और सर्वसुलभ बनाने की सिविक पहल।',
      objectiveTitle: 'परियोजना उद्देश्य',
      objectiveBody:
        'SchemeSathi AI का उद्देश्य नागरिकों को उनकी आयु, आय, व्यवसाय और दिव्यांगता आवश्यकताओं के आधार पर संभावित सरकारी योजनाओं की खोज में सहायता करना है—सरल बहुभाषी संवाद, पारदर्शी नियम मिलान और धोखाधड़ी-रोधी मार्गदर्शन के साथ।',
      problemTitle: 'हम किस समस्या का समाधान कर रहे हैं',
      problemPoints: [
        {
          title: 'भाषा और जटिल शब्दावली की बाधा',
          description: 'आधिकारिक परिपत्र अक्सर जटिल होते हैं और आम बोलचाल की क्षेत्रीय भाषाओं में सहज नहीं होते।',
        },
        {
          title: 'बिखरे हुए पात्रता नियम',
          description: 'आयु, आय और व्यवसाय की शर्तें जांचने के लिए नागरिकों को कई पोर्टल खंगालने पड़ते हैं।',
        },
        {
          title: 'डिजिटल सुगम्यता की कमी',
          description: 'वरिष्ठ नागरिकों और दिव्यांगजनों को छोटे अक्षरों, कम कंट्रास्ट और कठिन फ़ॉर्म से परेशानी होती है।',
        },
        {
          title: 'भ्रामक जानकारी और ठगी',
          description: 'नकली संदेश और मिलते-जुलते डोमेन नागरिकों की भ्रम की स्थिति का फायदा उठाते हैं।',
        },
      ],
      sdgSectionTitle: 'संयुक्त राष्ट्र सतत विकास लक्ष्य (SDG)',
      architectureTitle: 'Supabase-रेडी एवं पारदर्शी प्रोटोटाइप आर्किटेक्चर',
      architectureBody:
        'स्टेज 1 में संपूर्ण React + TypeScript + Tailwind CSS + React Router फ्रंटएंड, पारदर्शी नियम-आधारित पात्रता इंजन और स्टेज 2 डेटाबेस एकीकरण के लिए Supabase स्कीमा तैयार किया गया है।',
    },
    footer: {
      tagline: 'अपनी भाषा में, अपने हक की सरकारी योजनाएं खोजें।',
      quickLinksTitle: 'प्लेटफ़ॉर्म नेविगेशन',
      transparencyTitle: 'डेटा पारदर्शिता सूचना',
      transparencyBody:
        'यह प्रोटोटाइप केवल स्पष्ट रूप से चिह्नित नमूना योजना मॉडल दिखाता है। कृपया वास्तविक शर्तें हमेशा आधिकारिक .gov.in / .nic.in पोर्टल पर जांचें।',
      accessibilityTitle: 'सुगम्यता प्रतिबद्धता',
      accessibilityBody:
        'वरिष्ठ नागरिकों और दिव्यांगजनों के लिए स्केलेबल फ़ॉन्ट, हाई-कंट्रास्ट मोड, कीबोर्ड नेविगेशन और वॉइस सहायता के साथ निर्मित।',
      copyright: 'SchemeSathi AI • स्टेज 1 प्रोटोटाइप • समावेशी सिविक एक्सेस',
    },
  },
  mr: {
    brandName: 'SchemeSathi AI',
    brandTagline: 'तुमच्या भाषेत, तुमच्या हक्काच्या योजना शोधा.',
    nav: {
      home: 'मुख्यपृष्ठ',
      findSchemes: 'योजना शोधा',
      profile: 'नागरिक प्रोफाइल',
      results: 'पात्रता निकाल',
      checklist: 'कागदपत्र यादी',
      guide: 'अर्ज मार्गदर्शक',
      about: 'आमच्याविषयी',
    },
    a11y: {
      skipToContent: 'मुख्य मजकुराकडे जा',
      textSize: 'अक्षर आकार',
      normal: 'अ',
      large: 'अ+',
      xlarge: 'अ++',
      highContrast: 'उच्च कॉन्ट्रास्ट',
      readPage: 'ऐका',
      stopReading: 'थांबवा',
      voiceUnsupported: 'या डिव्हाइसवर ब्राउझर व्हॉइस वाचन उपलब्ध नाही.',
    },
    prototypeBanner: {
      title: 'प्रोटोटाइप सूचना — केवळ नमुना डेटा',
      description:
        'SchemeSathi AI सध्या टप्पा १ (फ्रंटएंड आणि नियम-इंजिन प्रोटोटाइप) मध्ये आहे. येथे दाखवलेल्या योजना स्पष्टपणे नमुना नोंदी आहेत—कृपया प्रत्यक्ष पात्रता नेहमी अधिकृत .gov.in / .nic.in पोर्टलवर तपासा.',
    },
    home: {
      badge: 'सुलभ बहुभाषिक सिविक टेक • प्रोटोटाइप',
      heroTitle: 'शासकीय योजना, आता प्रत्येकासाठी सुलभ.',
      heroSubtitle:
        'SchemeSathi AI भारतातील नागरिकांना—ज्येष्ठ नागरिक, ग्रामीण कुटुंबे, विद्यार्थी आणि दिव्यांग व्यक्तींना—इंग्रजी, हिंदी आणि मराठीतून आवाज किंवा सोप्या मजकुराद्वारे संभाव्य शासकीय योजना शोधण्यास मदत करते.',
      ctaFindSchemes: 'योजना शोधा',
      ctaVoiceAssistant: 'व्हॉइस सहाय्यक',
      languagePrompt: 'तुमची पसंतीची भाषा निवडा:',
      trustNote1: 'English, हिन्दी आणि मराठी',
      trustNote2: 'ज्येष्ठ व दिव्यांग स्नेही',
      trustNote3: 'पारदर्शक नियम जुळवणी',
      howItWorksTitle: 'SchemeSathi AI कसे कार्य करते',
      howItWorksSubtitle: 'स्पष्टता, सन्मान आणि सोपेपणासाठी तयार केलेले तीन सोपे टप्पे.',
      steps: [
        {
          title: '१. बोला किंवा तुमची माहिती द्या',
          description:
            'इंग्रजी, हिंदी किंवा मराठीत माइकवरून बोला, टाइप करा किंवा मार्गदर्शित नागरिक प्रोफाइल भरा.',
        },
        {
          title: '२. नियम-आधारित पात्रता तपासणी',
          description:
            'आमचे पारदर्शक नियम इंजिन तुमचे वय, उत्पन्न, व्यवसाय, राज्य आणि दिव्यांग स्थिती योजना निकषांशी तपासते.',
        },
        {
          title: '३. कागदपत्रे तयार ठेवा आणि सुरक्षित अर्ज करा',
          description:
            'इंटरअॅक्टिव्ह चेकलिस्टने आवश्यक कागदपत्रे तपासा आणि फसवणूक-प्रतिबंधक सूचनांनुसार अर्ज करा.',
        },
      ],
      featuresTitle: 'प्रत्येक नागरिकासाठी डिझाइन केलेले',
      featuresSubtitle: 'वाचनीयता, सुलभता आणि विश्वासार्ह मार्गदर्शनास सर्वोच्च प्राधान्य.',
      features: [
        {
          title: 'बहुभाषिक आवाज आणि मजकूर',
          description:
            'स्पीच रेकग्निशन आणि ऑडिओ वाचन सुविधेसह इंग्रजी, हिंदी आणि मराठीत सहज वापर.',
        },
        {
          title: 'ज्येष्ठ व दिव्यांग-प्रथम सुलभता',
          description:
            'मोठे अक्षर आकार (A / A+ / A++), हाय-कॉन्ट्रास्ट मोड, मोठी बटणे आणि कीबोर्ड नेव्हिगेशन.',
        },
        {
          title: 'इंटरअॅक्टिव्ह कागदपत्र चेकलिस्ट',
          description:
            'कोणते दाखले लागतात, ते कोठे मिळतात आणि तुमची तयारी किती झाली आहे ते सहज पहा.',
        },
        {
          title: 'फसवणूक प्रतिबंध आणि डोमेन सुरक्षा',
          description:
            'माहिती देण्यापूर्वी बनावट वेबसाइट ओळखणे आणि अधिकृत .gov.in / .nic.in पोर्टल तपासणे शिका.',
        },
      ],
      beneficiariesTitle: 'आम्ही कोणासाठी कार्य करतो',
      beneficiariesSubtitle: 'गरजू घटकांपर्यंत कल्याणकारी योजनांची माहिती सहज पोहोचवण्यासाठी.',
      beneficiaries: [
        {
          title: 'ज्येष्ठ नागरिक',
          description: 'मोठे वाचनीय अक्षर, आवाज मार्गदर्शन आणि निवृत्तीवेतन व आरोग्य सहाय्याची सोपी माहिती.',
        },
        {
          title: 'दिव्यांग व्यक्ती',
          description: 'स्क्रीन-रीडर अनुकूल मांडणी, उच्च कॉन्ट्रास्ट आणि सहाय्यक उपकरण योजना जुळवणी.',
        },
        {
          title: 'विद्यार्थी आणि युवक',
          description: 'स्पष्ट कागदपत्र यादीसह शिष्यवृत्ती आणि कौशल्य विकास सहाय्याची माहिती.',
        },
        {
          title: 'शेतकरी, कामगार आणि महिला',
          description: 'कृषी निविष्ठा सहाय्य, कारागीर उपजीविका अनुदान आणि महिला बचत गट उद्यम शोध.',
        },
      ],
      sdgTitle: 'संयुक्त राष्ट्रांच्या शाश्वत विकास उद्दिष्टांशी (SDG) सुसंगत',
      sdgSubtitle: 'शेवटच्या घटकापर्यंत माहिती पोहोचवून प्रत्येक पात्र नागरिकाला सक्षम करणे.',
      sdgs: [
        {
          code: 'SDG 4',
          title: 'दर्जेदार शिक्षण',
          description: 'भाषेच्या अडथळ्याशिवाय विद्यार्थ्यांना शिष्यवृत्ती व कौशल्य योजनांशी जोडणे.',
        },
        {
          code: 'SDG 8',
          title: 'सन्मानजनक काम आणि आर्थिक वाढ',
          description: 'कारागीर, शेतकरी व सूक्ष्म उद्योजकांना उपजीविका व स्वयंरोजगार सहाय्याशी जोडणे.',
        },
        {
          code: 'SDG 10',
          title: 'असमानता कमी करणे',
          description: 'सुलभ नागरी तंत्रज्ञानाद्वारे ज्येष्ठ नागरिक, ग्रामीण कुटुंबे आणि दिव्यांगांना सक्षम करणे.',
        },
      ],
    },
    findSchemes: {
      title: 'संभाव्य पात्र योजना शोधा',
      subtitle:
        'तुमच्या भाषेत बोला किंवा टाइप करा, अथवा नमुना योजना तपासण्यासाठी मार्गदर्शित प्रश्नावली भरा.',
      assistantTab: 'व्हॉइस आणि चॅट सहाय्यक',
      questionnaireTab: 'मार्गदर्शित प्रोफाइल प्रश्नावली',
      micStart: 'बोला',
      micListening: 'ऐकत आहे… थांबवण्यासाठी दाबा',
      micUnavailable:
        'या ब्राउझरमध्ये थेट मायक्रोफोन स्पीच उपलब्ध नाही. खाली टाइप करा किंवा नमुना प्रश्न वापरून पहा.',
      simulateVoice: 'नमुना व्हॉइस प्रश्न पहा',
      inputPlaceholder: 'इंग्रजी, हिंदी किंवा मराठीत विचारा (उदा. "मी पुण्यातील ६४ वर्षीय ज्येष्ठ नागरिक आहे")...',
      sendButton: 'पाठवा',
      quickPromptsLabel: 'तपासण्यासाठी नमुना प्रश्न:',
      quickPrompts: [
        'मी २० वर्षांचा विद्यार्थी आहे आणि कुटुंबाचे वार्षिक उत्पन्न ₹२,००,००० आहे',
        'मी महाराष्ट्रातील ६५ वर्षीय ज्येष्ठ नागरिक आहे',
        'नाशिकमधील ४२ वर्षीय शेतकरी पीक सहाय्यासाठी शोधत आहे',
        'दिव्यांग व्यक्ती सहाय्यक उपकरण अनुदानाची माहिती हवी आहे',
      ],
      clearChat: 'चॅट रीसेट करा',
      viewResultsBtn: 'मूल्यांकित योजना पहा',
      quickProfileTitle: 'नागरिक प्रोफाइल संक्षेप',
      quickProfileSubtitle: 'खाली कोणताही तपशील बदला आणि लगेच नमुना योजना जुळवणी पहा.',
    },
    profile: {
      title: 'नागरिक पात्रता प्रोफाइल',
      subtitle:
        'तुमचा कौटुंबिक व वैयक्तिक तपशील भरा. या प्रोटोटाइप टप्प्यात माहिती तुमच्या ब्राउझरमध्ये सुरक्षित राहते.',
      ageLabel: 'वय (वर्षे)',
      agePlaceholder: 'उदा. ३४',
      incomeLabel: 'वार्षिक कौटुंबिक उत्पन्न (₹ रुपये)',
      incomePlaceholder: 'उदा. २४००००',
      occupationLabel: 'मुख्य व्यवसाय',
      genderLabel: 'लिंग (ऐच्छिक)',
      genderOptionalHint: 'ऐच्छिक—केवळ विशिष्ट गटाच्या योजनांसाठी वापरले जाते.',
      stateLabel: 'राज्य / केंद्रशासित प्रदेश',
      districtLabel: 'जिल्हा',
      districtPlaceholder: 'जिल्हा निवडा किंवा टाइप करा',
      disabilityLabel: 'दिव्यांग स्थिती',
      disabilityPercentLabel: 'प्रमाणित दिव्यांग टक्केवारी (ऐच्छिक %)',
      saveAndCheckBtn: 'जतन करा आणि पात्र योजना तपासा',
      saveOnlyBtn: 'प्रोफाइल जतन करा',
      resetBtn: 'फॉर्म रीसेट करा',
      savedBanner: 'नागरिक प्रोफाइल स्थानिक पातळीवर जतन झाले असून पात्रता तपासणीसाठी तयार आहे.',
      validationSummary: 'कृपया पुढे जाण्यापूर्वी अधोरेखित चुका दुरुस्त करा:',
    },
    results: {
      title: 'नमुना योजना पात्रता निकाल',
      subtitle: 'स्पष्टपणे चिन्हांकित नमुना प्रोटोटाइप योजनांवर आमच्या पारदर्शक नियम इंजिनद्वारे तपासलेले.',
      sampleBadge: 'नमुना प्रोटोटाइप योजना',
      filterAll: 'सर्व योजना',
      filterEligible: 'संभाव्य पात्र',
      filterPartial: 'अंशतः जुळणारे',
      filterVerify: 'पडताळणी आवश्यक',
      searchPlaceholder: 'नमुना योजना किंवा कागदपत्रे शोधा...',
      statusEligible: 'संभाव्य पात्र',
      statusPartial: 'अंशतः जुळणारे',
      statusVerify: 'पडताळणी आवश्यक',
      requiredDocsLabel: 'आवश्यक कागदपत्रे',
      viewDetailsBtn: 'तपशील पहा',
      openChecklistBtn: 'कागदपत्र यादी',
      emptyProfileTitle: 'अद्याप नागरिक प्रोफाइल जतन केलेले नाही',
      emptyProfileDesc:
        'नियम-आधारित जुळवणी पाहण्यासाठी कृपया नागरिक प्रोफाइल किंवा योजना शोधा मध्ये माहिती भरा.',
      fillProfileBtn: 'नागरिक प्रोफाइल भरा',
      noMatchesTitle: 'सध्याच्या फिल्टरशी कोणतीही योजना जुळत नाही',
      noMatchesDesc: 'शोध शब्द काढा किंवा "सर्व योजना" निवडा.',
      resetFiltersBtn: 'सर्व नमुना योजना दाखवा',
      modalEligibilityTitle: 'नियमानुसार पात्रता तपशील',
      modalBenefitTitle: 'उदाहरणात्मक नमुना लाभ',
      modalDocsTitle: 'आवश्यक कागदपत्रे',
      modalDisclaimerTitle: 'प्रोटोटाइप पडताळणी स्मरणपत्र',
      closeBtn: 'बंद करा',
    },
    checklist: {
      title: 'इंटरअॅक्टिव्ह कागदपत्र तयारी यादी',
      subtitle:
        'महा-ई-सेवा केंद्र किंवा अधिकृत पोर्टलवर जाण्यापूर्वी तयार असलेल्या कागदपत्रांवर खूण करा.',
      progressLabel: 'एकूण कागदपत्र तयारी',
      docsReadyCount: 'कागदपत्रे तयार',
      allSchemesFilter: 'सर्व नमुना योजना',
      resetBtn: 'चेकबॉक्स रीसेट करा',
      printBtn: 'यादी प्रिंट करा',
      mandatoryBadge: 'अनिवार्य',
      optionalBadge: 'सहाय्यक',
      whereToGetLabel: 'कोठे मिळेल:',
      emptyTitle: 'निवडलेल्या फिल्टरसाठी कोणतीही कागदपत्रे नाहीत',
      emptyDesc: 'आवश्यक कागदपत्रे पाहण्यासाठी वरील नमुना योजना निवडा.',
    },
    guide: {
      title: 'सुरक्षित अर्ज मार्गदर्शक व फसवणूक प्रतिबंध',
      subtitle:
        'कागदपत्रे तयार ठेवण्यासाठी, अधिकृत सरकारी वेबसाइट ओळखण्यासाठी आणि फसवणूक टाळण्यासाठी सुरक्षित टप्पे.',
      stepsTitle: 'टप्प्याटप्प्याने अर्ज प्रक्रिया',
      steps: [
        {
          title: 'टप्पा १: केवळ अधिकृत पोर्टलची खात्री करा',
          summary: 'व्हॉट्सअॅप किंवा सोशल मीडियावरील अनोळखी लिंकवरून कधीही अर्ज करू नका.',
          details: [
            'भारतातील अधिकृत केंद्रीय व राज्य सरकारी पोर्टल नेहमी .gov.in किंवा .nic.in ने संपतात.',
            'ग्रामपंचायत, नगरपालिका किंवा जिल्हा कार्यालयातून योजनांची खात्री करून घ्या.',
            'प्रत्यक्ष मदतीसाठी अधिकृत महा-ई-सेवा केंद्र / CSC ला भेट द्या.',
          ],
        },
        {
          title: 'टप्पा २: कागदपत्रे तयार व अद्ययावत ठेवा',
          summary: 'आधार, बँक पासबुक आणि दाखल्यांवरील नाव व जन्मतारीख जुळत असल्याची खात्री करा.',
          details: [
            'आधार, उत्पन्न दाखला, रहिवासी दाखला आणि बँक पासबुकच्या स्पष्ट प्रती ठेवा.',
            'तुमचे बँक खाते DBT (थेट लाभ हस्तांतरण) साठी आधारशी जोडलेले आहे का ते तपासा.',
            'तयारी तपासण्यासाठी SchemeSathi कागदपत्र यादी वापरा.',
          ],
        },
        {
          title: 'टप्पा ३: अर्ज सादर करा आणि पावती जतन करा',
          summary: 'अर्ज संदर्भ क्रमांक (Application ID) नेहमी सुरक्षित ठेवा.',
          details: [
            'अंतिम सबमिट करण्यापूर्वी सर्व माहिती काळजीपूर्वक वाचा.',
            'अर्ज क्रमांक आणि तारीख असलेली पावती डाउनलोड किंवा प्रिंट करा.',
            'अर्ज केल्यानंतर कोणालाही तुमचा पासवर्ड किंवा आधार OTP देऊ नका.',
          ],
        },
        {
          title: 'टप्पा ४: स्थिती तपासा व अधिकृत तक्रार निवारण',
          summary: 'केवळ त्याच अधिकृत पोर्टलवरून अर्जाची प्रगती पहा.',
          details: [
            'अधिकृत पोर्टलवरील "Track Application" पानावर तुमचा अर्ज क्रमांक टाका.',
            'विलंब झाल्यास मध्यस्थांना पैसे देण्याऐवजी अधिकृत तक्रार प्रणालीचा वापर करा.',
          ],
        },
      ],
      portalsTitle: 'अधिकृत पोर्टल पडताळणी मार्गदर्शक',
      portalsSubtitle:
        'आमच्या अचूकता धोरणानुसार SchemeSathi AI प्रोटोटाइप टप्प्यात काल्पनिक सरकारी URL तयार करत नाही. कोणतीही लिंक तपासण्यासाठी खालील डोमेन चेकर वापरा.',
      portalsDisclaimer:
        'वैयक्तिक माहिती भरण्यापूर्वी नेहमी .gov.in / .nic.in डोमेन तपासा.',
      domainCheckerTitle: 'वेबसाइट लिंक अधिकृत भारतीय सरकारी डोमेनसारखी दिसते का ते तपासा',
      domainCheckerPlaceholder: 'तपासण्यासाठी URL पेस्ट करा (उदा. https://example.gov.in)',
      domainCheckerBtn: 'डोमेन स्वरूप तपासा',
      scamTitle: 'योजना फसवणुकीपासून स्वतःचे संरक्षण करा',
      scamSubtitle: 'ज्येष्ठ नागरिक, विद्यार्थी आणि कुटुंबांना लक्ष्य करणाऱ्या सामान्य फसवणूक पद्धती.',
      scamRedFlags: [
        {
          title: 'वैयक्तिक UPI वर नोंदणी शुल्क मागणे',
          description:
            'शासकीय कल्याण योजना लाभासाठी कोणत्याही खाजगी मोबाईल क्रमांकावर किंवा वैयक्तिक UPI वर पैसे मागत नाहीत.',
        },
        {
          title: 'फोनवरून आधार किंवा बँक OTP मागणे',
          description:
            'योजनेचे पैसे जमा करण्यासाठी कोणताही सरकारी अधिकारी तुमचा OTP किंवा पिन विचारत नाही.',
        },
        {
          title: 'व्हॉट्सअॅपवर बनावट .com / .online लिंक',
          description:
            'फसवणूक करणारे सरकारी लोगो वापरून बनावट .com किंवा .xyz लिंक पाठवतात. नेहमी .gov.in किंवा .nic.in पहा.',
        },
        {
          title: 'मध्यस्थांकडून हमखास मंजुरीचे आश्वासन',
          description:
            'पात्रता फक्त नियमांवर आणि वैध कागदपत्रांवर ठरते—पैसे घेऊन हमी देणाऱ्या एजंटपासून सावध राहा.',
        },
      ],
    },
    about: {
      title: 'SchemeSathi AI विषयी',
      subtitle: 'कल्याणकारी योजनांचा शोध पारदर्शक, बहुभाषिक आणि सर्वसमावेशक करणारे नागरी तंत्रज्ञान.',
      objectiveTitle: 'प्रकल्पाचा उद्देश',
      objectiveBody:
        'SchemeSathi AI चा उद्देश वय, उत्पन्न, व्यवसाय आणि दिव्यांग गरजांनुसार नागरिकांना संभाव्य शासकीय योजना शोधण्यास मदत करणे हा आहे—सोप्या बहुभाषिक संवादातून, पारदर्शक नियम तपासणीतून आणि फसवणूक-जागरूक मार्गदर्शनाद्वारे.',
      problemTitle: 'आम्ही सोडवत असलेल्या समस्या',
      problemPoints: [
        {
          title: 'भाषा आणि क्लिष्ट शब्दांचा अडथळा',
          description: 'अधिकृत शासन निर्णय अनेकदा क्लिष्ट असतात आणि दैनंदिन प्रादेशिक भाषेत सहज उपलब्ध नसतात.',
        },
        {
          title: 'विखुरलेले पात्रता निकष',
          description: 'वय, उत्पन्न किंवा व्यवसाय निकष जुळतात का हे पाहण्यासाठी नागरिकांना अनेक पोर्टल शोधावे लागतात.',
        },
        {
          title: 'डिजिटल सुलभतेतील दरी',
          description: 'ज्येष्ठ नागरिक आणि दिव्यांग व्यक्तींना लहान अक्षरे, कमी कॉन्ट्रास्ट आणि कठीण फॉर्मचा त्रास होतो.',
        },
        {
          title: 'चुकीची माहिती आणि फसवणूक',
          description: 'खोटे संदेश आणि बनावट वेबसाइट्स नागरिकांच्या संभ्रमाचा गैरफायदा घेतात.',
        },
      ],
      sdgSectionTitle: 'संयुक्त राष्ट्र शाश्वत विकास उद्दिष्टे (SDG)',
      architectureTitle: 'Supabase-सज्ज आणि पारदर्शक प्रोटोटाइप रचना',
      architectureBody:
        'टप्पा १ मध्ये संपूर्ण React + TypeScript + Tailwind CSS + React Router फ्रंटएंड, स्पष्ट नियम-आधारित पात्रता इंजिन आणि टप्पा २ मध्ये अधिकृत डेटाबेस जोडणीसाठी Supabase स्कीमा तयार केला आहे.',
    },
    footer: {
      tagline: 'तुमच्या भाषेत, तुमच्या हक्काच्या योजना शोधा.',
      quickLinksTitle: 'प्लॅटफॉर्म नेव्हिगेशन',
      transparencyTitle: 'डेटा पारदर्शकता सूचना',
      transparencyBody:
        'हा प्रोटोटाइप केवळ स्पष्टपणे चिन्हांकित नमुना योजना मॉडेल्स दाखवतो. प्रत्यक्ष अटी नेहमी अधिकृत .gov.in / .nic.in पोर्टलवर तपासा.',
      accessibilityTitle: 'सुलभता बांधिलकी',
      accessibilityBody:
        'ज्येष्ठ नागरिक आणि दिव्यांग व्यक्तींसाठी मोठे अक्षर आकार, उच्च कॉन्ट्रास्ट मोड, कीबोर्ड नेव्हिगेशन आणि व्हॉइस सहाय्यासह डिझाइन केलेले.',
      copyright: 'SchemeSathi AI • टप्पा १ प्रोटोटाइप • सर्वसमावेशक नागरी प्रवेशासाठी निर्मित',
    },
  },
};
