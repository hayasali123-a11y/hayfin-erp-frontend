import { useEffect, useState, lazy, Suspense } from 'react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile, useSaveCallerUserProfile } from './hooks/useQueries';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import LoginPage from './pages/LoginPage';
import ProfileSetupModal from './components/ProfileSetupModal';
import { Loader2 } from 'lucide-react';

// Lazy load non-critical components with prefetch for optimal performance
const Dashboard = lazy(() => import(/* webpackPrefetch: true, webpackChunkName: "dashboard" */ './pages/Dashboard'));
const DemoShowcase = lazy(() => import(/* webpackPrefetch: true, webpackChunkName: "demo" */ './pages/DemoShowcase'));

// Enhanced splash screen with progressive loading indicator
function SplashScreen({ progress = 0 }: { progress?: number }) {
  return (
    <div className="splash-screen">
      <div className="flex flex-col items-center gap-6">
        <img 
          src="/assets/generated/hayfin-logo-transparent.dim_200x200.png" 
          alt="HAYFIN Logo" 
          className="h-20 w-20 sm:h-24 sm:w-24 object-contain logo-fade-in"
        />
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          {progress > 0 && (
            <div className="w-48 h-1.5 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
          <p className="text-sm text-muted-foreground animate-pulse">
            Loading HAYFIN ERP...
          </p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { identity, isInitializing } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const [profileName, setProfileName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Check if we're in demo mode from URL
  const isDemoMode = window.location.pathname === '/demo' || window.location.search.includes('demo=true');

  const {
    data: userProfile,
    isLoading: profileLoading,
    isFetched,
  } = useGetCallerUserProfile();

  const saveProfileMutation = useSaveCallerUserProfile();

  const showProfileSetup =
    isAuthenticated && !profileLoading && isFetched && userProfile === null;

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileName.trim()) return;

    setIsSubmitting(true);
    try {
      await saveProfileMutation.mutateAsync({ 
        name: profileName.trim(),
        authorizedCompanies: []
      });
    } catch (error) {
      console.error('Failed to save profile:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Remove preload class after initial render for smooth transitions
  useEffect(() => {
    document.body.classList.add('preload');
    const timer = setTimeout(() => {
      document.body.classList.remove('preload');
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Progressive resource preloading with loading indicator - optimized for faster loading
  useEffect(() => {
    let mounted = true;
    
    const preloadResources = async () => {
      // Preload only critical assets for faster initial load
      const criticalAssets = [
        '/assets/generated/hayfin-logo-transparent.dim_200x200.png',
        '/assets/generated/hayfin-favicon-192x192.png',
      ];

      // Preload critical assets in parallel
      const preloadPromises = criticalAssets.map((href, index) => {
        return new Promise<void>((resolve) => {
          const link = document.createElement('link');
          link.rel = 'preload';
          link.as = 'image';
          link.href = href;
          link.onload = () => {
            if (mounted) {
              setLoadingProgress(((index + 1) / criticalAssets.length) * 60);
            }
            resolve();
          };
          link.onerror = () => resolve();
          document.head.appendChild(link);
        });
      });

      await Promise.all(preloadPromises);

      // Quick progress completion
      if (mounted) {
        setLoadingProgress(90);
        await new Promise(resolve => setTimeout(resolve, 100));
        setLoadingProgress(100);
      }

      // Reduced minimum display time for faster perceived loading
      const minDisplayTime = 600;
      const splashTimer = setTimeout(() => {
        if (mounted) {
          setShowSplash(false);
        }
      }, minDisplayTime);

      return () => clearTimeout(splashTimer);
    };

    preloadResources();

    return () => {
      mounted = false;
    };
  }, []);

  // Optimize image lazy loading
  useEffect(() => {
    if ('loading' in HTMLImageElement.prototype) {
      const images = document.querySelectorAll('img[loading="lazy"]');
      images.forEach((img) => {
        if (img instanceof HTMLImageElement) {
          img.addEventListener('load', () => {
            img.classList.add('loaded');
          });
        }
      });
    } else {
      // Fallback for browsers that don't support lazy loading
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/lazysizes@5.3.2/lazysizes.min.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  // Prefetch dashboard components when user is authenticated
  useEffect(() => {
    if (isAuthenticated && !showSplash) {
      // Prefetch dashboard component
      import('./pages/Dashboard');
    }
  }, [isAuthenticated, showSplash]);

  // Show splash screen during initial load
  if (showSplash && isInitializing) {
    return (
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <SplashScreen progress={loadingProgress} />
        <Toaster />
      </ThemeProvider>
    );
  }

  // Demo mode - no authentication required
  if (isDemoMode) {
    return (
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <Suspense fallback={<SplashScreen progress={50} />}>
          <DemoShowcase />
        </Suspense>
        <Toaster />
      </ThemeProvider>
    );
  }

  if (isInitializing || (isAuthenticated && profileLoading)) {
    return (
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <SplashScreen progress={loadingProgress} />
        <Toaster />
      </ThemeProvider>
    );
  }

  if (!isAuthenticated) {
    return (
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <LoginPage />
        <Toaster />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <Suspense fallback={<SplashScreen progress={75} />}>
        {showProfileSetup ? (
          <ProfileSetupModal
            profileName={profileName}
            setProfileName={setProfileName}
            isSubmitting={isSubmitting}
            onSubmit={handleProfileSubmit}
          />
        ) : (
          <Dashboard userProfile={userProfile ?? null} />
        )}
      </Suspense>
      <Toaster />
    </ThemeProvider>
  );
}
