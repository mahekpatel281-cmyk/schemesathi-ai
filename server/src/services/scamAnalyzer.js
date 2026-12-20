/**
 * Rule-based suspicious message / scam awareness analyzer.
 * Helps Indian citizens spot common fraud signals in SMS, WhatsApp, or email messages.
 */

const OFFICIAL_DOMAINS = ['.gov.in', '.nic.in', '.org.in'];

const RULES = [
  {
    id: 'otp_password',
    weight: 35,
    patterns: [/\botp\b/i, /\bpassword\b/i, /\bpin\b/i, /\bcvv\b/i, /\bupi pin\b/i, /ओटीपी/i, /पासवर्ड/i],
    flag: {
      en: 'Requests an OTP, password, PIN, or CVV — government agencies NEVER ask for these.',
      hi: 'OTP, पासवर्ड, पिन या CVV की मांग — सरकारी विभाग कभी ये जानकारी नहीं मांगते।',
      mr: 'OTP, पासवर्ड, पिन किंवा CVV मागितले आहे — सरकारी विभाग अशी माहिती कधीही मागत नाहीत.',
    },
  },
  {
    id: 'payment_fee',
    weight: 30,
    patterns: [
      /\bpay\b.*\b(fee|rs|₹|inr|upi|now)\b/i,
      /\b(registration|processing|claim|verification)\s*fee\b/i,
      /\bupi\b/i,
      /\b(rs\.?|₹)\s*\d{2,5}\b.*\b(send|transfer|pay|fee|charge)\b/i,
      /शुल्क|भुगतान|रुपये भेजें|पैसे पाठवा/i,
    ],
    flag: {
      en: 'Asks for an upfront payment, UPI transfer, or processing fee to claim a scheme.',
      hi: 'योजना लाभ के लिए अग्रिम शुल्क, UPI ट्रांसफर या प्रोसेसिंग फीस मांगी जा रही है।',
      mr: 'योजनेच्या लाभासाठी आगाऊ शुल्क किंवा UPI पैसे भरण्यास सांगितले आहे.',
    },
  },
  {
    id: 'urgency_pressure',
    weight: 20,
    patterns: [
      /\burgent\b/i,
      /\blast\s+\d+\s*(hour|hr|minute|min|day)/i,
      /\bexpire(s|d)?\s*(today|soon|tonight)\b/i,
      /\bimmediately\b/i,
      /\bact now\b/i,
      /तुरंत|आखिरी मौका|तातडीचे|शेवटची संधी/i,
    ],
    flag: {
      en: 'Uses high-pressure urgency tactics (e.g., "last 2 hours", "act immediately").',
      hi: 'जल्दबाजी और दबाव बनाने वाले शब्दों (जैसे "तुरंत", "आखिरी मौका") का उपयोग है।',
      mr: 'घाई आणि दबाव निर्माण करणाऱ्या शब्दांचा (उदा. "तातडीचे", "शेवटची संधी") वापर आहे.',
    },
  },
  {
    id: 'prize_lottery',
    weight: 25,
    patterns: [
      /\bcongratulations?\b/i,
      /\blottery\b/i,
      /\blucky\s+winner\b/i,
      /\byou\s+have\s+won\b/i,
      /\bfree\s+(laptop|mobile|scooter|recharge|cash)\b/i,
      /बधाई|लॉटरी|इनाम|बक्षीस/i,
    ],
    flag: {
      en: 'Claims you "won" a prize, free gift, or guaranteed cash reward — common phishing lure.',
      hi: 'इनाम, लॉटरी या मुफ्त उपहार जीतने का दावा — यह ठगी का सामान्य तरीका है।',
      mr: 'बक्षीस, लॉटरी किंवा मोफत भेट जिंकल्याचा दावा — हा फसवणुकीचा सामान्य प्रकार आहे.',
    },
  },
  {
    id: 'suspicious_link',
    weight: 30,
    patterns: [
      /https?:\/\/[^\s]*\.(xyz|top|click|site|club|buzz|tk|ml|ga|cf|info|online|vip)\b/i,
      /\b(bit\.ly|tinyurl\.com|cutt\.ly|rb\.gy|shorturl\.at)\b/i,
      /\b[a-z0-9-]+-(yojana|claim|bonus|grant|subsidy|pmkisan)[a-z0-9-]*\.(com|in|net|xyz|site|online)\b/i,
    ],
    flag: {
      en: 'Contains a shortened or suspicious non-government web link (.xyz, .top, bit.ly, etc.).',
      hi: 'संदिग्ध या छोटा किया गया गैर-सरकारी लिंक (.xyz, .top, bit.ly आदि) शामिल है।',
      mr: 'संशयास्पद किंवा लहान केलेली गैर-सरकारी लिंक (.xyz, .top, bit.ly इ.) आहे.',
    },
  },
  {
    id: 'bank_personal',
    weight: 20,
    patterns: [
      /\bshare\s+(your\s+)?(aadhaar|pan|bank|account|atm)\b/i,
      /\bwhatsapp\s+only\b/i,
      /\binstall\s+(anydesk|teamviewer|apk)\b/i,
      /\.apk\b/i,
    ],
    flag: {
      en: 'Requests sensitive bank/ID sharing over chat or asks you to install an unknown app/APK.',
      hi: 'चैट पर बैंक/पहचान विवरण साझा करने या अज्ञात APK/ऐप इंस्टॉल करने को कह रहा है।',
      mr: 'चॅटवर बँक/ओळख माहिती देण्यास किंवा अनोळखी APK/ॲप इंस्टॉल करण्यास सांगत आहे.',
    },
  },
];

export function analyzeSuspiciousMessage(rawText = '', language = 'en') {
  const text = String(rawText || '').trim();
  const lang = ['en', 'hi', 'mr'].includes(language) ? language : 'en';

  const findings = [];
  let riskScore = 0;

  for (const rule of RULES) {
    if (rule.patterns.some((rx) => rx.test(text))) {
      riskScore += rule.weight;
      findings.push({
        id: rule.id,
        severity: rule.weight >= 30 ? 'high' : 'medium',
        message: rule.flag[lang] || rule.flag.en,
      });
    }
  }

  // Extract URLs
  const urlMatches = text.match(/https?:\/\/[^\s,)]+|www\.[^\s,)]+/gi) || [];
  const hasOfficialGovDomain = urlMatches.some((url) => {
    try {
      const normalized = url.startsWith('http') ? url : `https://${url}`;
      const host = new URL(normalized).hostname.toLowerCase();
      return OFFICIAL_DOMAINS.some((suffix) => host.endsWith(suffix));
    } catch {
      return false;
    }
  });

  if (urlMatches.length > 0 && !hasOfficialGovDomain && riskScore < 30) {
    riskScore += 15;
    findings.push({
      id: 'non_gov_url',
      severity: 'medium',
      message:
        lang === 'hi'
          ? 'संदेश में दिया गया लिंक आधिकारिक .gov.in या .nic.in डोमेन का नहीं है। कृपया सत्यापित करें।'
          : lang === 'mr'
            ? 'संदेशातील लिंक अधिकृत .gov.in किंवा .nic.in डोमेनची नाही. कृपया पडताळणी करा.'
            : 'The link does not end in an official .gov.in or .nic.in domain. Verify before clicking.',
    });
  }

  const cappedScore = Math.min(100, riskScore);
  let verdict = 'low_risk';
  if (cappedScore >= 50) verdict = 'likely_scam';
  else if (cappedScore >= 20) verdict = 'suspicious';

  const summaryMap = {
    likely_scam: {
      en: 'High risk: This message shows multiple strong signs of a fraudulent scheme message. Do NOT click links, pay money, or share OTPs.',
      hi: 'उच्च जोखिम: इस संदेश में धोखाधड़ी के कई गंभीर संकेत हैं। किसी लिंक पर क्लिक न करें, पैसे न दें और OTP साझा न करें।',
      mr: 'उच्च धोका: या संदेशात फसवणुकीची अनेक गंभीर लक्षणे आहेत. कोणत्याही लिंकवर क्लिक करू नका, पैसे देऊ नका आणि OTP शेअर करू नका.',
    },
    suspicious: {
      en: 'Caution: Some suspicious indicators were found. Verify independently on the official .gov.in portal or call 1930 (Cyber Crime Helpline) if unsure.',
      hi: 'सावधानी: कुछ संदिग्ध संकेत मिले हैं। आधिकारिक .gov.in पोर्टल पर स्वतंत्र रूप से जांचें।',
      mr: 'सावध राहा: काही संशयास्पद लक्षणे आढळली आहेत. अधिकृत .gov.in पोर्टलवर स्वतंत्रपणे खात्री करा.',
    },
    low_risk: {
      en: hasOfficialGovDomain
        ? 'Low risk indicators detected, and an official .gov.in/.nic.in link is present. Still verify the exact URL carefully before entering details.'
        : 'No common scam patterns matched our basic checks. Always verify scheme claims directly on official .gov.in portals.',
      hi: hasOfficialGovDomain
        ? 'कम जोखिम संकेत मिले हैं और आधिकारिक .gov.in/.nic.in लिंक मौजूद है। फिर भी विवरण भरने से पहले URL ध्यान से जांचें।'
        : 'बुनियादी जांच में सामान्य धोखाधड़ी संकेत नहीं मिले। हमेशा आधिकारिक .gov.in पोर्टल से पुष्टि करें।',
      mr: hasOfficialGovDomain
        ? 'कमी धोक्याची लक्षणे आढळली आहेत आणि अधिकृत .gov.in/.nic.in लिंक आहे. तरीही माहिती भरण्यापूर्वी URL काळजीपूर्वक तपासा.'
        : 'मूलभूत तपासणीत सामान्य फसवणूक लक्षणे आढळली नाहीत. नेहमी अधिकृत .gov.in पोर्टलवर पडताळणी करा.',
    },
  };

  return {
    verdict,
    riskScore: cappedScore,
    hasOfficialGovDomain,
    detectedUrls: urlMatches,
    findings,
    summary: summaryMap[verdict][lang] || summaryMap[verdict].en,
    disclaimer:
      lang === 'hi'
        ? 'यह सुरक्षित, नियम-आधारित प्रारंभिक जांच है। संदेह होने पर साइबर क्राइम हेल्पलाइन 1930 या cybercrime.gov.in पर संपर्क करें।'
        : lang === 'mr'
          ? 'ही सुरक्षित, नियम-आधारित प्राथमिक तपासणी आहे. संशय असल्यास सायबर क्राईम हेल्पलाइन 1930 किंवा cybercrime.gov.in वर संपर्क साधा.'
          : 'This is a safe, rule-based preliminary check and cannot guarantee safety. Report cyber fraud at helpline 1930 or cybercrime.gov.in.',
  };
}
