import { useState } from 'react';
import { useGetAllCompanies, useCreateCompany, useInitializeDefaultCOA, useUpdateCompany, useDeleteCompany } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Building2, Plus, Loader2, Calendar, DollarSign } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface CompaniesViewProps {
  selectedCompanyId: string | null;
  onSelectCompany: (id: string | null) => void;
  isAdmin: boolean;
}

export default function CompaniesView({ selectedCompanyId, onSelectCompany, isAdmin }: CompaniesViewProps) {
  const { data: companies, isLoading } = useGetAllCompanies();
  const createCompanyMutation = useCreateCompany();
  const initializeCOAMutation = useInitializeDefaultCOA();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editCompanyId, setEditCompanyId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    currency: 'INR',
    gstNumber: '',
  });
  const [editFormData, setEditFormData] = useState({
    name: '',
    currency: 'INR',
    gstNumber: '',
  });
  const [errors, setErrors] = useState({
    name: '',
    currency: '',
    gstNumber: '',
  });
  const [editErrors, setEditErrors] = useState({
    name: '',
    currency: '',
    gstNumber: '',
  });
  const updateCompanyMutation = useUpdateCompany();
  const deleteCompanyMutation = useDeleteCompany();
  const openEditDialog = (company: any) => {
    setEditCompanyId(company.id);
    setEditFormData({
      name: company.name,
      currency: company.currency,
      gstNumber: company.gstNumber,
    });
    setEditErrors({ name: '', currency: '', gstNumber: '' });
    setIsEditDialogOpen(true);
  };

  const validateEditForm = () => {
    const newErrors = {
      name: '',
      currency: '',
      gstNumber: '',
    };
    if (!editFormData.name.trim()) {
      newErrors.name = 'Company name is required';
    } else if (editFormData.name.trim().length < 2) {
      newErrors.name = 'Company name must be at least 2 characters';
    }
    if (!editFormData.currency.trim()) {
      newErrors.currency = 'Currency is required';
    } else if (editFormData.currency.trim().length !== 3) {
      newErrors.currency = 'Currency must be a 3-letter code (e.g., INR, USD)';
    }
    if (!editFormData.gstNumber.trim()) {
      newErrors.gstNumber = 'GST number is required';
    } else if (editFormData.gstNumber.trim().length < 10) {
      newErrors.gstNumber = 'GST number must be at least 10 characters';
    }
    setEditErrors(newErrors);
    return !newErrors.name && !newErrors.currency && !newErrors.gstNumber;
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEditForm() || !editCompanyId) {
      toast.error('Please fix the validation errors');
      return;
    }
    try {
      await updateCompanyMutation.mutateAsync({
        id: editCompanyId,
        name: editFormData.name.trim(),
        currency: editFormData.currency.trim().toUpperCase(),
        gstNumber: editFormData.gstNumber.trim(),
      });
      setIsEditDialogOpen(false);
      setEditCompanyId(null);
      setEditFormData({ name: '', currency: 'INR', gstNumber: '' });
      setEditErrors({ name: '', currency: '', gstNumber: '' });
      toast.success('Company updated successfully');
    } catch (error: any) {
      toast.error(`Failed to update company: ${error.message || 'Unknown error'}`);
    }
  };

  const handleDeleteCompany = async (companyId: string) => {
    if (!window.confirm('Are you sure you want to delete this company? This action cannot be undone.')) return;
    try {
      await deleteCompanyMutation.mutateAsync(companyId);
      if (selectedCompanyId === companyId) onSelectCompany(null);
      toast.success('Company deleted successfully');
    } catch (error: any) {
      toast.error(`Failed to delete company: ${error.message || 'Unknown error'}`);
    }
  };

  const validateForm = () => {
    const newErrors = {
      name: '',
      currency: '',
      gstNumber: '',
    };

    if (!formData.name.trim()) {
      newErrors.name = 'Company name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Company name must be at least 2 characters';
    }

    if (!formData.currency.trim()) {
      newErrors.currency = 'Currency is required';
    } else if (formData.currency.trim().length !== 3) {
      newErrors.currency = 'Currency must be a 3-letter code (e.g., INR, USD)';
    }

    if (!formData.gstNumber.trim()) {
      newErrors.gstNumber = 'GST number is required';
    } else if (formData.gstNumber.trim().length < 10) {
      newErrors.gstNumber = 'GST number must be at least 10 characters';
    }

    setErrors(newErrors);
    return !newErrors.name && !newErrors.currency && !newErrors.gstNumber;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the validation errors');
      return;
    }

    try {
      const companyId = await createCompanyMutation.mutateAsync({
        name: formData.name.trim(),
        currency: formData.currency.trim().toUpperCase(),
        gstNumber: formData.gstNumber.trim(),
      });
      await initializeCOAMutation.mutateAsync(companyId);
      setIsDialogOpen(false);
      setFormData({ name: '', currency: 'INR', gstNumber: '' });
      setErrors({ name: '', currency: '', gstNumber: '' });
      onSelectCompany(companyId);
      toast.success('Company created successfully with default Chart of Accounts');
    } catch (error: any) {
      console.error('Failed to create company:', error);
      toast.error(`Failed to create company: ${error.message || 'Unknown error'}`);
    }
  };

  const formatDate = (timestamp: bigint) => {
    return new Date(Number(timestamp) / 1000000).toLocaleDateString();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-auto">
      <div className="container mx-auto p-4 sm:p-6 space-y-6 max-w-7xl">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Companies</h2>
            <p className="text-muted-foreground">Manage your company entities</p>
          </div>
          {isAdmin && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Company
                </Button>
              </DialogTrigger>
              <DialogContent>
                <form onSubmit={handleSubmit}>
                  <DialogHeader>
                    <DialogTitle>Create New Company</DialogTitle>
                    <DialogDescription>
                      Add a new company to your ERP system. Default Chart of Accounts will be initialized automatically.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Company Name *</Label>
                      <Input
                        id="name"
                        placeholder="Enter company name"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          setErrors({ ...errors, name: '' });
                        }}
                        className={errors.name ? 'border-destructive' : ''}
                      />
                      {errors.name && (
                        <p className="text-xs text-destructive">{errors.name}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currency">Currency *</Label>
                      <Input
                        id="currency"
                        placeholder="e.g., INR, USD, EUR"
                        value={formData.currency}
                        onChange={(e) => {
                          setFormData({ ...formData, currency: e.target.value.toUpperCase() });
                          setErrors({ ...errors, currency: '' });
                        }}
                        maxLength={3}
                        className={errors.currency ? 'border-destructive' : ''}
                      />
                      {errors.currency && (
                        <p className="text-xs text-destructive">{errors.currency}</p>
                      )}
                      <p className="text-xs text-muted-foreground">3-letter currency code</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gstNumber">GST Number *</Label>
                      <Input
                        id="gstNumber"
                        placeholder="Enter GST number"
                        value={formData.gstNumber}
                        onChange={(e) => {
                          setFormData({ ...formData, gstNumber: e.target.value });
                          setErrors({ ...errors, gstNumber: '' });
                        }}
                        className={errors.gstNumber ? 'border-destructive' : ''}
                      />
                      {errors.gstNumber && (
                        <p className="text-xs text-destructive">{errors.gstNumber}</p>
                      )}
                      <p className="text-xs text-muted-foreground">Minimum 10 characters</p>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setIsDialogOpen(false);
                        setErrors({ name: '', currency: '', gstNumber: '' });
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={createCompanyMutation.isPending || initializeCOAMutation.isPending}
                    >
                      {createCompanyMutation.isPending || initializeCOAMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        'Create Company'
                      )}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {companies && companies.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Building2 className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Companies Yet</h3>
              <p className="text-sm text-muted-foreground mb-4">Create your first company to get started</p>
              {isAdmin && (
                <Button onClick={() => setIsDialogOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Company
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {companies?.map((company) => (
              <Card
                key={company.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${selectedCompanyId === company.id ? 'ring-2 ring-primary' : ''
                  }`}
                onClick={() => onSelectCompany(company.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="p-2 rounded-lg bg-primary/10 w-fit">
                      <Building2 className="h-6 w-6 text-primary" />
                    </div>
                    {selectedCompanyId === company.id && (
                      <Badge variant="default">Active</Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl mt-2">{company.name}</CardTitle>
                  <CardDescription>GST: {company.gstNumber}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <DollarSign className="h-4 w-4 flex-shrink-0" />
                    <span>Currency: {company.currency}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 flex-shrink-0" />
                    <span>Created: {formatDate(company.createdAt)}</span>
                  </div>
                  {isAdmin && (
                    <div className="flex gap-2 mt-2">
                      <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); openEditDialog(company); }}>
                        Edit
                      </Button>
                      <Button size="sm" variant="destructive" onClick={(e) => { e.stopPropagation(); handleDeleteCompany(company.id); }}>
                        Delete
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
            {/* Edit Company Dialog */}
            {isAdmin && (
              <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogContent>
                  <form onSubmit={handleEditSubmit}>
                    <DialogHeader>
                      <DialogTitle>Edit Company</DialogTitle>
                      <DialogDescription>
                        Update company details. Changes will be synced instantly.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="edit-name">Company Name *</Label>
                        <Input
                          id="edit-name"
                          placeholder="Enter company name"
                          value={editFormData.name}
                          onChange={(e) => {
                            setEditFormData({ ...editFormData, name: e.target.value });
                            setEditErrors({ ...editErrors, name: '' });
                          }}
                          className={editErrors.name ? 'border-destructive' : ''}
                        />
                        {editErrors.name && (
                          <p className="text-xs text-destructive">{editErrors.name}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="edit-currency">Currency *</Label>
                        <Input
                          id="edit-currency"
                          placeholder="e.g., INR, USD, EUR"
                          value={editFormData.currency}
                          onChange={(e) => {
                            setEditFormData({ ...editFormData, currency: e.target.value.toUpperCase() });
                            setEditErrors({ ...editErrors, currency: '' });
                          }}
                          maxLength={3}
                          className={editErrors.currency ? 'border-destructive' : ''}
                        />
                        {editErrors.currency && (
                          <p className="text-xs text-destructive">{editErrors.currency}</p>
                        )}
                        <p className="text-xs text-muted-foreground">3-letter currency code</p>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="edit-gstNumber">GST Number *</Label>
                        <Input
                          id="edit-gstNumber"
                          placeholder="Enter GST number"
                          value={editFormData.gstNumber}
                          onChange={(e) => {
                            setEditFormData({ ...editFormData, gstNumber: e.target.value });
                            setEditErrors({ ...editErrors, gstNumber: '' });
                          }}
                          className={editErrors.gstNumber ? 'border-destructive' : ''}
                        />
                        {editErrors.gstNumber && (
                          <p className="text-xs text-destructive">{editErrors.gstNumber}</p>
                        )}
                        <p className="text-xs text-muted-foreground">Minimum 10 characters</p>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setIsEditDialogOpen(false);
                          setEditCompanyId(null);
                          setEditErrors({ name: '', currency: '', gstNumber: '' });
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        disabled={updateCompanyMutation.isPending}
                      >
                        {updateCompanyMutation.isPending ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          'Save Changes'
                        )}
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
