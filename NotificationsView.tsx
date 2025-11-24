import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Bell, BellOff, Trash2, Settings, CheckCircle2, AlertCircle, Info, Clock, X } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
}

interface NotificationsViewProps {
  language: 'en' | 'ta';
}

const STORAGE_KEY = 'hayfin_notifications';

export default function NotificationsView({ language }: NotificationsViewProps) {
  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  const t = language === 'en' ? {
    title: 'Notifications',
    subtitle: 'System events and activity log',
    clearAll: 'Clear All',
    markAllRead: 'Mark All as Read',
    noNotifications: 'No notifications',
    noNotificationsDesc: 'You\'re all caught up! System events will appear here.',
    unread: 'Unread',
    all: 'All',
    settings: 'Settings',
    sync: 'Sync',
    subscription: 'Subscription',
    payment: 'Payment',
    system: 'System',
    timeAgo: (minutes: number) => {
      if (minutes < 1) return 'Just now';
      if (minutes < 60) return `${Math.floor(minutes)}m ago`;
      if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
      return `${Math.floor(minutes / 1440)}d ago`;
    },
  } : {
    title: 'அறிவிப்புகள்',
    subtitle: 'அமைப்பு நிகழ்வுகள் மற்றும் செயல்பாட்டு பதிவு',
    clearAll: 'அனைத்தையும் அழி',
    markAllRead: 'அனைத்தையும் படித்ததாக குறி',
    noNotifications: 'அறிவிப்புகள் இல்லை',
    noNotificationsDesc: 'நீங்கள் அனைத்தையும் பார்த்துவிட்டீர்கள்! அமைப்பு நிகழ்வுகள் இங்கே தோன்றும்.',
    unread: 'படிக்காதவை',
    all: 'அனைத்தும்',
    settings: 'அமைப்புகள்',
    sync: 'ஒத்திசைவு',
    subscription: 'சந்தா',
    payment: 'கட்டணம்',
    system: 'அமைப்பு',
    timeAgo: (minutes: number) => {
      if (minutes < 1) return 'இப்போது';
      if (minutes < 60) return `${Math.floor(minutes)}நி முன்`;
      if (minutes < 1440) return `${Math.floor(minutes / 60)}ம முன்`;
      return `${Math.floor(minutes / 1440)}நா முன்`;
    },
  };

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
  }, [notifications]);

  // Listen for global notification events
  useEffect(() => {
    const handleNotification = (event: CustomEvent<Omit<Notification, 'id' | 'timestamp' | 'read'>>) => {
      const newNotification: Notification = {
        ...event.detail,
        id: Date.now().toString(),
        timestamp: Date.now(),
        read: false,
      };
      setNotifications(prev => [newNotification, ...prev]);
    };

    window.addEventListener('hayfin-notification' as any, handleNotification as any);
    return () => window.removeEventListener('hayfin-notification' as any, handleNotification as any);
  }, []);

  const clearAll = () => {
    setNotifications([]);
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="h-5 w-5 text-green-600" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-orange-600" />;
      case 'info':
        return <Info className="h-5 w-5 text-blue-600" />;
    }
  };

  const getBadgeVariant = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return 'default';
      case 'error':
        return 'destructive';
      case 'warning':
        return 'outline';
      case 'info':
        return 'secondary';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="container mx-auto p-4 sm:p-6 space-y-6 max-w-5xl">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-foreground">{t.title}</h2>
            {unreadCount > 0 && (
              <Badge variant="destructive" className="rounded-full">
                {unreadCount}
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground">{t.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          {notifications.length > 0 && (
            <>
              <Button variant="outline" size="sm" onClick={markAllRead}>
                <CheckCircle2 className="mr-2 h-4 w-4" />
                {t.markAllRead}
              </Button>
              <Button variant="destructive" size="sm" onClick={clearAll}>
                <Trash2 className="mr-2 h-4 w-4" />
                {t.clearAll}
              </Button>
            </>
          )}
        </div>
      </div>

      {notifications.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <BellOff className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">{t.noNotifications}</h3>
            <p className="text-sm text-muted-foreground text-center max-w-md">
              {t.noNotificationsDesc}
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              {t.all}
            </CardTitle>
            <CardDescription>
              {notifications.length} {language === 'en' ? 'total notifications' : 'மொத்த அறிவிப்புகள்'}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[600px]">
              <div className="space-y-1 p-4">
                {notifications.map((notification, index) => (
                  <div key={notification.id}>
                    <div
                      className={`flex items-start gap-3 p-4 rounded-lg transition-colors cursor-pointer ${
                        notification.read
                          ? 'bg-muted/30 hover:bg-muted/50'
                          : 'bg-primary/5 hover:bg-primary/10 border border-primary/20'
                      }`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        {getIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold text-sm">{notification.title}</h4>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 flex-shrink-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeNotification(notification.id);
                            }}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                        <p className="text-sm text-muted-foreground">{notification.message}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant={getBadgeVariant(notification.type)} className="text-xs">
                            {notification.type}
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {t.timeAgo(Math.floor((Date.now() - notification.timestamp) / 60000))}
                          </div>
                        </div>
                      </div>
                    </div>
                    {index < notifications.length - 1 && <Separator className="my-1" />}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          {language === 'en'
            ? 'Notifications track settings changes, sync status, subscription actions, and system events. They are stored locally and persist across sessions.'
            : 'அறிவிப்புகள் அமைப்பு மாற்றங்கள், ஒத்திசைவு நிலை, சந்தா செயல்கள் மற்றும் அமைப்பு நிகழ்வுகளை கண்காணிக்கின்றன. அவை உள்ளூரில் சேமிக்கப்பட்டு அமர்வுகள் முழுவதும் நீடிக்கின்றன.'}
        </AlertDescription>
      </Alert>
    </div>
  );
}
