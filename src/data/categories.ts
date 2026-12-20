import type { Lang } from '../types/apiTypes';

export const CATEGORY_OPTIONS: Array<{ id: string; label: Record<Lang, string> }> = [
  { id: 'all', label: { en: 'All Categories', hi: 'सभी श्रेणियां', mr: 'सर्व श्रेणी' } },
  { id: 'education', label: { en: 'Education & Scholarships', hi: 'शिक्षा एवं छात्रवृत्ति', mr: 'शिक्षण व शिष्यवृत्ती' } },
  { id: 'women_empowerment', label: { en: 'Women Empowerment', hi: 'महिला सशक्तिकरण', mr: 'महिला सक्षमीकरण' } },
  { id: 'agriculture', label: { en: 'Agriculture', hi: 'कृषि', mr: 'कृषी' } },
  { id: 'employment', label: { en: 'Employment & Artisans', hi: 'रोजगार एवं कारीगर', mr: 'रोजगार व कारागीर' } },
  { id: 'disability_support', label: { en: 'Disability Support', hi: 'दिव्यांग सहायता', mr: 'दिव्यांग सहाय्य' } },
  { id: 'senior_welfare', label: { en: 'Senior Citizens', hi: 'वरिष्ठ नागरिक', mr: 'ज्येष्ठ नागरिक' } },
  { id: 'healthcare', label: { en: 'Healthcare', hi: 'स्वास्थ्य सेवा', mr: 'आरोग्य सेवा' } },
  { id: 'financial_assistance', label: { en: 'Financial & Pension', hi: 'वित्तीय एवं पेंशन', mr: 'आर्थिक व निवृत्तीवेतन' } },
  { id: 'housing', label: { en: 'Housing', hi: 'आवास', mr: 'गृहनिर्माण' } },
];

export const BENEFICIARY_OPTIONS: Array<{ id: string; label: Record<Lang, string> }> = [
  { id: 'women', label: { en: 'Women', hi: 'महिलाएं', mr: 'महिला' } },
  { id: 'senior_citizens', label: { en: 'Senior Citizens', hi: 'वरिष्ठ नागरिक', mr: 'ज्येष्ठ नागरिक' } },
  { id: 'students', label: { en: 'Students', hi: 'छात्र', mr: 'विद्यार्थी' } },
  { id: 'daily_wage', label: { en: 'Daily Wage Workers', hi: 'दैनिक श्रमिक', mr: 'रोजंदारी कामगार' } },
  { id: 'farmers', label: { en: 'Farmers', hi: 'किसान', mr: 'शेतकरी' } },
  { id: 'disabilities', label: { en: 'Persons with Disabilities', hi: 'दिव्यांगजन', mr: 'दिव्यांग व्यक्ती' } },
  { id: 'low_income', label: { en: 'Low-Income Families', hi: 'कम आय परिवार', mr: 'कमी उत्पन्न कुटुंबे' } },
  { id: 'small_business', label: { en: 'Small Business / Artisans', hi: 'लघु व्यवसाय / कारीगर', mr: 'लघु उद्योग / कारागीर' } },
];

export const OCCUPATION_OPTIONS: Array<{ id: string; label: Record<Lang, string> }> = [
  { id: '', label: { en: 'Select occupation', hi: 'व्यवसाय चुनें', mr: 'व्यवसाय निवडा' } },
  { id: 'student', label: { en: 'Student', hi: 'छात्र / छात्रा', mr: 'विद्यार्थी' } },
  { id: 'farmer', label: { en: 'Farmer / Cultivator', hi: 'किसान / कृषक', mr: 'शेतकरी' } },
  { id: 'daily_wage', label: { en: 'Daily Wage Worker', hi: 'दैनिक वेतनभोगी श्रमिक', mr: 'रोजंदारी कामगार' } },
  { id: 'small_business', label: { en: 'Small Business Owner', hi: 'छोटे व्यवसाय स्वामी', mr: 'लघु व्यावसायिक' } },
  { id: 'self_employed', label: { en: 'Self-Employed / Artisan', hi: 'स्व-रोजगार / कारीगर', mr: 'स्वयंरोजगार / कारागीर' } },
  { id: 'salaried', label: { en: 'Salaried Employee', hi: 'वेतनभोगी कर्मचारी', mr: 'नोकरदार' } },
  { id: 'homemaker', label: { en: 'Homemaker', hi: 'गृहिणी', mr: 'गृहिणी' } },
  { id: 'unemployed', label: { en: 'Job Seeker / Unemployed', hi: 'बेरोजगार / रोजगार खोजक', mr: 'बेरोजगार / नोकरी शोधत' } },
  { id: 'senior_retired', label: { en: 'Retired / Senior Citizen', hi: 'सेवानिवृत्त / वरिष्ठ नागरिक', mr: 'निवृत्त / ज्येष्ठ नागरिक' } },
];

export const EDUCATION_OPTIONS: Array<{ id: string; label: Record<Lang, string> }> = [
  { id: '', label: { en: 'Select education (optional)', hi: 'शिक्षा चुनें (वैकल्पिक)', mr: 'शिक्षण निवडा (ऐच्छिक)' } },
  { id: 'none', label: { en: 'No formal schooling', hi: 'कोई औपचारिक शिक्षा नहीं', mr: 'औपचारिक शिक्षण नाही' } },
  { id: 'primary', label: { en: 'Primary (1–5)', hi: 'प्राथमिक (1–5)', mr: 'प्राथमिक (१–५)' } },
  { id: 'secondary', label: { en: 'Secondary (6–10)', hi: 'माध्यमिक (6–10)', mr: 'माध्यमिक (६–१०)' } },
  { id: 'higher_secondary', label: { en: 'Higher Secondary (11–12)', hi: 'उच्च माध्यमिक (11–12)', mr: 'उच्च माध्यमिक (११–१२)' } },
  { id: 'diploma', label: { en: 'Diploma / ITI', hi: 'डिप्लोमा / आईटीआई', mr: 'डिप्लोमा / आयटीआय' } },
  { id: 'graduate', label: { en: 'Graduate (Degree)', hi: 'स्नातक (डिग्री)', mr: 'पदवीधर' } },
  { id: 'postgraduate', label: { en: 'Postgraduate & above', hi: 'स्नातकोत्तर एवं अधिक', mr: 'पदव्युत्तर व उच्च' } },
];

export function getCategoryLabel(categoryId: string, lang: Lang): string {
  return CATEGORY_OPTIONS.find((c) => c.id === categoryId)?.label[lang] || categoryId.replace(/_/g, ' ');
}

export function getBeneficiaryLabel(id: string, lang: Lang): string {
  return BENEFICIARY_OPTIONS.find((b) => b.id === id)?.label[lang] || id.replace(/_/g, ' ');
}
