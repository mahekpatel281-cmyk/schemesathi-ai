import type {
  CitizenProfile,
  EligibilityMatchStatus,
  EvaluatedScheme,
  RuleCheckDetail,
  Scheme,
} from '../../types';

/**
 * Deterministic, transparent rule-based eligibility engine.
 * Evaluates a CitizenProfile against Scheme eligibility criteria.
 * Does NOT fabricate AI confidence percentages or guarantee official approval.
 */
export function evaluateSchemesForProfile(
  schemes: Scheme[],
  profile: CitizenProfile
): EvaluatedScheme[] {
  const statusRank: Record<EligibilityMatchStatus, number> = {
    potentially_eligible: 3,
    possibly_eligible: 2,
    not_eligible: 1,
  };

  return schemes
    .map((scheme) => evaluateSingleScheme(scheme, profile))
    .sort((a, b) => {
      const tierDiff = statusRank[b.status] - statusRank[a.status];
      if (tierDiff !== 0) return tierDiff;
      return b.satisfiedCount - a.satisfiedCount;
    });
}

export function evaluateSingleScheme(
  scheme: Scheme,
  profile: CitizenProfile
): EvaluatedScheme {
  const checks: RuleCheckDetail[] = [];
  const missingFields: string[] = [];
  const { rules } = scheme;

  // 1. Age criterion
  if (rules.minAge !== undefined || rules.maxAge !== undefined) {
    if (profile.age === null || Number.isNaN(profile.age)) {
      missingFields.push('age');
      checks.push({
        key: 'age',
        criterion: { en: 'Age Requirement', hi: 'आयु मानदंड', mr: 'वय निकष' },
        outcome: 'unknown',
        reason: {
          en: `Provide your age to verify the requirement (${rules.minAge ?? 0}–${rules.maxAge ?? '100+'} yrs).`,
          hi: `आयु मानदंड (${rules.minAge ?? 0}–${rules.maxAge ?? '100+'} वर्ष) जांचने के लिए अपनी आयु दर्ज करें।`,
          mr: `वय निकष (${rules.minAge ?? 0}–${rules.maxAge ?? '100+'} वर्षे) तपासण्यासाठी तुमचे वय नोंदवा.`,
        },
      });
    } else {
      const minOk = rules.minAge === undefined || profile.age >= rules.minAge;
      const maxOk = rules.maxAge === undefined || profile.age <= rules.maxAge;
      const passed = minOk && maxOk;
      checks.push({
        key: 'age',
        criterion: { en: 'Age Requirement', hi: 'आयु मानदंड', mr: 'वय निकष' },
        outcome: passed ? 'pass' : 'fail',
        reason: passed
          ? {
              en: `Age ${profile.age} meets the ${rules.minAge ?? 0}–${rules.maxAge ?? '100+'} yrs criterion.`,
              hi: `आयु ${profile.age} वर्ष (${rules.minAge ?? 0}–${rules.maxAge ?? '100+'}) मानदंड के अनुरूप है।`,
              mr: `वय ${profile.age} वर्षे (${rules.minAge ?? 0}–${rules.maxAge ?? '100+'}) निकषात बसते.`,
            }
          : {
              en: `Age ${profile.age} does not fall within ${rules.minAge ?? 0}–${rules.maxAge ?? '100+'} yrs.`,
              hi: `आयु ${profile.age} वर्ष (${rules.minAge ?? 0}–${rules.maxAge ?? '100+'}) सीमा में नहीं आती।`,
              mr: `वय ${profile.age} वर्षे (${rules.minAge ?? 0}–${rules.maxAge ?? '100+'}) मर्यादेत येत नाही.`,
            },
      });
    }
  } else {
    checks.push({
      key: 'age',
      criterion: { en: 'Age Requirement', hi: 'आयु मानदंड', mr: 'वय निकष' },
      outcome: 'pass',
      reason: {
        en: 'No strict upper/lower age limit specified for this scheme.',
        hi: 'इस योजना के लिए कोई सख्त आयु सीमा निर्धारित नहीं है।',
        mr: 'या योजनेसाठी कठोर वय मर्यादा नाही.',
      },
    });
  }

  // 2. Annual Income criterion
  if (rules.maxAnnualIncome !== undefined) {
    if (profile.annualIncome === null || Number.isNaN(profile.annualIncome)) {
      missingFields.push('annualIncome');
      checks.push({
        key: 'income',
        criterion: { en: 'Annual Family Income', hi: 'वार्षिक पारिवारिक आय', mr: 'वार्षिक कौटुंबिक उत्पन्न' },
        outcome: 'unknown',
        reason: {
          en: `Provide annual family income to check against ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}.`,
          hi: `₹${rules.maxAnnualIncome.toLocaleString('en-IN')} सीमा जांचने के लिए वार्षिक आय दर्ज करें।`,
          mr: `₹${rules.maxAnnualIncome.toLocaleString('en-IN')} मर्यादा तपासण्यासाठी वार्षिक उत्पन्न नोंदवा.`,
        },
      });
    } else {
      const passed = profile.annualIncome <= rules.maxAnnualIncome;
      checks.push({
        key: 'income',
        criterion: { en: 'Annual Family Income', hi: 'वार्षिक पारिवारिक आय', mr: 'वार्षिक कौटुंबिक उत्पन्न' },
        outcome: passed ? 'pass' : 'fail',
        reason: passed
          ? {
              en: `Reported income ₹${profile.annualIncome.toLocaleString('en-IN')} is within ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}.`,
              hi: `दर्ज आय ₹${profile.annualIncome.toLocaleString('en-IN')} निर्धारित सीमा ₹${rules.maxAnnualIncome.toLocaleString('en-IN')} के भीतर है।`,
              mr: `नोंदवलेले उत्पन्न ₹${profile.annualIncome.toLocaleString('en-IN')} मर्यादेत (₹${rules.maxAnnualIncome.toLocaleString('en-IN')}) आहे.`,
            }
          : {
              en: `Reported income ₹${profile.annualIncome.toLocaleString('en-IN')} exceeds ceiling ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}.`,
              hi: `दर्ज आय ₹${profile.annualIncome.toLocaleString('en-IN')} निर्धारित सीमा ₹${rules.maxAnnualIncome.toLocaleString('en-IN')} से अधिक है।`,
              mr: `नोंदवलेले उत्पन्न ₹${profile.annualIncome.toLocaleString('en-IN')} मर्यादेपेक्षा (₹${rules.maxAnnualIncome.toLocaleString('en-IN')}) जास्त आहे.`,
            },
      });
    }
  }

  // 3. Occupation criterion
  if (rules.allowedOccupations && rules.allowedOccupations.length > 0) {
    if (!profile.occupation) {
      missingFields.push('occupation');
      checks.push({
        key: 'occupation',
        criterion: { en: 'Occupation Focus', hi: 'व्यवसाय श्रेणी', mr: 'व्यवसाय गट' },
        outcome: 'unknown',
        reason: {
          en: 'Select your primary occupation to verify occupation eligibility.',
          hi: 'व्यवसाय पात्रता जांचने के लिए अपना मुख्य व्यवसाय चुनें।',
          mr: 'व्यवसाय पात्रता तपासण्यासाठी तुमचा मुख्य व्यवसाय निवडा.',
        },
      });
    } else {
      const passed = rules.allowedOccupations.includes(profile.occupation);
      checks.push({
        key: 'occupation',
        criterion: { en: 'Occupation Focus', hi: 'व्यवसाय श्रेणी', mr: 'व्यवसाय गट' },
        outcome: passed ? 'pass' : 'fail',
        reason: passed
          ? {
              en: 'Your selected occupation aligns with this scheme’s target group.',
              hi: 'आपका चयनित व्यवसाय इस योजना के लक्षित वर्ग के अनुरूप है।',
              mr: 'तुमचा निवडलेला व्यवसाय या योजनेच्या लक्ष्य गटाशी सुसंगत आहे.',
            }
          : {
              en: 'This scheme targets a specific occupation category different from your current selection.',
              hi: 'यह योजना आपके चयनित व्यवसाय से भिन्न श्रेणी के लिए है।',
              mr: 'ही योजना तुमच्या निवडलेल्या व्यवसायापेक्षा वेगळ्या गटासाठी आहे.',
            },
      });
    }
  }

  // 4. Gender criterion (where applicable)
  if (rules.preferredGender && rules.preferredGender.length > 0) {
    if (!profile.gender || profile.gender === 'prefer_not_to_say') {
      missingFields.push('gender');
      checks.push({
        key: 'gender',
        criterion: { en: 'Gender Criterion', hi: 'लिंग मानदंड', mr: 'लिंग निकष' },
        outcome: 'unknown',
        reason: {
          en: 'This scheme is targeted at a specific gender group; select gender in profile to confirm.',
          hi: 'यह योजना विशिष्ट लिंग वर्ग के लिए है; पुष्टि हेतु प्रोफ़ाइल में लिंग चुनें।',
          mr: 'ही योजना विशिष्ट गटासाठी आहे; खात्री करण्यासाठी प्रोफाइलमध्ये लिंग निवडा.',
        },
      });
    } else {
      const passed = rules.preferredGender.includes(profile.gender);
      checks.push({
        key: 'gender',
        criterion: { en: 'Gender Criterion', hi: 'लिंग मानदंड', mr: 'लिंग निकष' },
        outcome: passed ? 'pass' : 'fail',
        reason: passed
          ? {
              en: 'Matches the scheme demographic eligibility.',
              hi: 'योजना के लक्षित जनसांख्यिकीय मानदंड के अनुरूप है।',
              mr: 'योजनेच्या लक्ष्य निकषाशी जुळते.',
            }
          : {
              en: 'Does not match the target demographic specified for this scheme.',
              hi: 'इस योजना के लक्षित वर्ग से मेल नहीं खाता।',
              mr: 'या योजनेच्या लक्ष्य गटाशी जुळत नाही.',
            },
      });
    }
  }

  // 5. State / Geography criterion
  if (rules.eligibleStates && rules.eligibleStates.length > 0) {
    const isPanIndia = rules.eligibleStates.includes('ALL');
    if (!profile.state) {
      missingFields.push('state');
      checks.push({
        key: 'state',
        criterion: { en: 'State / Residency', hi: 'राज्य / निवास', mr: 'राज्य / वास्तव्य' },
        outcome: isPanIndia ? 'pass' : 'unknown',
        reason: isPanIndia
          ? {
              en: 'Central scheme applicable across all Indian States & Union Territories.',
              hi: 'केंद्रीय योजना भारत के सभी राज्यों और केंद्र शासित प्रदेशों में लागू है।',
              mr: 'केंद्रीय योजना भारतातील सर्व राज्ये व केंद्रशासित प्रदेशांमध्ये लागू आहे.',
            }
          : {
              en: 'Select your State/UT to confirm regional eligibility.',
              hi: 'क्षेत्रीय पात्रता जांचने के लिए अपना राज्य चुनें।',
              mr: 'प्रादेशिक पात्रता तपासण्यासाठी तुमचे राज्य निवडा.',
            },
      });
    } else {
      const passed = isPanIndia || rules.eligibleStates.includes(profile.state);
      checks.push({
        key: 'state',
        criterion: { en: 'State / Residency', hi: 'राज्य / निवास', mr: 'राज्य / वास्तव्य' },
        outcome: passed ? 'pass' : 'fail',
        reason: passed
          ? {
              en: isPanIndia
                ? `Applicable in ${profile.state} (Pan-India Central Scheme).`
                : `Applicable in ${profile.state}.`,
              hi: isPanIndia
                ? `${profile.state} में लागू (अखिल भारतीय केंद्रीय योजना)।`
                : `${profile.state} में लागू।`,
              mr: isPanIndia
                ? `${profile.state} मध्ये लागू (अखिल भारतीय केंद्रीय योजना).`
                : `${profile.state} मध्ये लागू.`,
            }
          : {
              en: `Restricted to ${rules.eligibleStates.join(', ')} (profile shows ${profile.state}).`,
              hi: `केवल ${rules.eligibleStates.join(', ')} के लिए लागू।`,
              mr: `केवळ ${rules.eligibleStates.join(', ')} साठी मर्यादित.`,
            },
      });
    }
  }

  // 6. Disability criterion
  if (rules.requiresDisability) {
    if (profile.disabilityStatus === 'none') {
      checks.push({
        key: 'disability',
        criterion: { en: 'Disability Status', hi: 'दिव्यांगता स्थिति', mr: 'दिव्यांग स्थिती' },
        outcome: 'fail',
        reason: {
          en: 'Requires certified disability status (none currently selected in profile).',
          hi: 'प्रमाणित दिव्यांगता स्थिति आवश्यक है (प्रोफ़ाइल में "कोई नहीं" चयनित)।',
          mr: 'प्रमाणित दिव्यांग स्थिती आवश्यक आहे (सध्या "नाही" निवडलेले आहे).',
        },
      });
    } else if (rules.minDisabilityPercentage !== undefined) {
      if (
        profile.disabilityPercentage === null ||
        profile.disabilityPercentage === undefined ||
        Number.isNaN(profile.disabilityPercentage)
      ) {
        missingFields.push('disabilityPercentage');
        checks.push({
          key: 'disability',
          criterion: { en: 'Disability Benchmark (%)', hi: 'दिव्यांगता प्रतिशत (%)', mr: 'दिव्यांगत्व टक्केवारी (%)' },
          outcome: 'unknown',
          reason: {
            en: `Disability noted, but please enter your certified percentage (requires ≥ ${rules.minDisabilityPercentage}%).`,
            hi: `दिव्यांगता दर्ज है, कृपया प्रमाणित प्रतिशत भरें (न्यूनतम ${rules.minDisabilityPercentage}% आवश्यक)।`,
            mr: `दिव्यांगत्व नोंदवले आहे, कृपया प्रमाणित टक्केवारी भरा (किमान ${rules.minDisabilityPercentage}% आवश्यक).`,
          },
        });
      } else {
        const passed = profile.disabilityPercentage >= rules.minDisabilityPercentage;
        checks.push({
          key: 'disability',
          criterion: { en: 'Disability Benchmark (%)', hi: 'दिव्यांगता प्रतिशत (%)', mr: 'दिव्यांगत्व टक्केवारी (%)' },
          outcome: passed ? 'pass' : 'fail',
          reason: passed
            ? {
                en: `Certified disability ${profile.disabilityPercentage}% meets the ≥ ${rules.minDisabilityPercentage}% benchmark.`,
                hi: `प्रमाणित दिव्यांगता ${profile.disabilityPercentage}% (≥ ${rules.minDisabilityPercentage}%) मानदंड के अनुरूप है।`,
                mr: `प्रमाणित दिव्यांगत्व ${profile.disabilityPercentage}% (≥ ${rules.minDisabilityPercentage}%) निकषात बसते.`,
              }
            : {
                en: `Reported ${profile.disabilityPercentage}% is below the ${rules.minDisabilityPercentage}% benchmark.`,
                hi: `दर्ज ${profile.disabilityPercentage}% न्यूनतम ${rules.minDisabilityPercentage}% मानदंड से कम है।`,
                mr: `नोंदवलेली ${profile.disabilityPercentage}% टक्केवारी किमान ${rules.minDisabilityPercentage}% पेक्षा कमी आहे.`,
              },
        });
      }
    } else {
      checks.push({
        key: 'disability',
        criterion: { en: 'Disability Status', hi: 'दिव्यांगता स्थिति', mr: 'दिव्यांग स्थिती' },
        outcome: 'pass',
        reason: {
          en: 'Disability status recorded in citizen profile.',
          hi: 'नागरिक प्रोफ़ाइल में दिव्यांगता स्थिति दर्ज है।',
          mr: 'नागरिक प्रोफाइलमध्ये दिव्यांग स्थिती नोंदवलेली आहे.',
        },
      });
    }
  }

  // 7. Scheme-specific additional conditions (always requires document / external verification)
  if (rules.additionalConditions && rules.additionalConditions.en.length > 0) {
    checks.push({
      key: 'conditions',
      criterion: { en: 'Scheme-Specific Conditions', hi: 'योजना-विशिष्ट शर्तें', mr: 'योजना-विशिष्ट अटी' },
      outcome: 'info',
      reason: {
        en: rules.additionalConditions.en[0],
        hi: rules.additionalConditions.hi[0],
        mr: rules.additionalConditions.mr[0],
      },
    });
  }

  const hardChecks = checks.filter((c) => c.outcome !== 'info');
  const failedCount = hardChecks.filter((c) => c.outcome === 'fail').length;
  const unknownCount = hardChecks.filter((c) => c.outcome === 'unknown').length;
  const satisfiedCount = hardChecks.filter((c) => c.outcome === 'pass').length;

  let status: EligibilityMatchStatus;
  if (failedCount > 0) {
    status = 'not_eligible';
  } else if (unknownCount > 0) {
    status = 'possibly_eligible';
  } else {
    status = 'potentially_eligible';
  }

  return {
    scheme,
    status,
    satisfiedCount,
    totalEvaluatedCount: hardChecks.length,
    checks,
    missingFields,
  };
}
