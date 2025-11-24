import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Lock, Unlock, Key, Calendar, CheckCircle, XCircle, AlertCircle, Copy, Plus, ShieldAlert, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import type { Company, SubscriptionPlan } from '../backend';
import {
  useGetCompanySubscriptionStatus,
  useActivateSubscription,
  useCreateActivationKey,
  useGetAllActivationKeys,
  useGetAllCompanySubscriptions,
  useDeactivateActivationKey,
  useExtendSubscription,
} from '../hooks/useQueries';

interface SubscriptionManagementViewProps {
  companies: Company[];
  selectedCompanyId: string | null;
  onSelectCompany: (id: string | null) => void;
  isAdmin: boolean;
  language: 'en' | 'ta';
}

const translations = {
  en: {
    title: 'Subscription Management',
    subtitle: 'Manage subscription plans and activation keys',
    selectCompany: 'Select Company',
    currentStatus: 'Current Subscription Status',
    plan: 'Plan',
    status: 'Status',
    activatedAt: 'Activated',
    expiresAt: 'Expires',
    active: 'Active',
    inactive: 'Inactive',
    expired: 'Expired',
    trial: 'Trial (Free)',
    standard: 'Standard (₹999/month)',
    pro: 'Pro (₹2999/month)',
    enterprise: 'Enterprise (Custom)',
    activateSubscription: 'Activate Subscription',
    enterActivationKey: 'Enter Activation Key',
    activationKey: 'Activation Key',
    activate: 'Activate',
    activating: 'Activating...',
    adminPanel: 'Admin Panel',
    createKey: 'Create Activation Key (Manual Entry)',
    manageKeys: 'Manage Keys',
    manageSubscriptions: 'Manage Subscriptions',
    selectPlan: 'Select Plan',
    expirationDate: 'Expiration Date (Optional)',
    create: 'Create',
    creating: 'Creating...',
    keyCreated: 'Key Created',
    copyKey: 'Copy Key',
    keyCopied: 'Key copied to clipboard',
    allKeys: 'All Activation Keys (Admin Only)',
    key: 'Key',
    company: 'Company',
    createdAt: 'Created',
    isActive: 'Active',
    actions: 'Actions',
    deactivate: 'Deactivate',
    allSubscriptions: 'All Company Subscriptions',
    extend: 'Extend',
    newExpirationDate: 'New Expiration Date',
    extending: 'Extending...',
    noSubscription: 'No Active Subscription',
    trialMode: 'Trial Mode - View Only',
    upgradePrompt: 'Upgrade to unlock full features',
    viewOnly: 'View Only',
    unlockFeatures: 'Unlock Features',
    planComparison: 'Plan Comparison',
    trialFeatures: 'Basic viewing access',
    standardFeatures: 'Full ERP features, 1 company',
    proFeatures: 'Advanced features, unlimited companies',
    enterpriseFeatures: 'Custom solutions, dedicated support',
    contactAdmin: 'Contact admin for activation key',
    manualKeyEntry: 'Enter Activation Code Manually',
    keyCodeLabel: 'Activation Code',
    keyCodePlaceholder: 'Enter unique activation code',
    adminOnlyNotice: 'Activation codes are manually created by the admin and remain private.',
    userActivationNotice: 'Activation codes are issued by the admin. Enter your code below to activate.',
    securityNotice: 'For security, activation codes are only visible to the admin who creates them.',
    keyRequired: 'Activation code is required',
    showKey: 'Show Key',
    hideKey: 'Hide Key',
    keyHidden: '••••••••••••',
  },
  ta: {
    title: 'சந்தா மேலாண்மை',
    subtitle: 'சந்தா திட்டங்கள் மற்றும் செயல்படுத்தும் விசைகளை நிர்வகிக்கவும்',
    selectCompany: 'நிறுவனத்தைத் தேர்ந்தெடுக்கவும்',
    currentStatus: 'தற்போதைய சந்தா நிலை',
    plan: 'திட்டம்',
    status: 'நிலை',
    activatedAt: 'செயல்படுத்தப்பட்டது',
    expiresAt: 'காலாவதியாகிறது',
    active: 'செயலில்',
    inactive: 'செயலற்றது',
    expired: 'காலாவதியானது',
    trial: 'சோதனை (இலவசம்)',
    standard: 'நிலையான (₹999/மாதம்)',
    pro: 'புரோ (₹2999/மாதம்)',
    enterprise: 'நிறுவனம் (தனிப்பயன்)',
    activateSubscription: 'சந்தாவை செயல்படுத்து',
    enterActivationKey: 'செயல்படுத்தும் விசையை உள்ளிடவும்',
    activationKey: 'செயல்படுத்தும் விசை',
    activate: 'செயல்படுத்து',
    activating: 'செயல்படுத்துகிறது...',
    adminPanel: 'நிர்வாக பேனல்',
    createKey: 'செயல்படுத்தும் விசையை உருவாக்கு (கைமுறை உள்ளீடு)',
    manageKeys: 'விசைகளை நிர்வகிக்கவும்',
    manageSubscriptions: 'சந்தாக்களை நிர்வகிக்கவும்',
    selectPlan: 'திட்டத்தைத் தேர்ந்தெடுக்கவும்',
    expirationDate: 'காலாவதி தேதி (விருப்பமானது)',
    create: 'உருவாக்கு',
    creating: 'உருவாக்குகிறது...',
    keyCreated: 'விசை உருவாக்கப்பட்டது',
    copyKey: 'விசையை நகலெடுக்கவும்',
    keyCopied: 'விசை கிளிப்போர்டுக்கு நகலெடுக்கப்பட்டது',
    allKeys: 'அனைத்து செயல்படுத்தும் விசைகள் (நிர்வாகி மட்டும்)',
    key: 'விசை',
    company: 'நிறுவனம்',
    createdAt: 'உருவாக்கப்பட்டது',
    isActive: 'செயலில்',
    actions: 'செயல்கள்',
    deactivate: 'செயலிழக்கச் செய்',
    allSubscriptions: 'அனைத்து நிறுவன சந்தாக்கள்',
    extend: 'நீட்டிக்கவும்',
    newExpirationDate: 'புதிய காலாவதி தேதி',
    extending: 'நீட்டிக்கிறது...',
    noSubscription: 'செயலில் உள்ள சந்தா இல்லை',
    trialMode: 'சோதனை பயன்முறை - பார்வை மட்டும்',
    upgradePrompt: 'முழு அம்சங்களைத் திறக்க மேம்படுத்தவும்',
    viewOnly: 'பார்வை மட்டும்',
    unlockFeatures: 'அம்சங்களைத் திறக்கவும்',
    planComparison: 'திட்ட ஒப்பீடு',
    trialFeatures: 'அடிப்படை பார்வை அணுகல்',
    standardFeatures: 'முழு ERP அம்சங்கள், 1 நிறுவனம்',
    proFeatures: 'மேம்பட்ட அம்சங்கள், வரம்பற்ற நிறுவனங்கள்',
    enterpriseFeatures: 'தனிப்பயன் தீர்வுகள், அர்ப்பணிப்பு ஆதரவு',
    contactAdmin: 'செயல்படுத்தும் விசைக்கு நிர்வாகியைத் தொடர்பு கொள்ளவும்',
    manualKeyEntry: 'செயல்படுத்தும் குறியீட்டை கைமுறையாக உள்ளிடவும்',
    keyCodeLabel: 'செயல்படுத்தும் குறியீடு',
    keyCodePlaceholder: 'தனிப்பட்ட செயல்படுத்தும் குறியீட்டை உள்ளிடவும்',
    adminOnlyNotice: 'செயல்படுத்தும் குறியீடுகள் நிர்வாகியால் கைமுறையாக உருவாக்கப்பட்டு தனிப்பட்டதாக இருக்கும்.',
    userActivationNotice: 'செயல்படுத்தும் குறியீடுகள் நிர்வாகியால் வழங்கப்படுகின்றன. செயல்படுத்த உங்கள் குறியீட்டை கீழே உள்ளிடவும்.',
    securityNotice: 'பாதுகாப்புக்காக, செயல்படுத்தும் குறியீடுகள் அவற்றை உருவாக்கும் நிர்வாகிக்கு மட்டுமே தெரியும்.',
    keyRequired: 'செயல்படுத்தும் குறியீடு தேவை',
    showKey: 'விசையைக் காட்டு',
    hideKey: 'விசையை மறை',
    keyHidden: '••••••••••••',
  },
};

const planLabels = {
  trial: { en: 'Trial', ta: 'சோதனை' },
  standard: { en: 'Standard', ta: 'நிலையான' },
  pro: { en: 'Pro', ta: 'புரோ' },
  enterprise: { en: 'Enterprise', ta: 'நிறுவனம்' },
};

export default function SubscriptionManagementView({
  companies,
  selectedCompanyId,
  onSelectCompany,
  isAdmin,
  language,
}: SubscriptionManagementViewProps) {
  const t = translations[language];
  const [activationKey, setActivationKey] = useState('');
  const [newKeyCode, setNewKeyCode] = useState('');
  const [newKeyPlan, setNewKeyPlan] = useState<SubscriptionPlan>('standard' as SubscriptionPlan);
  const [newKeyExpiration, setNewKeyExpiration] = useState('');
  const [createdKey, setCreatedKey] = useState<string | null>(null);
  const [extendCompanyId, setExtendCompanyId] = useState<string | null>(null);
  const [extendDate, setExtendDate] = useState('');
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set());

  const { data: subscriptionStatus } = useGetCompanySubscriptionStatus(selectedCompanyId);
  const activateSubscriptionMutation = useActivateSubscription();
  const createKeyMutation = useCreateActivationKey();
  const { data: allKeys = [] } = useGetAllActivationKeys();
  const { data: allSubscriptions = [] } = useGetAllCompanySubscriptions();
  const deactivateKeyMutation = useDeactivateActivationKey();
  const extendSubscriptionMutation = useExtendSubscription();

  const handleActivate = async () => {
    if (!selectedCompanyId || !activationKey.trim()) {
      toast.error(language === 'en' ? 'Please enter an activation key' : 'செயல்படுத்தும் விசையை உள்ளிடவும்');
      return;
    }

    await activateSubscriptionMutation.mutateAsync({
      companyId: selectedCompanyId,
      key: activationKey.trim(),
    });
    setActivationKey('');
  };

  const handleCreateKey = async () => {
    if (!selectedCompanyId) {
      toast.error(language === 'en' ? 'Please select a company' : 'நிறுவனத்தைத் தேர்ந்தெடுக்கவும்');
      return;
    }

    if (!newKeyCode.trim()) {
      toast.error(t.keyRequired);
      return;
    }

    const expiresAt = newKeyExpiration ? BigInt(new Date(newKeyExpiration).getTime() * 1000000) : null;

    await createKeyMutation.mutateAsync({
      key: newKeyCode.trim(),
      companyId: selectedCompanyId,
      plan: newKeyPlan,
      expiresAt,
    });

    setCreatedKey(newKeyCode.trim());
    setNewKeyCode('');
    setNewKeyExpiration('');
  };

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    toast.success(t.keyCopied);
  };

  const handleExtendSubscription = async () => {
    if (!extendCompanyId || !extendDate) {
      toast.error(language === 'en' ? 'Please select company and date' : 'நிறுவனம் மற்றும் தேதியைத் தேர்ந்தெடுக்கவும்');
      return;
    }

    const newExpiresAt = BigInt(new Date(extendDate).getTime() * 1000000);
    await extendSubscriptionMutation.mutateAsync({
      companyId: extendCompanyId,
      newExpiresAt,
    });
    setExtendCompanyId(null);
    setExtendDate('');
  };

  const toggleKeyVisibility = (key: string) => {
    setVisibleKeys(prev => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };

  const formatDate = (timestamp: bigint) => {
    return new Date(Number(timestamp) / 1000000).toLocaleDateString();
  };

  const getPlanLabel = (plan: SubscriptionPlan) => {
    return planLabels[plan][language];
  };

  const isSubscriptionActive = subscriptionStatus?.isActive && 
    (!subscriptionStatus.expiresAt || Number(subscriptionStatus.expiresAt) > Date.now() * 1000000);

  return (
    <div className="w-full h-full overflow-auto">
      <div className="container mx-auto p-4 sm:p-6 space-y-6 max-w-7xl">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{t.title}</h2>
          <p className="text-sm sm:text-base text-muted-foreground">{t.subtitle}</p>
        </div>

        {/* Company Selector */}
        {companies.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>{t.selectCompany}</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedCompanyId || ''} onValueChange={(value) => onSelectCompany(value || null)}>
                <SelectTrigger className="w-full max-w-md">
                  <SelectValue placeholder={t.selectCompany} />
                </SelectTrigger>
                <SelectContent>
                  {companies.map((company) => (
                    <SelectItem key={company.id} value={company.id}>
                      {company.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        )}

        {selectedCompanyId && (
          <Tabs defaultValue="status" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
              <TabsTrigger value="status">{t.currentStatus}</TabsTrigger>
              <TabsTrigger value="activate">{t.activateSubscription}</TabsTrigger>
              {isAdmin && <TabsTrigger value="admin">{t.adminPanel}</TabsTrigger>}
              {isAdmin && <TabsTrigger value="manage">{t.manageSubscriptions}</TabsTrigger>}
            </TabsList>

            {/* Current Status Tab */}
            <TabsContent value="status" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {isSubscriptionActive ? (
                      <Unlock className="h-5 w-5 text-green-600" />
                    ) : (
                      <Lock className="h-5 w-5 text-orange-600" />
                    )}
                    {t.currentStatus}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {subscriptionStatus ? (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-muted-foreground">{t.plan}</Label>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant={isSubscriptionActive ? 'default' : 'secondary'}>
                              {getPlanLabel(subscriptionStatus.plan)}
                            </Badge>
                          </div>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">{t.status}</Label>
                          <div className="flex items-center gap-2 mt-1">
                            {isSubscriptionActive ? (
                              <Badge variant="default" className="bg-green-600">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                {t.active}
                              </Badge>
                            ) : (
                              <Badge variant="destructive">
                                <XCircle className="h-3 w-3 mr-1" />
                                {t.expired}
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">{t.activatedAt}</Label>
                          <p className="text-sm mt-1">{formatDate(subscriptionStatus.activatedAt)}</p>
                        </div>
                        {subscriptionStatus.expiresAt && (
                          <div>
                            <Label className="text-muted-foreground">{t.expiresAt}</Label>
                            <p className="text-sm mt-1">{formatDate(subscriptionStatus.expiresAt)}</p>
                          </div>
                        )}
                      </div>
                      {!isSubscriptionActive && (
                        <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <AlertCircle className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="font-medium text-orange-900 dark:text-orange-100">{t.trialMode}</p>
                              <p className="text-sm text-orange-700 dark:text-orange-300 mt-1">{t.upgradePrompt}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-blue-900 dark:text-blue-100">{t.noSubscription}</p>
                          <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">{t.contactAdmin}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Plan Comparison */}
              <Card>
                <CardHeader>
                  <CardTitle>{t.planComparison}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="border rounded-lg p-4 space-y-2">
                      <h3 className="font-semibold">{t.trial}</h3>
                      <p className="text-sm text-muted-foreground">{t.trialFeatures}</p>
                    </div>
                    <div className="border rounded-lg p-4 space-y-2">
                      <h3 className="font-semibold">{t.standard}</h3>
                      <p className="text-sm text-muted-foreground">{t.standardFeatures}</p>
                    </div>
                    <div className="border rounded-lg p-4 space-y-2">
                      <h3 className="font-semibold">{t.pro}</h3>
                      <p className="text-sm text-muted-foreground">{t.proFeatures}</p>
                    </div>
                    <div className="border rounded-lg p-4 space-y-2">
                      <h3 className="font-semibold">{t.enterprise}</h3>
                      <p className="text-sm text-muted-foreground">{t.enterpriseFeatures}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Activate Subscription Tab */}
            <TabsContent value="activate" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Key className="h-5 w-5" />
                    {t.activateSubscription}
                  </CardTitle>
                  <CardDescription>{t.userActivationNotice}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
                    <div className="flex items-start gap-3">
                      <ShieldAlert className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-blue-700 dark:text-blue-300">{t.securityNotice}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="activationKey">{t.activationKey}</Label>
                    <Input
                      id="activationKey"
                      value={activationKey}
                      onChange={(e) => setActivationKey(e.target.value)}
                      placeholder="Enter activation code provided by admin"
                    />
                  </div>
                  <Button
                    onClick={handleActivate}
                    disabled={activateSubscriptionMutation.isPending || !activationKey.trim()}
                    className="w-full"
                  >
                    {activateSubscriptionMutation.isPending ? t.activating : t.activate}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Admin Panel Tab - ADMIN ONLY */}
            {isAdmin && (
              <TabsContent value="admin" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Plus className="h-5 w-5" />
                      {t.createKey}
                    </CardTitle>
                    <CardDescription>{t.adminOnlyNotice}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="keyCode">{t.keyCodeLabel}</Label>
                      <Input
                        id="keyCode"
                        value={newKeyCode}
                        onChange={(e) => setNewKeyCode(e.target.value)}
                        placeholder={t.keyCodePlaceholder}
                      />
                      <p className="text-xs text-muted-foreground">
                        {language === 'en' 
                          ? 'Enter a unique activation code (e.g., HAYFIN-STD-2025-ABC123)'
                          : 'தனிப்பட்ட செயல்படுத்தும் குறியீட்டை உள்ளிடவும் (எ.கா., HAYFIN-STD-2025-ABC123)'}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Label>{t.selectPlan}</Label>
                      <Select value={newKeyPlan} onValueChange={(value) => setNewKeyPlan(value as SubscriptionPlan)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="trial">{t.trial}</SelectItem>
                          <SelectItem value="standard">{t.standard}</SelectItem>
                          <SelectItem value="pro">{t.pro}</SelectItem>
                          <SelectItem value="enterprise">{t.enterprise}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="expiration">{t.expirationDate}</Label>
                      <Input
                        id="expiration"
                        type="date"
                        value={newKeyExpiration}
                        onChange={(e) => setNewKeyExpiration(e.target.value)}
                      />
                    </div>
                    <Button
                      onClick={handleCreateKey}
                      disabled={createKeyMutation.isPending || !newKeyCode.trim()}
                      className="w-full"
                    >
                      {createKeyMutation.isPending ? t.creating : t.create}
                    </Button>

                    {createdKey && (
                      <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-green-900 dark:text-green-100">{t.keyCreated}</p>
                            <p className="text-sm font-mono text-green-700 dark:text-green-300 mt-1 break-all">{createdKey}</p>
                            <p className="text-xs text-green-600 dark:text-green-400 mt-2">
                              {language === 'en' 
                                ? 'This code is private. Share it securely with the company.'
                                : 'இந்த குறியீடு தனிப்பட்டது. நிறுவனத்துடன் பாதுகாப்பாக பகிரவும்.'}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleCopyKey(createdKey)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>{t.allKeys}</CardTitle>
                    <CardDescription>
                      {language === 'en' 
                        ? 'All activation codes are private and visible only to you as admin.'
                        : 'அனைத்து செயல்படுத்தும் குறியீடுகளும் தனிப்பட்டவை மற்றும் நிர்வாகியாக உங்களுக்கு மட்டுமே தெரியும்.'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>{t.key}</TableHead>
                            <TableHead>{t.company}</TableHead>
                            <TableHead>{t.plan}</TableHead>
                            <TableHead>{t.createdAt}</TableHead>
                            <TableHead>{t.expiresAt}</TableHead>
                            <TableHead>{t.isActive}</TableHead>
                            <TableHead>{t.actions}</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {allKeys.map((key) => (
                            <TableRow key={key.key}>
                              <TableCell className="font-mono text-xs max-w-[200px]">
                                <div className="flex items-center gap-2">
                                  <span className={visibleKeys.has(key.key) ? '' : 'blur-sm select-none'}>
                                    {visibleKeys.has(key.key) ? key.key : t.keyHidden}
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6"
                                    onClick={() => toggleKeyVisibility(key.key)}
                                  >
                                    {visibleKeys.has(key.key) ? (
                                      <EyeOff className="h-3 w-3" />
                                    ) : (
                                      <Eye className="h-3 w-3" />
                                    )}
                                  </Button>
                                </div>
                              </TableCell>
                              <TableCell>{companies.find((c) => c.id === key.companyId)?.name || key.companyId}</TableCell>
                              <TableCell>
                                <Badge variant="outline">{getPlanLabel(key.plan)}</Badge>
                              </TableCell>
                              <TableCell>{formatDate(key.createdAt)}</TableCell>
                              <TableCell>{key.expiresAt ? formatDate(key.expiresAt) : '-'}</TableCell>
                              <TableCell>
                                {key.isActive ? (
                                  <Badge variant="default" className="bg-green-600">
                                    <CheckCircle className="h-3 w-3 mr-1" />
                                    {t.active}
                                  </Badge>
                                ) : (
                                  <Badge variant="secondary">
                                    <XCircle className="h-3 w-3 mr-1" />
                                    {t.inactive}
                                  </Badge>
                                )}
                              </TableCell>
                              <TableCell>
                                <div className="flex gap-2">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleCopyKey(key.key)}
                                    title="Copy key"
                                  >
                                    <Copy className="h-4 w-4" />
                                  </Button>
                                  {key.isActive && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => deactivateKeyMutation.mutate(key.key)}
                                      disabled={deactivateKeyMutation.isPending}
                                    >
                                      {t.deactivate}
                                    </Button>
                                  )}
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            )}

            {/* Manage Subscriptions Tab - ADMIN ONLY */}
            {isAdmin && (
              <TabsContent value="manage" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>{t.allSubscriptions}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>{t.company}</TableHead>
                            <TableHead>{t.plan}</TableHead>
                            <TableHead>{t.status}</TableHead>
                            <TableHead>{t.activatedAt}</TableHead>
                            <TableHead>{t.expiresAt}</TableHead>
                            <TableHead>{t.actions}</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {allSubscriptions.map(([companyId, subscription]) => {
                            const company = companies.find((c) => c.id === companyId);
                            const isActive = subscription.isActive && 
                              (!subscription.expiresAt || Number(subscription.expiresAt) > Date.now() * 1000000);
                            
                            return (
                              <TableRow key={companyId}>
                                <TableCell>{company?.name || companyId}</TableCell>
                                <TableCell>
                                  <Badge variant="outline">{getPlanLabel(subscription.plan)}</Badge>
                                </TableCell>
                                <TableCell>
                                  {isActive ? (
                                    <Badge variant="default" className="bg-green-600">
                                      <CheckCircle className="h-3 w-3 mr-1" />
                                      {t.active}
                                    </Badge>
                                  ) : (
                                    <Badge variant="destructive">
                                      <XCircle className="h-3 w-3 mr-1" />
                                      {t.expired}
                                    </Badge>
                                  )}
                                </TableCell>
                                <TableCell>{formatDate(subscription.activatedAt)}</TableCell>
                                <TableCell>{subscription.expiresAt ? formatDate(subscription.expiresAt) : '-'}</TableCell>
                                <TableCell>
                                  <Dialog>
                                    <DialogTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setExtendCompanyId(companyId)}
                                      >
                                        <Calendar className="h-4 w-4 mr-1" />
                                        {t.extend}
                                      </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                      <DialogHeader>
                                        <DialogTitle>{t.extend}</DialogTitle>
                                        <DialogDescription>
                                          {company?.name}
                                        </DialogDescription>
                                      </DialogHeader>
                                      <div className="space-y-4">
                                        <div className="space-y-2">
                                          <Label htmlFor="extendDate">{t.newExpirationDate}</Label>
                                          <Input
                                            id="extendDate"
                                            type="date"
                                            value={extendDate}
                                            onChange={(e) => setExtendDate(e.target.value)}
                                          />
                                        </div>
                                      </div>
                                      <DialogFooter>
                                        <Button
                                          onClick={handleExtendSubscription}
                                          disabled={extendSubscriptionMutation.isPending || !extendDate}
                                        >
                                          {extendSubscriptionMutation.isPending ? t.extending : t.extend}
                                        </Button>
                                      </DialogFooter>
                                    </DialogContent>
                                  </Dialog>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            )}
          </Tabs>
        )}
      </div>
    </div>
  );
}

