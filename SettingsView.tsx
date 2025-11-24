import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Save, Shield, Palette, Globe, FileText, Brain, Settings as SettingsIcon, Cloud, CloudOff, CheckCircle2, Layout as LayoutIcon, Smartphone, Download, AlertCircle, Crown } from 'lucide-react';
import {
  useGetEffectiveSettings,
  useSaveUserSettings,
  useSaveCompanySettings
} from '../hooks/useQueries';
import { Theme, Language, Layout, DateFormat, NumberFormat, ImportFormat, SidebarPosition, SidebarMode, SidebarTransition } from '../backend';
import type { Company, UserProfile, CustomSettings } from '../backend';
import PWAInstallationGuide from './PWAInstallationGuide';
import { toast } from 'sonner';

interface SettingsViewProps {
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany: (id: string | null) => void;
  isAdmin: boolean;
  language: 'en' | 'ta';
  userProfile: UserProfile | null;
  onLanguageChange: (lang: 'en' | 'ta') => void;
}

export default function SettingsView({
  selectedCompanyId,
  language,
  onLanguageChange,
  isAdmin,
}: SettingsViewProps) {
  const { data: effectiveSettings } = useGetEffectiveSettings(selectedCompanyId);
  const saveUserSettings = useSaveUserSettings();
  const saveCompanySettings = useSaveCompanySettings();

  const [settings, setSettings] = useState<CustomSettings>({
    theme: Theme.systemTheme,
    language: Language.english,
    layout: Layout.defaultLayout,
    dateFormat: DateFormat.ddmmyyyy,
    numberFormat: NumberFormat.indian,
    moduleImports: {
      sales: ImportFormat.csv,
      purchases: ImportFormat.csv,
      hr: ImportFormat.csv,
      crm: ImportFormat.csv,
      finance: ImportFormat.csv,
    },
    aiPreferences: {
      autoClassify: true,
      confidenceThreshold: BigInt(80),
      enableSuggestions: true,
    },
    gstDefaults: {
      defaultRate: BigInt(18),
      enableReverseCharge: false,
      autoReconciliation: true,
    },
    syncSettings: {
      enableCloudSync: true,
      syncFrequency: BigInt(60),
    },
    sidebarVisible: true,
    sidebarPosition: SidebarPosition.left,
    sidebarMode: SidebarMode.expanded,
    sidebarTransition: SidebarTransition.smooth,
  });

  useEffect(() => {
    if (effectiveSettings) {
      setSettings(effectiveSettings);
    }
  }, [effectiveSettings]);

  const validateSettings = (settingsToValidate: CustomSettings): boolean => {
    try {
      // Validate BigInt fields
      if (typeof settingsToValidate.aiPreferences.confidenceThreshold !== 'bigint') {
        toast.error('Invalid AI confidence threshold value');
        return false;
      }
      if (typeof settingsToValidate.gstDefaults.defaultRate !== 'bigint') {
        toast.error('Invalid GST rate value');
        return false;
      }
      if (typeof settingsToValidate.syncSettings.syncFrequency !== 'bigint') {
        toast.error('Invalid sync frequency value');
        return false;
      }

      // Validate boolean fields
      if (typeof settingsToValidate.sidebarVisible !== 'boolean') {
        toast.error('Invalid sidebar visibility value');
        return false;
      }
      if (typeof settingsToValidate.aiPreferences.autoClassify !== 'boolean') {
        toast.error('Invalid AI auto-classify value');
        return false;
      }
      if (typeof settingsToValidate.aiPreferences.enableSuggestions !== 'boolean') {
        toast.error('Invalid AI suggestions value');
        return false;
      }
      if (typeof settingsToValidate.gstDefaults.enableReverseCharge !== 'boolean') {
        toast.error('Invalid GST reverse charge value');
        return false;
      }
      if (typeof settingsToValidate.gstDefaults.autoReconciliation !== 'boolean') {
        toast.error('Invalid GST auto-reconciliation value');
        return false;
      }
      if (typeof settingsToValidate.syncSettings.enableCloudSync !== 'boolean') {
        toast.error('Invalid cloud sync value');
        return false;
      }

      // Validate enum values exist
      if (!Object.values(Theme).includes(settingsToValidate.theme)) {
        toast.error('Invalid theme value');
        return false;
      }
      if (!Object.values(Language).includes(settingsToValidate.language)) {
        toast.error('Invalid language value');
        return false;
      }
      if (!Object.values(Layout).includes(settingsToValidate.layout)) {
        toast.error('Invalid layout value');
        return false;
      }
      if (!Object.values(DateFormat).includes(settingsToValidate.dateFormat)) {
        toast.error('Invalid date format value');
        return false;
      }
      if (!Object.values(NumberFormat).includes(settingsToValidate.numberFormat)) {
        toast.error('Invalid number format value');
        return false;
      }
      if (!Object.values(SidebarPosition).includes(settingsToValidate.sidebarPosition)) {
        toast.error('Invalid sidebar position value');
        return false;
      }
      if (!Object.values(SidebarMode).includes(settingsToValidate.sidebarMode)) {
        toast.error('Invalid sidebar mode value');
        return false;
      }
      if (!Object.values(SidebarTransition).includes(settingsToValidate.sidebarTransition)) {
        toast.error('Invalid sidebar transition value');
        return false;
      }

      return true;
    } catch (error) {
      toast.error('Settings validation failed');
      console.error('Settings validation error:', error);
      return false;
    }
  };

  // Auto-save settings on change with instant feedback
  useEffect(() => {
    if (!validateSettings(settings)) return;
    const langValue = settings.language === Language.english ? 'en' : 'ta';
    onLanguageChange(langValue);
    const save = async () => {
      try {
        if (isAdmin && selectedCompanyId) {
          await saveCompanySettings.mutateAsync({ companyId: selectedCompanyId, settings });
        } else {
          await saveUserSettings.mutateAsync(settings);
        }
        toast.success('Settings saved and applied instantly');
        window.dispatchEvent(new CustomEvent('hayfin-notification', {
          detail: {
            type: 'success',
            title: 'Settings Updated',
            message: 'Your settings were saved and applied instantly.',
          }
        }));
      } catch (error: any) {
        toast.error(`Failed to save settings: ${error.message || 'Unknown error'}`);
      }
    };
    save();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings]);

  const t = language === 'en' ? {
    title: 'Settings',
    subtitle: 'Configure system preferences and options',
    adminMode: 'Primary Owner / Administrator',
    adminModeDesc: 'You have full access to all configuration, activation, and system settings',
    endUserMode: 'End User',
    endUserModeDesc: 'You can customize your personal preferences only',
    general: 'General',
    permissions: 'Permissions',
    gst: 'GST Configuration',
    reports: 'Reports',
    ai: 'AI Settings',
    custom: 'Custom Settings',
    design: 'Design & Layout',
    pwaInstall: 'Install App',
    theme: 'Theme',
    themeDesc: 'Select your preferred theme',
    languageLabel: 'Language',
    languageDesc: 'Choose your preferred language',
    english: 'English',
    tamil: 'Tamil',
    gstRate: 'Default GST Rate (%)',
    reportFormat: 'Default Report Format',
    aiThreshold: 'AI Confidence Threshold (%)',
    autoPost: 'Auto-post transactions',
    autoPostDesc: 'Automatically post transactions above confidence threshold',
    notifications: 'Enable notifications',
    notificationsDesc: 'Receive system notifications',
    auditLog: 'Enable audit log',
    auditLogDesc: 'Track all system changes',
    saveSettings: 'Save Settings',
    saving: 'Saving...',
    roleManagement: 'Role Management',
    roleDesc: 'Configure user roles and permissions',
    adminOnly: 'Admin-only feature',
    layout: 'Dashboard Layout',
    layoutDesc: 'Choose your preferred dashboard layout',
    dateFormat: 'Date Format',
    numberFormat: 'Number Format',
    dataImport: 'Data Import Formats',
    salesImport: 'Sales Module Import',
    purchasesImport: 'Purchases Module Import',
    hrImport: 'HR Module Import',
    crmImport: 'CRM Module Import',
    financeImport: 'Finance Module Import',
    reverseCharge: 'Enable Reverse Charge',
    autoReconciliation: 'Auto Reconciliation',
    cloudSync: 'Enable Cloud Auto-Sync',
    cloudSyncDesc: 'Real-time synchronization across all devices and sessions',
    syncFrequency: 'Sync Frequency (minutes)',
    syncFrequencyDesc: 'How often to sync data automatically',
    sidebarVisible: 'Show Sidebar by Default',
    sidebarDesc: 'Keep sidebar expanded on desktop',
    aiAutoClassify: 'Auto-classify transactions',
    aiSuggestions: 'Enable AI suggestions',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    default: 'Default',
    compact: 'Compact',
    expanded: 'Expanded',
    indian: 'Indian (1,00,000)',
    international: 'International (100,000)',
    cloudSyncActive: 'Cloud Sync Active',
    cloudSyncInactive: 'Cloud Sync Disabled',
    multiDevice: 'Multi-device synchronized',
    instantUpdates: 'Instant collaboration updates',
    sidebarPosition: 'Sidebar Position',
    sidebarPositionDesc: 'Choose where the sidebar appears',
    left: 'Left',
    right: 'Right',
    sidebarMode: 'Sidebar Mode',
    sidebarModeDesc: 'Default sidebar display mode',
    collapsed: 'Collapsed',
    auto: 'Auto',
    sidebarTransition: 'Sidebar Transition',
    sidebarTransitionDesc: 'Animation style for sidebar',
    smooth: 'Smooth',
    instant: 'Instant',
    customTransition: 'Custom',
    designCustomization: 'Design Customization',
    designDesc: 'Customize the appearance and behavior of the interface',
    colorScheme: 'Color Scheme',
    colorSchemeDesc: 'Choose your preferred color theme',
    advancedConfig: 'Advanced Configuration',
    advancedConfigDesc: 'Company-wide settings and advanced options (Admin only)',
  } : {
    title: 'அமைப்புகள்',
    subtitle: 'அமைப்பு விருப்பத்தேர்வுகள் மற்றும் விருப்பங்களை கட்டமைக்கவும்',
    adminMode: 'முதன்மை உரிமையாளர் / நிர்வாகி',
    adminModeDesc: 'அனைத்து கட்டமைப்பு, செயல்படுத்தல் மற்றும் அமைப்பு அமைப்புகளுக்கும் உங்களுக்கு முழு அணுகல் உள்ளது',
    endUserMode: 'இறுதி பயனர்',
    endUserModeDesc: 'உங்கள் தனிப்பட்ட விருப்பத்தேர்வுகளை மட்டும் நீங்கள் தனிப்பயனாக்கலாம்',
    general: 'பொது',
    permissions: 'அனுமதிகள்',
    gst: 'GST கட்டமைப்பு',
    reports: 'அறிக்கைகள்',
    ai: 'AI அமைப்புகள்',
    custom: 'தனிப்பயன் அமைப்புகள்',
    design: 'வடிவமைப்பு & அமைப்பு',
    pwaInstall: 'பயன்பாட்டை நிறுவவும்',
    theme: 'தீம்',
    themeDesc: 'உங்கள் விருப்பமான தீமைத் தேர்ந்தெடுக்கவும்',
    languageLabel: 'மொழி',
    languageDesc: 'உங்கள் விருப்பமான மொழியைத் தேர்வு செய்யவும்',
    english: 'ஆங்கிலம்',
    tamil: 'தமிழ்',
    gstRate: 'இயல்புநிலை GST விகிதம் (%)',
    reportFormat: 'இயல்புநிலை அறிக்கை வடிவம்',
    aiThreshold: 'AI நம்பிக்கை வரம்பு (%)',
    autoPost: 'தானாக பரிவர்த்தனைகளை இடுகையிடவும்',
    autoPostDesc: 'நம்பிக்கை வரம்புக்கு மேல் பரிவர்த்தனைகளை தானாக இடுகையிடவும்',
    notifications: 'அறிவிப்புகளை இயக்கவும்',
    notificationsDesc: 'அமைப்பு அறிவிப்புகளைப் பெறவும்',
    auditLog: 'தணிக்கை பதிவை இயக்கவும்',
    auditLogDesc: 'அனைத்து அமைப்பு மாற்றங்களையும் கண்காணிக்கவும்',
    saveSettings: 'அமைப்புகளை சேமிக்கவும்',
    saving: 'சேமிக்கிறது...',
    roleManagement: 'பங்கு மேலாண்மை',
    roleDesc: 'பயனர் பாத்திரங்கள் மற்றும் அனுமதிகளை கட்டமைக்கவும்',
    adminOnly: 'நிர்வாகி மட்டும் அம்சம்',
    layout: 'டாஷ்போர்டு அமைப்பு',
    layoutDesc: 'உங்கள் விருப்பமான டாஷ்போர்டு அமைப்பைத் தேர்வு செய்யவும்',
    dateFormat: 'தேதி வடிவம்',
    numberFormat: 'எண் வடிவம்',
    dataImport: 'தரவு இறக்குமதி வடிவங்கள்',
    salesImport: 'விற்பனை தொகுதி இறக்குமதி',
    purchasesImport: 'கொள்முதல் தொகுதி இறக்குமதி',
    hrImport: 'HR தொகுதி இறக்குமதி',
    crmImport: 'CRM தொகுதி இறக்குமதி',
    financeImport: 'நிதி தொகுதி இறக்குமதி',
    reverseCharge: 'தலைகீழ் கட்டணத்தை இயக்கவும்',
    autoReconciliation: 'தானியங்கு சமரசம்',
    cloudSync: 'கிளவுட் தானியங்கி ஒத்திசைவை இயக்கவும்',
    cloudSyncDesc: 'அனைத்து சாதனங்கள் மற்றும் அமர்வுகளில் நேரடி ஒத்திசைவு',
    syncFrequency: 'ஒத்திசைவு அதிர்வெண் (நிமிடங்கள்)',
    syncFrequencyDesc: 'தரவை தானாக எவ்வளவு அடிக்கடி ஒத்திசைக்க வேண்டும்',
    sidebarVisible: 'இயல்புநிலையாக பக்கப்பட்டியைக் காட்டு',
    sidebarDesc: 'டெஸ்க்டாப்பில் பக்கப்பட்டியை விரிவாக வைத்திருக்கவும்',
    aiAutoClassify: 'பரிவர்த்தனைகளை தானாக வகைப்படுத்தவும்',
    aiSuggestions: 'AI பரிந்துரைகளை இயக்கவும்',
    light: 'வெளிச்சம்',
    dark: 'இருள்',
    system: 'அமைப்பு',
    default: 'இயல்புநிலை',
    compact: 'சுருக்கமான',
    expanded: 'விரிவாக்கப்பட்ட',
    indian: 'இந்திய (1,00,000)',
    international: 'சர்வதேச (100,000)',
    cloudSyncActive: 'கிளவுட் ஒத்திசைவு செயலில்',
    cloudSyncInactive: 'கிளவுட் ஒத்திசைவு முடக்கப்பட்டது',
    multiDevice: 'பல-சாதன ஒத்திசைக்கப்பட்டது',
    instantUpdates: 'உடனடி ஒத்துழைப்பு புதுப்பிப்புகள்',
    sidebarPosition: 'பக்கப்பட்டி நிலை',
    sidebarPositionDesc: 'பக்கப்பட்டி எங்கு தோன்றும் என்பதைத் தேர்வு செய்யவும்',
    left: 'இடது',
    right: 'வலது',
    sidebarMode: 'பக்கப்பட்டி முறை',
    sidebarModeDesc: 'இயல்புநிலை பக்கப்பட்டி காட்சி முறை',
    collapsed: 'சுருக்கப்பட்ட',
    auto: 'தானியங்கி',
    sidebarTransition: 'பக்கப்பட்டி மாற்றம்',
    sidebarTransitionDesc: 'பக்கப்பட்டிக்கான அனிமேஷன் பாணி',
    smooth: 'மென்மையான',
    instant: 'உடனடி',
    customTransition: 'தனிப்பயன்',
    designCustomization: 'வடிவமைப்பு தனிப்பயனாக்கம்',
    designDesc: 'இடைமுகத்தின் தோற்றம் மற்றும் நடத்தையை தனிப்பயனாக்கவும்',
    colorScheme: 'வண்ண திட்டம்',
    colorSchemeDesc: 'உங்கள் விருப்பமான வண்ண தீமைத் தேர்வு செய்யவும்',
    advancedConfig: 'மேம்பட்ட கட்டமைப்பு',
    advancedConfigDesc: 'நிறுவன அளவிலான அமைப்புகள் மற்றும் மேம்பட்ட விருப்பங்கள் (நிர்வாகி மட்டும்)',
  };

  const cloudSyncEnabled = settings.syncSettings.enableCloudSync;
  const isSaving = saveUserSettings.isPending || saveCompanySettings.isPending;

  return (
    <div className="container mx-auto p-4 sm:p-6 space-y-6 max-w-7xl">
      {/* Enhanced Admin/Owner Indicator Banner */}
      {isAdmin && (
        <Alert className="border-2 border-primary bg-primary/10 shadow-lg">
          <Crown className="h-5 w-5 text-primary animate-pulse" />
          <AlertDescription className="flex flex-col sm:flex-row sm:items-center gap-2">
            <span className="font-bold text-lg text-primary">{t.adminMode}</span>
            <span className="text-sm text-muted-foreground">• {t.adminModeDesc}</span>
          </AlertDescription>
        </Alert>
      )}

      {!isAdmin && (
        <Alert className="border-muted bg-muted/50">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <span className="font-semibold">{t.endUserMode}</span>
            <span className="text-sm text-muted-foreground ml-2">• {t.endUserModeDesc}</span>
          </AlertDescription>
        </Alert>
      )}

      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-foreground">{t.title}</h2>
            {cloudSyncEnabled ? (
              <Badge variant="default" className="flex items-center gap-1">
                <Cloud className="h-3 w-3 cloud-sync-indicator" />
                {t.cloudSyncActive}
              </Badge>
            ) : (
              <Badge variant="outline" className="flex items-center gap-1">
                <CloudOff className="h-3 w-3" />
                {t.cloudSyncInactive}
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground">{t.subtitle}</p>
          {cloudSyncEnabled && (
            <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
              <CheckCircle2 className="h-3 w-3 text-green-600" />
              <span>{t.multiDevice} • {t.instantUpdates}</span>
            </div>
          )}
        </div>
        {isSaving && (
          <Button disabled>
            <Save className="mr-2 h-4 w-4 animate-spin" />
            {t.saving}
          </Button>
        )}
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-7">
          <TabsTrigger value="general">
            <SettingsIcon className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t.general}</span>
          </TabsTrigger>
          <TabsTrigger value="design">
            <Palette className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t.design}</span>
          </TabsTrigger>
          <TabsTrigger value="pwa-install">
            <Download className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t.pwaInstall}</span>
          </TabsTrigger>
          {isAdmin && (
            <>
              <TabsTrigger value="permissions">
                <Shield className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">{t.permissions}</span>
              </TabsTrigger>
              <TabsTrigger value="gst">
                <FileText className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">{t.gst}</span>
              </TabsTrigger>
              <TabsTrigger value="ai">
                <Brain className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">{t.ai}</span>
              </TabsTrigger>
              <TabsTrigger value="custom">
                <Globe className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">{t.custom}</span>
              </TabsTrigger>
            </>
          )}
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.general}</CardTitle>
              <CardDescription>{t.subtitle}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>{t.languageLabel}</Label>
                <Select
                  value={settings.language}
                  onValueChange={(value) => setSettings({
                    ...settings,
                    language: value as Language
                  })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={Language.english}>{t.english}</SelectItem>
                    <SelectItem value={Language.tamil}>{t.tamil}</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">{t.languageDesc}</p>
              </div>

              <Separator />

              <div className="space-y-4 p-4 bg-muted/50 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="flex items-center gap-2">
                      <Cloud className="h-4 w-4" />
                      {t.cloudSync}
                    </Label>
                    <p className="text-xs text-muted-foreground">{t.cloudSyncDesc}</p>
                  </div>
                  <Switch
                    checked={settings.syncSettings.enableCloudSync}
                    onCheckedChange={(checked) => setSettings({
                      ...settings,
                      syncSettings: { ...settings.syncSettings, enableCloudSync: checked }
                    })}
                  />
                </div>

                {settings.syncSettings.enableCloudSync && (
                  <>
                    <Separator />
                    <div className="space-y-2">
                      <Label>{t.syncFrequency}</Label>
                      <Input
                        type="number"
                        min="1"
                        max="1440"
                        value={Number(settings.syncSettings.syncFrequency)}
                        onChange={(e) => setSettings({
                          ...settings,
                          syncSettings: {
                            ...settings.syncSettings,
                            syncFrequency: BigInt(Math.max(1, parseInt(e.target.value) || 60))
                          }
                        })}
                      />
                      <p className="text-xs text-muted-foreground">{t.syncFrequencyDesc}</p>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="design" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.designCustomization}</CardTitle>
              <CardDescription>{t.designDesc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>{t.theme}</Label>
                <Select
                  value={settings.theme}
                  onValueChange={(value) => setSettings({
                    ...settings,
                    theme: value as Theme
                  })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={Theme.light}>{t.light}</SelectItem>
                    <SelectItem value={Theme.dark}>{t.dark}</SelectItem>
                    <SelectItem value={Theme.systemTheme}>{t.system}</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">{t.themeDesc}</p>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>{t.layout}</Label>
                <Select
                  value={settings.layout}
                  onValueChange={(value) => setSettings({
                    ...settings,
                    layout: value as Layout
                  })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={Layout.defaultLayout}>{t.default}</SelectItem>
                    <SelectItem value={Layout.compact}>{t.compact}</SelectItem>
                    <SelectItem value={Layout.expanded}>{t.expanded}</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">{t.layoutDesc}</p>
              </div>

              <Separator />

              <div className="space-y-4 p-4 bg-muted/50 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <Smartphone className="h-4 w-4" />
                  <h3 className="font-semibold">Sidebar Configuration</h3>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>{t.sidebarVisible}</Label>
                    <p className="text-xs text-muted-foreground">{t.sidebarDesc}</p>
                  </div>
                  <Switch
                    checked={settings.sidebarVisible}
                    onCheckedChange={(checked) => setSettings({ ...settings, sidebarVisible: checked })}
                  />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label>{t.sidebarPosition}</Label>
                  <Select
                    value={settings.sidebarPosition}
                    onValueChange={(value) => setSettings({
                      ...settings,
                      sidebarPosition: value as SidebarPosition
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={SidebarPosition.left}>{t.left}</SelectItem>
                      <SelectItem value={SidebarPosition.right}>{t.right}</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">{t.sidebarPositionDesc}</p>
                </div>

                <div className="space-y-2">
                  <Label>{t.sidebarMode}</Label>
                  <Select
                    value={settings.sidebarMode}
                    onValueChange={(value) => setSettings({
                      ...settings,
                      sidebarMode: value as SidebarMode
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={SidebarMode.expanded}>{t.expanded}</SelectItem>
                      <SelectItem value={SidebarMode.collapsed}>{t.collapsed}</SelectItem>
                      <SelectItem value={SidebarMode.auto}>{t.auto}</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">{t.sidebarModeDesc}</p>
                </div>

                <div className="space-y-2">
                  <Label>{t.sidebarTransition}</Label>
                  <Select
                    value={settings.sidebarTransition}
                    onValueChange={(value) => setSettings({
                      ...settings,
                      sidebarTransition: value as SidebarTransition
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={SidebarTransition.smooth}>{t.smooth}</SelectItem>
                      <SelectItem value={SidebarTransition.instant}>{t.instant}</SelectItem>
                      <SelectItem value={SidebarTransition.custom}>{t.customTransition}</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">{t.sidebarTransitionDesc}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pwa-install" className="space-y-4">
          <PWAInstallationGuide language={language} />
        </TabsContent>

        {isAdmin && (
          <>
            <TabsContent value="permissions" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    {t.roleManagement}
                  </CardTitle>
                  <CardDescription>{t.roleDesc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Alert>
                    <Crown className="h-4 w-4" />
                    <AlertDescription>
                      {t.advancedConfig}
                    </AlertDescription>
                  </Alert>
                  <p className="text-muted-foreground mt-4">Role management interface will be implemented here.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="gst" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    {t.gst}
                  </CardTitle>
                  <CardDescription>{t.advancedConfigDesc}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>{t.gstRate}</Label>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={Number(settings.gstDefaults.defaultRate)}
                      onChange={(e) => setSettings({
                        ...settings,
                        gstDefaults: {
                          ...settings.gstDefaults,
                          defaultRate: BigInt(Math.max(0, parseInt(e.target.value) || 0))
                        }
                      })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>{t.reverseCharge}</Label>
                    </div>
                    <Switch
                      checked={settings.gstDefaults.enableReverseCharge}
                      onCheckedChange={(checked) => setSettings({
                        ...settings,
                        gstDefaults: { ...settings.gstDefaults, enableReverseCharge: checked }
                      })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>{t.autoReconciliation}</Label>
                    </div>
                    <Switch
                      checked={settings.gstDefaults.autoReconciliation}
                      onCheckedChange={(checked) => setSettings({
                        ...settings,
                        gstDefaults: { ...settings.gstDefaults, autoReconciliation: checked }
                      })}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="ai" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-primary" />
                    {t.ai}
                  </CardTitle>
                  <CardDescription>{t.advancedConfigDesc}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>{t.aiThreshold}</Label>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={Number(settings.aiPreferences.confidenceThreshold)}
                      onChange={(e) => setSettings({
                        ...settings,
                        aiPreferences: {
                          ...settings.aiPreferences,
                          confidenceThreshold: BigInt(Math.max(0, Math.min(100, parseInt(e.target.value) || 0)))
                        }
                      })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>{t.aiAutoClassify}</Label>
                    </div>
                    <Switch
                      checked={settings.aiPreferences.autoClassify}
                      onCheckedChange={(checked) => setSettings({
                        ...settings,
                        aiPreferences: { ...settings.aiPreferences, autoClassify: checked }
                      })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>{t.aiSuggestions}</Label>
                    </div>
                    <Switch
                      checked={settings.aiPreferences.enableSuggestions}
                      onCheckedChange={(checked) => setSettings({
                        ...settings,
                        aiPreferences: { ...settings.aiPreferences, enableSuggestions: checked }
                      })}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="custom" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>{t.reports}</CardTitle>
                  <CardDescription>{t.advancedConfigDesc}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>{t.dateFormat}</Label>
                    <Select
                      value={settings.dateFormat}
                      onValueChange={(value) => setSettings({
                        ...settings,
                        dateFormat: value as DateFormat
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={DateFormat.ddmmyyyy}>DD/MM/YYYY</SelectItem>
                        <SelectItem value={DateFormat.mmddyyyy}>MM/DD/YYYY</SelectItem>
                        <SelectItem value={DateFormat.yyyymmdd}>YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>{t.numberFormat}</Label>
                    <Select
                      value={settings.numberFormat}
                      onValueChange={(value) => setSettings({
                        ...settings,
                        numberFormat: value as NumberFormat
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={NumberFormat.indian}>{t.indian}</SelectItem>
                        <SelectItem value={NumberFormat.international}>{t.international}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{t.dataImport}</CardTitle>
                  <CardDescription>{t.advancedConfigDesc}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>{t.salesImport}</Label>
                    <Select
                      value={settings.moduleImports.sales}
                      onValueChange={(value) => setSettings({
                        ...settings,
                        moduleImports: {
                          ...settings.moduleImports,
                          sales: value as ImportFormat
                        }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={ImportFormat.csv}>CSV</SelectItem>
                        <SelectItem value={ImportFormat.excel}>Excel</SelectItem>
                        <SelectItem value={ImportFormat.json}>JSON</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>{t.purchasesImport}</Label>
                    <Select
                      value={settings.moduleImports.purchases}
                      onValueChange={(value) => setSettings({
                        ...settings,
                        moduleImports: {
                          ...settings.moduleImports,
                          purchases: value as ImportFormat
                        }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={ImportFormat.csv}>CSV</SelectItem>
                        <SelectItem value={ImportFormat.excel}>Excel</SelectItem>
                        <SelectItem value={ImportFormat.json}>JSON</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>{t.hrImport}</Label>
                    <Select
                      value={settings.moduleImports.hr}
                      onValueChange={(value) => setSettings({
                        ...settings,
                        moduleImports: {
                          ...settings.moduleImports,
                          hr: value as ImportFormat
                        }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={ImportFormat.csv}>CSV</SelectItem>
                        <SelectItem value={ImportFormat.excel}>Excel</SelectItem>
                        <SelectItem value={ImportFormat.json}>JSON</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>{t.crmImport}</Label>
                    <Select
                      value={settings.moduleImports.crm}
                      onValueChange={(value) => setSettings({
                        ...settings,
                        moduleImports: {
                          ...settings.moduleImports,
                          crm: value as ImportFormat
                        }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={ImportFormat.csv}>CSV</SelectItem>
                        <SelectItem value={ImportFormat.excel}>Excel</SelectItem>
                        <SelectItem value={ImportFormat.json}>JSON</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>{t.financeImport}</Label>
                    <Select
                      value={settings.moduleImports.finance}
                      onValueChange={(value) => setSettings({
                        ...settings,
                        moduleImports: {
                          ...settings.moduleImports,
                          finance: value as ImportFormat
                        }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={ImportFormat.csv}>CSV</SelectItem>
                        <SelectItem value={ImportFormat.excel}>Excel</SelectItem>
                        <SelectItem value={ImportFormat.json}>JSON</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </>
        )}
      </Tabs>
    </div>
  );
}
