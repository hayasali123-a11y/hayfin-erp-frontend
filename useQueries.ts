import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type {
  UserProfile,
  Company,
  Account,
  AccountType,
  AccountSubtype,
  CustomSettings,
  SubscriptionStatus,
  ActivationKey,
  SubscriptionPlan,
} from '../backend';
import { toast } from 'sonner';
import { notifications } from '../lib/notifications';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
      toast.success('Profile saved successfully');
      notifications.settingsChanged('User Profile');
    },
    onError: (error: Error) => {
      toast.error(`Failed to save profile: ${error.message}`);
    },
  });
}

// Company Queries with real-time sync
export function useGetAllCompanies() {
  const { actor, isFetching } = useActor();

  return useQuery<Company[]>({
    queryKey: ['companies'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCompanies();
    },
    enabled: !!actor && !isFetching,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    staleTime: 0,
  });
}

export function useGetCompany(companyId: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Company | null>({
    queryKey: ['company', companyId],
    queryFn: async () => {
      if (!actor || !companyId) return null;
      return actor.getCompany(companyId);
    },
    enabled: !!actor && !isFetching && !!companyId,
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}

export function useCreateCompany() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      currency: string;
      gstNumber: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createCompany(data.name, data.currency, data.gstNumber);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['companies'] });
      toast.success('Company created successfully');
      notifications.companyCreated(variables.name);
    },
    onError: (error: Error) => {
      toast.error(`Failed to create company: ${error.message}`);
    },
  });
}

// Chart of Accounts Queries with real-time sync
export function useGetAccountsByCompany(companyId: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Account[]>({
    queryKey: ['accounts', companyId],
    queryFn: async () => {
      if (!actor || !companyId) return [];
      return actor.getAccountsByCompany(companyId);
    },
    enabled: !!actor && !isFetching && !!companyId,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    staleTime: 0,
  });
}

export function useGetActiveAccountsByCompany(companyId: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Account[]>({
    queryKey: ['activeAccounts', companyId],
    queryFn: async () => {
      if (!actor || !companyId) return [];
      return actor.getActiveAccountsByCompany(companyId);
    },
    enabled: !!actor && !isFetching && !!companyId,
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}

export function useGetAccountsByType(
  companyId: string | null,
  accountType: AccountType | null
) {
  const { actor, isFetching } = useActor();

  return useQuery<Account[]>({
    queryKey: ['accountsByType', companyId, accountType],
    queryFn: async () => {
      if (!actor || !companyId || !accountType) return [];
      return actor.getAccountsByType(companyId, accountType);
    },
    enabled: !!actor && !isFetching && !!companyId && !!accountType,
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}

export function useGetAccount(accountId: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Account | null>({
    queryKey: ['account', accountId],
    queryFn: async () => {
      if (!actor || !accountId) return null;
      return actor.getAccount(accountId);
    },
    enabled: !!actor && !isFetching && !!accountId,
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}

export function useCreateAccount() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      code: string;
      name: string;
      accountType: AccountType;
      subtype: AccountSubtype;
      parentId: string | null;
      description: string;
      gstApplicable: boolean;
      companyId: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createAccount(
        data.code,
        data.name,
        data.accountType,
        data.subtype,
        data.parentId,
        data.description,
        data.gstApplicable,
        data.companyId
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['accounts', variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ['activeAccounts', variables.companyId] });
      toast.success('Account created successfully');
      notifications.accountCreated(variables.name);
    },
    onError: (error: Error) => {
      toast.error(`Failed to create account: ${error.message}`);
    },
  });
}

export function useUpdateAccount() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      accountId: string;
      code: string;
      name: string;
      accountType: AccountType;
      subtype: AccountSubtype;
      parentId: string | null;
      description: string;
      gstApplicable: boolean;
      companyId: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateAccount(
        data.accountId,
        data.code,
        data.name,
        data.accountType,
        data.subtype,
        data.parentId,
        data.description,
        data.gstApplicable
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['accounts', variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ['activeAccounts', variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ['account', variables.accountId] });
      toast.success('Account updated successfully');
      notifications.settingsChanged(`Account ${variables.name}`);
    },
    onError: (error: Error) => {
      toast.error(`Failed to update account: ${error.message}`);
    },
  });
}

export function useDeactivateAccount() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { accountId: string; companyId: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deactivateAccount(data.accountId);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['accounts', variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ['activeAccounts', variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ['account', variables.accountId] });
      toast.success('Account deactivated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to deactivate account: ${error.message}`);
    },
  });
}

export function useActivateAccount() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { accountId: string; companyId: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.activateAccount(data.accountId);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['accounts', variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ['activeAccounts', variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ['account', variables.accountId] });
      toast.success('Account activated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to activate account: ${error.message}`);
    },
  });
}

export function useDeleteAccount() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { accountId: string; companyId: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteAccount(data.accountId);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['accounts', variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ['activeAccounts', variables.companyId] });
      toast.success('Account deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete account: ${error.message}`);
    },
  });
}

export function useBulkDeleteAccounts() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { accountIds: string[]; companyId: string }) => {
      if (!actor) throw new Error('Actor not available');
      const promises = data.accountIds.map(id => actor.deleteAccount(id));
      return Promise.all(promises);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['accounts', variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ['activeAccounts', variables.companyId] });
      toast.success(`${variables.accountIds.length} accounts deleted successfully`);
      notifications.bulkOperationCompleted('Delete', variables.accountIds.length);
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete accounts: ${error.message}`);
    },
  });
}

export function useCloneAccount() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      accountId: string;
      newCode: string;
      newName: string;
      companyId: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.cloneAccount(data.accountId, data.newCode, data.newName);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['accounts', variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ['activeAccounts', variables.companyId] });
      toast.success('Account cloned successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to clone account: ${error.message}`);
    },
  });
}

export function useReclassifyAccount() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      accountId: string;
      newAccountType: AccountType;
      newSubtype: AccountSubtype;
      companyId: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.reclassifyAccount(data.accountId, data.newAccountType, data.newSubtype);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['accounts', variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ['activeAccounts', variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ['account', variables.accountId] });
      toast.success('Account reclassified successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to reclassify account: ${error.message}`);
    },
  });
}

export function useInitializeDefaultCOA() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (companyId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.initializeDefaultCOA(companyId);
    },
    onSuccess: (_, companyId) => {
      queryClient.invalidateQueries({ queryKey: ['accounts', companyId] });
      queryClient.invalidateQueries({ queryKey: ['activeAccounts', companyId] });
      toast.success('Default Chart of Accounts initialized successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to initialize COA: ${error.message}`);
    },
  });
}

// User Role Queries
export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
    refetchOnWindowFocus: true,
  });
}

// Settings Queries with instant sync and auto-save
export function useGetCompanySettings(companyId: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<CustomSettings | null>({
    queryKey: ['companySettings', companyId],
    queryFn: async () => {
      if (!actor || !companyId) return null;
      try {
        return await actor.getCompanySettings(companyId);
      } catch (error) {
        console.error('Failed to fetch company settings:', error);
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!companyId,
    refetchOnWindowFocus: true,
    staleTime: 0,
    retry: 1,
  });
}

export function useGetUserSettings() {
  const { actor, isFetching } = useActor();

  return useQuery<CustomSettings | null>({
    queryKey: ['userSettings'],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getUserSettings();
      } catch (error) {
        console.error('Failed to fetch user settings:', error);
        return null;
      }
    },
    enabled: !!actor && !isFetching,
    refetchOnWindowFocus: true,
    staleTime: 0,
    retry: 1,
  });
}

export function useGetEffectiveSettings(companyId: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<CustomSettings | null>({
    queryKey: ['effectiveSettings', companyId],
    queryFn: async () => {
      if (!actor || !companyId) return null;
      try {
        return await actor.getEffectiveSettings(companyId);
      } catch (error) {
        console.error('Failed to fetch effective settings:', error);
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!companyId,
    refetchOnWindowFocus: true,
    staleTime: 0,
    retry: 1,
  });
}

export function useSaveCompanySettings() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { companyId: string; settings: CustomSettings }) => {
      if (!actor) throw new Error('Actor not available');
      try {
        return await actor.saveCompanySettings(data.companyId, data.settings);
      } catch (error: any) {
        console.error('Backend error saving company settings:', error);
        throw new Error(error.message || 'Failed to save company settings');
      }
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['companySettings', variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ['effectiveSettings', variables.companyId] });
      toast.success('Company settings saved and synced to cloud');
      notifications.settingsChanged('Company Settings');
      notifications.syncCompleted();
    },
    onError: (error: Error) => {
      console.error('Save company settings error:', error);
      toast.error(`Failed to save company settings: ${error.message}`);
      notifications.syncFailed(error.message);
    },
  });
}

export function useSaveUserSettings() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (settings: CustomSettings) => {
      if (!actor) throw new Error('Actor not available');
      try {
        return await actor.saveUserSettings(settings);
      } catch (error: any) {
        console.error('Backend error saving user settings:', error);
        throw new Error(error.message || 'Failed to save user settings');
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userSettings'] });
      queryClient.invalidateQueries({ queryKey: ['effectiveSettings'] });
      toast.success('User settings saved and synced to cloud');
      notifications.settingsChanged('User Settings');
      notifications.syncCompleted();
    },
    onError: (error: Error) => {
      console.error('Save user settings error:', error);
      toast.error(`Failed to save user settings: ${error.message}`);
      notifications.syncFailed(error.message);
    },
  });
}

// Subscription and Activation Queries with real-time sync
export function useGetCompanySubscriptionStatus(companyId: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<SubscriptionStatus | null>({
    queryKey: ['subscriptionStatus', companyId],
    queryFn: async () => {
      if (!actor || !companyId) return null;
      return actor.getCompanySubscriptionStatus(companyId);
    },
    enabled: !!actor && !isFetching && !!companyId,
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}

export function useActivateSubscription() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { companyId: string; key: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.activateSubscription(data.companyId, data.key);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['subscriptionStatus', variables.companyId] });
      toast.success('Subscription activated successfully!');
      notifications.subscriptionActivated('Premium');
    },
    onError: (error: Error) => {
      toast.error(`Failed to activate subscription: ${error.message}`);
    },
  });
}

// Admin-only: Manual activation key creation with manual code entry
export function useCreateActivationKey() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      key: string;
      companyId: string;
      plan: SubscriptionPlan;
      expiresAt: bigint | null;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createActivationKey(data.key, data.companyId, data.plan, data.expiresAt);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activationKeys'] });
      toast.success('Activation key created successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to create activation key: ${error.message}`);
    },
  });
}

// Admin-only: View all activation keys
export function useGetAllActivationKeys() {
  const { actor, isFetching } = useActor();

  return useQuery<ActivationKey[]>({
    queryKey: ['activationKeys'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllActivationKeys();
    },
    enabled: !!actor && !isFetching,
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}

// Admin-only: View all company subscriptions
export function useGetAllCompanySubscriptions() {
  const { actor, isFetching } = useActor();

  return useQuery<[string, SubscriptionStatus][]>({
    queryKey: ['allSubscriptions'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCompanySubscriptions();
    },
    enabled: !!actor && !isFetching,
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}

// Admin-only: Deactivate activation key
export function useDeactivateActivationKey() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (key: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deactivateActivationKey(key);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activationKeys'] });
      toast.success('Activation key deactivated');
    },
    onError: (error: Error) => {
      toast.error(`Failed to deactivate key: ${error.message}`);
    },
  });
}

// Admin-only: Extend subscription
export function useExtendSubscription() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { companyId: string; newExpiresAt: bigint }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.extendSubscription(data.companyId, data.newExpiresAt);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['subscriptionStatus', variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ['allSubscriptions'] });
      toast.success('Subscription extended successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to extend subscription: ${error.message}`);
    },
  });
}

// Admin-only: Suspend subscription (for payment issues)
export function useSuspendSubscription() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (companyId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.suspendSubscription(companyId);
    },
    onSuccess: (_, companyId) => {
      queryClient.invalidateQueries({ queryKey: ['subscriptionStatus', companyId] });
      queryClient.invalidateQueries({ queryKey: ['allSubscriptions'] });
      toast.warning('Subscription suspended due to payment delay');
      notifications.subscriptionSuspended();
    },
    onError: (error: Error) => {
      toast.error(`Failed to suspend subscription: ${error.message}`);
    },
  });
}

// Admin-only: Reactivate subscription (after payment confirmation)
export function useReactivateSubscription() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (companyId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.reactivateSubscription(companyId);
    },
    onSuccess: (_, companyId) => {
      queryClient.invalidateQueries({ queryKey: ['subscriptionStatus', companyId] });
      queryClient.invalidateQueries({ queryKey: ['allSubscriptions'] });
      toast.success('Subscription reactivated successfully');
      notifications.subscriptionReactivated();
      notifications.paymentReceived();
    },
    onError: (error: Error) => {
      toast.error(`Failed to reactivate subscription: ${error.message}`);
    },
  });
}

export function useIsCompanyActive(companyId: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isCompanyActive', companyId],
    queryFn: async () => {
      if (!actor || !companyId) return false;
      return actor.isCompanyActive(companyId);
    },
    enabled: !!actor && !isFetching && !!companyId,
    refetchOnWindowFocus: true,
    staleTime: 0,
  });
}
