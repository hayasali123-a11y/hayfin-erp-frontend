import { useState } from 'react';
import {
  useGetAccountsByCompany,
  useCreateAccount,
  useUpdateAccount,
  useDeactivateAccount,
  useActivateAccount,
  useDeleteAccount,
  useBulkDeleteAccounts,
  useCloneAccount,
  useReclassifyAccount,
} from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Plus, Loader2, MoreVertical, Edit, Copy, Power, Layers, AlertCircle, Download, Upload, Trash2, Shuffle } from 'lucide-react';
import { AccountType, AccountSubtype, AccountStatus, type Account, type Company } from '../backend';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Checkbox } from '@/components/ui/checkbox';

interface ChartOfAccountsViewProps {
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany: (id: string | null) => void;
  isAdmin: boolean;
}

type FormMode = 'create' | 'edit';

export default function ChartOfAccountsView({
  selectedCompanyId,
  companies,
  onSelectCompany,
  isAdmin,
}: ChartOfAccountsViewProps) {
  const { data: accounts, isLoading } = useGetAccountsByCompany(selectedCompanyId);
  const createAccountMutation = useCreateAccount();
  const updateAccountMutation = useUpdateAccount();
  const deactivateAccountMutation = useDeactivateAccount();
  const activateAccountMutation = useActivateAccount();
  const deleteAccountMutation = useDeleteAccount();
  const bulkDeleteAccountsMutation = useBulkDeleteAccounts();
  const cloneAccountMutation = useCloneAccount();
  const reclassifyAccountMutation = useReclassifyAccount();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isReclassifyDialogOpen, setIsReclassifyDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isBulkDeleteDialogOpen, setIsBulkDeleteDialogOpen] = useState(false);
  const [formMode, setFormMode] = useState<FormMode>('create');
  const [editingAccount, setEditingAccount] = useState<Account | null>(null);
  const [reclassifyingAccount, setReclassifyingAccount] = useState<Account | null>(null);
  const [deletingAccount, setDeletingAccount] = useState<Account | null>(null);
  const [selectedAccounts, setSelectedAccounts] = useState<Set<string>>(new Set());
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    accountType: AccountType.asset,
    subtype: AccountSubtype.currentAsset,
    parentId: null as string | null,
    description: '',
    gstApplicable: false,
  });
  const [reclassifyData, setReclassifyData] = useState({
    accountType: AccountType.asset,
    subtype: AccountSubtype.currentAsset,
  });

  const accountTypeLabels: Record<AccountType, string> = {
    [AccountType.asset]: 'Asset',
    [AccountType.liability]: 'Liability',
    [AccountType.equity]: 'Equity',
    [AccountType.revenue]: 'Revenue',
    [AccountType.expense]: 'Expense',
    [AccountType.other]: 'Other',
  };

  const accountSubtypeLabels: Record<AccountSubtype, string> = {
    [AccountSubtype.currentAsset]: 'Current Asset',
    [AccountSubtype.nonCurrentAsset]: 'Non-Current Asset',
    [AccountSubtype.currentLiability]: 'Current Liability',
    [AccountSubtype.nonCurrentLiability]: 'Non-Current Liability',
    [AccountSubtype.operatingRevenue]: 'Operating Revenue',
    [AccountSubtype.nonOperatingRevenue]: 'Non-Operating Revenue',
    [AccountSubtype.operatingExpense]: 'Operating Expense',
    [AccountSubtype.nonOperatingExpense]: 'Non-Operating Expense',
    [AccountSubtype.other]: 'Other',
  };

  const accountTypeColors: Record<AccountType, string> = {
    [AccountType.asset]: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    [AccountType.liability]: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
    [AccountType.equity]: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    [AccountType.revenue]: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20',
    [AccountType.expense]: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20',
    [AccountType.other]: 'bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20',
  };

  const accountTypeDescriptions: Record<AccountType, string> = {
    [AccountType.asset]: 'Resources owned by the company',
    [AccountType.liability]: 'Obligations owed by the company',
    [AccountType.equity]: 'Owner\'s stake in the company',
    [AccountType.revenue]: 'Income from business operations',
    [AccountType.expense]: 'Costs of doing business',
    [AccountType.other]: 'Extraordinary gains and losses',
  };

  const getSubtypesForType = (type: AccountType): AccountSubtype[] => {
    switch (type) {
      case AccountType.asset:
        return [AccountSubtype.currentAsset, AccountSubtype.nonCurrentAsset];
      case AccountType.liability:
        return [AccountSubtype.currentLiability, AccountSubtype.nonCurrentLiability];
      case AccountType.revenue:
        return [AccountSubtype.operatingRevenue, AccountSubtype.nonOperatingRevenue];
      case AccountType.expense:
        return [AccountSubtype.operatingExpense, AccountSubtype.nonOperatingExpense];
      default:
        return [AccountSubtype.other];
    }
  };

  const resetForm = () => {
    setFormData({
      code: '',
      name: '',
      accountType: AccountType.asset,
      subtype: AccountSubtype.currentAsset,
      parentId: null,
      description: '',
      gstApplicable: false,
    });
    setEditingAccount(null);
  };

  const handleOpenCreate = () => {
    resetForm();
    setFormMode('create');
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (account: Account) => {
    setEditingAccount(account);
    setFormData({
      code: account.code,
      name: account.name,
      accountType: account.accountType,
      subtype: account.subtype,
      parentId: account.parentId || null,
      description: account.description,
      gstApplicable: account.gstApplicable,
    });
    setFormMode('edit');
    setIsDialogOpen(true);
  };

  const handleOpenReclassify = (account: Account) => {
    setReclassifyingAccount(account);
    setReclassifyData({
      accountType: account.accountType,
      subtype: account.subtype,
    });
    setIsReclassifyDialogOpen(true);
  };

  const handleOpenDelete = (account: Account) => {
    setDeletingAccount(account);
    setIsDeleteDialogOpen(true);
  };

  const handleOpenBulkDelete = () => {
    if (selectedAccounts.size > 0) {
      setIsBulkDeleteDialogOpen(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCompanyId) return;

    try {
      if (formMode === 'create') {
        await createAccountMutation.mutateAsync({
          ...formData,
          companyId: selectedCompanyId,
        });
      } else if (editingAccount) {
        await updateAccountMutation.mutateAsync({
          accountId: editingAccount.id,
          ...formData,
          companyId: selectedCompanyId,
        });
      }
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error('Failed to save account:', error);
    }
  };

  const handleReclassify = async () => {
    if (!selectedCompanyId || !reclassifyingAccount) return;
    try {
      await reclassifyAccountMutation.mutateAsync({
        accountId: reclassifyingAccount.id,
        newAccountType: reclassifyData.accountType,
        newSubtype: reclassifyData.subtype,
        companyId: selectedCompanyId,
      });
      setIsReclassifyDialogOpen(false);
      setReclassifyingAccount(null);
    } catch (error) {
      console.error('Failed to reclassify account:', error);
    }
  };

  const handleDelete = async () => {
    if (!selectedCompanyId || !deletingAccount) return;
    try {
      await deleteAccountMutation.mutateAsync({
        accountId: deletingAccount.id,
        companyId: selectedCompanyId,
      });
      setIsDeleteDialogOpen(false);
      setDeletingAccount(null);
    } catch (error) {
      console.error('Failed to delete account:', error);
    }
  };

  const handleBulkDelete = async () => {
    if (!selectedCompanyId || selectedAccounts.size === 0) return;
    try {
      await bulkDeleteAccountsMutation.mutateAsync({
        accountIds: Array.from(selectedAccounts),
        companyId: selectedCompanyId,
      });
      setIsBulkDeleteDialogOpen(false);
      setSelectedAccounts(new Set());
    } catch (error) {
      console.error('Failed to bulk delete accounts:', error);
    }
  };

  const handleToggleStatus = async (account: Account) => {
    if (!selectedCompanyId) return;
    try {
      if (account.status === AccountStatus.active) {
        await deactivateAccountMutation.mutateAsync({
          accountId: account.id,
          companyId: selectedCompanyId,
        });
      } else {
        await activateAccountMutation.mutateAsync({
          accountId: account.id,
          companyId: selectedCompanyId,
        });
      }
    } catch (error) {
      console.error('Failed to toggle account status:', error);
    }
  };

  const handleClone = async (account: Account) => {
    if (!selectedCompanyId) return;
    const newCode = prompt('Enter new account code:', account.code + '-COPY');
    const newName = prompt('Enter new account name:', account.name + ' (Copy)');
    if (newCode && newName) {
      try {
        await cloneAccountMutation.mutateAsync({
          accountId: account.id,
          newCode,
          newName,
          companyId: selectedCompanyId,
        });
      } catch (error) {
        console.error('Failed to clone account:', error);
      }
    }
  };

  const handleAccountTypeChange = (type: AccountType) => {
    const subtypes = getSubtypesForType(type);
    setFormData({
      ...formData,
      accountType: type,
      subtype: subtypes[0],
    });
  };

  const handleReclassifyTypeChange = (type: AccountType) => {
    const subtypes = getSubtypesForType(type);
    setReclassifyData({
      accountType: type,
      subtype: subtypes[0],
    });
  };

  const toggleAccountSelection = (accountId: string) => {
    setSelectedAccounts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(accountId)) {
        newSet.delete(accountId);
      } else {
        newSet.add(accountId);
      }
      return newSet;
    });
  };

  const toggleSelectAll = () => {
    if (selectedAccounts.size === accounts?.length) {
      setSelectedAccounts(new Set());
    } else {
      setSelectedAccounts(new Set(accounts?.map(a => a.id) || []));
    }
  };

  const groupedAccounts = accounts?.reduce((acc, account) => {
    if (!acc[account.accountType]) {
      acc[account.accountType] = [];
    }
    acc[account.accountType].push(account);
    return acc;
  }, {} as Record<AccountType, Account[]>);

  const activeAccountsCount = accounts?.filter(a => a.status === AccountStatus.active).length || 0;
  const gstAccountsCount = accounts?.filter(a => a.gstApplicable).length || 0;

  if (!selectedCompanyId) {
    return (
      <div className="container mx-auto p-6">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Please select a company first to view and manage Chart of Accounts.
          </AlertDescription>
        </Alert>
        {companies.length > 0 && (
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Select Company</CardTitle>
              <CardDescription>Choose a company to manage its Chart of Accounts</CardDescription>
            </CardHeader>
            <CardContent>
              <Select value={selectedCompanyId || ''} onValueChange={(value) => onSelectCompany(value || null)}>
                <SelectTrigger className="w-full max-w-md">
                  <SelectValue placeholder="Select a company" />
                </SelectTrigger>
                <SelectContent>
                  {companies.map((company) => (
                    <SelectItem key={company.id} value={company.id}>
                      {company.name} ({company.currency})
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Chart of Accounts</h2>
            <p className="text-muted-foreground">
              {companies.find((c) => c.id === selectedCompanyId)?.name || 'Company'}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {isAdmin && selectedAccounts.size > 0 && (
              <Button variant="destructive" size="sm" onClick={handleOpenBulkDelete}>
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Selected ({selectedAccounts.size})
              </Button>
            )}
            {isAdmin && accounts && accounts.length > 0 && (
              <>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Export
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Export COA to CSV, Excel, or PDF</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Upload className="mr-2 h-4 w-4" />
                      Import
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Import accounts from file with AI mapping</p>
                  </TooltipContent>
                </Tooltip>
              </>
            )}
            {isAdmin && (
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={handleOpenCreate}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Account
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <form onSubmit={handleSubmit}>
                    <DialogHeader>
                      <DialogTitle>
                        {formMode === 'create' ? 'Create New Account' : 'Edit Account'}
                      </DialogTitle>
                      <DialogDescription>
                        {formMode === 'create'
                          ? 'Add a new account to your Chart of Accounts'
                          : 'Update account details'}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="code">Account Code</Label>
                          <Input
                            id="code"
                            placeholder="e.g., 1000"
                            value={formData.code}
                            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="accountType">Account Type</Label>
                          <Select
                            value={formData.accountType}
                            onValueChange={(value) => handleAccountTypeChange(value as AccountType)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {Object.values(AccountType).map((type) => (
                                <SelectItem key={type} value={type}>
                                  {accountTypeLabels[type]}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subtype">Subtype</Label>
                        <Select
                          value={formData.subtype}
                          onValueChange={(value) =>
                            setFormData({ ...formData, subtype: value as AccountSubtype })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {getSubtypesForType(formData.accountType).map((subtype) => (
                              <SelectItem key={subtype} value={subtype}>
                                {accountSubtypeLabels[subtype]}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="name">Account Name</Label>
                        <Input
                          id="name"
                          placeholder="e.g., Cash"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          placeholder="Account description"
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          rows={3}
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch
                          id="gstApplicable"
                          checked={formData.gstApplicable}
                          onCheckedChange={(checked) =>
                            setFormData({ ...formData, gstApplicable: checked })
                          }
                        />
                        <Label htmlFor="gstApplicable" className="cursor-pointer">
                          GST Applicable
                        </Label>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setIsDialogOpen(false);
                          resetForm();
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        disabled={createAccountMutation.isPending || updateAccountMutation.isPending}
                      >
                        {createAccountMutation.isPending || updateAccountMutation.isPending ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                          </>
                        ) : formMode === 'create' ? (
                          'Create Account'
                        ) : (
                          'Update Account'
                        )}
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {/* Summary Cards */}
        {accounts && accounts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Total Accounts</CardDescription>
                <CardTitle className="text-3xl">{accounts.length}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Active Accounts</CardDescription>
                <CardTitle className="text-3xl">{activeAccountsCount}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>GST Applicable</CardDescription>
                <CardTitle className="text-3xl">{gstAccountsCount}</CardTitle>
              </CardHeader>
            </Card>
          </div>
        )}

        {accounts && accounts.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Layers className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Accounts Yet</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Create your first account or initialize default COA
              </p>
            </CardContent>
          </Card>
        ) : (
          <Tabs defaultValue="all" className="space-y-4">
            <TabsList className="grid w-full grid-cols-7">
              <TabsTrigger value="all">All</TabsTrigger>
              {Object.values(AccountType).map((type) => (
                <TabsTrigger key={type} value={type}>
                  {accountTypeLabels[type]}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>All Accounts</CardTitle>
                  <CardDescription>Complete Chart of Accounts hierarchy</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        {isAdmin && (
                          <TableHead className="w-12">
                            <Checkbox
                              checked={selectedAccounts.size === accounts?.length && accounts.length > 0}
                              onCheckedChange={toggleSelectAll}
                            />
                          </TableHead>
                        )}
                        <TableHead>Code</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Subtype</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>GST</TableHead>
                        {isAdmin && <TableHead className="text-right">Actions</TableHead>}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {accounts?.map((account) => (
                        <TableRow key={account.id}>
                          {isAdmin && (
                            <TableCell>
                              <Checkbox
                                checked={selectedAccounts.has(account.id)}
                                onCheckedChange={() => toggleAccountSelection(account.id)}
                              />
                            </TableCell>
                          )}
                          <TableCell className="font-mono font-medium">{account.code}</TableCell>
                          <TableCell className="font-medium">{account.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className={accountTypeColors[account.accountType]}>
                              {accountTypeLabels[account.accountType]}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm text-muted-foreground">
                              {accountSubtypeLabels[account.subtype]}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Badge variant={account.status === AccountStatus.active ? 'default' : 'secondary'}>
                              {account.status === AccountStatus.active ? 'Active' : 'Inactive'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {account.gstApplicable ? (
                              <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20">
                                Yes
                              </Badge>
                            ) : (
                              <span className="text-muted-foreground text-sm">No</span>
                            )}
                          </TableCell>
                          {isAdmin && (
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem onClick={() => handleOpenEdit(account)}>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleClone(account)}>
                                    <Copy className="mr-2 h-4 w-4" />
                                    Clone
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleOpenReclassify(account)}>
                                    <Shuffle className="mr-2 h-4 w-4" />
                                    Reclassify
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleToggleStatus(account)}>
                                    <Power className="mr-2 h-4 w-4" />
                                    {account.status === AccountStatus.active ? 'Deactivate' : 'Activate'}
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem 
                                    onClick={() => handleOpenDelete(account)}
                                    className="text-destructive"
                                  >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          )}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {Object.values(AccountType).map((type) => {
              const typeAccounts = groupedAccounts?.[type] || [];
              const allTypeAccountsSelected = typeAccounts.length > 0 && typeAccounts.every(a => selectedAccounts.has(a.id));
              
              return (
                <TabsContent key={type} value={type}>
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle>{accountTypeLabels[type]} Accounts</CardTitle>
                          <CardDescription className="mt-1">
                            {accountTypeDescriptions[type]} • {typeAccounts.length} accounts
                          </CardDescription>
                        </div>
                        <div className={`p-3 rounded-lg ${accountTypeColors[type]}`}>
                          <Layers className="h-6 w-6" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            {isAdmin && (
                              <TableHead className="w-12">
                                <Checkbox
                                  checked={allTypeAccountsSelected}
                                  onCheckedChange={() => {
                                    setSelectedAccounts(prev => {
                                      const newSet = new Set(prev);
                                      typeAccounts.forEach(a => {
                                        if (allTypeAccountsSelected) {
                                          newSet.delete(a.id);
                                        } else {
                                          newSet.add(a.id);
                                        }
                                      });
                                      return newSet;
                                    });
                                  }}
                                />
                              </TableHead>
                            )}
                            <TableHead>Code</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Subtype</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>GST</TableHead>
                            {isAdmin && <TableHead className="text-right">Actions</TableHead>}
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {typeAccounts.length ? (
                            typeAccounts.map((account) => (
                              <TableRow key={account.id}>
                                {isAdmin && (
                                  <TableCell>
                                    <Checkbox
                                      checked={selectedAccounts.has(account.id)}
                                      onCheckedChange={() => toggleAccountSelection(account.id)}
                                    />
                                  </TableCell>
                                )}
                                <TableCell className="font-mono font-medium">{account.code}</TableCell>
                                <TableCell className="font-medium">{account.name}</TableCell>
                                <TableCell>
                                  <span className="text-sm text-muted-foreground">
                                    {accountSubtypeLabels[account.subtype]}
                                  </span>
                                </TableCell>
                                <TableCell className="text-muted-foreground text-sm max-w-xs truncate">
                                  {account.description || '—'}
                                </TableCell>
                                <TableCell>
                                  <Badge variant={account.status === AccountStatus.active ? 'default' : 'secondary'}>
                                    {account.status === AccountStatus.active ? 'Active' : 'Inactive'}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  {account.gstApplicable ? (
                                    <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20">
                                      Yes
                                    </Badge>
                                  ) : (
                                    <span className="text-muted-foreground text-sm">No</span>
                                  )}
                                </TableCell>
                                {isAdmin && (
                                  <TableCell className="text-right">
                                    <DropdownMenu>
                                      <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                          <MoreVertical className="h-4 w-4" />
                                        </Button>
                                      </DropdownMenuTrigger>
                                      <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={() => handleOpenEdit(account)}>
                                          <Edit className="mr-2 h-4 w-4" />
                                          Edit
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleClone(account)}>
                                          <Copy className="mr-2 h-4 w-4" />
                                          Clone
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleOpenReclassify(account)}>
                                          <Shuffle className="mr-2 h-4 w-4" />
                                          Reclassify
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleToggleStatus(account)}>
                                          <Power className="mr-2 h-4 w-4" />
                                          {account.status === AccountStatus.active ? 'Deactivate' : 'Activate'}
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem 
                                          onClick={() => handleOpenDelete(account)}
                                          className="text-destructive"
                                        >
                                          <Trash2 className="mr-2 h-4 w-4" />
                                          Delete
                                        </DropdownMenuItem>
                                      </DropdownMenuContent>
                                    </DropdownMenu>
                                  </TableCell>
                                )}
                              </TableRow>
                            ))
                          ) : (
                            <TableRow>
                              <TableCell colSpan={isAdmin ? 8 : 7} className="text-center py-8 text-muted-foreground">
                                No {accountTypeLabels[type].toLowerCase()} accounts found
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </TabsContent>
              );
            })}
          </Tabs>
        )}

        {/* Info Alert */}
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            The Chart of Accounts is integrated across all ERP modules. Changes here will affect Sales, Purchases, HR, Payroll, and Analytics modules.
          </AlertDescription>
        </Alert>

        {/* Reclassify Dialog */}
        <Dialog open={isReclassifyDialogOpen} onOpenChange={setIsReclassifyDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reclassify Account</DialogTitle>
              <DialogDescription>
                Change the account type and subtype for: {reclassifyingAccount?.name}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="reclassifyType">New Account Type</Label>
                <Select
                  value={reclassifyData.accountType}
                  onValueChange={(value) => handleReclassifyTypeChange(value as AccountType)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(AccountType).map((type) => (
                      <SelectItem key={type} value={type}>
                        {accountTypeLabels[type]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reclassifySubtype">New Subtype</Label>
                <Select
                  value={reclassifyData.subtype}
                  onValueChange={(value) =>
                    setReclassifyData({ ...reclassifyData, subtype: value as AccountSubtype })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {getSubtypesForType(reclassifyData.accountType).map((subtype) => (
                      <SelectItem key={subtype} value={subtype}>
                        {accountSubtypeLabels[subtype]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsReclassifyDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleReclassify}
                disabled={reclassifyAccountMutation.isPending}
              >
                {reclassifyAccountMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Reclassifying...
                  </>
                ) : (
                  'Reclassify'
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete the account "{deletingAccount?.name}" (Code: {deletingAccount?.code}).
                This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {deleteAccountMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  'Delete'
                )}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Bulk Delete Confirmation Dialog */}
        <AlertDialog open={isBulkDeleteDialogOpen} onOpenChange={setIsBulkDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Multiple Accounts?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete {selectedAccounts.size} selected account(s).
                This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleBulkDelete}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {bulkDeleteAccountsMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  `Delete ${selectedAccounts.size} Account(s)`
                )}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </TooltipProvider>
  );
}
