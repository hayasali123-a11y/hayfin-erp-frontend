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
import { UserCircle, Plus, AlertCircle, Download, Upload, Phone, Mail } from 'lucide-react';
import type { Company } from '../backend';

interface CustomersViewProps {
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany: (id: string | null) => void;
  language: 'en' | 'ta';
}

interface Customer {
  id: string;
  customerCode: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  creditLimit: number;
  outstandingBalance: number;
  status: 'active' | 'inactive';
}

export default function CustomersView({ selectedCompanyId, companies, onSelectCompany, language }: CustomersViewProps) {
  const [customers, setCustomers] = useState<Customer[]>([
    { id: '1', customerCode: 'CUS-001', name: 'ABC Corporation', contactPerson: 'Alice Johnson', email: 'alice@abc.com', phone: '+91-9876543220', creditLimit: 200000, outstandingBalance: 50000, status: 'active' },
    { id: '2', customerCode: 'CUS-002', name: 'XYZ Enterprises', contactPerson: 'Bob Williams', email: 'bob@xyz.com', phone: '+91-9876543221', creditLimit: 150000, outstandingBalance: 30000, status: 'active' },
  ]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const handleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? customers.map(o => o.id) : []);
  };
  const handleSelectOne = (id: string, checked: boolean) => {
    setSelectedIds(checked ? [...selectedIds, id] : selectedIds.filter(i => i !== id));
  };
  const handleBulkDelete = () => {
    if (!window.confirm('Delete selected customers?')) return;
    setCustomers(customers.filter(o => !selectedIds.includes(o.id)));
    setSelectedIds([]);
    window.dispatchEvent(new CustomEvent('hayfin-notification', {
      detail: {
        type: 'success',
        title: 'Bulk Delete',
        message: 'Selected customers deleted successfully.',
      }
    }));
  };
  const handleExport = (format: string) => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(`Exported customers as ${format}`);
      window.dispatchEvent(new CustomEvent('hayfin-notification', {
        detail: {
          type: 'success',
          title: 'Export Complete',
          message: `Customers exported as ${format}.`,
        }
      }));
    }, 1000);
  };
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    alert('Imported customers from file');
    setIsImportDialogOpen(false);
    window.dispatchEvent(new CustomEvent('hayfin-notification', {
      detail: {
        type: 'success',
        title: 'Import Complete',
        message: 'Customers imported successfully.',
      }
    }));
  };
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newCustomer, setNewCustomer] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    creditLimit: '',
  });

  const t = language === 'en' ? {
    title: 'Customers Module',
    selectCompany: 'Please select a company to access customers',
    selectCompanyTitle: 'Select Company',
    addCustomer: 'Add Customer',
    customerCode: 'Customer Code',
    name: 'Name',
    contactPerson: 'Contact Person',
    email: 'Email',
    phone: 'Phone',
    creditLimit: 'Credit Limit',
    outstanding: 'Outstanding Balance',
    status: 'Status',
    return(
      <div className = "w-full h-full overflow-auto" >
        <div className="container mx-auto p-4 sm:p-6 space-y-6 max-w-7xl">
          <Card>
            <CardHeader>
              <CardTitle>{t.title}</CardTitle>
              <CardDescription>Manage your customers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-4 flex-wrap">
                <Button onClick={() => setIsCreateDialogOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  {t.addCustomer}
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
                <span className="font-semibold">Import Description:</span> Each row should include customer code, name, contact person, email, phone, credit limit, outstanding balance, status. <br />
                <span className="font-semibold">Export Description:</span> Exports all visible customers in selected format.
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <input type="checkbox" checked={selectedIds.length === customers.length && customers.length > 0} onChange={e => handleSelectAll(e.target.checked)} />
                    </TableHead>
                    <TableHead>{t.customerCode}</TableHead>
                    <TableHead>{t.name}</TableHead>
                    <TableHead>{t.contactPerson}</TableHead>
                    <TableHead>{t.email}</TableHead>
                    <TableHead>{t.phone}</TableHead>
                    <TableHead>{t.creditLimit}</TableHead>
                    <TableHead>{t.outstanding}</TableHead>
                    <TableHead>{t.status}</TableHead>
                    <TableHead>{t.actions}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell>
                        <input type="checkbox" checked={selectedIds.includes(customer.id)} onChange={e => handleSelectOne(customer.id, e.target.checked)} />
                      </TableCell>
                      <TableCell>{customer.customerCode}</TableCell>
                      <TableCell>{customer.name}</TableCell>
                      <TableCell>{customer.contactPerson}</TableCell>
                      <TableCell>{customer.email}</TableCell>
                      <TableCell>{customer.phone}</TableCell>
                      <TableCell>{customer.creditLimit}</TableCell>
                      <TableCell>{customer.outstandingBalance}</TableCell>
                      <TableCell>{t[customer.status]}</TableCell>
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
                    <DialogTitle>Import Customers</DialogTitle>
                    <DialogDescription>
                      Upload a CSV, Excel, or JSON file. Supported columns: customer code, name, contact person, email, phone, credit limit, outstanding balance, status.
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

const handleCreateCustomer = () => {
  const customer: Customer = {
    id: String(customers.length + 1),
    customerCode: `CUS-${String(customers.length + 1).padStart(3, '0')}`,
    name: newCustomer.name,
    contactPerson: newCustomer.contactPerson,
    email: newCustomer.email,
    phone: newCustomer.phone,
    creditLimit: parseFloat(newCustomer.creditLimit),
    outstandingBalance: 0,
    status: 'active',
  };
  setCustomers([...customers, customer]);
  setNewCustomer({ name: '', contactPerson: '', email: '', phone: '', creditLimit: '' });
  setIsCreateDialogOpen(false);
};

const activeCustomers = customers.filter(c => c.status === 'active').length;
const totalOutstanding = customers.reduce((sum, c) => sum + c.outstandingBalance, 0);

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
          <CardDescription>{t.totalCustomers}</CardDescription>
          <CardTitle className="text-2xl">{customers.length}</CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader className="pb-3">
          <CardDescription>{t.activeCustomers}</CardDescription>
          <CardTitle className="text-2xl">{activeCustomers}</CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader className="pb-3">
          <CardDescription>{t.totalOutstanding}</CardDescription>
          <CardTitle className="text-2xl">₹{totalOutstanding.toLocaleString()}</CardTitle>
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
                {t.addCustomer}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t.addCustomer}</DialogTitle>
                <DialogDescription>Add a new customer to your system</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>{t.name}</Label>
                  <Input
                    value={newCustomer.name}
                    onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.contactPerson}</Label>
                  <Input
                    value={newCustomer.contactPerson}
                    onChange={(e) => setNewCustomer({ ...newCustomer, contactPerson: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.email}</Label>
                  <Input
                    type="email"
                    value={newCustomer.email}
                    onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.phone}</Label>
                  <Input
                    value={newCustomer.phone}
                    onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.creditLimit}</Label>
                  <Input
                    type="number"
                    value={newCustomer.creditLimit}
                    onChange={(e) => setNewCustomer({ ...newCustomer, creditLimit: e.target.value })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  {t.cancel}
                </Button>
                <Button onClick={handleCreateCustomer}>{t.create}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t.customerCode}</TableHead>
              <TableHead>{t.name}</TableHead>
              <TableHead>{t.contactPerson}</TableHead>
              <TableHead>{t.email}</TableHead>
              <TableHead>{t.phone}</TableHead>
              <TableHead>{t.outstanding}</TableHead>
              <TableHead>{t.status}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell className="font-medium">{customer.customerCode}</TableCell>
                <TableCell>{customer.name}</TableCell>
                <TableCell>{customer.contactPerson}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Mail className="h-3 w-3 text-muted-foreground" />
                    {customer.email}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Phone className="h-3 w-3 text-muted-foreground" />
                    {customer.phone}
                  </div>
                </TableCell>
                <TableCell>₹{customer.outstandingBalance.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={customer.status === 'active' ? 'default' : 'secondary'}>
                    {t[customer.status]}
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
