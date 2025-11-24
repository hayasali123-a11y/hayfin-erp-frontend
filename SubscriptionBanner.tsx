import { AlertCircle, Lock } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { SubscriptionStatus } from '../backend';

interface SubscriptionBannerProps {
  subscriptionStatus: SubscriptionStatus | null;
  onActivate: () => void;
  language: 'en' | 'ta';
}

const translations = {
  en: {
    trialMode: 'Trial Mode - View Only',
    upgradeMessage: 'This module is in view-only mode. Activate your subscription to unlock full features.',
    activateNow: 'Activate Now',
    viewOnly: 'View Only',
  },
  ta: {
    trialMode: 'சோதனை பயன்முறை - பார்வை மட்டும்',
    upgradeMessage: 'இந்த தொகுதி பார்வை-மட்டும் பயன்முறையில் உள்ளது. முழு அம்சங்களைத் திறக்க உங்கள் சந்தாவை செயல்படுத்தவும்.',
    activateNow: 'இப்போது செயல்படுத்து',
    viewOnly: 'பார்வை மட்டும்',
  },
};

export default function SubscriptionBanner({
  subscriptionStatus,
  onActivate,
  language,
}: SubscriptionBannerProps) {
  const t = translations[language];

  const isActive = subscriptionStatus?.isActive && 
    (!subscriptionStatus.expiresAt || Number(subscriptionStatus.expiresAt) > Date.now() * 1000000);

  if (isActive) {
    return null;
  }

  return (
    <Alert className="mb-4 border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950/20">
      <AlertCircle className="h-4 w-4 text-orange-600" />
      <AlertTitle className="flex items-center gap-2 text-orange-900 dark:text-orange-100">
        <Lock className="h-4 w-4" />
        {t.trialMode}
        <Badge variant="outline" className="ml-2 border-orange-300 text-orange-700 dark:border-orange-700 dark:text-orange-300">
          {t.viewOnly}
        </Badge>
      </AlertTitle>
      <AlertDescription className="flex items-center justify-between text-orange-700 dark:text-orange-300">
        <span>{t.upgradeMessage}</span>
        <Button
          variant="default"
          size="sm"
          onClick={onActivate}
          className="ml-4 bg-orange-600 hover:bg-orange-700"
        >
          {t.activateNow}
        </Button>
      </AlertDescription>
    </Alert>
  );
}

