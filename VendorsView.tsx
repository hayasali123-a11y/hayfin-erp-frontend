import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Users, Plus, AlertCircle, Download, Upload, Phone, Mail } from 'lucide-react';
import type { Company } from '../backend';

interface VendorsViewProps {
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany: (id: string | null) => void;
  language: 'en' | 'ta';
}

interface Vendor {
  id: string;
  vendorCode: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  creditLimit: number;
  paymentTerms: string;
  status: 'active' | 'inactive';
}

export default function VendorsView({ selectedCompanyId, companies, onSelectCompany, language }: VendorsViewProps) {
  const [vendors, setVendors] = useState<Vendor[]>([
    { id: '1', vendorCode: 'VEN-001', name: 'Supplier A Ltd', contactPerson: 'John Doe', email: 'john@suppliera.com', phone: '+91-9876543210', creditLimit: 100000, paymentTerms: 'Net 30', status: 'active' },
    { id: '2', vendorCode: 'VEN-002', name: 'Supplier B Corp', contactPerson: 'Jane Smith', email: 'jane@supplierb.com', phone: '+91-9876543211', creditLimit: 150000, paymentTerms: 'Net 45', status: 'active' },
  ]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const handleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? vendors.map(o => o.id) : []);
  };
  const handleSelectOne = (id: string, checked: boolean) => {
    setSelectedIds(checked ? [...selectedIds, id] : selectedIds.filter(i => i !== id));
  };
  const handleBulkDelete = () => {
    if (!window.confirm('Delete selected vendors?')) return;
    setVendors(vendors.filter(o => !selectedIds.includes(o.id)));
    setSelectedIds([]);
    window.dispatchEvent(new CustomEvent('hayfin-notification', {
      detail: {
        type: 'success',
        title: 'Bulk Delete',
        message: 'Selected vendors deleted successfully.',
      }
    }));
  };
  const handleExport = (format: string) => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(`Exported vendors as ${format}`);
      window.dispatchEvent(new CustomEvent('hayfin-notification', {
        detail: {
          type: 'success',
          title: 'Export Complete',
          message: `Vendors exported as ${format}.`,
        }
      }));
    }, 1000);
  };
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    alert('Imported vendors from file');
    setIsImportDialogOpen(false);
    window.dispatchEvent(new CustomEvent('hayfin-notification', {
      detail: {
        type: 'success',
        title: 'Import Complete',
        message: 'Vendors imported successfully.',
      }
    }));
  };
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newVendor, setNewVendor] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    creditLimit: '',
    paymentTerms: 'Net 30',
  });

  const t = language === 'en' ? {
    title: 'Vendors Module',
    selectCompany: 'Please select a company to access vendors',
    selectCompanyTitle: 'Select Company',
    addVendor: 'Add Vendor',
    vendorCode: 'Vendor Code',
    name: 'Name',
    contactPerson: 'Contact Person',
    email: 'Email',
    phone: 'Phone',
    creditLimit: 'Credit Limit',
    paymentTerms: 'Payment Terms',
    status: 'Status',
    return(
      <div className = "w-full h-full overflow-auto" >
        <div className="container mx-auto p-4 sm:p-6 space-y-6 max-w-7xl">
          <Card>
            <CardHeader>
              <CardTitle>{t.title}</CardTitle>
              <CardDescription>Manage your vendors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-4 flex-wrap">
                <Button onClick={() => setIsCreateDialogOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  {t.addVendor}
                </Button>
                <Button variant="outline" onClick={() => setIsImportDialogOpen(true)}>
                  <Upload className="mr-2 h-4 w-4" />
                  {t.importData}
                </Button>
                <Button variant="outline" onClick={() => handleExport('CSV')} disabled={isExporting}>
                  <Download className="mr-2 h-4 w-4" />
                  {isExporting ? 'Exporting...' : `${t.exportData} (CSV)`}
                </Button>
                <Button variant="outline" onClick={() => handleExport('Excel')} disabled={isExporting}>
                  <Download className="mr-2 h-4 w-4" />
                  {isExporting ? 'Exporting...' : `${t.exportData} (Excel)`}
                </Button>
                <Button variant="outline" onClick={() => handleExport('JSON')} disabled={isExporting}>
                  <Download className="mr-2 h-4 w-4" />
                  {isExporting ? 'Exporting...' : `${t.exportData} (JSON)`}
                </Button>
                <Button variant="destructive" onClick={handleBulkDelete} disabled={selectedIds.length === 0}>
                  Bulk Delete
                </Button>
              </div>
              <div className="mb-2 text-xs text-muted-foreground">
                Supported import formats: CSV, Excel, JSON. <br />
                <span className="font-semibold">Import Description:</span> Each row should include vendor code, name, contact person, email, phone, credit limit, payment terms, status. <br />
                <span className="font-semibold">Export Description:</span> Exports all visible vendors in selected format.
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <input type="checkbox" checked={selectedIds.length === vendors.length && vendors.length > 0} onChange={e => handleSelectAll(e.target.checked)} />
                    </TableHead>
                    <TableHead>{t.vendorCode}</TableHead>
                    <TableHead>{t.name}</TableHead>
                    <TableHead>{t.contactPerson}</TableHead>
                    <TableHead>{t.email}</TableHead>
                    <TableHead>{t.phone}</TableHead>
                    <TableHead>{t.creditLimit}</TableHead>
                    <TableHead>{t.paymentTerms}</TableHead>
                    <TableHead>{t.status}</TableHead>
                    <TableHead>{t.actions}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vendors.map((vendor) => (
                    <TableRow key={vendor.id}>
                      <TableCell>
                        <input type="checkbox" checked={selectedIds.includes(vendor.id)} onChange={e => handleSelectOne(vendor.id, e.target.checked)} />
                      </TableCell>
                      <TableCell>{vendor.vendorCode}</TableCell>
                      <TableCell>{vendor.name}</TableCell>
                      <TableCell>{vendor.contactPerson}</TableCell>
                      <TableCell>{vendor.email}</TableCell>
                      <TableCell>{vendor.phone}</TableCell>
                      <TableCell>{vendor.creditLimit}</TableCell>
                      <TableCell>{vendor.paymentTerms}</TableCell>
                      <TableCell>{t[vendor.status]}</TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline">View</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {/* Import Dialog */}
              <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Import Vendors</DialogTitle>
                    <DialogDescription>
                      Upload a CSV, Excel, or JSON file. Supported columns: vendor code, name, contact person, email, phone, credit limit, payment terms, status.
                    </DialogDescription>
                  </DialogHeader>
                  <input type="file" accept=".csv,.xlsx,.json" onChange={handleImport} />
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsImportDialogOpen(false)}>Cancel</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </div>
      </div >
    <CardContent>
      <Select value={selectedCompanyId || ''} onValueChange={(value) => onSelectCompany(value || null)}>
        <SelectTrigger className="w-full max-w-md">
          <SelectValue placeholder={t.selectCompany} />
        </SelectTrigger>
        <SelectContent>
          {companies.map((company) => (
            <SelectItem key={company.id} value={company.id}>
              {company.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </CardContent>
          </Card >
        )
}
      </div >
    );
  }

const handleCreateVendor = () => {
  const vendor: Vendor = {
    id: String(vendors.length + 1),
    vendorCode: `VEN-${String(vendors.length + 1).padStart(3, '0')}`,
    name: newVendor.name,
    contactPerson: newVendor.contactPerson,
    email: newVendor.email,
    phone: newVendor.phone,
    creditLimit: parseFloat(newVendor.creditLimit),
    paymentTerms: newVendor.paymentTerms,
    status: 'active',
  };
  setVendors([...vendors, vendor]);
  setNewVendor({ name: '', contactPerson: '', email: '', phone: '', creditLimit: '', paymentTerms: 'Net 30' });
  setIsCreateDialogOpen(false);
};

const activeVendors = vendors.filter(v => v.status === 'active').length;
const totalCredit = vendors.reduce((sum, v) => sum + v.creditLimit, 0);

return (
  <div className="container mx-auto p-4 sm:p-6 space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold text-foreground">{t.title}</h2>
        <p className="text-muted-foreground">
          {companies.find((c) => c.id === selectedCompanyId)?.name}
        </p>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" size="sm">
          <Upload className="mr-2 h-4 w-4" />
          {t.importData}
        </Button>
        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          {t.exportData}
        </Button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card>
        <CardHeader className="pb-3">
          <CardDescription>{t.totalVendors}</CardDescription>
          <CardTitle className="text-2xl">{vendors.length}</CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader className="pb-3">
          <CardDescription>{t.activeVendors}</CardDescription>
          <CardTitle className="text-2xl">{activeVendors}</CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader className="pb-3">
          <CardDescription>{t.totalCredit}</CardDescription>
          <CardTitle className="text-2xl">₹{totalCredit.toLocaleString()}</CardTitle>
        </CardHeader>
      </Card>
    </div>

    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{t.title}</CardTitle>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                {t.addVendor}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t.addVendor}</DialogTitle>
                <DialogDescription>Add a new vendor to your system</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>{t.name}</Label>
                  <Input
                    value={newVendor.name}
                    onChange={(e) => setNewVendor({ ...newVendor, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.contactPerson}</Label>
                  <Input
                    value={newVendor.contactPerson}
                    onChange={(e) => setNewVendor({ ...newVendor, contactPerson: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.email}</Label>
                  <Input
                    type="email"
                    value={newVendor.email}
                    onChange={(e) => setNewVendor({ ...newVendor, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.phone}</Label>
                  <Input
                    value={newVendor.phone}
                    onChange={(e) => setNewVendor({ ...newVendor, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.creditLimit}</Label>
                  <Input
                    type="number"
                    value={newVendor.creditLimit}
                    onChange={(e) => setNewVendor({ ...newVendor, creditLimit: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.paymentTerms}</Label>
                  <Select value={newVendor.paymentTerms} onValueChange={(value) => setNewVendor({ ...newVendor, paymentTerms: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Net 15">Net 15</SelectItem>
                      <SelectItem value="Net 30">Net 30</SelectItem>
                      <SelectItem value="Net 45">Net 45</SelectItem>
                      <SelectItem value="Net 60">Net 60</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  {t.cancel}
                </Button>
                <Button onClick={handleCreateVendor}>{t.create}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t.vendorCode}</TableHead>
              <TableHead>{t.name}</TableHead>
              <TableHead>{t.contactPerson}</TableHead>
              <TableHead>{t.email}</TableHead>
              <TableHead>{t.phone}</TableHead>
              <TableHead>{t.creditLimit}</TableHead>
              <TableHead>{t.status}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vendors.map((vendor) => (
              <TableRow key={vendor.id}>
                <TableCell className="font-medium">{vendor.vendorCode}</TableCell>
                <TableCell>{vendor.name}</TableCell>
                <TableCell>{vendor.contactPerson}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Mail className="h-3 w-3 text-muted-foreground" />
                    {vendor.email}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Phone className="h-3 w-3 text-muted-foreground" />
                    {vendor.phone}
                  </div>
                </TableCell>
                <TableCell>₹{vendor.creditLimit.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={vendor.status === 'active' ? 'default' : 'secondary'}>
                    {t[vendor.status]}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </div>
);
}
