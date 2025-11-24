import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, Shield, Globe, Loader2, Eye } from 'lucide-react';

export default function LoginPage() {
  const { login, loginStatus } = useInternetIdentity();
  const isLoggingIn = loginStatus === 'logging-in';

  const handleDemoClick = () => {
    window.location.href = '/demo';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 overflow-x-hidden">
      <div className="container mx-auto px-4 py-6 sm:py-8 max-w-7xl">
        {/* Header */}
        <header className="flex flex-col sm:flex-row items-center justify-between mb-8 sm:mb-12 lg:mb-16 gap-4">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/generated/hayfin-logo-transparent.dim_200x200.png" 
              alt="HAYFIN Logo" 
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain logo-fade-in flex-shrink-0" 
            />
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">HAYFIN</h1>
              <p className="text-xs sm:text-sm text-muted-foreground">Enterprise Resource Planning</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleDemoClick} className="w-full sm:w-auto">
            <Eye className="mr-2 h-4 w-4" />
            View Demo
          </Button>
        </header>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Hero */}
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-3 sm:space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight text-foreground">
                Complete ERP Solution for Modern Businesses
              </h2>
              <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-muted-foreground">
                AI-powered accounting automation with comprehensive Chart of Accounts, multi-company support, and GST compliance.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-4">
              <div className="flex items-start gap-3 p-3 sm:p-4 rounded-lg bg-card border border-border">
                <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                  <img src="/assets/generated/ai-automation-icon-transparent.dim_64x64.png" alt="AI" className="h-5 w-5 sm:h-6 sm:w-6 object-contain" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm sm:text-base text-foreground">AI Automation</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">Smart transaction mapping</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 sm:p-4 rounded-lg bg-card border border-border">
                <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                  <Globe className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm sm:text-base text-foreground">Multi-Currency</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">Global operations support</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 sm:p-4 rounded-lg bg-card border border-border">
                <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                  <img src="/assets/generated/gst-compliance-badge-transparent.dim_100x100.png" alt="GST" className="h-5 w-5 sm:h-6 sm:w-6 object-contain" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm sm:text-base text-foreground">GST Compliant</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">Indian tax standards</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 sm:p-4 rounded-lg bg-card border border-border">
                <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                  <Building2 className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm sm:text-base text-foreground">Multi-Company</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">Manage multiple entities</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Card */}
          <div className="flex justify-center lg:justify-end">
            <Card className="w-full max-w-md shadow-2xl">
              <CardHeader className="space-y-3 text-center">
                <div className="mx-auto mb-2">
                  <img 
                    src="/assets/generated/hayfin-logo-transparent.dim_200x200.png" 
                    alt="HAYFIN Logo" 
                    className="h-16 w-16 sm:h-20 sm:w-20 mx-auto object-contain logo-fade-in" 
                  />
                </div>
                <CardTitle className="text-xl sm:text-2xl">Welcome to HAYFIN ERP</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  Secure login with Internet Identity
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <Button
                    onClick={login}
                    disabled={isLoggingIn}
                    size="lg"
                    className="w-full text-sm sm:text-base h-11 sm:h-12"
                  >
                    {isLoggingIn ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
                        Connecting...
                      </>
                    ) : (
                      <>
                        <Shield className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                        Login with Internet Identity
                      </>
                    )}
                  </Button>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-card px-2 text-muted-foreground">Features</span>
                    </div>
                  </div>

                  <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span>Comprehensive Chart of Accounts</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span>Sales, Purchases & Inventory Management</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span>HR, Payroll & CRM Modules</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span>Advanced Analytics & Reporting</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 sm:mt-16 lg:mt-24 text-center text-xs sm:text-sm text-muted-foreground">
          <p>
            © 2025 HAYFIN ERP. Built with{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
