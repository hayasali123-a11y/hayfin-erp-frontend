import { useEffect } from 'react';
import {
  Building2, Home, FileText, ShoppingCart, Package, Users, DollarSign,
  UserCircle, BarChart3, Layers, Settings, Brain, Calculator,
  TrendingUp, UsersRound, FileCheck, Receipt, CreditCard, Bell
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import type { ViewType } from '../pages/Dashboard';
import type { Company } from '../backend';

interface AppSidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  selectedCompanyId: string | null;
  companies: Company[];
  language: 'en' | 'ta';
}

const translations = {
  en: {
    mainMenu: 'Main Menu',
    dashboard: 'Dashboard',
    companies: 'Companies',
    coa: 'Chart of Accounts',
    settings: 'Settings',
    subscription: 'Subscription',
    notifications: 'Notifications',
    aiTools: 'AI Tools',
    aiProcessor: 'AI Transaction Processor',
    financials: 'Financials',
    erpModules: 'ERP Modules',
    sales: 'Sales',
    purchases: 'Purchases',
    inventory: 'Inventory',
    vendors: 'Vendors',
    customers: 'Customers',
    hr: 'Human Resources',
    crm: 'CRM',
    compliance: 'Compliance & GST',
    gst: 'GST Management',
    analytics: 'Analytics',
    footer: '© 2025 HAYFIN ERP',
  },
  ta: {
    mainMenu: 'முதன்மை பட்டி',
    dashboard: 'டாஷ்போர்டு',
    companies: 'நிறுவனங்கள்',
    coa: 'கணக்கு விளக்கப்படம்',
    settings: 'அமைப்புகள்',
    subscription: 'சந்தா',
    notifications: 'அறிவிப்புகள்',
    aiTools: 'AI கருவிகள்',
    aiProcessor: 'AI பரிவர்த்தனை செயலி',
    financials: 'நிதி',
    erpModules: 'ERP தொகுதிகள்',
    sales: 'விற்பனை',
    purchases: 'கொள்முதல்',
    inventory: 'சரக்கு',
    vendors: 'விற்பனையாளர்கள்',
    customers: 'வாடிக்கையாளர்கள்',
    hr: 'மனித வளங்கள்',
    crm: 'வாடிக்கையாளர் உறவு',
    compliance: 'இணக்கம் & GST',
    gst: 'GST மேலாண்மை',
    analytics: 'பகுப்பாய்வு',
    footer: '© 2025 HAYFIN ERP',
  },
};

export default function AppSidebar({
  currentView,
  onViewChange,
  language,
}: AppSidebarProps) {
  const t = translations[language];
  const { setOpenMobile, isMobile, open } = useSidebar();

  // Handle body scroll lock when sidebar is open on mobile
  useEffect(() => {
    if (isMobile) {
      if (open) {
        document.body.classList.add('sidebar-open');
      } else {
        document.body.classList.remove('sidebar-open');
      }
    }

    return () => {
      document.body.classList.remove('sidebar-open');
    };
  }, [open, isMobile]);

  const handleViewChange = (view: ViewType) => {
    onViewChange(view);
    // Close sidebar on mobile after navigation with slight delay for smooth animation
    if (isMobile) {
      setTimeout(() => {
        setOpenMobile(false);
      }, 150);
    }
  };

  // Handle backdrop click to close sidebar on mobile
  const handleBackdropClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isMobile && open) {
      setOpenMobile(false);
    }
  };

  const mainMenuItems = [
    { id: 'home' as ViewType, label: t.dashboard, icon: Home },
    { id: 'companies' as ViewType, label: t.companies, icon: Building2 },
    { id: 'coa' as ViewType, label: t.coa, icon: Layers },
    { id: 'notifications' as ViewType, label: t.notifications, icon: Bell },
    { id: 'subscription' as ViewType, label: t.subscription, icon: CreditCard },
    { id: 'settings' as ViewType, label: t.settings, icon: Settings },
  ];

  const aiToolsItems = [
    { id: 'ai-processor' as ViewType, label: t.aiProcessor, icon: Brain },
    { id: 'financials' as ViewType, label: t.financials, icon: Calculator },
  ];

  const moduleItems = [
    { id: 'sales' as ViewType, label: t.sales, icon: ShoppingCart },
    { id: 'purchases' as ViewType, label: t.purchases, icon: FileText },
    { id: 'inventory' as ViewType, label: t.inventory, icon: Package },
    { id: 'vendors' as ViewType, label: t.vendors, icon: UsersRound },
    { id: 'customers' as ViewType, label: t.customers, icon: Users },
    { id: 'hr' as ViewType, label: t.hr, icon: UserCircle },
    { id: 'crm' as ViewType, label: t.crm, icon: TrendingUp },
  ];

  const complianceItems = [
    { id: 'gst' as ViewType, label: t.gst, icon: Receipt },
    { id: 'compliance' as ViewType, label: t.compliance, icon: FileCheck },
    { id: 'analytics' as ViewType, label: t.analytics, icon: BarChart3 },
  ];

  return (
    <>
      {/* Hamburger menu for mobile */}
      {isMobile && (
        <button
          className={`fixed top-4 left-4 z-50 p-2 rounded-md bg-white shadow-md sm:hidden ${open ? 'hidden' : ''}`}
          aria-label="Open sidebar menu"
          onClick={() => setOpenMobile(true)}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
        </button>
      )}
      {/* Enhanced backdrop overlay for mobile with smooth fade */}
      {isMobile && open && (
        <div
          className="sidebar-backdrop z-layer-backdrop fixed inset-0 bg-black/40 transition-opacity duration-300"
          onClick={handleBackdropClick}
          aria-hidden="true"
          role="button"
          tabIndex={-1}
        />
      )}
      <Sidebar collapsible="icon" className="border-r border-sidebar-border h-full z-layer-sidebar sidebar-responsive">
        <SidebarHeader className="border-b border-sidebar-border p-3 sm:p-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <img
              src="/assets/generated/hayfin-logo-transparent.dim_200x200.png"
              alt="HAYFIN"
              className="h-8 w-8 sm:h-10 sm:w-10 object-contain flex-shrink-0"
            />
            <div className="group-data-[collapsible=icon]:hidden min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-sidebar-foreground truncate">HAYFIN</h2>
              <p className="text-xs text-sidebar-foreground/60">ERP System</p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent className="overflow-y-auto">
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs sm:text-sm">{t.mainMenu}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {mainMenuItems.map((item) => (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      onClick={() => handleViewChange(item.id)}
                      isActive={currentView === item.id}
                      tooltip={item.label}
                      className="transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground data-[active=true]:font-semibold w-full"
                    >
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      <span className="truncate text-xs sm:text-sm">{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel className="text-xs sm:text-sm">{t.aiTools}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {aiToolsItems.map((item) => (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      onClick={() => handleViewChange(item.id)}
                      isActive={currentView === item.id}
                      tooltip={item.label}
                      className="transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground data-[active=true]:font-semibold w-full"
                    >
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      <span className="truncate text-xs sm:text-sm">{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel className="text-xs sm:text-sm">{t.erpModules}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {moduleItems.map((item) => (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      onClick={() => handleViewChange(item.id)}
                      isActive={currentView === item.id}
                      tooltip={item.label}
                      className="transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground data-[active=true]:font-semibold w-full"
                    >
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      <span className="truncate text-xs sm:text-sm">{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel className="text-xs sm:text-sm">{t.compliance}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {complianceItems.map((item) => (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      onClick={() => handleViewChange(item.id)}
                      isActive={currentView === item.id}
                      tooltip={item.label}
                      className="transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground data-[active=true]:font-semibold w-full"
                    >
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      <span className="truncate text-xs sm:text-sm">{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="border-t border-sidebar-border p-3 sm:p-4">
          <div className="text-xs text-sidebar-foreground/60 text-center group-data-[collapsible=icon]:hidden">
            {t.footer}
          </div>
        </SidebarFooter>
      </Sidebar>
    </>
  );
}
