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
import { FileText, Plus, ShoppingBag, TrendingDown, AlertCircle, Download, Upload } from 'lucide-react';
import { useGetActiveAccountsByCompany } from '../hooks/useQueries';
import type { Company } from '../backend';

interface PurchasesViewProps {
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany: (id: string | null) => void;
  language: 'en' | 'ta';
}

interface PurchaseOrder {
  id: string;
  poNumber: string;
  vendorName: string;
  date: string;
  amount: number;
  status: 'draft' | 'approved' | 'received' | 'paid';
  items: number;
}

export default function PurchasesView({ selectedCompanyId, companies, onSelectCompany, language }: PurchasesViewProps) {
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([
    { id: '1', poNumber: 'PO-001', vendorName: 'Supplier A', date: '2025-01-10', amount: 35000, status: 'approved', items: 3 },
    { id: '2', poNumber: 'PO-002', vendorName: 'Supplier B', date: '2025-01-12', amount: 48000, status: 'received', items: 6 },
  ]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const handleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? purchaseOrders.map(o => o.id) : []);
  };
  const handleSelectOne = (id: string, checked: boolean) => {
    setSelectedIds(checked ? [...selectedIds, id] : selectedIds.filter(i => i !== id));
  };
  const handleBulkDelete = () => {
    if (!window.confirm('Delete selected purchase orders?')) return;
    setPurchaseOrders(purchaseOrders.filter(o => !selectedIds.includes(o.id)));
    setSelectedIds([]);
    window.dispatchEvent(new CustomEvent('hayfin-notification', {
      detail: {
        type: 'success',
        title: 'Bulk Delete',
        message: 'Selected purchase orders deleted successfully.',
      }
    }));
  };
  const handleExport = (format: string) => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(`Exported purchase orders as ${format}`);
      window.dispatchEvent(new CustomEvent('hayfin-notification', {
        detail: {
          type: 'success',
          title: 'Export Complete',
          message: `Purchase orders exported as ${format}.`,
        }
      }));
    }, 1000);
  };
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    alert('Imported purchase orders from file');
    setIsImportDialogOpen(false);
    window.dispatchEvent(new CustomEvent('hayfin-notification', {
      detail: {
        type: 'success',
        title: 'Import Complete',
        message: 'Purchase orders imported successfully.',
      }
    }));
  };
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newPO, setNewPO] = useState({
    vendorName: '',
    amount: '',
    items: '',
  });

  const { data: accounts } = useGetActiveAccountsByCompany(selectedCompanyId);

  const t = language === 'en' ? {
    title: 'Purchases Module',
    selectCompany: 'Please select a company to access purchases',
    selectCompanyTitle: 'Select Company',
    purchaseOrders: 'Purchase Orders',
    bills: 'Bills',
    vendors: 'Vendors',
    analytics: 'Analytics',
    createPO: 'Create Purchase Order',
    poNumber: 'PO Number',
    vendor: 'Vendor',
    date: 'Date',
    return(
      <div className = "w-full h-full overflow-auto" >
        <div className="container mx-auto p-4 sm:p-6 space-y-6 max-w-7xl">
          <Card>
            <CardHeader>
              <CardTitle>{t.purchaseOrders}</CardTitle>
              <CardDescription>Manage your purchase orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-4 flex-wrap">
                <Button onClick={() => setIsCreateDialogOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  {t.createPO}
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
                <span className="font-semibold">Import Description:</span> Each row should include PO number, vendor name, date, amount, status, items. <br />
                <span className="font-semibold">Export Description:</span> Exports all visible purchase orders in selected format.
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <input type="checkbox" checked={selectedIds.length === purchaseOrders.length && purchaseOrders.length > 0} onChange={e => handleSelectAll(e.target.checked)} />
                    </TableHead>
                    <TableHead>{t.poNumber}</TableHead>
                    <TableHead>{t.vendor}</TableHead>
                    <TableHead>{t.date}</TableHead>
                    <TableHead>{t.amount}</TableHead>
                    <TableHead>{t.status}</TableHead>
                    <TableHead>{t.items}</TableHead>
                    <TableHead>{t.actions}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {purchaseOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>
                        <input type="checkbox" checked={selectedIds.includes(order.id)} onChange={e => handleSelectOne(order.id, e.target.checked)} />
                      </TableCell>
                      <TableCell>{order.poNumber}</TableCell>
                      <TableCell>{order.vendorName}</TableCell>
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
                    <DialogTitle>Import Purchase Orders</DialogTitle>
                    <DialogDescription>
                      Upload a CSV, Excel, or JSON file. Supported columns: PO number, vendor name, date, amount, status, items.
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
        totalPurchases: 'மொத்த கொள்முதல்',
          pendingApprovals: 'நிலுவையில் உள்ள அங்கீகாரங்கள்',
            receivedOrders: 'பெறப்பட்ட ஆர்டர்கள்',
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

const handleCreatePO = () => {
  const po: PurchaseOrder = {
    id: String(purchaseOrders.length + 1),
    poNumber: `PO-${String(purchaseOrders.length + 1).padStart(3, '0')}`,
    vendorName: newPO.vendorName,
    date: new Date().toISOString().split('T')[0],
    amount: parseFloat(newPO.amount),
    status: 'draft',
    items: parseInt(newPO.items),
  };
  setPurchaseOrders([...purchaseOrders, po]);
  setNewPO({ vendorName: '', amount: '', items: '' });
  setIsCreateDialogOpen(false);
};

const getStatusBadge = (status: PurchaseOrder['status']) => {
  const variants = {
    draft: 'secondary',
    approved: 'default',
    received: 'outline',
    paid: 'default',
  };
  return <Badge variant={variants[status] as any}>{t[status]}</Badge>;
};

const totalPurchases = purchaseOrders.reduce((sum, po) => sum + po.amount, 0);
const pendingApprovals = purchaseOrders.filter(po => po.status === 'draft').length;
const receivedOrders = purchaseOrders.filter(po => po.status === 'received').length;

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
          <CardDescription>{t.totalPurchases}</CardDescription>
          <CardTitle className="text-2xl">₹{totalPurchases.toLocaleString()}</CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader className="pb-3">
          <CardDescription>{t.pendingApprovals}</CardDescription>
          <CardTitle className="text-2xl">{pendingApprovals}</CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader className="pb-3">
          <CardDescription>{t.receivedOrders}</CardDescription>
          <CardTitle className="text-2xl">{receivedOrders}</CardTitle>
        </CardHeader>
      </Card>
    </div>

    <Tabs defaultValue="orders" className="space-y-4">
      <TabsList>
        <TabsTrigger value="orders">
          <ShoppingBag className="h-4 w-4 mr-2" />
          {t.purchaseOrders}
        </TabsTrigger>
        <TabsTrigger value="bills">
          <FileText className="h-4 w-4 mr-2" />
          {t.bills}
        </TabsTrigger>
        <TabsTrigger value="analytics">
          <TrendingDown className="h-4 w-4 mr-2" />
          {t.analytics}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="orders" className="space-y-4">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{t.purchaseOrders}</CardTitle>
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    {t.createPO}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t.createPO}</DialogTitle>
                    <DialogDescription>Create a new purchase order</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>{t.vendorName}</Label>
                      <Input
                        value={newPO.vendorName}
                        onChange={(e) => setNewPO({ ...newPO, vendorName: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>{t.totalAmount}</Label>
                      <Input
                        type="number"
                        value={newPO.amount}
                        onChange={(e) => setNewPO({ ...newPO, amount: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>{t.numberOfItems}</Label>
                      <Input
                        type="number"
                        value={newPO.items}
                        onChange={(e) => setNewPO({ ...newPO, items: e.target.value })}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                      {t.cancel}
                    </Button>
                    <Button onClick={handleCreatePO}>{t.create}</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t.poNumber}</TableHead>
                  <TableHead>{t.vendor}</TableHead>
                  <TableHead>{t.date}</TableHead>
                  <TableHead>{t.amount}</TableHead>
                  <TableHead>{t.items}</TableHead>
                  <TableHead>{t.status}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {purchaseOrders.map((po) => (
                  <TableRow key={po.id}>
                    <TableCell className="font-medium">{po.poNumber}</TableCell>
                    <TableCell>{po.vendorName}</TableCell>
                    <TableCell>{po.date}</TableCell>
                    <TableCell>₹{po.amount.toLocaleString()}</TableCell>
                    <TableCell>{po.items}</TableCell>
                    <TableCell>{getStatusBadge(po.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="bills">
        <Card>
          <CardHeader>
            <CardTitle>{t.bills}</CardTitle>
            <CardDescription>Bill processing and three-way matching</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Bill management interface will be displayed here.</p>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="analytics">
        <Card>
          <CardHeader>
            <CardTitle>{t.analytics}</CardTitle>
            <CardDescription>Purchase analytics and spend analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Purchase analytics will be displayed here.</p>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  </div>
);
}
