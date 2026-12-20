import React from 'react';
import { AccessibilityBar } from './AccessibilityBar';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PrototypeBanner } from '../common/PrototypeBanner';

interface LayoutProps {
  children: React.ReactNode;
  showPrototypeBanner?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  showPrototypeBanner = true,
}) => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <AccessibilityBar />
      <Navbar />
      {showPrototypeBanner && <PrototypeBanner />}
      <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
};
