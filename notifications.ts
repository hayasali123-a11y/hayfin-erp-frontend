// Notification utility library for centralized event emission

export interface NotificationEvent {
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
}

function emitNotification(event: NotificationEvent) {
  window.dispatchEvent(new CustomEvent('hayfin-notification', { detail: event }));
}

export const notifications = {
  // Settings notifications
  settingsChanged: (settingName: string) => {
    emitNotification({
      type: 'success',
      title: 'Settings Updated',
      message: `${settingName} has been saved and synced to cloud`,
    });
  },

  // Sync notifications
  syncCompleted: () => {
    emitNotification({
      type: 'success',
      title: 'Cloud Sync Complete',
      message: 'All changes have been synchronized across devices',
    });
  },

  syncFailed: (reason: string) => {
    emitNotification({
      type: 'error',
      title: 'Sync Failed',
      message: `Cloud synchronization failed: ${reason}`,
    });
  },

  // Subscription notifications
  subscriptionActivated: (plan: string) => {
    emitNotification({
      type: 'success',
      title: 'Subscription Activated',
      message: `Your ${plan} subscription is now active`,
    });
  },

  subscriptionSuspended: () => {
    emitNotification({
      type: 'warning',
      title: 'Subscription Suspended',
      message: 'Your subscription has been suspended due to payment delay. Please complete payment to restore access.',
    });
  },

  subscriptionReactivated: () => {
    emitNotification({
      type: 'success',
      title: 'Subscription Reactivated',
      message: 'Your subscription has been reactivated. Full access restored.',
    });
  },

  // Payment notifications
  paymentReceived: () => {
    emitNotification({
      type: 'success',
      title: 'Payment Received',
      message: 'Your payment has been confirmed and processed successfully',
    });
  },

  paymentReminder: (daysRemaining: number) => {
    emitNotification({
      type: 'warning',
      title: 'Payment Reminder',
      message: `Your payment is due in ${daysRemaining} days. Please complete payment to avoid service interruption.`,
    });
  },

  paymentOverdue: () => {
    emitNotification({
      type: 'error',
      title: 'Payment Overdue',
      message: 'Your payment is overdue. Company access will be suspended until payment is received.',
    });
  },

  // Bulk operations
  bulkOperationCompleted: (operation: string, count: number) => {
    emitNotification({
      type: 'success',
      title: 'Bulk Operation Complete',
      message: `${operation} operation completed for ${count} items`,
    });
  },

  // Import/Export notifications
  importStarted: (module: string) => {
    emitNotification({
      type: 'info',
      title: 'Import Started',
      message: `Importing data into ${module} module...`,
    });
  },

  importCompleted: (module: string, count: number) => {
    emitNotification({
      type: 'success',
      title: 'Import Complete',
      message: `Successfully imported ${count} records into ${module}`,
    });
  },

  exportCompleted: (module: string) => {
    emitNotification({
      type: 'success',
      title: 'Export Complete',
      message: `${module} data has been exported successfully`,
    });
  },

  // Account operations
  accountCreated: (accountName: string) => {
    emitNotification({
      type: 'success',
      title: 'Account Created',
      message: `Account "${accountName}" has been created successfully`,
    });
  },

  // Company operations
  companyCreated: (companyName: string) => {
    emitNotification({
      type: 'success',
      title: 'Company Created',
      message: `Company "${companyName}" has been created with default Chart of Accounts`,
    });
  },
};
