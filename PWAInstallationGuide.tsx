import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Smartphone, Monitor, Download, CheckCircle2, Wifi, Zap, Shield, Mail, Phone, Loader2 } from 'lucide-react';
import { SiInstagram } from 'react-icons/si';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

interface PWAInstallationGuideProps {
  language: 'en' | 'ta';
}

export default function PWAInstallationGuide({ language }: PWAInstallationGuideProps) {
  const [imageLoading, setImageLoading] = useState<Record<string, boolean>>({});

  // Prefetch installation guide assets during idle time
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const idleCallback = window.requestIdleCallback(() => {
        const imagesToPrefetch = [
          '/assets/generated/android-chrome-install-guide.dim_800x600.png',
          '/assets/generated/ios-safari-install-guide.dim_800x600.png',
          '/assets/generated/windows-edge-install-guide.dim_800x600.png',
          '/assets/generated/macos-safari-install-guide.dim_800x600.png',
          '/assets/generated/interactive-installation-demo.dim_1000x600.png',
          '/assets/generated/platform-install-comparison.dim_1000x600.png',
          '/assets/generated/offline-usage-features.dim_800x400.png',
        ];

        imagesToPrefetch.forEach((src) => {
          const link = document.createElement('link');
          link.rel = 'prefetch';
          link.as = 'image';
          link.href = src;
          document.head.appendChild(link);
        });
      });

      return () => {
        if (idleCallback) {
          window.cancelIdleCallback(idleCallback);
        }
      };
    }
  }, []);

  const handleImageLoad = (key: string) => {
    setImageLoading((prev) => ({ ...prev, [key]: false }));
  };

  const handleImageLoadStart = (key: string) => {
    setImageLoading((prev) => ({ ...prev, [key]: true }));
  };

  const t = language === 'en' ? {
    title: 'Download & Install HAYFIN ERP',
    subtitle: 'Get the best experience by installing our Progressive Web App on your device',
    mobile: 'Mobile Installation',
    desktop: 'Desktop Installation',
    android: 'Android / Chrome',
    ios: 'iOS / Safari',
    windows: 'Windows / Edge',
    mac: 'macOS / Chrome & Safari',
    step1Android: 'Open the app in Chrome browser',
    step2Android: 'Tap the menu (⋮) in the top-right corner',
    step3Android: 'Select "Add to Home screen" or "Install app"',
    step4Android: 'Confirm and the app icon will appear on your home screen',
    step1iOS: 'Open the app in Safari browser (required for iOS)',
    step2iOS: 'Tap the Share button (□↑) at the bottom of the screen',
    step3iOS: 'Scroll down and select "Add to Home Screen"',
    step4iOS: 'Name the app "HAYFIN ERP" and tap "Add"',
    step1Windows: 'Open the app in Microsoft Edge browser',
    step2Windows: 'Click the install icon (⊕) in the address bar',
    step3Windows: 'Click "Install" in the popup dialog',
    step4Windows: 'The app will be added to your Start menu and desktop',
    step1Mac: 'Open the app in Chrome or Safari browser',
    step2Mac: 'Click the install icon (⊕) in the address bar (Chrome) or Share menu (Safari)',
    step3Mac: 'Click "Install" to add the app',
    step4Mac: 'The app will be added to your Applications folder',
    benefits: 'Benefits of Installing',
    benefit1: 'Works offline with cached data',
    benefit2: 'Faster loading and better performance',
    benefit3: 'Native app-like experience',
    benefit4: 'Easy access from home screen or desktop',
    benefit5: 'Automatic updates in the background',
    benefit6: 'Secure and private - no app store required',
    offlineFeatures: 'Offline Features',
    offlineDesc: 'Once installed, HAYFIN ERP works even without internet connection',
    offlineFeature1: 'View all cached company data',
    offlineFeature2: 'Access chart of accounts',
    offlineFeature3: 'Review financial reports',
    offlineFeature4: 'Changes sync automatically when online',
    platformGuides: 'Platform-Specific Guides',
    visualGuide: 'Interactive Installation Demo',
    visualGuideDesc: 'Watch how easy it is to install HAYFIN ERP on any device',
    quickStart: 'Quick Start',
    advanced: 'Advanced',
    needHelp: 'Need Help with Installation?',
    contactUs: 'Contact Us',
    contactDesc: 'Our support team is here to help you install and set up HAYFIN ERP',
    email: 'Email Support',
    phone: 'Phone Support',
    social: 'Social Media',
    emailAddress: 'mohamedhayasaligurdezi@gmail.com',
    phoneNumber: '+91 9080796091',
    instagramHandle: '@hayfin_erp',
    supportHours: 'Support Hours: Monday - Saturday, 9 AM - 6 PM IST',
    responseTime: 'Average response time: 2-4 hours',
    loading: 'Loading...',
  } : {
    title: 'HAYFIN ERP ஐ பதிவிறக்கம் & நிறுவவும்',
    subtitle: 'உங்கள் சாதனத்தில் எங்கள் Progressive Web App ஐ நிறுவி சிறந்த அனுபவத்தைப் பெறுங்கள்',
    mobile: 'மொபைல் நிறுவல்',
    desktop: 'டெஸ்க்டாப் நிறுவல்',
    android: 'Android / Chrome',
    ios: 'iOS / Safari',
    windows: 'Windows / Edge',
    mac: 'macOS / Chrome & Safari',
    step1Android: 'Chrome உலாவியில் பயன்பாட்டைத் திறக்கவும்',
    step2Android: 'மேல் வலது மூலையில் மெனுவைத் தட்டவும் (⋮)',
    step3Android: '"முகப்புத் திரையில் சேர்" அல்லது "பயன்பாட்டை நிறுவு" என்பதைத் தேர்ந்தெடுக்கவும்',
    step4Android: 'உறுதிப்படுத்தவும், பயன்பாட்டு ஐகான் உங்கள் முகப்புத் திரையில் தோன்றும்',
    step1iOS: 'Safari உலாவியில் பயன்பாட்டைத் திறக்கவும் (iOS க்கு தேவை)',
    step2iOS: 'திரையின் கீழே பகிர் பொத்தானைத் தட்டவும் (□↑)',
    step3iOS: 'கீழே உருட்டி "முகப்புத் திரையில் சேர்" என்பதைத் தேர்ந்தெடுக்கவும்',
    step4iOS: 'பயன்பாட்டிற்கு "HAYFIN ERP" என்று பெயரிட்டு "சேர்" என்பதைத் தட்டவும்',
    step1Windows: 'Microsoft Edge உலாவியில் பயன்பாட்டைத் திறக்கவும்',
    step2Windows: 'முகவரி பட்டியில் நிறுவல் ஐகானைக் கிளிக் செய்யவும் (⊕)',
    step3Windows: 'பாப்அப் உரையாடலில் "நிறுவு" என்பதைக் கிளிக் செய்யவும்',
    step4Windows: 'பயன்பாடு உங்கள் தொடக்க மெனு மற்றும் டெஸ்க்டாப்பில் சேர்க்கப்படும்',
    step1Mac: 'Chrome அல்லது Safari உலாவியில் பயன்பாட்டைத் திறக்கவும்',
    step2Mac: 'முகவரி பட்டியில் (Chrome) அல்லது பகிர் மெனுவில் (Safari) நிறுவல் ஐகானைக் கிளிக் செய்யவும் (⊕)',
    step3Mac: 'பயன்பாட்டைச் சேர்க்க "நிறுவு" என்பதைக் கிளிக் செய்யவும்',
    step4Mac: 'பயன்பாடு உங்கள் பயன்பாடுகள் கோப்புறையில் சேர்க்கப்படும்',
    benefits: 'நிறுவலின் நன்மைகள்',
    benefit1: 'தற்காலிக தரவுடன் ஆஃப்லைனில் வேலை செய்கிறது',
    benefit2: 'வேகமான ஏற்றுதல் மற்றும் சிறந்த செயல்திறன்',
    benefit3: 'சொந்த பயன்பாடு போன்ற அனுபவம்',
    benefit4: 'முகப்புத் திரை அல்லது டெஸ்க்டாப்பிலிருந்து எளிதான அணுகல்',
    benefit5: 'பின்னணியில் தானியங்கி புதுப்பிப்புகள்',
    benefit6: 'பாதுகாப்பான மற்றும் தனிப்பட்ட - பயன்பாட்டு கடை தேவையில்லை',
    offlineFeatures: 'ஆஃப்லைன் அம்சங்கள்',
    offlineDesc: 'நிறுவப்பட்டவுடன், இணைய இணைப்பு இல்லாமல் கூட HAYFIN ERP வேலை செய்கிறது',
    offlineFeature1: 'அனைத்து தற்காலிக நிறுவன தரவையும் பார்க்கவும்',
    offlineFeature2: 'கணக்கு விளக்கப்படத்தை அணுகவும்',
    offlineFeature3: 'நிதி அறிக்கைகளை மதிப்பாய்வு செய்யவும்',
    offlineFeature4: 'ஆன்லைனில் இருக்கும்போது மாற்றங்கள் தானாக ஒத்திசைக்கப்படும்',
    platformGuides: 'தளம் சார்ந்த வழிகாட்டிகள்',
    visualGuide: 'ஊடாடும் நிறுவல் டெமோ',
    visualGuideDesc: 'எந்த சாதனத்திலும் HAYFIN ERP ஐ நிறுவுவது எவ்வளவு எளிது என்பதைப் பாருங்கள்',
    quickStart: 'விரைவு தொடக்கம்',
    advanced: 'மேம்பட்ட',
    needHelp: 'நிறுவலில் உதவி தேவையா?',
    contactUs: 'எங்களை தொடர்பு கொள்ளுங்கள்',
    contactDesc: 'HAYFIN ERP ஐ நிறுவி அமைக்க எங்கள் ஆதரவு குழு உங்களுக்கு உதவ இங்கே உள்ளது',
    email: 'மின்னஞ்சல் ஆதரவு',
    phone: 'தொலைபேசி ஆதரவு',
    social: 'சமூக ஊடகம்',
    emailAddress: 'mohamedhayasaligurdezi@gmail.com',
    phoneNumber: '+91 9080796091',
    instagramHandle: '@hayfin_erp',
    supportHours: 'ஆதரவு நேரம்: திங்கள் - சனி, காலை 9 - மாலை 6 IST',
    responseTime: 'சராசரி பதில் நேரம்: 2-4 மணி நேரம்',
    loading: 'ஏற்றுகிறது...',
  };

  const ImageWithLoader = ({ src, alt, imageKey }: { src: string; alt: string; imageKey: string }) => (
    <div className="relative w-full">
      {imageLoading[imageKey] && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted/50 rounded-lg">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className="w-full rounded-lg border border-border shadow-sm"
        loading="lazy"
        onLoadStart={() => handleImageLoadStart(imageKey)}
        onLoad={() => handleImageLoad(imageKey)}
        onError={() => handleImageLoad(imageKey)}
      />
    </div>
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="text-center space-y-3 px-4">
        <div className="flex items-center justify-center gap-3 mb-3">
          <Download className="h-10 w-10 text-primary animate-bounce" />
        </div>
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold">{t.title}</h3>
        <p className="text-muted-foreground text-sm sm:text-base lg:text-lg max-w-3xl mx-auto">{t.subtitle}</p>
      </div>

      {/* Interactive Installation Demo */}
      <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 border-primary/30 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
            <Zap className="h-6 w-6 text-primary" />
            {t.visualGuide}
          </CardTitle>
          <CardDescription className="text-base">{t.visualGuideDesc}</CardDescription>
        </CardHeader>
        <CardContent>
          <ImageWithLoader
            src="/assets/generated/interactive-installation-demo.dim_1000x600.png"
            alt="Interactive Installation Demo"
            imageKey="interactive-demo"
          />
        </CardContent>
      </Card>

      <Tabs defaultValue="mobile" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6 h-auto">
          <TabsTrigger value="mobile" className="flex items-center gap-2 py-3">
            <Smartphone className="h-4 w-4" />
            <span className="hidden sm:inline">{t.mobile}</span>
            <span className="sm:hidden">Mobile</span>
          </TabsTrigger>
          <TabsTrigger value="desktop" className="flex items-center gap-2 py-3">
            <Monitor className="h-4 w-4" />
            <span className="hidden sm:inline">{t.desktop}</span>
            <span className="sm:hidden">Desktop</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="mobile" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Android */}
            <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-sm font-semibold">{t.android}</Badge>
                  <Smartphone className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg sm:text-xl">Android Installation</CardTitle>
                <CardDescription>Chrome browser required</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ol className="space-y-3 text-sm sm:text-base">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">1</span>
                    <span className="pt-1">{t.step1Android}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">2</span>
                    <span className="pt-1">{t.step2Android}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">3</span>
                    <span className="pt-1">{t.step3Android}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">4</span>
                    <span className="pt-1">{t.step4Android}</span>
                  </li>
                </ol>
                <div className="mt-6 pt-4 border-t">
                  <ImageWithLoader
                    src="/assets/generated/android-chrome-install-guide.dim_800x600.png"
                    alt="Android Installation Guide"
                    imageKey="android-guide"
                  />
                </div>
              </CardContent>
            </Card>

            {/* iOS */}
            <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-sm font-semibold">{t.ios}</Badge>
                  <Smartphone className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg sm:text-xl">iOS Installation</CardTitle>
                <CardDescription>Safari browser required</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ol className="space-y-3 text-sm sm:text-base">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">1</span>
                    <span className="pt-1">{t.step1iOS}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">2</span>
                    <span className="pt-1">{t.step2iOS}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">3</span>
                    <span className="pt-1">{t.step3iOS}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">4</span>
                    <span className="pt-1">{t.step4iOS}</span>
                  </li>
                </ol>
                <div className="mt-6 pt-4 border-t">
                  <ImageWithLoader
                    src="/assets/generated/ios-safari-install-guide.dim_800x600.png"
                    alt="iOS Installation Guide"
                    imageKey="ios-guide"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="desktop" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Windows */}
            <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-sm font-semibold">{t.windows}</Badge>
                  <Monitor className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg sm:text-xl">Windows Installation</CardTitle>
                <CardDescription>Microsoft Edge recommended</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ol className="space-y-3 text-sm sm:text-base">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">1</span>
                    <span className="pt-1">{t.step1Windows}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">2</span>
                    <span className="pt-1">{t.step2Windows}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">3</span>
                    <span className="pt-1">{t.step3Windows}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">4</span>
                    <span className="pt-1">{t.step4Windows}</span>
                  </li>
                </ol>
                <div className="mt-6 pt-4 border-t">
                  <ImageWithLoader
                    src="/assets/generated/windows-edge-install-guide.dim_800x600.png"
                    alt="Windows Installation Guide"
                    imageKey="windows-guide"
                  />
                </div>
              </CardContent>
            </Card>

            {/* macOS */}
            <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-sm font-semibold">{t.mac}</Badge>
                  <Monitor className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg sm:text-xl">macOS Installation</CardTitle>
                <CardDescription>Chrome or Safari supported</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ol className="space-y-3 text-sm sm:text-base">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">1</span>
                    <span className="pt-1">{t.step1Mac}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">2</span>
                    <span className="pt-1">{t.step2Mac}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">3</span>
                    <span className="pt-1">{t.step3Mac}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground font-bold text-sm">4</span>
                    <span className="pt-1">{t.step4Mac}</span>
                  </li>
                </ol>
                <div className="mt-6 pt-4 border-t">
                  <ImageWithLoader
                    src="/assets/generated/macos-safari-install-guide.dim_800x600.png"
                    alt="macOS Installation Guide"
                    imageKey="macos-guide"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Separator className="my-8" />

      {/* Benefits Section */}
      <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
            <CheckCircle2 className="h-6 w-6 text-primary" />
            {t.benefits}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <div className="flex items-start gap-3 p-4 bg-background/80 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
              <Wifi className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm sm:text-base mb-1">{t.benefit1}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-background/80 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
              <Zap className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm sm:text-base mb-1">{t.benefit2}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-background/80 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
              <Smartphone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm sm:text-base mb-1">{t.benefit3}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-background/80 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
              <Download className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm sm:text-base mb-1">{t.benefit4}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-background/80 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
              <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm sm:text-base mb-1">{t.benefit5}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-background/80 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
              <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm sm:text-base mb-1">{t.benefit6}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Offline Features */}
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Wifi className="h-5 w-5" />
            {t.offlineFeatures}
          </CardTitle>
          <CardDescription className="text-base">{t.offlineDesc}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
              <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
              <span className="text-sm sm:text-base">{t.offlineFeature1}</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
              <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
              <span className="text-sm sm:text-base">{t.offlineFeature2}</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
              <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
              <span className="text-sm sm:text-base">{t.offlineFeature3}</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
              <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
              <span className="text-sm sm:text-base">{t.offlineFeature4}</span>
            </div>
          </div>

          <div className="mt-6">
            <ImageWithLoader
              src="/assets/generated/offline-usage-features.dim_800x400.png"
              alt="Offline Usage Features"
              imageKey="offline-features"
            />
          </div>
        </CardContent>
      </Card>

      {/* Platform Comparison */}
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="text-xl">{t.platformGuides}</CardTitle>
        </CardHeader>
        <CardContent>
          <ImageWithLoader
            src="/assets/generated/platform-install-comparison.dim_1000x600.png"
            alt="Platform Installation Comparison"
            imageKey="platform-comparison"
          />
        </CardContent>
      </Card>

      <Separator className="my-8" />

      {/* Contact Support Section */}
      <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
            <Mail className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            {t.needHelp}
          </CardTitle>
          <CardDescription className="text-base sm:text-lg">{t.contactDesc}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {/* Email Support */}
            <Card className="border-2 hover:border-blue-400 transition-all duration-300 hover:shadow-md">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 mb-2">
                  <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <CardTitle className="text-base sm:text-lg">{t.email}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <a 
                  href={`mailto:${t.emailAddress}`}
                  className="block text-xs sm:text-sm font-mono bg-background/80 p-3 rounded-lg border border-border hover:border-blue-400 transition-colors break-all"
                >
                  {t.emailAddress}
                </a>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => window.location.href = `mailto:${t.emailAddress}?subject=HAYFIN ERP Installation Help`}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Send Email
                </Button>
              </CardContent>
            </Card>

            {/* Phone Support */}
            <Card className="border-2 hover:border-green-400 transition-all duration-300 hover:shadow-md">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 mb-2">
                  <Phone className="h-5 w-5 text-green-600 dark:text-green-400" />
                  <CardTitle className="text-base sm:text-lg">{t.phone}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <a 
                  href={`tel:${t.phoneNumber.replace(/\s/g, '')}`}
                  className="block text-xs sm:text-sm font-mono bg-background/80 p-3 rounded-lg border border-border hover:border-green-400 transition-colors"
                >
                  {t.phoneNumber}
                </a>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => window.location.href = `tel:${t.phoneNumber.replace(/\s/g, '')}`}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call Now
                </Button>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="border-2 hover:border-pink-400 transition-all duration-300 hover:shadow-md">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 mb-2">
                  <SiInstagram className="h-5 w-5 text-pink-600 dark:text-pink-400" />
                  <CardTitle className="text-base sm:text-lg">{t.social}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-xs sm:text-sm font-mono bg-background/80 p-3 rounded-lg border border-border">
                  {t.instagramHandle}
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => window.open('https://instagram.com/hayfin_erp', '_blank')}
                >
                  <SiInstagram className="h-4 w-4 mr-2" />
                  Follow Us
                </Button>
              </CardContent>
            </Card>
          </div>

          <Separator />

          <div className="bg-background/60 p-4 rounded-lg border border-border space-y-2">
            <div className="flex items-center gap-2 text-sm sm:text-base text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0" />
              <span>{t.supportHours}</span>
            </div>
            <div className="flex items-center gap-2 text-sm sm:text-base text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0" />
              <span>{t.responseTime}</span>
            </div>
          </div>

          <div className="text-center pt-4">
            <img 
              src="/assets/generated/hayfin-logo-transparent.dim_200x200.png" 
              alt="HAYFIN Logo" 
              className="h-16 w-16 sm:h-20 sm:w-20 mx-auto mb-3 object-contain"
              loading="lazy"
            />
            <p className="text-sm sm:text-base text-muted-foreground font-medium">
              HAYFIN ERP - Your Complete Business Solution
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
