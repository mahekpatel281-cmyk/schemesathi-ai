import React from 'react';
import { ShieldCheck, Lock, Database } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-extrabold text-navy-900">Privacy Notice</h1>
      <p className="text-sm leading-relaxed text-slate-600">
        SchemeSathi AI follows data minimization principles tailored for Indian digital public-service discovery.
      </p>

      <div className="space-y-4">
        {[
          {
            icon: Database,
            title: 'What We Collect',
            body: 'Only basic non-sensitive profile details you voluntarily provide (name, email, age/DOB, state, district, annual income, occupation, education, and optional category/disability/marital status) to evaluate scheme rules.',
          },
          {
            icon: Lock,
            title: 'What We Never Ask For',
            body: 'We never ask for or store your Aadhaar number, PAN card number, bank account number, UPI PIN, ATM card details, or OTPs.',
          },
          {
            icon: ShieldCheck,
            title: 'Security & AI API Keys',
            body: 'Account passwords are hashed with bcrypt. Optional external AI provider keys live exclusively on the backend server environment and are never exposed in frontend code.',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <div className="flex items-center gap-2 text-navy-900">
                <Icon className="h-5 w-5 text-cyan-700" />
                <h2 className="font-display text-lg font-bold">{item.title}</h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
