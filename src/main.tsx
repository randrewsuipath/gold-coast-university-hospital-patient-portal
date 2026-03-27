import { enableMapSet } from "immer";
enableMapSet();
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { getAppBase } from '@uipath/uipath-typescript'
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { AuthProvider } from '@/contexts/AuthContext';
import { AuthGuard } from '@/components/AuthGuard';
import { Toaster } from 'sonner';
import '@/index.css'
import { LoginPage } from '@/pages/LoginPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { AppointmentsPage } from '@/pages/AppointmentsPage'
import { DocumentsPage } from '@/pages/DocumentsPage'
import { PersonalInfoPage } from '@/pages/PersonalInfoPage'
import { MedicationsPage } from '@/pages/MedicationsPage'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter basename={getAppBase()}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<AuthGuard><DashboardPage /></AuthGuard>} />
            <Route path="/appointments" element={<AuthGuard><AppointmentsPage /></AuthGuard>} />
            <Route path="/documents" element={<AuthGuard><DocumentsPage /></AuthGuard>} />
            <Route path="/personal-info" element={<AuthGuard><PersonalInfoPage /></AuthGuard>} />
            <Route path="/medications" element={<AuthGuard><MedicationsPage /></AuthGuard>} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Routes>
          <Toaster richColors closeButton position="top-right" />
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)