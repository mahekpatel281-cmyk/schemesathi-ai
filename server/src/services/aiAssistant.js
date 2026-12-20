import { env } from '../config/env.js';
import { evaluateSchemesForProfile } from './eligibilityEngine.js';

/**
 * Determine which AI provider is active based on backend environment keys.
 * NEVER fabricates an external AI connection.
 */
export function getActiveProviderMode() {
  if (env.aiProvider === 'rule_based') return 'rule_based';
  if ((env.aiProvider === 'openai' || env.aiProvider === 'auto') && env.openaiApiKey) {
    return 'openai';
  }
  if ((env.aiProvider === 'gemini' || env.aiProvider === 'auto') && env.geminiApiKey) {
    return 'gemini';
  }
  return 'rule_based';
}

const KEYWORD_MAP = {
  women: ['woman', 'women', 'female', 'mahila', 'mother', 'maternity', 'girl', 'महिला', 'मातृ', 'स्त्री', 'आई', 'मुलगी', 'बहीण', 'लाडकी'],
  student: ['student', 'scholarship', 'education', 'college', 'school', 'study', 'degree', 'छात्र', 'छात्रवृत्ति', 'शिक्षा', 'कॉलेज', 'विद्यार्थी', 'शिष्यवृत्ती', 'शिक्षण'],
  farmer: ['farmer', 'agriculture', 'kisan', 'crop', 'land', 'farming', 'किसान', 'कृषि', 'खेत', 'फसल', 'शेतकरी', 'शेती', 'पीक'],
  senior: ['senior', 'elderly', 'old age', 'pension', '60', '70', 'retired', 'वरिष्ठ', 'वृद्ध', 'बुजुर्ग', 'पेंशन', 'ज्येष्ठ', 'निवृत्तीवेतन', 'पेन्शन'],
  disability: ['disability', 'disabled', 'divyang', 'handicap', 'udid', 'assistive', 'दिव्यांग', 'विकलांग', 'अपंग'],
  health: ['health', 'medical', 'hospital', 'ayushman', 'insurance', 'pmjay', 'स्वास्थ्य', 'अस्पताल', 'बीमा', 'आयुष्मान', 'आरोग्य', 'रुग्णालय'],
  housing: ['house', 'housing', 'home', 'awas', 'pmay', 'आवास', 'मकान', 'घर', 'घरकुल'],
  employment: ['job', 'work', 'artisan', 'business', 'loan', 'mudra', 'vishwakarma', 'daily wage', 'worker', 'रोजगार', 'कारीगर', 'व्यवसाय', 'ऋण', 'श्रमिक', 'कामगार', 'कारागीर', 'कर्ज'],
  documents: ['document', 'documents', 'paper', 'aadhaar', 'income certificate', 'required', 'दस्तावेज़', 'कागजात', 'आधार', 'प्रमाण पत्र', 'कागदपत्रे', 'दाखला'],
  apply: ['how to apply', 'apply', 'procedure', 'steps', 'portal', 'website', 'link', 'आवेदन', 'कैसे', 'प्रक्रिया', 'अर्ज', 'कसा'],
  income: ['income', 'eligible', 'eligibility', 'salary', 'criteria', 'qualify', 'आय', 'पात्र', 'पात्रता', 'उत्पन्न'],
};

function matchesAny(text, keywords) {
  return keywords.some((kw) => text.includes(kw));
}

function buildRuleBasedReply(message, schemes, profile, language = 'en') {
  const lang = ['en', 'hi', 'mr'].includes(language) ? language : 'en';
  const q = message.toLowerCase().trim();

  const evaluated = profile
    ? evaluateSchemesForProfile(schemes, profile)
    : schemes.map((s) => ({ scheme: s, status: 'additional_verification_required', checks: [], missingFields: [] }));

  const eligibleOnes = evaluated.filter((e) => e.status === 'likely_eligible');
  const needsVerify = evaluated.filter((e) => e.status === 'additional_verification_required');

  // Identify matched schemes by intent keywords
  const matchedCategories = [];
  if (matchesAny(q, KEYWORD_MAP.women)) matchedCategories.push('women_empowerment');
  if (matchesAny(q, KEYWORD_MAP.student)) matchedCategories.push('education');
  if (matchesAny(q, KEYWORD_MAP.farmer)) matchedCategories.push('agriculture');
  if (matchesAny(q, KEYWORD_MAP.senior)) matchedCategories.push('senior_welfare', 'financial_assistance');
  if (matchesAny(q, KEYWORD_MAP.disability)) matchedCategories.push('disability_support');
  if (matchesAny(q, KEYWORD_MAP.health)) matchedCategories.push('healthcare');
  if (matchesAny(q, KEYWORD_MAP.housing)) matchedCategories.push('housing');
  if (matchesAny(q, KEYWORD_MAP.employment)) matchedCategories.push('employment');

  const askingDocs = matchesAny(q, KEYWORD_MAP.documents);
  const askingApply = matchesAny(q, KEYWORD_MAP.apply);
  const askingEligibility = matchesAny(q, KEYWORD_MAP.income);

  // Direct scheme title/code match
  let relevantSchemes = schemes.filter((s) => {
    const haystack = `${s.code} ${s.slug} ${s.title.en} ${s.title.hi} ${s.title.mr} ${s.shortDescription.en}`.toLowerCase();
    const tokens = q.split(/\s+/).filter((t) => t.length >= 3);
    return tokens.some((t) => haystack.includes(t) && !['the', 'for', 'are', 'and', 'can', 'how', 'what', 'which', 'scheme', 'schemes', 'yojana', 'apply', 'there', 'any', 'with', 'based', 'from'].includes(t));
  });

  if (matchedCategories.length > 0) {
    const byCat = schemes.filter((s) => matchedCategories.includes(s.category));
    const seen = new Set(byCat.map((s) => s.id));
    relevantSchemes = [...byCat, ...relevantSchemes.filter((s) => !seen.has(s.id))];
  }

  // Fallback to personalized eligible schemes
  if (relevantSchemes.length === 0) {
    relevantSchemes = (eligibleOnes.length > 0 ? eligibleOnes : needsVerify)
      .slice(0, 4)
      .map((e) => e.scheme);
  } else {
    relevantSchemes = relevantSchemes.slice(0, 4);
  }

  const formatSchemeLine = (s) => {
    const title = s.title[lang] || s.title.en;
    const benefit = s.benefitSummary[lang] || s.benefitSummary.en;
    const tag = s.verificationStatus === 'verified_source'
      ? (lang === 'hi' ? 'सत्यापित' : lang === 'mr' ? 'पडताळणी केलेली' : 'Verified')
      : (lang === 'hi' ? 'नमूना' : lang === 'mr' ? 'नमुना' : 'Sample');
    return `• ${title} [${tag}]\n  ${benefit}`;
  };

  let reply = '';

  if (askingDocs && relevantSchemes.length > 0) {
    const top = relevantSchemes[0];
    const docs = (top.requiredDocuments || []).map((d) => `• ${d.name[lang] || d.name.en}${d.isMandatory ? '' : ' (optional)'}`).join('\n');
    if (lang === 'hi') {
      reply = `"${top.title.hi || top.title.en}" के लिए आवश्यक प्रमुख दस्तावेज़:\n${docs}\n\nआप दस्तावेज़ चेकलिस्ट पेज पर जाकर अपनी तैयारी की प्रगति सहेज सकते हैं।`;
    } else if (lang === 'mr') {
      reply = `"${top.title.mr || top.title.en}" साठी आवश्यक प्रमुख कागदपत्रे:\n${docs}\n\nतुम्ही कागदपत्र चेकलिस्ट पेजवर तुमची प्रगती जतन करू शकता.`;
    } else {
      reply = `Key documents required for "${top.title.en}":\n${docs}\n\nTip: Visit the Document Checklist page to mark documents as ready and track your progress.`;
    }
  } else if (askingApply && relevantSchemes.length > 0) {
    const top = relevantSchemes[0];
    const steps = (top.applicationProcedure?.[lang] || top.applicationProcedure?.en || [])
      .map((st, idx) => `${idx + 1}. ${st}`)
      .join('\n');
    if (lang === 'hi') {
      reply = `"${top.title.hi || top.title.en}" के लिए आवेदन प्रक्रिया:\n${steps}\n\nआधिकारिक पोर्टल: ${top.officialApplyUrl}`;
    } else if (lang === 'mr') {
      reply = `"${top.title.mr || top.title.en}" साठी अर्ज प्रक्रिया:\n${steps}\n\nअधिकृत पोर्टल: ${top.officialApplyUrl}`;
    } else {
      reply = `How to apply for "${top.title.en}":\n${steps}\n\nOfficial portal: ${top.officialApplyUrl}`;
    }
  } else if (askingEligibility) {
    const hasProfile = profile && (profile.age !== null || profile.annualIncome !== null || profile.occupation || profile.state);
    if (!hasProfile) {
      if (lang === 'hi') {
        reply = `सटीक पात्रता जांचने के लिए कृपया पहले अपना प्रोफ़ाइल (आयु, राज्य, व्यवसाय, वार्षिक पारिवारिक आय) भरें।\n\nहमारे डेटाबेस में प्रमुख योजनाएं:\n${relevantSchemes.map(formatSchemeLine).join('\n')}`;
      } else if (lang === 'mr') {
        reply = `अचूक पात्रता तपासण्यासाठी कृपया आधी तुमची प्रोफाइल (वय, राज्य, व्यवसाय, वार्षिक उत्पन्न) भरा.\n\nआमच्या डेटाबेसमधील प्रमुख योजना:\n${relevantSchemes.map(formatSchemeLine).join('\n')}`;
      } else {
        reply = `To check your exact eligibility against stored rules, please complete your profile (age, state, occupation, and annual family income).\n\nPopular schemes you can explore right now:\n${relevantSchemes.map(formatSchemeLine).join('\n')}`;
      }
    } else {
      const topMatches = (eligibleOnes.length > 0 ? eligibleOnes : needsVerify).slice(0, 4);
      const list = topMatches.map((e) => formatSchemeLine(e.scheme)).join('\n');
      if (lang === 'hi') {
        reply = `आपकी प्रोफ़ाइल के आधार पर ${eligibleOnes.length} योजनाएं "संभावित रूप से पात्र" और ${needsVerify.length} योजनाएं "अतिरिक्त सत्यापन आवश्यक" श्रेणी में हैं:\n\n${list}\n\nअंतिम पात्रता का निर्णय संबंधित सरकारी विभाग द्वारा किया जाता है।`;
      } else if (lang === 'mr') {
        reply = `तुमच्या प्रोफाइलनुसार ${eligibleOnes.length} योजना "संभाव्य पात्र" आणि ${needsVerify.length} योजना "अतिरिक्त पडताळणी आवश्यक" आहेत:\n\n${list}\n\nअंतिम पात्रता संबंधित शासकीय विभाग ठरवतो.`;
      } else {
        reply = `Based on your saved profile, ${eligibleOnes.length} scheme(s) appear "Likely eligible" and ${needsVerify.length} require "Additional verification":\n\n${list}\n\nNote: Final eligibility is always determined by the relevant government authority.`;
      }
    }
  } else {
    const list = relevantSchemes.map(formatSchemeLine).join('\n');
    if (lang === 'hi') {
      reply = `आपके प्रश्न के आधार पर ये सरकारी योजनाएं सबसे प्रासंगिक हैं:\n\n${list}\n\nकिसी भी योजना के दस्तावेज़, आवेदन चरण या पात्रता जानने के लिए उसका नाम पूछें।`;
    } else if (lang === 'mr') {
      reply = `तुमच्या प्रश्नानुसार खालील सरकारी योजना सर्वाधिक उपयुक्त आहेत:\n\n${list}\n\nकोणत्याही योजनेची कागदपत्रे किंवा अर्ज प्रक्रिया जाणून घेण्यासाठी तिचे नाव विचारा.`;
    } else {
      reply = `Here are the most relevant government schemes from our database for your query:\n\n${list}\n\nYou can ask about required documents, how to apply, or open any scheme card below for full details.`;
    }
  }

  return {
    text: reply,
    providerMode: 'rule_based',
    suggestedSchemes: relevantSchemes.map((s) => ({
      id: s.id,
      slug: s.slug,
      code: s.code,
      title: s.title,
      verificationStatus: s.verificationStatus,
      officialApplyUrl: s.officialApplyUrl,
    })),
  };
}

async function callOpenAI(message, schemes, profile, language) {
  const catalogContext = schemes
    .slice(0, 12)
    .map(
      (s) =>
        `- ${s.title.en} (${s.code}, ${s.verificationStatus}): ${s.shortDescription.en} | Rule: ${s.ruleSummary.en} | URL: ${s.officialApplyUrl}`
    )
    .join('\n');
  const langLabel = language === 'hi' ? 'Hindi' : language === 'mr' ? 'Marathi' : 'English';

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.openaiApiKey}`,
    },
    body: JSON.stringify({
      model: env.openaiModel,
      temperature: 0.3,
      messages: [
        {
          role: 'system',
          content:
            `You are SchemeSathi AI, an accessible Indian government scheme assistant. Respond ONLY in ${langLabel}. Never invent official links, amounts, or guarantee government approval. Use only the scheme database context below:\n${catalogContext}\n\nCitizen profile: ${JSON.stringify(profile || {})}`,
        },
        { role: 'user', content: message },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`OpenAI API returned ${res.status}`);
  }
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error('Empty response from OpenAI');
  return text;
}

async function callGemini(message, schemes, profile, language) {
  const catalogContext = schemes
    .slice(0, 12)
    .map(
      (s) =>
        `- ${s.title.en} (${s.code}, ${s.verificationStatus}): ${s.shortDescription.en} | Rule: ${s.ruleSummary.en} | URL: ${s.officialApplyUrl}`
    )
    .join('\n');
  const langLabel = language === 'hi' ? 'Hindi' : language === 'mr' ? 'Marathi' : 'English';

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    env.geminiModel
  )}:generateContent?key=${encodeURIComponent(env.geminiApiKey)}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: `You are SchemeSathi AI, an accessible Indian government scheme assistant. Respond ONLY in ${langLabel}. Never invent official links or guarantee approval. Use only this database context:\n${catalogContext}\n\nCitizen profile: ${JSON.stringify(
                profile || {}
              )}\n\nUser question: ${message}`,
            },
          ],
        },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`Gemini API returned ${res.status}`);
  }
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!text) throw new Error('Empty response from Gemini');
  return text;
}

export async function generateAssistantResponse({ message, schemes, profile, language = 'en' }) {
  const mode = getActiveProviderMode();
  const fallback = buildRuleBasedReply(message, schemes, profile, language);

  if (mode === 'openai') {
    try {
      const text = await callOpenAI(message, schemes, profile, language);
      return {
        text,
        providerMode: 'openai',
        suggestedSchemes: fallback.suggestedSchemes,
      };
    } catch (err) {
      console.warn('[aiAssistant] OpenAI call failed, falling back to rule-based:', err.message);
      return fallback;
    }
  }

  if (mode === 'gemini') {
    try {
      const text = await callGemini(message, schemes, profile, language);
      return {
        text,
        providerMode: 'gemini',
        suggestedSchemes: fallback.suggestedSchemes,
      };
    } catch (err) {
      console.warn('[aiAssistant] Gemini call failed, falling back to rule-based:', err.message);
      return fallback;
    }
  }

  return fallback;
}
