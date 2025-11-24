import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, Check, Building2, Users, Globe, Shield, 
  Smartphone, Wifi, WifiOff, Link as LinkIcon, Copy, 
  Eye, Lock, Unlock, CreditCard, Zap, BarChart3, Download
} from 'lucide-react';
import { toast } from 'sonner';
import PWAInstallationGuide from '../components/PWAInstallationGuide';

export default function DemoShowcase() {
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const handleBackToLogin = () => {
    window.location.href = '/';
  };

  const handleCopyLink = (link: string, type: string) => {
    navigator.clipboard.writeText(link);
    setCopiedLink(type);
    toast.success('Link copied to clipboard!');
    setTimeout(() => setCopiedLink(null), 2000);
  };

  const demoLink = `${window.location.origin}/demo`;
  const companyLinks = [
    { name: 'Acme Corp', code: 'ACME2025', link: `${window.location.origin}/?company=acme` },
    { name: 'TechStart Inc', code: 'TECH2025', link: `${window.location.origin}/?company=techstart` },
    { name: 'Global Traders', code: 'GLOBAL2025', link: `${window.location.origin}/?company=global` },
  ];

  const features = [
    { icon: Building2, title: 'Multi-Company Support', desc: 'Manage unlimited companies' },
    { icon: Users, title: 'Up to 10 Users', desc: 'Per company activation' },
    { icon: Globe, title: 'Multi-Currency', desc: 'Global operations ready' },
    { icon: Shield, title: 'GST Compliant', desc: 'Indian tax standards' },
    { icon: Smartphone, title: 'PWA Ready', desc: 'Install as mobile app' },
    { icon: WifiOff, title: 'Offline Mode', desc: 'Works without internet' },
  ];

  const pricingPlans = [
    {
      name: 'Trial',
      price: 'Free',
      period: '30 days',
      features: ['View-only access', 'Basic features', 'Single company', 'Email support'],
      color: 'bg-gray-500',
    },
    {
      name: 'Standard',
      price: '₹999',
      period: 'per month',
      features: ['Full ERP features', '1 company', '5 users', 'Priority support'],
      color: 'bg-blue-500',
      popular: true,
    },
    {
      name: 'Pro',
      price: '₹2,999',
      period: 'per month',
      features: ['Advanced features', 'Unlimited companies', '10 users', 'Dedicated support'],
      color: 'bg-purple-500',
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'contact us',
      features: ['Custom solutions', 'Unlimited everything', 'White-label option', '24/7 support'],
      color: 'bg-gradient-to-r from-orange-500 to-pink-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4 py-6 sm:py-8 max-w-7xl">
        {/* Header */}
        <header className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/generated/hayfin-logo-transparent.dim_200x200.png" 
              alt="HAYFIN Logo" 
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain logo-fade-in" 
            />
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">HAYFIN ERP</h1>
              <p className="text-xs sm:text-sm text-muted-foreground">Demo & Preview Environment</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleBackToLogin} className="w-full sm:w-auto">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Login
          </Button>
        </header>

        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-12 space-y-4">
          <Badge variant="secondary" className="mb-2">
            <Eye className="mr-1 h-3 w-3" />
            Demo Environment
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Experience HAYFIN ERP
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive ERP solution with sample data. Test all features in a safe, read-only environment.
          </p>
        </div>

        <Tabs defaultValue="demo" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 mb-6">
            <TabsTrigger value="demo">Demo Preview</TabsTrigger>
            <TabsTrigger value="company-links">Company Links</TabsTrigger>
            <TabsTrigger value="pwa-install">
              <Download className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Install App</span>
              <span className="sm:hidden">Install</span>
            </TabsTrigger>
            <TabsTrigger value="pricing">Pricing Plans</TabsTrigger>
          </TabsList>

          {/* Demo Preview Tab */}
          <TabsContent value="demo" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  Demo Environment Link
                </CardTitle>
                <CardDescription>
                  Share this link to showcase HAYFIN ERP features with sample data (read-only)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="flex-1 p-3 bg-muted rounded-lg font-mono text-xs sm:text-sm break-all">
                    {demoLink}
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => handleCopyLink(demoLink, 'demo')}
                    className="w-full sm:w-auto"
                  >
                    {copiedLink === 'demo' ? (
                      <>
                        <Check className="mr-2 h-4 w-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy Link
                      </>
                    )}
                  </Button>
                </div>
                <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <p className="text-sm text-blue-900 dark:text-blue-100">
                    <Lock className="inline h-4 w-4 mr-1" />
                    This demo environment is read-only. No data can be modified or saved.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <feature.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{feature.title}</CardTitle>
                        <CardDescription className="text-xs">{feature.desc}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Company Links Tab */}
          <TabsContent value="company-links" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LinkIcon className="h-5 w-5" />
                  Company-Specific App Links
                </CardTitle>
                <CardDescription>
                  Generate unique links for each company with their activation code
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
                  <p className="text-sm text-blue-900 dark:text-blue-100">
                    <Unlock className="inline h-4 w-4 mr-1" />
                    Each company link supports up to 10 user accounts and includes offline PWA mode
                  </p>
                </div>

                {companyLinks.map((company, index) => (
                  <Card key={index} className="border-2">
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <CardTitle className="text-lg">{company.name}</CardTitle>
                          <CardDescription className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="font-mono text-xs">
                              {company.code}
                            </Badge>
                            <span className="text-xs">Activation Code</span>
                          </CardDescription>
                        </div>
                        <Badge variant="secondary" className="w-fit">
                          <Users className="mr-1 h-3 w-3" />
                          Up to 10 users
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <div className="flex-1 p-3 bg-muted rounded-lg font-mono text-xs break-all">
                          {company.link}
                        </div>
                        <Button
                          variant="outline"
                          onClick={() => handleCopyLink(company.link, company.name)}
                          className="w-full sm:w-auto"
                        >
                          {copiedLink === company.name ? (
                            <>
                              <Check className="mr-2 h-4 w-4" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="mr-2 h-4 w-4" />
                              Copy
                            </>
                          )}
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="text-xs">
                          <Smartphone className="mr-1 h-3 w-3" />
                          PWA Ready
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          <WifiOff className="mr-1 h-3 w-3" />
                          Offline Mode
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          <Shield className="mr-1 h-3 w-3" />
                          Secure
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-primary" />
                    How Company Links Work
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Each link is tied to a specific company and activation code</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Supports up to 10 concurrent user accounts per company</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Works offline as a PWA after installation</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Data syncs automatically when online</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* PWA Installation Tab */}
          <TabsContent value="pwa-install" className="space-y-6">
            <PWAInstallationGuide language="en" />
          </TabsContent>

          {/* Pricing Plans Tab */}
          <TabsContent value="pricing" className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-3xl font-bold mb-2">Choose Your Plan</h3>
              <p className="text-muted-foreground">Flexible pricing for businesses of all sizes</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pricingPlans.map((plan, index) => (
                <Card key={index} className={`relative ${plan.popular ? 'border-primary border-2 shadow-lg' : ''}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-primary">Most Popular</Badge>
                    </div>
                  )}
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg ${plan.color} flex items-center justify-center mb-3`}>
                      <CreditCard className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    <div className="mt-2">
                      <span className="text-3xl font-bold">{plan.price}</span>
                      {plan.price !== 'Free' && plan.price !== 'Custom' && (
                        <span className="text-muted-foreground text-sm">/{plan.period}</span>
                      )}
                      {plan.price === 'Free' && (
                        <span className="text-muted-foreground text-sm"> for {plan.period}</span>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {plan.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start gap-2 text-sm">
                          <Check className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className="w-full mt-6" 
                      variant={plan.popular ? 'default' : 'outline'}
                    >
                      {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-gradient-to-r from-primary/5 to-accent/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  All Plans Include
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Chart of Accounts</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>AI Transaction Processing</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>GST Compliance</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Financial Reports</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Cloud Sync</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Mobile PWA</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Offline Mode</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Bilingual Support</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Regular Updates</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-muted-foreground">
          <p>© 2025 HAYFIN ERP. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
