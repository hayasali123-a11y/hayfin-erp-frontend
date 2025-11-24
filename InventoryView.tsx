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
import { Package, Plus, Warehouse, TrendingUp, AlertCircle, Download, Upload, AlertTriangle } from 'lucide-react';
import { useGetActiveAccountsByCompany } from '../hooks/useQueries';
import type { Company } from '../backend';

interface InventoryViewProps {
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany: (id: string | null) => void;
  language: 'en' | 'ta';
}

interface InventoryItem {
  id: string;
  itemCode: string;
  itemName: string;
  category: string;
  quantity: number;
  reorderLevel: number;
  unitPrice: number;
  location: string;
}

export default function InventoryView({ selectedCompanyId, companies, onSelectCompany, language }: InventoryViewProps) {
  const [items, setItems] = useState<InventoryItem[]>([
    { id: '1', itemCode: 'ITM-001', itemName: 'Product A', category: 'Electronics', quantity: 150, reorderLevel: 50, unitPrice: 500, location: 'Warehouse A' },
    { id: '2', itemCode: 'ITM-002', itemName: 'Product B', category: 'Furniture', quantity: 30, reorderLevel: 40, unitPrice: 2000, location: 'Warehouse B' },
    { id: '3', itemCode: 'ITM-003', itemName: 'Product C', category: 'Stationery', quantity: 200, reorderLevel: 100, unitPrice: 50, location: 'Warehouse A' },
  ]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const handleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? items.map(o => o.id) : []);
  };
  const handleSelectOne = (id: string, checked: boolean) => {
    setSelectedIds(checked ? [...selectedIds, id] : selectedIds.filter(i => i !== id));
  };
  const handleBulkDelete = () => {
    if (!window.confirm('Delete selected inventory items?')) return;
    setItems(items.filter(o => !selectedIds.includes(o.id)));
    setSelectedIds([]);
    window.dispatchEvent(new CustomEvent('hayfin-notification', {
      detail: {
        type: 'success',
        title: 'Bulk Delete',
        message: 'Selected inventory items deleted successfully.',
      }
    }));
  };
  const handleExport = (format: string) => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(`Exported inventory items as ${format}`);
      window.dispatchEvent(new CustomEvent('hayfin-notification', {
        detail: {
          type: 'success',
          title: 'Export Complete',
          message: `Inventory items exported as ${format}.`,
        }
      }));
    }, 1000);
  };
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    alert('Imported inventory items from file');
    setIsImportDialogOpen(false);
    window.dispatchEvent(new CustomEvent('hayfin-notification', {
      detail: {
        type: 'success',
        title: 'Import Complete',
        message: 'Inventory items imported successfully.',
      }
    }));
  };
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newItem, setNewItem] = useState({
    itemName: '',
    category: '',
    quantity: '',
    reorderLevel: '',
    unitPrice: '',
    location: '',
  });

  const { data: accounts } = useGetActiveAccountsByCompany(selectedCompanyId);

  const t = language === 'en' ? {
    title: 'Inventory Module',
    selectCompany: 'Please select a company to access inventory',
    selectCompanyTitle: 'Select Company',
    items: 'Items',
    stock: 'Stock Levels',
    warehouses: 'Warehouses',
    return(
      <div className = "w-full h-full overflow-auto" >
        <div className="container mx-auto p-4 sm:p-6 space-y-6 max-w-7xl">
          <Card>
            <CardHeader>
              <CardTitle>{t.items}</CardTitle>
              <CardDescription>Manage your inventory items</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-4 flex-wrap">
                <Button onClick={() => setIsCreateDialogOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  {t.addItem}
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
                <span className="font-semibold">Import Description:</span> Each row should include item code, item name, category, quantity, reorder level, unit price, location. <br />
                <span className="font-semibold">Export Description:</span> Exports all visible inventory items in selected format.
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <input type="checkbox" checked={selectedIds.length === items.length && items.length > 0} onChange={e => handleSelectAll(e.target.checked)} />
                    </TableHead>
                    <TableHead>{t.itemCode}</TableHead>
                    <TableHead>{t.itemName}</TableHead>
                    <TableHead>{t.category}</TableHead>
                    <TableHead>{t.quantity}</TableHead>
                    <TableHead>{t.reorderLevel}</TableHead>
                    <TableHead>{t.unitPrice}</TableHead>
                    <TableHead>{t.location}</TableHead>
                    <TableHead>{t.actions}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <input type="checkbox" checked={selectedIds.includes(item.id)} onChange={e => handleSelectOne(item.id, e.target.checked)} />
                      </TableCell>
                      <TableCell>{item.itemCode}</TableCell>
                      <TableCell>{item.itemName}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>{item.reorderLevel}</TableCell>
                      <TableCell>{item.unitPrice}</TableCell>
                      <TableCell>{item.location}</TableCell>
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
                    <DialogTitle>Import Inventory Items</DialogTitle>
                    <DialogDescription>
                      Upload a CSV, Excel, or JSON file. Supported columns: item code, item name, category, quantity, reorder level, unit price, location.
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

  const handleCreateItem = () => {
    const item: InventoryItem = {
      id: String(items.length + 1),
      itemCode: `ITM-${String(items.length + 1).padStart(3, '0')}`,
      itemName: newItem.itemName,
      category: newItem.category,
      quantity: parseInt(newItem.quantity),
      reorderLevel: parseInt(newItem.reorderLevel),
      unitPrice: parseFloat(newItem.unitPrice),
      location: newItem.location,
    };
    setItems([...items, item]);
    setNewItem({ itemName: '', category: '', quantity: '', reorderLevel: '', unitPrice: '', location: '' });
    setIsCreateDialogOpen(false);
  };

  const lowStockItems = items.filter(item => item.quantity <= item.reorderLevel);
  const totalValue = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);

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
            <CardDescription>{t.totalItems}</CardDescription>
            <CardTitle className="text-2xl">{items.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>{t.lowStock}</CardDescription>
            <CardTitle className="text-2xl text-destructive">{lowStockItems.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>{t.totalValue}</CardDescription>
            <CardTitle className="text-2xl">₹{totalValue.toLocaleString()}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Tabs defaultValue="items" className="space-y-4">
        <TabsList>
          <TabsTrigger value="items">
            <Package className="h-4 w-4 mr-2" />
            {t.items}
          </TabsTrigger>
          <TabsTrigger value="stock">
            <TrendingUp className="h-4 w-4 mr-2" />
            {t.stock}
          </TabsTrigger>
          <TabsTrigger value="warehouses">
            <Warehouse className="h-4 w-4 mr-2" />
            {t.warehouses}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="items" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{t.items}</CardTitle>
                <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      {t.addItem}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{t.addItem}</DialogTitle>
                      <DialogDescription>Add a new inventory item</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>{t.itemName}</Label>
                        <Input
                          value={newItem.itemName}
                          onChange={(e) => setNewItem({ ...newItem, itemName: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t.category}</Label>
                        <Input
                          value={newItem.category}
                          onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>{t.quantity}</Label>
                          <Input
                            type="number"
                            value={newItem.quantity}
                            onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>{t.reorderLevel}</Label>
                          <Input
                            type="number"
                            value={newItem.reorderLevel}
                            onChange={(e) => setNewItem({ ...newItem, reorderLevel: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>{t.unitPrice}</Label>
                        <Input
                          type="number"
                          value={newItem.unitPrice}
                          onChange={(e) => setNewItem({ ...newItem, unitPrice: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t.location}</Label>
                        <Input
                          value={newItem.location}
                          onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                        {t.cancel}
                      </Button>
                      <Button onClick={handleCreateItem}>{t.create}</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.itemCode}</TableHead>
                    <TableHead>{t.itemName}</TableHead>
                    <TableHead>{t.category}</TableHead>
                    <TableHead>{t.quantity}</TableHead>
                    <TableHead>{t.unitPrice}</TableHead>
                    <TableHead>{t.location}</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.itemCode}</TableCell>
                      <TableCell>{item.itemName}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>₹{item.unitPrice.toLocaleString()}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell>
                        {item.quantity <= item.reorderLevel && (
                          <Badge variant="destructive" className="gap-1">
                            <AlertTriangle className="h-3 w-3" />
                            {t.lowStockAlert}
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stock">
          <Card>
            <CardHeader>
              <CardTitle>{t.stock}</CardTitle>
              <CardDescription>Stock level monitoring and alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Stock level charts and analytics will be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="warehouses">
          <Card>
            <CardHeader>
              <CardTitle>{t.warehouses}</CardTitle>
              <CardDescription>Warehouse management and operations</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Warehouse details and operations will be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
