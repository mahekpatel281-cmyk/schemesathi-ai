import React from 'react';
import { Phone, Globe, ShieldAlert } from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-extrabold text-navy-900">Contact & Official Helplines</h1>
      <p className="text-sm text-slate-600">
        SchemeSathi AI is an independent discovery assistant. For application status, grievances, or official approvals, please contact the relevant Government of India portal directly.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { title: 'PM-KISAN Helpline', detail: '155261 / 011-24300606', url: 'https://pmkisan.gov.in' },
          { title: 'Ayushman Bharat (PM-JAY)', detail: '14555', url: 'https://pmjay.gov.in' },
          { title: 'National Scholarship Portal', detail: '0120-6619540', url: 'https://scholarships.gov.in' },
          { title: 'National Cyber Crime Helpline', detail: '1930', url: 'https://cybercrime.gov.in' },
        ].map((h) => (
          <div key={h.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <h2 className="font-display text-base font-extrabold text-navy-900">{h.title}</h2>
            <p className="mt-2 flex items-center gap-2 text-sm font-bold text-cyan-800">
              <Phone className="h-4 w-4" /> {h.detail}
            </p>
            <a
              href={h.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-royal-700 hover:underline"
            >
              <Globe className="h-3.5 w-3.5" /> {h.url}
            </a>
          </div>
        ))}
      </div>

      <div className="flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs font-medium text-amber-950">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <span>Never share OTPs or pay money to unverified agents claiming to fast-track government applications.</span>
      </div>
    </div>
  );
};
