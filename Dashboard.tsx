import { useState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetAllCompanies, useIsCallerAdmin, useGetEffectiveSettings } from '../hooks/useQueries';
import type { UserProfile } from '../backend';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from '../components/AppSidebar';
import DashboardHeader from '../components/DashboardHeader';
import DashboardHome from '../components/DashboardHome';
import CompaniesView from '../components/CompaniesView';
import ChartOfAccountsView from '../components/ChartOfAccountsView';
import SettingsView from '../components/SettingsView';
import AITransactionProcessorView from '../components/AITransactionProcessorView';
import FinancialsView from '../components/FinancialsView';
import InventoryView from '../components/InventoryView';
import PurchasesView from '../components/PurchasesView';
import SalesView from '../components/SalesView';
import VendorsView from '../components/VendorsView';
import CustomersView from '../components/CustomersView';
import HRView from '../components/HRView';
import CRMView from '../components/CRMView';
import ComplianceView from '../components/ComplianceView';
import AnalyticsView from '../components/AnalyticsView';
import GSTManagementView from '../components/GSTManagementView';
import SubscriptionManagementView from '../components/SubscriptionManagementView';
import NotificationsView from '../components/NotificationsView';

interface DashboardProps {
  userProfile: UserProfile | null;
}

export type ViewType =
  | 'home'
  | 'companies'
  | 'coa'
  | 'settings'
  | 'ai-processor'
  | 'financials'
  | 'sales'
  | 'purchases'
  | 'inventory'
  | 'vendors'
  | 'customers'
  | 'hr'
  | 'crm'
  | 'compliance'
  | 'analytics'
  | 'gst'
  | 'subscription'
  | 'notifications';

const STORAGE_KEYS = {
  LANGUAGE: 'hayfin_language',
  SELECTED_COMPANY: 'hayfin_selected_company',
  CURRENT_VIEW: 'hayfin_current_view',
};

export default function Dashboard({ userProfile }: DashboardProps) {
  const [currentView, setCurrentView] = useState<ViewType>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_VIEW);
    return (saved as ViewType) || 'home';
  });

  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(() => {
    return localStorage.getItem(STORAGE_KEYS.SELECTED_COMPANY) || null;
  });

  const [language, setLanguage] = useState<'en' | 'ta'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
    return (saved as 'en' | 'ta') || 'en';
  });

  const { clear } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: companies } = useGetAllCompanies();
  const { data: isAdmin } = useIsCallerAdmin();
  const { data: effectiveSettings } = useGetEffectiveSettings(selectedCompanyId);

  // Cloud auto-sync with instant update interval (real-time: 0 seconds)
  const syncEnabled = effectiveSettings?.syncSettings.enableCloudSync || false;

  // Enable real-time cloud sync for all data queries across all modules with instant updates
  useEffect(() => {
    if (syncEnabled) {
      // Real-time sync - instant updates (0 second interval)
      const interval = setInterval(() => {
        queryClient.invalidateQueries({ queryKey: ['companies'] });
        queryClient.invalidateQueries({ queryKey: ['accounts'] });
        queryClient.invalidateQueries({ queryKey: ['activeAccounts'] });
        queryClient.invalidateQueries({ queryKey: ['companySettings'] });
        queryClient.invalidateQueries({ queryKey: ['userSettings'] });
        queryClient.invalidateQueries({ queryKey: ['effectiveSettings'] });
        queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
        queryClient.invalidateQueries({ queryKey: ['subscriptionStatus'] });
        queryClient.invalidateQueries({ queryKey: ['allSubscriptions'] });
        queryClient.invalidateQueries({ queryKey: ['activationKeys'] });
      }, 0); // 0 seconds = instant, real-time updates

      return () => clearInterval(interval);
    }
  }, [syncEnabled, queryClient]);

  // Persist state changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
  }, [language]);

  useEffect(() => {
    if (selectedCompanyId) {
      localStorage.setItem(STORAGE_KEYS.SELECTED_COMPANY, selectedCompanyId);
    } else {
      localStorage.removeItem(STORAGE_KEYS.SELECTED_COMPANY);
    }
  }, [selectedCompanyId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_VIEW, currentView);
  }, [currentView]);

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    localStorage.removeItem(STORAGE_KEYS.LANGUAGE);
    localStorage.removeItem(STORAGE_KEYS.SELECTED_COMPANY);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_VIEW);
  };

  const renderView = () => {
    const commonProps = {
      selectedCompanyId,
      companies: companies || [],
      onSelectCompany: setSelectedCompanyId,
      isAdmin: isAdmin || false,
      language,
    };

    switch (currentView) {
      case 'home':
        return (
          <DashboardHome
            {...commonProps}
            onNavigate={setCurrentView}
          />
        );
      case 'companies':
        return <CompaniesView {...commonProps} />;
      case 'coa':
        return <ChartOfAccountsView {...commonProps} />;
      case 'settings':
        return <SettingsView {...commonProps} userProfile={userProfile} onLanguageChange={setLanguage} />;
      case 'ai-processor':
        return <AITransactionProcessorView {...commonProps} />;
      case 'financials':
        return <FinancialsView {...commonProps} />;
      case 'sales':
        return <SalesView {...commonProps} />;
      case 'purchases':
        return <PurchasesView {...commonProps} />;
      case 'inventory':
        return <InventoryView {...commonProps} />;
      case 'vendors':
        return <VendorsView {...commonProps} />;
      case 'customers':
        return <CustomersView {...commonProps} />;
      case 'hr':
        return <HRView {...commonProps} />;
      case 'crm':
        return <CRMView {...commonProps} />;
      case 'compliance':
        return <ComplianceView {...commonProps} />;
      case 'analytics':
        return <AnalyticsView {...commonProps} />;
      case 'gst':
        return <GSTManagementView {...commonProps} />;
      case 'subscription':
        return <SubscriptionManagementView {...commonProps} />;
      case 'notifications':
        return <NotificationsView language={language} />;
      default:
        return null;
    }
  };

  const defaultOpen = typeof window !== 'undefined' && window.innerWidth >= 1024;

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <div className="flex h-screen w-full overflow-hidden bg-background">
        <AppSidebar
          currentView={currentView}
          onViewChange={setCurrentView}
          selectedCompanyId={selectedCompanyId}
          companies={companies || []}
          language={language}
          data-sidebar="sidebar"
        />
        <SidebarInset className="flex flex-col flex-1 overflow-hidden w-full min-w-0" data-sidebar-inset="true">
          <DashboardHeader
            userProfile={userProfile}
            onLogout={handleLogout}
            currentView={currentView}
            language={language}
            onLanguageChange={setLanguage}
            selectedCompanyId={selectedCompanyId}
          />
          <main className="flex-1 overflow-auto bg-background w-full">
            <div className="w-full h-full">
              {renderView()}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
