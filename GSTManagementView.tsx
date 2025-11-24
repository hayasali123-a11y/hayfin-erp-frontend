import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Receipt, FileText, Calculator, CheckCircle, AlertCircle, Download, Upload, Brain } from 'lucide-react';
import type { Company } from '../backend';

interface GSTManagementViewProps {
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany: (id: string | null) => void;
  language: 'en' | 'ta';
}

interface GSTTransaction {
  id: string;
  date: string;
  invoiceNo: string;
  partyName: string;
  amount: number;
  cgst: number;
  sgst: number;
  igst: number;
  total: number;
  type: 'inward' | 'outward';
  status: 'pending' | 'filed' | 'reconciled';
}

export default function GSTManagementView({
  selectedCompanyId,
  companies,
  onSelectCompany,
  language,
}: GSTManagementViewProps) {
  const [gstRate, setGstRate] = useState('18');
  const [amount, setAmount] = useState('');
  const [transactionType, setTransactionType] = useState<'intra' | 'inter'>('intra');
  const [filingPeriod, setFilingPeriod] = useState('2025-01');

  const t = language === 'en' ? {
    title: 'GST Management',
    subtitle: 'Comprehensive GST compliance and tax management',
    selectCompany: 'Select a company to manage GST',
    calculator: 'GST Calculator',
    filing: 'GST Filing',
    reconciliation: 'ITC Reconciliation',
    reports: 'GST Reports',
    amount: 'Amount',
    gstRate: 'GST Rate (%)',
    transactionType: 'Transaction Type',
    intraState: 'Intra-State (CGST + SGST)',
    interState: 'Inter-State (IGST)',
    calculate: 'Calculate',
    cgst: 'CGST',
    sgst: 'SGST',
    igst: 'IGST',
    totalAmount: 'Total Amount',
    filingPeriod: 'Filing Period',
    gstr1: 'GSTR-1',
    gstr2: 'GSTR-2',
    gstr3b: 'GSTR-3B',
    generateReturn: 'Generate Return',
    fileReturn: 'File Return',
    downloadJSON: 'Download JSON',
    uploadInvoices: 'Upload Invoices',
    itcAvailable: 'ITC Available',
    itcClaimed: 'ITC Claimed',
    itcPending: 'ITC Pending',
    reconcile: 'Reconcile',
    aiClassification: 'AI Tax Classification',
    confidence: 'Confidence',
    status: 'Status',
    pending: 'Pending',
    filed: 'Filed',
    reconciled: 'Reconciled',
    invoiceNo: 'Invoice No',
    partyName: 'Party Name',
    date: 'Date',
    type: 'Type',
    inward: 'Inward',
    outward: 'Outward',
    actions: 'Actions',
    viewDetails: 'View Details',
  } : {
    title: 'GST மேலாண்மை',
    subtitle: 'விரிவான GST இணக்கம் மற்றும் வரி மேலாண்மை',
    selectCompany: 'GST நிர்வகிக்க ஒரு நிறுவனத்தைத் தேர்ந்தெடுக்கவும்',
    calculator: 'GST கணக்கீட்டாளர்',
    filing: 'GST தாக்கல்',
    reconciliation: 'ITC சமரசம்',
    reports: 'GST அறிக்கைகள்',
    amount: 'தொகை',
    gstRate: 'GST விகிதம் (%)',
    transactionType: 'பரிவர்த்தனை வகை',
    intraState: 'மாநிலத்திற்குள் (CGST + SGST)',
    interState: 'மாநிலங்களுக்கு இடையே (IGST)',
    calculate: 'கணக்கிடு',
    cgst: 'CGST',
    sgst: 'SGST',
    igst: 'IGST',
    totalAmount: 'மொத்த தொகை',
    filingPeriod: 'தாக்கல் காலம்',
    gstr1: 'GSTR-1',
    gstr2: 'GSTR-2',
    gstr3b: 'GSTR-3B',
    generateReturn: 'திரும்ப உருவாக்கு',
    fileReturn: 'திரும்ப தாக்கல்',
    downloadJSON: 'JSON பதிவிறக்கு',
    uploadInvoices: 'விலைப்பட்டியல்களை பதிவேற்று',
    itcAvailable: 'ITC கிடைக்கிறது',
    itcClaimed: 'ITC கோரப்பட்டது',
    itcPending: 'ITC நிலுவையில்',
    reconcile: 'சமரசம்',
    aiClassification: 'AI வரி வகைப்பாடு',
    confidence: 'நம்பிக்கை',
    status: 'நிலை',
    pending: 'நிலுவையில்',
    filed: 'தாக்கல் செய்யப்பட்டது',
    reconciled: 'சமரசம் செய்யப்பட்டது',
    invoiceNo: 'விலைப்பட்டியல் எண்',
    partyName: 'கட்சி பெயர்',
    date: 'தேதி',
    type: 'வகை',
    inward: 'உள்நோக்கி',
    outward: 'வெளிநோக்கி',
    actions: 'செயல்கள்',
    viewDetails: 'விவரங்களைக் காண்க',
  };

  const selectedCompany = companies.find((c) => c.id === selectedCompanyId);

  // Mock data for demonstration
  const mockTransactions: GSTTransaction[] = [
    {
      id: '1',
      date: '2025-01-15',
      invoiceNo: 'INV-001',
      partyName: 'ABC Suppliers',
      amount: 10000,
      cgst: 900,
      sgst: 900,
      igst: 0,
      total: 11800,
      type: 'inward',
      status: 'reconciled',
    },
    {
      id: '2',
      date: '2025-01-18',
      invoiceNo: 'INV-002',
      partyName: 'XYZ Customer',
      amount: 25000,
      cgst: 2250,
      sgst: 2250,
      igst: 0,
      total: 29500,
      type: 'outward',
      status: 'filed',
    },
    {
      id: '3',
      date: '2025-01-20',
      invoiceNo: 'INV-003',
      partyName: 'Interstate Vendor',
      amount: 15000,
      cgst: 0,
      sgst: 0,
      igst: 2700,
      total: 17700,
      type: 'inward',
      status: 'pending',
    },
  ];

  const calculateGST = () => {
    const baseAmount = parseFloat(amount) || 0;
    const rate = parseFloat(gstRate) || 0;
    
    if (transactionType === 'intra') {
      const cgst = (baseAmount * rate) / 200;
      const sgst = (baseAmount * rate) / 200;
      return { cgst, sgst, igst: 0, total: baseAmount + cgst + sgst };
    } else {
      const igst = (baseAmount * rate) / 100;
      return { cgst: 0, sgst: 0, igst, total: baseAmount + igst };
    }
  };

  const gstResult = amount ? calculateGST() : null;

  if (!selectedCompanyId) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
          <Receipt className="h-16 w-16 text-muted-foreground" />
          <h3 className="text-xl font-semibold">{t.selectCompany}</h3>
          <Select value={selectedCompanyId || ''} onValueChange={onSelectCompany}>
            <SelectTrigger className="w-[300px]">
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
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">{t.title}</h2>
          <p className="text-muted-foreground">{t.subtitle}</p>
          {selectedCompany && (
            <p className="text-sm text-muted-foreground mt-1">
              {selectedCompany.name} - GST: {selectedCompany.gstNumber}
            </p>
          )}
        </div>
      </div>

      <Tabs defaultValue="calculator" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="calculator">
            <Calculator className="h-4 w-4 mr-2" />
            {t.calculator}
          </TabsTrigger>
          <TabsTrigger value="filing">
            <FileText className="h-4 w-4 mr-2" />
            {t.filing}
          </TabsTrigger>
          <TabsTrigger value="reconciliation">
            <CheckCircle className="h-4 w-4 mr-2" />
            {t.reconciliation}
          </TabsTrigger>
          <TabsTrigger value="reports">
            <Receipt className="h-4 w-4 mr-2" />
            {t.reports}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="calculator" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.calculator}</CardTitle>
              <CardDescription>Calculate CGST, SGST, and IGST for transactions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>{t.amount}</Label>
                  <Input
                    type="number"
                    placeholder="10000"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.gstRate}</Label>
                  <Select value={gstRate} onValueChange={setGstRate}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5%</SelectItem>
                      <SelectItem value="12">12%</SelectItem>
                      <SelectItem value="18">18%</SelectItem>
                      <SelectItem value="28">28%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>{t.transactionType}</Label>
                  <Select value={transactionType} onValueChange={(v) => setTransactionType(v as 'intra' | 'inter')}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="intra">{t.intraState}</SelectItem>
                      <SelectItem value="inter">{t.interState}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {gstResult && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted rounded-lg">
                  <div>
                    <p className="text-sm text-muted-foreground">{t.cgst}</p>
                    <p className="text-lg font-semibold">₹{gstResult.cgst.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t.sgst}</p>
                    <p className="text-lg font-semibold">₹{gstResult.sgst.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t.igst}</p>
                    <p className="text-lg font-semibold">₹{gstResult.igst.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t.totalAmount}</p>
                    <p className="text-lg font-semibold text-primary">₹{gstResult.total.toFixed(2)}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <Brain className="h-5 w-5 text-blue-600" />
                <p className="text-sm text-blue-900 dark:text-blue-100">
                  {t.aiClassification}: AI can automatically classify transactions and suggest appropriate GST rates
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="filing" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.filing}</CardTitle>
              <CardDescription>Generate and file GST returns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>{t.filingPeriod}</Label>
                <Input type="month" value={filingPeriod} onChange={(e) => setFilingPeriod(e.target.value)} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">{t.gstr1}</CardTitle>
                    <CardDescription>Outward supplies</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button className="w-full" variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      {t.downloadJSON}
                    </Button>
                    <Button className="w-full">
                      {t.fileReturn}
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">{t.gstr2}</CardTitle>
                    <CardDescription>Inward supplies</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button className="w-full" variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      {t.downloadJSON}
                    </Button>
                    <Button className="w-full">
                      {t.fileReturn}
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">{t.gstr3b}</CardTitle>
                    <CardDescription>Monthly summary</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button className="w-full" variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      {t.downloadJSON}
                    </Button>
                    <Button className="w-full">
                      {t.fileReturn}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reconciliation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.reconciliation}</CardTitle>
              <CardDescription>Input Tax Credit reconciliation and management</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">{t.itcAvailable}</p>
                      <p className="text-2xl font-bold text-green-600">₹45,000</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">{t.itcClaimed}</p>
                      <p className="text-2xl font-bold text-blue-600">₹38,000</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">{t.itcPending}</p>
                      <p className="text-2xl font-bold text-orange-600">₹7,000</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Button className="w-full">
                <CheckCircle className="mr-2 h-4 w-4" />
                {t.reconcile}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.reports}</CardTitle>
              <CardDescription>GST transaction reports and analytics</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.date}</TableHead>
                    <TableHead>{t.invoiceNo}</TableHead>
                    <TableHead>{t.partyName}</TableHead>
                    <TableHead>{t.type}</TableHead>
                    <TableHead className="text-right">{t.amount}</TableHead>
                    <TableHead className="text-right">{t.cgst}</TableHead>
                    <TableHead className="text-right">{t.sgst}</TableHead>
                    <TableHead className="text-right">{t.igst}</TableHead>
                    <TableHead>{t.status}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockTransactions.map((txn) => (
                    <TableRow key={txn.id}>
                      <TableCell>{txn.date}</TableCell>
                      <TableCell>{txn.invoiceNo}</TableCell>
                      <TableCell>{txn.partyName}</TableCell>
                      <TableCell>
                        <Badge variant={txn.type === 'inward' ? 'secondary' : 'default'}>
                          {txn.type === 'inward' ? t.inward : t.outward}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">₹{txn.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-right">₹{txn.cgst.toLocaleString()}</TableCell>
                      <TableCell className="text-right">₹{txn.sgst.toLocaleString()}</TableCell>
                      <TableCell className="text-right">₹{txn.igst.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            txn.status === 'reconciled'
                              ? 'default'
                              : txn.status === 'filed'
                              ? 'secondary'
                              : 'outline'
                          }
                        >
                          {txn.status === 'reconciled'
                            ? t.reconciled
                            : txn.status === 'filed'
                            ? t.filed
                            : t.pending}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

