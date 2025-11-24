import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { LogOut, User, Moon, Sun, Languages, Cloud, CloudOff } from 'lucide-react';
import { useTheme } from 'next-themes';
import type { UserProfile } from '../backend';
import type { ViewType } from '../pages/Dashboard';
import { Badge } from '@/components/ui/badge';
import { useGetEffectiveSettings } from '../hooks/useQueries';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface DashboardHeaderProps {
  userProfile: UserProfile | null;
  onLogout: () => void;
  currentView: ViewType;
  language: 'en' | 'ta';
  onLanguageChange: (lang: 'en' | 'ta') => void;
  selectedCompanyId: string | null;
}

const viewTitles: Record<ViewType, { en: string; ta: string }> = {
  home: { en: 'Dashboard', ta: 'டாஷ்போர்டு' },
  companies: { en: 'Companies', ta: 'நிறுவனங்கள்' },
  coa: { en: 'Chart of Accounts', ta: 'கணக்கு விளக்கப்படம்' },
  settings: { en: 'Settings', ta: 'அமைப்புகள்' },
  subscription: { en: 'Subscription Management', ta: 'சந்தா மேலாண்மை' },
  notifications: { en: 'Notifications', ta: 'அறிவிப்புகள்' },
  'ai-processor': { en: 'AI Transaction Processor', ta: 'AI பரிவர்த்தனை செயலி' },
  financials: { en: 'Financials', ta: 'நிதி' },
  sales: { en: 'Sales Module', ta: 'விற்பனை தொகுதி' },
  purchases: { en: 'Purchases Module', ta: 'கொள்முதல் தொகுதி' },
  inventory: { en: 'Inventory Module', ta: 'சரக்கு தொகுதி' },
  vendors: { en: 'Vendors', ta: 'விற்பனையாளர்கள்' },
  customers: { en: 'Customers', ta: 'வாடிக்கையாளர்கள்' },
  hr: { en: 'Human Resources', ta: 'மனித வளங்கள்' },
  crm: { en: 'CRM Module', ta: 'வாடிக்கையாளர் உறவு தொகுதி' },
  compliance: { en: 'Compliance', ta: 'இணக்கம்' },
  analytics: { en: 'Analytics', ta: 'பகுப்பாய்வு' },
  gst: { en: 'GST Management', ta: 'GST மேலாண்மை' },
};

export default function DashboardHeader({ 
  userProfile, 
  onLogout, 
  currentView, 
  language, 
  onLanguageChange,
  selectedCompanyId,
}: DashboardHeaderProps) {
  const { theme, setTheme } = useTheme();
  const { data: effectiveSettings } = useGetEffectiveSettings(selectedCompanyId);
  const userName = userProfile?.name || 'User';
  const initials = userName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const cloudSyncEnabled = effectiveSettings?.syncSettings.enableCloudSync || false;

  const cloudSyncTooltip = language === 'en' 
    ? cloudSyncEnabled 
      ? 'Cloud Sync Active ✓ - Real-time updates enabled (0s interval)' 
      : 'Cloud sync disabled'
    : cloudSyncEnabled 
      ? 'கிளவுட் ஒத்திசைவு செயலில் ✓ - நேரடி புதுப்பிப்புகள் இயக்கப்பட்டன (0வி இடைவெளி)' 
      : 'கிளவுட் ஒத்திசைவு முடக்கப்பட்டது';

  return (
    <header className="sticky top-0 z-layer-header flex h-14 sm:h-16 items-center gap-2 sm:gap-4 border-b border-border bg-background px-3 sm:px-4 lg:px-6 w-full">
      <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
        <SidebarTrigger className="flex-shrink-0" />
        <img 
          src="/assets/generated/hayfin-logo-transparent.dim_200x200.png" 
          alt="HAYFIN Logo" 
          className="h-6 w-6 sm:h-8 sm:w-8 object-contain logo-fade-in hidden sm:block flex-shrink-0" 
        />
        <h1 className="text-sm sm:text-base lg:text-lg xl:text-xl font-semibold text-foreground truncate">
          {viewTitles[currentView][language]}
        </h1>
      </div>
      <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center">
                {cloudSyncEnabled ? (
                  <Badge variant="default" className="hidden sm:flex items-center gap-1 cloud-sync-active text-xs px-2 py-1">
                    <Cloud className="h-3 w-3 cloud-sync-indicator" />
                    <span className="hidden md:inline">
                      {language === 'en' ? 'Cloud Sync Active ✓' : 'கிளவுட் ஒத்திசைவு ✓'}
                    </span>
                  </Badge>
                ) : (
                  <Badge variant="outline" className="hidden sm:flex items-center gap-1 text-xs px-2 py-1">
                    <CloudOff className="h-3 w-3" />
                    <span className="hidden md:inline">
                      {language === 'en' ? 'Offline' : 'ஆஃப்லைன்'}
                    </span>
                  </Badge>
                )}
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs">{cloudSyncTooltip}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => onLanguageChange(language === 'en' ? 'ta' : 'en')}
          title={language === 'en' ? 'Switch to Tamil' : 'Switch to English'}
          className="h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 flex-shrink-0"
        >
          <Languages className="h-4 w-4 sm:h-[18px] sm:w-[18px] lg:h-5 lg:w-5" />
        </Button>
        <Badge variant="outline" className="hidden sm:flex text-xs px-2 py-1">
          {language === 'en' ? 'EN' : 'தமிழ்'}
        </Badge>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 flex-shrink-0"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4 sm:h-[18px] sm:w-[18px] lg:h-5 lg:w-5" /> : <Moon className="h-4 w-4 sm:h-[18px] sm:w-[18px] lg:h-5 lg:w-5" />}
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 rounded-full flex-shrink-0">
              <Avatar className="h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs sm:text-sm">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48 sm:w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-xs sm:text-sm font-medium truncate">{userName}</p>
                <p className="text-xs text-muted-foreground">HAYFIN ERP User</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4 flex-shrink-0" />
              <span className="text-xs sm:text-sm">{language === 'en' ? 'Profile' : 'சுயவிவரம்'}</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onLogout} className="text-destructive">
              <LogOut className="mr-2 h-4 w-4 flex-shrink-0" />
              <span className="text-xs sm:text-sm">{language === 'en' ? 'Logout' : 'வெளியேறு'}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
