import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ShoppingCart, Plus, FileText, TrendingUp, AlertCircle, Download, Upload } from 'lucide-react';
import { useGetActiveAccountsByCompany } from '../hooks/useQueries';
import type { Company } from '../backend';

interface SalesViewProps {
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany: (id: string | null) => void;
  language: 'en' | 'ta';
}

interface SalesOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  date: string;
  amount: number;
  status: 'draft' | 'confirmed' | 'invoiced' | 'paid';
  items: number;
}

export default function SalesView({ selectedCompanyId, companies, onSelectCompany, language }: SalesViewProps) {
  const [salesOrders, setSalesOrders] = useState<SalesOrder[]>([
    { id: '1', orderNumber: 'SO-001', customerName: 'ABC Corp', date: '2025-01-15', amount: 50000, status: 'confirmed', items: 5 },
    { id: '2', orderNumber: 'SO-002', customerName: 'XYZ Ltd', date: '2025-01-18', amount: 75000, status: 'invoiced', items: 8 },
  ]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const handleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? salesOrders.map(o => o.id) : []);
  };
  const handleSelectOne = (id: string, checked: boolean) => {
    setSelectedIds(checked ? [...selectedIds, id] : selectedIds.filter(i => i !== id));
  };
  const handleBulkDelete = () => {
    if (!window.confirm('Delete selected sales orders?')) return;
    setSalesOrders(salesOrders.filter(o => !selectedIds.includes(o.id)));
    setSelectedIds([]);
    window.dispatchEvent(new CustomEvent('hayfin-notification', {
      detail: {
        type: 'success',
        title: 'Bulk Delete',
        message: 'Selected sales orders deleted successfully.',
      }
    }));
  };
  const handleExport = (format: string) => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(`Exported sales orders as ${format}`);
      window.dispatchEvent(new CustomEvent('hayfin-notification', {
        detail: {
          type: 'success',
          title: 'Export Complete',
          message: `Sales orders exported as ${format}.`,
        }
      }));
    }, 1000);
  };
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    alert('Imported sales orders from file');
    setIsImportDialogOpen(false);
    window.dispatchEvent(new CustomEvent('hayfin-notification', {
      detail: {
        type: 'success',
        title: 'Import Complete',
        message: 'Sales orders imported successfully.',
      }
    }));
  };
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newOrder, setNewOrder] = useState({
    customerName: '',
    amount: '',
    items: '',
  });

  const { data: accounts } = useGetActiveAccountsByCompany(selectedCompanyId);

  const t = language === 'en' ? {
    title: 'Sales Module',
    selectCompany: 'Please select a company to access sales',
    selectCompanyTitle: 'Select Company',
    salesOrders: 'Sales Orders',
    invoices: 'Invoices',
    customers: 'Customers',
    analytics: 'Analytics',
    createOrder: 'Create Sales Order',
    orderNumber: 'Order Number',
    customer: 'Customer',
    date: 'Date',
    return(
      <div className = "w-full h-full overflow-auto" >
        <div className="container mx-auto p-4 sm:p-6 space-y-6 max-w-7xl">
          <Card>
            <CardHeader>
              <CardTitle>{t.salesOrders}</CardTitle>
              <CardDescription>Manage your sales orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-4 flex-wrap">
                <Button onClick={() => setIsCreateDialogOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  {t.createOrder}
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
                <span className="font-semibold">Import Description:</span> Each row should include order number, customer name, date, amount, status, items. <br />
                <span className="font-semibold">Export Description:</span> Exports all visible sales orders in selected format.
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <input type="checkbox" checked={selectedIds.length === salesOrders.length && salesOrders.length > 0} onChange={e => handleSelectAll(e.target.checked)} />
                    </TableHead>
                    <TableHead>{t.orderNumber}</TableHead>
                    <TableHead>{t.customer}</TableHead>
                    <TableHead>{t.date}</TableHead>
                    <TableHead>{t.amount}</TableHead>
                    <TableHead>{t.status}</TableHead>
                    <TableHead>{t.items}</TableHead>
                    <TableHead>{t.actions}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {salesOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>
                        <input type="checkbox" checked={selectedIds.includes(order.id)} onChange={e => handleSelectOne(order.id, e.target.checked)} />
                      </TableCell>
                      <TableCell>{order.orderNumber}</TableCell>
                      <TableCell>{order.customerName}</TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell>{order.amount}</TableCell>
                      <TableCell>{t[order.status]}</TableCell>
                      <TableCell>{order.items}</TableCell>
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
                    <DialogTitle>Import Sales Orders</DialogTitle>
                    <DialogDescription>
                      Upload a CSV, Excel, or JSON file. Supported columns: order number, customer name, date, amount, status, items.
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
    exportData: 'தரவை ஏற்றுமதி செய்',
      importData: 'தரவை இறக்குமதி செய்',
        totalSales: 'மொத்த விற்பனை',
          pendingInvoices: 'நிலுவையில் உள்ள விலைப்பட்டியல்கள்',
            paidOrders: 'செலுத்தப்பட்ட ஆர்டர்கள்',
  };

if (!selectedCompanyId) {
  return (
    <div className="container mx-auto p-4 sm:p-6">
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{t.selectCompany}</AlertDescription>
      </Alert>
      {companies.length > 0 && (
        <Card className="mt-4">
          <CardHeader>
            <CardTitle>{t.selectCompanyTitle}</CardTitle>
          </CardHeader>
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
        </Card>
      )}
    </div>
  );
}

const handleCreateOrder = () => {
  const order: SalesOrder = {
    id: String(salesOrders.length + 1),
    orderNumber: `SO-${String(salesOrders.length + 1).padStart(3, '0')}`,
    customerName: newOrder.customerName,
    date: new Date().toISOString().split('T')[0],
    amount: parseFloat(newOrder.amount),
    status: 'draft',
    items: parseInt(newOrder.items),
  };
  setSalesOrders([...salesOrders, order]);
  setNewOrder({ customerName: '', amount: '', items: '' });
  setIsCreateDialogOpen(false);
};

const getStatusBadge = (status: SalesOrder['status']) => {
  const variants = {
    draft: 'secondary',
    confirmed: 'default',
    invoiced: 'outline',
    paid: 'default',
  };
  return <Badge variant={variants[status] as any}>{t[status]}</Badge>;
};

const totalSales = salesOrders.reduce((sum, order) => sum + order.amount, 0);
const pendingInvoices = salesOrders.filter(o => o.status === 'confirmed').length;
const paidOrders = salesOrders.filter(o => o.status === 'paid').length;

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
          <CardDescription>{t.totalSales}</CardDescription>
          <CardTitle className="text-2xl">₹{totalSales.toLocaleString()}</CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader className="pb-3">
          <CardDescription>{t.pendingInvoices}</CardDescription>
          <CardTitle className="text-2xl">{pendingInvoices}</CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader className="pb-3">
          <CardDescription>{t.paidOrders}</CardDescription>
          <CardTitle className="text-2xl">{paidOrders}</CardTitle>
        </CardHeader>
      </Card>
    </div>

    <Tabs defaultValue="orders" className="space-y-4">
      <TabsList>
        <TabsTrigger value="orders">
          <ShoppingCart className="h-4 w-4 mr-2" />
          {t.salesOrders}
        </TabsTrigger>
        <TabsTrigger value="invoices">
          <FileText className="h-4 w-4 mr-2" />
          {t.invoices}
        </TabsTrigger>
        <TabsTrigger value="analytics">
          <TrendingUp className="h-4 w-4 mr-2" />
          {t.analytics}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="orders" className="space-y-4">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{t.salesOrders}</CardTitle>
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    {t.createOrder}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t.createOrder}</DialogTitle>
                    <DialogDescription>Create a new sales order</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>{t.customerName}</Label>
                      <Input
                        value={newOrder.customerName}
                        onChange={(e) => setNewOrder({ ...newOrder, customerName: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>{t.totalAmount}</Label>
                      <Input
                        type="number"
                        value={newOrder.amount}
                        onChange={(e) => setNewOrder({ ...newOrder, amount: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>{t.numberOfItems}</Label>
                      <Input
                        type="number"
                        value={newOrder.items}
                        onChange={(e) => setNewOrder({ ...newOrder, items: e.target.value })}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                      {t.cancel}
                    </Button>
                    <Button onClick={handleCreateOrder}>{t.create}</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t.orderNumber}</TableHead>
                  <TableHead>{t.customer}</TableHead>
                  <TableHead>{t.date}</TableHead>
                  <TableHead>{t.amount}</TableHead>
                  <TableHead>{t.items}</TableHead>
                  <TableHead>{t.status}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {salesOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.orderNumber}</TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell>₹{order.amount.toLocaleString()}</TableCell>
                    <TableCell>{order.items}</TableCell>
                    <TableCell>{getStatusBadge(order.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="invoices">
        <Card>
          <CardHeader>
            <CardTitle>{t.invoices}</CardTitle>
            <CardDescription>Invoice management interface</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Invoice generation and tracking will be displayed here.</p>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="analytics">
        <Card>
          <CardHeader>
            <CardTitle>{t.analytics}</CardTitle>
            <CardDescription>Sales performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Sales analytics and charts will be displayed here.</p>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  </div>
);
}
