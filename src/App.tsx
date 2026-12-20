import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { ProfilePage } from './pages/ProfilePage';
import { FindSchemesPage } from './pages/FindSchemesPage';
import { SchemeDetailPage } from './pages/SchemeDetailPage';
import { ResultsPage } from './pages/ResultsPage';
import { AssistantPage } from './pages/AssistantPage';
import { ChecklistPage } from './pages/ChecklistPage';
import { ScamAlertPage } from './pages/ScamAlertPage';
import { AdminPage } from './pages/AdminPage';
import { AboutPage } from './pages/AboutPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ContactPage } from './pages/ContactPage';
import { GuidePage } from './pages/GuidePage';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AuthProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/find-schemes" element={<FindSchemesPage />} />
              <Route path="/schemes/:idOrSlug" element={<SchemeDetailPage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="/eligibility" element={<Navigate to="/results" replace />} />
              <Route path="/assistant" element={<AssistantPage />} />
              <Route path="/checklist" element={<ChecklistPage />} />
              <Route path="/scam-alert" element={<ScamAlertPage />} />
              <Route path="/guide" element={<GuidePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/contact" element={<ContactPage />} />

              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminPage />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AuthProvider>
    </AppProvider>
  );
};

export default App;
