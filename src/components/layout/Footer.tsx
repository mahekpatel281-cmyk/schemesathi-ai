import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldAlert, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { language } = useApp();

  return (
    <footer className="no-print mt-auto border-t border-slate-200 bg-navy-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="space-y-3 md:col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 text-white">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="font-display text-lg font-extrabold text-white">
              SchemeSathi <span className="text-cyan-300">AI</span>
            </span>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            {language === 'hi'
              ? 'अपनी भाषा में सही सरकारी योजनाएं खोजें। यह एक स्वतंत्र नागरिक सहायता मंच है जो आधिकारिक .gov.in स्रोतों के आधार पर पात्रता जांचने में मदद करता है।'
              : language === 'mr'
                ? 'तुमच्या भाषेत पात्र सरकारी योजना शोधा. अधिकृत .gov.in स्रोतांच्या आधारे पात्रता तपासण्यात मदत करणारे स्वतंत्र नागरिक सहाय्य व्यासपीठ.'
                : 'Find the schemes you deserve, in your language. An accessible digital public-service assistant helping Indian citizens discover government schemes using transparent rules and verified .gov.in sources.'}
          </p>
          <div className="inline-flex items-start gap-2 rounded-xl bg-white/5 p-3 text-xs text-slate-300 ring-1 ring-white/10">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
            <span>
              SchemeSathi AI does not guarantee government approval. Final eligibility is determined solely by the relevant government authority.
            </span>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Platform
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li><Link to="/find-schemes" className="hover:text-cyan-300">Explore Schemes</Link></li>
            <li><Link to="/results" className="hover:text-cyan-300">Eligibility Checker</Link></li>
            <li><Link to="/assistant" className="hover:text-cyan-300">Multilingual Assistant</Link></li>
            <li><Link to="/checklist" className="hover:text-cyan-300">Document Checklist</Link></li>
            <li><Link to="/scam-alert" className="hover:text-cyan-300">Scam Awareness</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Information
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li><Link to="/about" className="hover:text-cyan-300">About SchemeSathi AI</Link></li>
            <li><Link to="/contact" className="hover:text-cyan-300">Contact & Help</Link></li>
            <li><Link to="/privacy" className="hover:text-cyan-300">Privacy Notice</Link></li>
            <li>
              <a
                href="https://www.myscheme.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-cyan-300"
              >
                myScheme.gov.in <ExternalLink className="h-3 w-3" />
              </a>
            </li>
            <li>
              <a
                href="https://cybercrime.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-cyan-300"
              >
                Cyber Crime Portal (1930) <ExternalLink className="h-3 w-3" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} SchemeSathi AI · Built for accessible digital public-service discovery in India · Official portal verification always recommended.
      </div>
    </footer>
  );
};
