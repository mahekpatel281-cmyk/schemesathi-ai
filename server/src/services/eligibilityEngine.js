/**
 * Deterministic, transparent rule-based eligibility engine.
 * Evaluates a user profile against stored scheme EligibilityCriteria.
 * Never guarantees official government approval.
 */

export function evaluateSingleScheme(scheme, profile = {}, selectedBeneficiaries = []) {
  const checks = [];
  const missingFields = [];
  const rules = scheme.rules || {};

  const age =
    profile.age !== null && profile.age !== undefined && profile.age !== ''
      ? Number(profile.age)
      : null;
  const annualIncome =
    profile.annualIncome !== null && profile.annualIncome !== undefined && profile.annualIncome !== ''
      ? Number(profile.annualIncome)
      : null;
  const occupation = profile.occupation || '';
  const gender = profile.gender || '';
  const state = profile.state || '';
  const disabilityStatus = profile.disabilityStatus || 'none';
  const disabilityPercentage =
    profile.disabilityPercentage !== null &&
    profile.disabilityPercentage !== undefined &&
    profile.disabilityPercentage !== ''
      ? Number(profile.disabilityPercentage)
      : null;
  const socialCategory = profile.socialCategory || '';
  const maritalStatus = profile.maritalStatus || '';

  // 1. Age
  if (rules.minAge !== undefined || rules.maxAge !== undefined) {
    if (age === null || Number.isNaN(age)) {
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
      const minOk = rules.minAge === undefined || age >= rules.minAge;
      const maxOk = rules.maxAge === undefined || age <= rules.maxAge;
      const passed = minOk && maxOk;
      checks.push({
        key: 'age',
        criterion: { en: 'Age Requirement', hi: 'आयु मानदंड', mr: 'वय निकष' },
        outcome: passed ? 'pass' : 'fail',
        reason: passed
          ? {
              en: `Age ${age} meets the ${rules.minAge ?? 0}–${rules.maxAge ?? '100+'} yrs range.`,
              hi: `आयु ${age} वर्ष (${rules.minAge ?? 0}–${rules.maxAge ?? '100+'}) सीमा के अनुरूप है।`,
              mr: `वय ${age} वर्षे (${rules.minAge ?? 0}–${rules.maxAge ?? '100+'}) मर्यादेत बसते.`,
            }
          : {
              en: `Age ${age} is outside the required ${rules.minAge ?? 0}–${rules.maxAge ?? '100+'} yrs range.`,
              hi: `आयु ${age} वर्ष आवश्यक सीमा (${rules.minAge ?? 0}–${rules.maxAge ?? '100+'}) से बाहर है।`,
              mr: `वय ${age} वर्षे आवश्यक मर्यादेबाहेर (${rules.minAge ?? 0}–${rules.maxAge ?? '100+'}) आहे.`,
            },
      });
    }
  } else {
    checks.push({
      key: 'age',
      criterion: { en: 'Age Requirement', hi: 'आयु मानदंड', mr: 'वय निकष' },
      outcome: 'pass',
      reason: {
        en: 'No strict age restriction specified for this scheme.',
        hi: 'इस योजना के लिए कोई सख्त आयु सीमा नहीं है।',
        mr: 'या योजनेसाठी कठोर वय मर्यादा नाही.',
      },
    });
  }

  // 2. Annual Family Income
  if (rules.maxAnnualIncome !== undefined && rules.maxAnnualIncome !== null) {
    if (annualIncome === null || Number.isNaN(annualIncome)) {
      missingFields.push('annualIncome');
      checks.push({
        key: 'income',
        criterion: { en: 'Annual Family Income', hi: 'वार्षिक पारिवारिक आय', mr: 'वार्षिक कौटुंबिक उत्पन्न' },
        outcome: 'unknown',
        reason: {
          en: `Enter your annual family income to verify the ₹${rules.maxAnnualIncome.toLocaleString('en-IN')} ceiling.`,
          hi: `₹${rules.maxAnnualIncome.toLocaleString('en-IN')} आय सीमा जांचने के लिए वार्षिक पारिवारिक आय दर्ज करें।`,
          mr: `₹${rules.maxAnnualIncome.toLocaleString('en-IN')} मर्यादा तपासण्यासाठी वार्षिक कौटुंबिक उत्पन्न नोंदवा.`,
        },
      });
    } else {
      const passed = annualIncome <= rules.maxAnnualIncome;
      checks.push({
        key: 'income',
        criterion: { en: 'Annual Family Income', hi: 'वार्षिक पारिवारिक आय', mr: 'वार्षिक कौटुंबिक उत्पन्न' },
        outcome: passed ? 'pass' : 'fail',
        reason: passed
          ? {
              en: `Income ₹${annualIncome.toLocaleString('en-IN')} is within the ₹${rules.maxAnnualIncome.toLocaleString('en-IN')} limit.`,
              hi: `आय ₹${annualIncome.toLocaleString('en-IN')} निर्धारित सीमा ₹${rules.maxAnnualIncome.toLocaleString('en-IN')} के भीतर है।`,
              mr: `उत्पन्न ₹${annualIncome.toLocaleString('en-IN')} मर्यादेत (₹${rules.maxAnnualIncome.toLocaleString('en-IN')}) आहे.`,
            }
          : {
              en: `Income ₹${annualIncome.toLocaleString('en-IN')} exceeds the ₹${rules.maxAnnualIncome.toLocaleString('en-IN')} ceiling.`,
              hi: `आय ₹${annualIncome.toLocaleString('en-IN')} निर्धारित सीमा ₹${rules.maxAnnualIncome.toLocaleString('en-IN')} से अधिक है।`,
              mr: `उत्पन्न ₹${annualIncome.toLocaleString('en-IN')} मर्यादेपेक्षा (₹${rules.maxAnnualIncome.toLocaleString('en-IN')}) जास्त आहे.`,
            },
      });
    }
  }

  // 3. Occupation
  if (Array.isArray(rules.allowedOccupations) && rules.allowedOccupations.length > 0) {
    if (!occupation) {
      missingFields.push('occupation');
      checks.push({
        key: 'occupation',
        criterion: { en: 'Occupation Category', hi: 'व्यवसाय श्रेणी', mr: 'व्यवसाय गट' },
        outcome: 'unknown',
        reason: {
          en: `Select your occupation (eligible: ${rules.allowedOccupations.join(', ').replace(/_/g, ' ')}).`,
          hi: 'व्यवसाय पात्रता जांचने के लिए अपना मुख्य व्यवसाय चुनें।',
          mr: 'व्यवसाय पात्रता तपासण्यासाठी तुमचा मुख्य व्यवसाय निवडा.',
        },
      });
    } else {
      const normalizedAllowed = rules.allowedOccupations.map((o) => o.toLowerCase());
      const passed =
        normalizedAllowed.includes(occupation.toLowerCase()) ||
        (occupation === 'small_business' && normalizedAllowed.includes('self_employed'));
      checks.push({
        key: 'occupation',
        criterion: { en: 'Occupation Category', hi: 'व्यवसाय श्रेणी', mr: 'व्यवसाय गट' },
        outcome: passed ? 'pass' : 'fail',
        reason: passed
          ? {
              en: `Your occupation (${occupation.replace(/_/g, ' ')}) matches this scheme's target group.`,
              hi: 'आपका चयनित व्यवसाय इस योजना के लक्षित वर्ग के अनुरूप है।',
              mr: 'तुमचा निवडलेला व्यवसाय या योजनेच्या लक्ष्य गटाशी सुसंगत आहे.',
            }
          : {
              en: `This scheme targets ${rules.allowedOccupations.join(', ').replace(/_/g, ' ')}.`,
              hi: 'यह योजना आपके चयनित व्यवसाय से भिन्न श्रेणी के लिए है।',
              mr: 'ही योजना तुमच्या निवडलेल्या व्यवसायापेक्षा वेगळ्या गटासाठी आहे.',
            },
      });
    }
  }

  // 4. Gender
  if (Array.isArray(rules.preferredGender) && rules.preferredGender.length > 0) {
    if (!gender || gender === 'prefer_not_to_say') {
      missingFields.push('gender');
      checks.push({
        key: 'gender',
        criterion: { en: 'Gender Criterion', hi: 'लिंग मानदंड', mr: 'लिंग निकष' },
        outcome: 'unknown',
        reason: {
          en: 'This scheme targets a specific gender group. Confirm your selection to verify.',
          hi: 'यह योजना विशिष्ट लिंग वर्ग के लिए है; पुष्टि हेतु प्रोफ़ाइल में लिंग चुनें।',
          mr: 'ही योजना विशिष्ट गटासाठी आहे; खात्री करण्यासाठी लिंग निवडा.',
        },
      });
    } else {
      const passed = rules.preferredGender.includes(gender);
      checks.push({
        key: 'gender',
        criterion: { en: 'Gender Criterion', hi: 'लिंग मानदंड', mr: 'लिंग निकष' },
        outcome: passed ? 'pass' : 'fail',
        reason: passed
          ? {
              en: 'Matches the target demographic criterion for this scheme.',
              hi: 'योजना के लक्षित जनसांख्यिकीय मानदंड के अनुरूप है।',
              mr: 'योजनेच्या लक्ष्य निकषाशी जुळते.',
            }
          : {
              en: 'Does not match the target demographic group for this scheme.',
              hi: 'इस योजना के लक्षित वर्ग से मेल नहीं खाता।',
              mr: 'या योजनेच्या लक्ष्य गटाशी जुळत नाही.',
            },
      });
    }
  }

  // 5. State / Geography
  if (Array.isArray(rules.eligibleStates) && rules.eligibleStates.length > 0) {
    const isPanIndia = rules.eligibleStates.includes('ALL');
    if (!state) {
      if (!isPanIndia) missingFields.push('state');
      checks.push({
        key: 'state',
        criterion: { en: 'State / Residency', hi: 'राज्य / निवास', mr: 'राज्य / वास्तव्य' },
        outcome: isPanIndia ? 'pass' : 'unknown',
        reason: isPanIndia
          ? {
              en: 'Central scheme applicable across all Indian States & Union Territories.',
              hi: 'केंद्रीय योजना भारत के सभी राज्यों व केंद्र शासित प्रदेशों में लागू है।',
              mr: 'केंद्रीय योजना भारतातील सर्व राज्ये व केंद्रशासित प्रदेशांमध्ये लागू आहे.',
            }
          : {
              en: `State-specific scheme (${rules.eligibleStates.join(', ')}). Select your state to verify.`,
              hi: `राज्य-विशिष्ट योजना (${rules.eligibleStates.join(', ')})। सत्यापन हेतु अपना राज्य चुनें।`,
              mr: `राज्य-विशिष्ट योजना (${rules.eligibleStates.join(', ')}). पडताळणीसाठी राज्य निवडा.`,
            },
      });
    } else {
      const passed = isPanIndia || rules.eligibleStates.includes(state);
      checks.push({
        key: 'state',
        criterion: { en: 'State / Residency', hi: 'राज्य / निवास', mr: 'राज्य / वास्तव्य' },
        outcome: passed ? 'pass' : 'fail',
        reason: passed
          ? {
              en: isPanIndia
                ? `Applicable in ${state} (Pan-India Central Scheme).`
                : `Applicable in ${state}.`,
              hi: isPanIndia
                ? `${state} में लागू (अखिल भारतीय केंद्रीय योजना)।`
                : `${state} में लागू।`,
              mr: isPanIndia
                ? `${state} मध्ये लागू (अखिल भारतीय केंद्रीय योजना).`
                : `${state} मध्ये लागू.`,
            }
          : {
              en: `Restricted to ${rules.eligibleStates.join(', ')} (your profile shows ${state}).`,
              hi: `केवल ${rules.eligibleStates.join(', ')} के लिए लागू।`,
              mr: `केवळ ${rules.eligibleStates.join(', ')} साठी मर्यादित.`,
            },
      });
    }
  }

  // 6. Disability
  if (rules.requiresDisability) {
    if (!disabilityStatus || disabilityStatus === 'none') {
      checks.push({
        key: 'disability',
        criterion: { en: 'Disability Status', hi: 'दिव्यांगता स्थिति', mr: 'दिव्यांग स्थिती' },
        outcome: 'fail',
        reason: {
          en: 'Requires certified disability status (currently set to none).',
          hi: 'प्रमाणित दिव्यांगता स्थिति आवश्यक है।',
          mr: 'प्रमाणित दिव्यांग स्थिती आवश्यक आहे.',
        },
      });
    } else if (rules.minDisabilityPercentage !== undefined && rules.minDisabilityPercentage !== null) {
      if (disabilityPercentage === null || Number.isNaN(disabilityPercentage)) {
        missingFields.push('disabilityPercentage');
        checks.push({
          key: 'disability',
          criterion: { en: 'Disability Benchmark (%)', hi: 'दिव्यांगता प्रतिशत (%)', mr: 'दिव्यांगत्व टक्केवारी (%)' },
          outcome: 'unknown',
          reason: {
            en: `Enter your certified disability percentage (requires ≥ ${rules.minDisabilityPercentage}%).`,
            hi: `कृपया प्रमाणित दिव्यांगता प्रतिशत भरें (न्यूनतम ${rules.minDisabilityPercentage}% आवश्यक)।`,
            mr: `कृपया प्रमाणित दिव्यांगत्व टक्केवारी भरा (किमान ${rules.minDisabilityPercentage}% आवश्यक).`,
          },
        });
      } else {
        const passed = disabilityPercentage >= rules.minDisabilityPercentage;
        checks.push({
          key: 'disability',
          criterion: { en: 'Disability Benchmark (%)', hi: 'दिव्यांगता प्रतिशत (%)', mr: 'दिव्यांगत्व टक्केवारी (%)' },
          outcome: passed ? 'pass' : 'fail',
          reason: passed
            ? {
                en: `Certified disability ${disabilityPercentage}% meets the ≥ ${rules.minDisabilityPercentage}% benchmark.`,
                hi: `प्रमाणित दिव्यांगता ${disabilityPercentage}% (≥ ${rules.minDisabilityPercentage}%) मानदंड के अनुरूप है।`,
                mr: `प्रमाणित दिव्यांगत्व ${disabilityPercentage}% (≥ ${rules.minDisabilityPercentage}%) निकषात बसते.`,
              }
            : {
                en: `Reported ${disabilityPercentage}% is below the ${rules.minDisabilityPercentage}% benchmark.`,
                hi: `दर्ज ${disabilityPercentage}% न्यूनतम ${rules.minDisabilityPercentage}% से कम है।`,
                mr: `नोंदवलेली टक्केवारी ${disabilityPercentage}% किमान ${rules.minDisabilityPercentage}% पेक्षा कमी आहे.`,
              },
        });
      }
    } else {
      checks.push({
        key: 'disability',
        criterion: { en: 'Disability Status', hi: 'दिव्यांगता स्थिति', mr: 'दिव्यांग स्थिती' },
        outcome: 'pass',
        reason: {
          en: 'Disability status recorded in profile.',
          hi: 'प्रोफ़ाइल में दिव्यांगता स्थिति दर्ज है।',
          mr: 'प्रोफाइलमध्ये दिव्यांग स्थिती नोंदवली आहे.',
        },
      });
    }
  }

  // 7. Social category (optional check if scheme restricts it)
  if (Array.isArray(rules.requiredSocialCategories) && rules.requiredSocialCategories.length > 0) {
    if (!socialCategory || socialCategory === 'prefer_not_to_say') {
      missingFields.push('socialCategory');
      checks.push({
        key: 'socialCategory',
        criterion: { en: 'Social Category', hi: 'सामाजिक श्रेणी', mr: 'सामाजिक प्रवर्ग' },
        outcome: 'unknown',
        reason: {
          en: 'Optional field: specify category to verify priority/reservation criteria.',
          hi: 'वैकल्पिक क्षेत्र: प्राथमिकता मानदंड जांचने हेतु सामाजिक श्रेणी बताएं।',
          mr: 'ऐच्छिक माहिती: प्राधान्य निकष तपासण्यासाठी सामाजिक प्रवर्ग निवडा.',
        },
      });
    } else {
      const passed = rules.requiredSocialCategories.includes(socialCategory);
      checks.push({
        key: 'socialCategory',
        criterion: { en: 'Social Category', hi: 'सामाजिक श्रेणी', mr: 'सामाजिक प्रवर्ग' },
        outcome: passed ? 'pass' : 'fail',
        reason: passed
          ? {
              en: 'Social category matches scheme guidelines.',
              hi: 'सामाजिक श्रेणी योजना दिशानिर्देशों के अनुरूप है।',
              mr: 'सामाजिक प्रवर्ग योजनेच्या अटींशी जुळतो.',
            }
          : {
              en: 'Scheme targets a different priority category.',
              hi: 'योजना अन्य प्राथमिकता श्रेणी के लिए है।',
              mr: 'योजना इतर प्राधान्य प्रवर्गासाठी आहे.',
            },
      });
    }
  }

  // 8. Marital status (optional check)
  if (Array.isArray(rules.allowedMaritalStatuses) && rules.allowedMaritalStatuses.length > 0) {
    if (!maritalStatus || maritalStatus === 'prefer_not_to_say') {
      missingFields.push('maritalStatus');
      checks.push({
        key: 'maritalStatus',
        criterion: { en: 'Marital Status', hi: 'वैवाहिक स्थिति', mr: 'वैवाहिक स्थिती' },
        outcome: 'unknown',
        reason: {
          en: 'Optional field: confirm marital status for final verification.',
          hi: 'वैकल्पिक क्षेत्र: सत्यापन हेतु वैवाहिक स्थिति चुनें।',
          mr: 'ऐच्छिक माहिती: पडताळणीसाठी वैवाहिक स्थिती निवडा.',
        },
      });
    } else {
      const passed = rules.allowedMaritalStatuses.includes(maritalStatus);
      checks.push({
        key: 'maritalStatus',
        criterion: { en: 'Marital Status', hi: 'वैवाहिक स्थिति', mr: 'वैवाहिक स्थिती' },
        outcome: passed ? 'pass' : 'fail',
        reason: passed
          ? {
              en: 'Marital status meets scheme criteria.',
              hi: 'वैवाहिक स्थिति योजना मानदंड के अनुरूप है।',
              mr: 'वैवाहिक स्थिती योजनेच्या निकषात बसते.',
            }
          : {
              en: 'Marital status does not match scheme criteria.',
              hi: 'वैवाहिक स्थिति इस योजना के मानदंड से मेल नहीं खाती।',
              mr: 'वैवाहिक स्थिती या योजनेच्या निकषाशी जुळत नाही.',
            },
      });
    }
  }

  // 9. Beneficiary bonus match info
  if (Array.isArray(selectedBeneficiaries) && selectedBeneficiaries.length > 0) {
    const overlap = (scheme.beneficiaryTypes || []).filter((b) =>
      selectedBeneficiaries.includes(b)
    );
    if (overlap.length > 0) {
      checks.push({
        key: 'beneficiary',
        criterion: { en: 'Selected Beneficiary Group', hi: 'चयनित लाभार्थी वर्ग', mr: 'निवडलेला लाभार्थी गट' },
        outcome: 'info',
        reason: {
          en: `Matches your selected group(s): ${overlap.join(', ').replace(/_/g, ' ')}.`,
          hi: 'आपके चुने गए लाभार्थी समूह से मेल खाता है।',
          mr: 'तुमच्या निवडलेल्या लाभार्थी गटाशी जुळते.',
        },
      });
    }
  }

  // 10. Additional scheme-specific conditions (always require document/authority verification)
  const addCondEn = rules.additionalConditions?.en || [];
  if (addCondEn.length > 0) {
    checks.push({
      key: 'conditions',
      criterion: { en: 'Additional Verification', hi: 'अतिरिक्त सत्यापन', mr: 'अतिरिक्त पडताळणी' },
      outcome: 'info',
      reason: {
        en: addCondEn[0],
        hi: rules.additionalConditions?.hi?.[0] || addCondEn[0],
        mr: rules.additionalConditions?.mr?.[0] || addCondEn[0],
      },
    });
  }

  const hardChecks = checks.filter((c) => c.outcome !== 'info');
  const failedCount = hardChecks.filter((c) => c.outcome === 'fail').length;
  const unknownCount = hardChecks.filter((c) => c.outcome === 'unknown').length;
  const satisfiedCount = hardChecks.filter((c) => c.outcome === 'pass').length;

  let status;
  if (failedCount > 0) {
    status = 'likely_not_eligible';
  } else if (unknownCount > 0) {
    status = 'additional_verification_required';
  } else {
    status = 'likely_eligible';
  }

  const beneficiaryBoost =
    Array.isArray(selectedBeneficiaries) &&
    selectedBeneficiaries.some((b) => (scheme.beneficiaryTypes || []).includes(b))
      ? 1
      : 0;

  return {
    scheme,
    status,
    satisfiedCount,
    totalEvaluatedCount: hardChecks.length,
    failedCount,
    unknownCount,
    checks,
    missingFields,
    requiredDocuments: scheme.requiredDocuments || [],
    _beneficiaryBoost: beneficiaryBoost,
  };
}

export function evaluateSchemesForProfile(schemes, profile = {}, selectedBeneficiaries = []) {
  const rank = {
    likely_eligible: 3,
    additional_verification_required: 2,
    likely_not_eligible: 1,
  };

  return schemes
    .map((scheme) => evaluateSingleScheme(scheme, profile, selectedBeneficiaries))
    .sort((a, b) => {
      const statusDiff = rank[b.status] - rank[a.status];
      if (statusDiff !== 0) return statusDiff;
      const boostDiff = b._beneficiaryBoost - a._beneficiaryBoost;
      if (boostDiff !== 0) return boostDiff;
      return b.satisfiedCount - a.satisfiedCount;
    })
    .map(({ _beneficiaryBoost, ...rest }) => rest);
}
