import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertCircle, Construction, type LucideIcon } from 'lucide-react';
import type { Company } from '../backend';

interface ModulePlaceholderProps {
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany?: (id: string | null) => void;
  language: 'en' | 'ta';
  icon: LucideIcon;
  titleEn: string;
  titleTa: string;
  descriptionEn: string;
  descriptionTa: string;
  features: Array<{ en: string; ta: string }>;
}

export function ModulePlaceholder({
  selectedCompanyId,
  companies,
  onSelectCompany,
  language,
  icon: Icon,
  titleEn,
  titleTa,
  descriptionEn,
  descriptionTa,
  features,
}: ModulePlaceholderProps) {
  const t = language === 'en' ? {
    selectCompany: 'Please select a company to access this module',
    selectCompanyTitle: 'Select Company',
    underDevelopment: 'Module Under Development',
    plannedFeatures: 'Planned Features',
    featuresDesc: 'Features that will be available in this module',
    note: 'This module is currently under development. The backend infrastructure is ready, and the frontend interface will be implemented in future updates.',
  } : {
    selectCompany: 'இந்த தொகுதியை அணுக ஒரு நிறுவனத்தைத் தேர்ந்தெடுக்கவும்',
    selectCompanyTitle: 'நிறுவனத்தைத் தேர்ந்தெடுக்கவும்',
    underDevelopment: 'தொகுதி மேம்பாட்டில் உள்ளது',
    plannedFeatures: 'திட்டமிடப்பட்ட அம்சங்கள்',
    featuresDesc: 'இந்த தொகுதியில் கிடைக்கும் அம்சங்கள்',
    note: 'இந்த தொகுதி தற்போது மேம்பாட்டில் உள்ளது. பின்தள உள்கட்டமைப்பு தயாராக உள்ளது, மற்றும் முன்தள இடைமுகம் எதிர்கால புதுப்பிப்புகளில் செயல்படுத்தப்படும்.',
  };

  const title = language === 'en' ? titleEn : titleTa;
  const description = language === 'en' ? descriptionEn : descriptionTa;

  if (!selectedCompanyId) {
    return (
      <div className="container mx-auto p-4 sm:p-6">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{t.selectCompany}</AlertDescription>
        </Alert>
        {companies.length > 0 && onSelectCompany && (
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>{t.selectCompanyTitle}</CardTitle>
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
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">{title}</h2>
        <p className="text-muted-foreground">
          {companies.find((c) => c.id === selectedCompanyId)?.name || 'Company'}
        </p>
      </div>

      <Card className="border-dashed bg-muted/30">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Construction className="h-16 w-16 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">{t.underDevelopment}</h3>
          <p className="text-muted-foreground text-center max-w-md mb-6">
            {description}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-primary/10">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle>{t.plannedFeatures}</CardTitle>
              <CardDescription>{t.featuresDesc}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                <span className="text-muted-foreground">{language === 'en' ? feature.en : feature.ta}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{t.note}</AlertDescription>
      </Alert>
    </div>
  );
}
