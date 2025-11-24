import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Building2, Layers, TrendingUp, Users, Package, FileText, ArrowRight, 
  Brain, Calculator, Receipt, BarChart3, Settings, Download, Smartphone 
} from 'lucide-react';
import type { Company } from '../backend';
import type { ViewType } from '../pages/Dashboard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface DashboardHomeProps {
  companies: Company[];
  selectedCompanyId: string | null;
  onSelectCompany: (id: string | null) => void;
  onNavigate: (view: ViewType) => void;
  language: 'en' | 'ta';
}

const translations = {
  en: {
    welcome: 'Welcome to HAYFIN ERP',
    subtitle: 'Comprehensive enterprise resource planning with AI-powered automation',
    activeCompany: 'Active Company',
    selectCompany: 'Select a company to work with',
    quickActions: 'Quick Actions',
    manageCompanies: 'Manage Companies',
    manageCompaniesDesc: 'Create and configure companies',
    coa: 'Chart of Accounts',
    coaDesc: 'Configure account structure',
    aiProcessor: 'AI Transaction Processor',
    aiProcessorDesc: 'Process transactions with AI',
    financials: 'Financials',
    financialsDesc: 'General ledger and reports',
    sales: 'Sales Module',
    salesDesc: 'Manage sales and invoicing',
    inventory: 'Inventory',
    inventoryDesc: 'Track stock and items',
    hr: 'Human Resources',
    hrDesc: 'Employee management',
    purchases: 'Purchases',
    purchasesDesc: 'Vendor and bill management',
    gst: 'GST Management',
    gstDesc: 'GST compliance and filing',
    analytics: 'Analytics',
    analyticsDesc: 'Business intelligence',
    settings: 'Settings',
    settingsDesc: 'System configuration',
    installApp: 'Install App',
    installAppDesc: 'Download & install PWA guide',
    openModule: 'Open Module',
    systemFeatures: 'System Features',
    featuresDesc: 'Comprehensive ERP capabilities at your fingertips',
    aiAutomation: 'AI-Powered Automation',
    aiAutomationDesc: 'Smart transaction mapping',
    multiCompany: 'Multi-Company Support',
    multiCompanyDesc: 'Manage multiple entities',
    gstCompliance: 'GST Compliance',
    gstComplianceDesc: 'Indian tax standards',
    multiCurrency: 'Multi-Currency',
    multiCurrencyDesc: 'Global operations',
    bilingual: 'Bilingual Support',
    bilingualDesc: 'Tamil & English',
    cloudSync: 'Cloud Sync',
    cloudSyncDesc: 'Real-time synchronization',
  },
  ta: {
    welcome: 'HAYFIN ERP க்கு வரவேற்கிறோம்',
    subtitle: 'AI இயங்கும் தானியங்கு அமைப்புடன் விரிவான நிறுவன வள திட்டமிடல்',
    activeCompany: 'செயலில் உள்ள நிறுவனம்',
    selectCompany: 'வேலை செய்ய ஒரு நிறுவனத்தைத் தேர்ந்தெடுக்கவும்',
    quickActions: 'விரைவு செயல்கள்',
    manageCompanies: 'நிறுவனங்களை நிர்வகிக்கவும்',
    manageCompaniesDesc: 'நிறுவனங்களை உருவாக்கி கட்டமைக்கவும்',
    coa: 'கணக்கு விளக்கப்படம்',
    coaDesc: 'கணக்கு கட்டமைப்பை உள்ளமைக்கவும்',
    aiProcessor: 'AI பரிவர்த்தனை செயலி',
    aiProcessorDesc: 'AI உடன் பரிவர்த்தனைகளை செயலாக்கவும்',
    financials: 'நிதி',
    financialsDesc: 'பொது லெட்ஜர் மற்றும் அறிக்கைகள்',
    sales: 'விற்பனை தொகுதி',
    salesDesc: 'விற்பனை மற்றும் விலைப்பட்டியல் நிர்வகிக்கவும்',
    inventory: 'சரக்கு',
    inventoryDesc: 'பங்கு மற்றும் பொருட்களை கண்காணிக்கவும்',
    hr: 'மனித வளங்கள்',
    hrDesc: 'பணியாளர் மேலாண்மை',
    purchases: 'கொள்முதல்',
    purchasesDesc: 'விற்பனையாளர் மற்றும் பில் மேலாண்மை',
    gst: 'GST மேலாண்மை',
    gstDesc: 'GST இணக்கம் மற்றும் தாக்கல்',
    analytics: 'பகுப்பாய்வு',
    analyticsDesc: 'வணிக நுண்ணறிவு',
    settings: 'அமைப்புகள்',
    settingsDesc: 'அமைப்பு கட்டமைப்பு',
    installApp: 'பயன்பாட்டை நிறுவவும்',
    installAppDesc: 'PWA வழிகாட்டியைப் பதிவிறக்கவும்',
    openModule: 'தொகுதியைத் திறக்கவும்',
    systemFeatures: 'அமைப்பு அம்சங்கள்',
    featuresDesc: 'உங்கள் விரல் நுனியில் விரிவான ERP திறன்கள்',
    aiAutomation: 'AI இயங்கும் தானியங்கு',
    aiAutomationDesc: 'ஸ்மார்ட் பரிவர்த்தனை மேப்பிங்',
    multiCompany: 'பல நிறுவன ஆதரவு',
    multiCompanyDesc: 'பல நிறுவனங்களை நிர்வகிக்கவும்',
    gstCompliance: 'GST இணக்கம்',
    gstComplianceDesc: 'இந்திய வரி தரநிலைகள்',
    multiCurrency: 'பல நாணயம்',
    multiCurrencyDesc: 'உலகளாவிய செயல்பாடுகள்',
    bilingual: 'இருமொழி ஆதரவு',
    bilingualDesc: 'தமிழ் & ஆங்கிலம்',
    cloudSync: 'கிளவுட் ஒத்திசைவு',
    cloudSyncDesc: 'நிகழ்நேர ஒத்திசைவு',
  },
};

export default function DashboardHome({
  companies,
  selectedCompanyId,
  onSelectCompany,
  onNavigate,
  language,
}: DashboardHomeProps) {
  const t = translations[language];

  const quickActions = [
    { title: t.installApp, description: t.installAppDesc, icon: Download, view: 'settings' as ViewType, color: 'bg-gradient-to-br from-blue-500/10 to-indigo-500/10 text-blue-600 dark:text-blue-400', highlight: true },
    { title: t.manageCompanies, description: t.manageCompaniesDesc, icon: Building2, view: 'companies' as ViewType, color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
    { title: t.coa, description: t.coaDesc, icon: Layers, view: 'coa' as ViewType, color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400' },
    { title: t.aiProcessor, description: t.aiProcessorDesc, icon: Brain, view: 'ai-processor' as ViewType, color: 'bg-pink-500/10 text-pink-600 dark:text-pink-400' },
    { title: t.financials, description: t.financialsDesc, icon: Calculator, view: 'financials' as ViewType, color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' },
    { title: t.sales, description: t.salesDesc, icon: TrendingUp, view: 'sales' as ViewType, color: 'bg-green-500/10 text-green-600 dark:text-green-400' },
    { title: t.inventory, description: t.inventoryDesc, icon: Package, view: 'inventory' as ViewType, color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400' },
    { title: t.hr, description: t.hrDesc, icon: Users, view: 'hr' as ViewType, color: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400' },
    { title: t.purchases, description: t.purchasesDesc, icon: FileText, view: 'purchases' as ViewType, color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
    { title: t.gst, description: t.gstDesc, icon: Receipt, view: 'gst' as ViewType, color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
    { title: t.analytics, description: t.analyticsDesc, icon: BarChart3, view: 'analytics' as ViewType, color: 'bg-violet-500/10 text-violet-600 dark:text-violet-400' },
    { title: t.settings, description: t.settingsDesc, icon: Settings, view: 'settings' as ViewType, color: 'bg-slate-500/10 text-slate-600 dark:text-slate-400' },
  ];

  return (
    <div className="w-full h-full overflow-auto">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 max-w-7xl">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">{t.welcome}</h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            {t.subtitle}
          </p>
        </div>

        {/* Company Selector */}
        {companies.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">{t.activeCompany}</CardTitle>
              <CardDescription>{t.selectCompany}</CardDescription>
            </CardHeader>
            <CardContent>
              <Select value={selectedCompanyId || ''} onValueChange={(value) => onSelectCompany(value || null)}>
                <SelectTrigger className="w-full max-w-md">
                  <SelectValue placeholder={t.selectCompany} />
                </SelectTrigger>
                <SelectContent>
                  {companies.map((company) => (
                    <SelectItem key={company.id} value={company.id}>
                      {company.name} ({company.currency})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div>
          <h3 className="text-lg sm:text-xl font-semibold mb-4 text-foreground">{t.quickActions}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
            {quickActions.map((action) => (
              <Card 
                key={action.view} 
                className={`hover:shadow-lg transition-all duration-300 cursor-pointer group ${
                  action.highlight ? 'border-2 border-primary/50 shadow-md' : ''
                }`}
                onClick={() => onNavigate(action.view)}
              >
                <CardHeader className="pb-3">
                  <div className={`p-3 rounded-lg w-fit mb-2 ${action.color} ${action.highlight ? 'animate-pulse' : ''}`}>
                    <action.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                    {action.title}
                    {action.highlight && <Smartphone className="h-4 w-4 text-primary" />}
                  </CardTitle>
                  <CardDescription className="text-xs sm:text-sm">{action.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button variant="ghost" size="sm" className="w-full justify-between group-hover:bg-accent">
                    {t.openModule}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Features Overview */}
        <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">{t.systemFeatures}</CardTitle>
            <CardDescription>{t.featuresDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  {t.aiAutomation}
                </div>
                <p className="text-xs text-muted-foreground pl-4">{t.aiAutomationDesc}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  {t.multiCompany}
                </div>
                <p className="text-xs text-muted-foreground pl-4">{t.multiCompanyDesc}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  {t.gstCompliance}
                </div>
                <p className="text-xs text-muted-foreground pl-4">{t.gstComplianceDesc}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  {t.multiCurrency}
                </div>
                <p className="text-xs text-muted-foreground pl-4">{t.multiCurrencyDesc}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  {t.bilingual}
                </div>
                <p className="text-xs text-muted-foreground pl-4">{t.bilingualDesc}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  {t.cloudSync}
                </div>
                <p className="text-xs text-muted-foreground pl-4">{t.cloudSyncDesc}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
