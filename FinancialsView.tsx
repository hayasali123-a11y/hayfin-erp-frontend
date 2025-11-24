import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calculator, FileText, TrendingUp, AlertCircle, Plus, Download, BookOpen, BarChart3 } from 'lucide-react';
import { useGetActiveAccountsByCompany } from '../hooks/useQueries';
import type { Company } from '../backend';
import { toast } from 'sonner';

interface FinancialsViewProps {
  selectedCompanyId: string | null;
  companies: Company[];
  language: 'en' | 'ta';
}

interface JournalEntry {
  id: string;
  date: Date;
  description: string;
  reference: string;
  entries: Array<{
    account: string;
    debit: number;
    credit: number;
  }>;
  status: 'draft' | 'posted';
}

export default function FinancialsView({
  selectedCompanyId,
  companies,
  language,
}: FinancialsViewProps) {
  const { data: accounts } = useGetActiveAccountsByCompany(selectedCompanyId);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    reference: '',
    debitAccount: '',
    debitAmount: '',
    creditAccount: '',
    creditAmount: '',
  });

  const t = language === 'en' ? {
    title: 'Financials Module',
    subtitle: 'General ledger, journal entries, and financial statements',
    selectCompany: 'Please select a company to access financials',
    generalLedger: 'General Ledger',
    journalEntries: 'Journal Entries',
    trialBalance: 'Trial Balance',
    financialStatements: 'Financial Statements',
    createEntry: 'Create Journal Entry',
    date: 'Date',
    description: 'Description',
    reference: 'Reference',
    debitAccount: 'Debit Account',
    creditAccount: 'Credit Account',
    amount: 'Amount',
    debit: 'Debit',
    credit: 'Credit',
    status: 'Status',
    actions: 'Actions',
    draft: 'Draft',
    posted: 'Posted',
    noEntries: 'No journal entries yet',
    createFirst: 'Create your first journal entry',
    save: 'Save Entry',
    cancel: 'Cancel',
    export: 'Export',
    account: 'Account',
    balance: 'Balance',
    totalDebits: 'Total Debits',
    totalCredits: 'Total Credits',
    profitLoss: 'Profit & Loss',
    balanceSheet: 'Balance Sheet',
    cashFlow: 'Cash Flow Statement',
    generateReport: 'Generate Report',
  } : {
    title: 'நிதி தொகுதி',
    subtitle: 'பொது லெட்ஜர், ஜர்னல் உள்ளீடுகள் மற்றும் நிதி அறிக்கைகள்',
    selectCompany: 'நிதியை அணுக ஒரு நிறுவனத்தைத் தேர்ந்தெடுக்கவும்',
    generalLedger: 'பொது லெட்ஜர்',
    journalEntries: 'ஜர்னல் உள்ளீடுகள்',
    trialBalance: 'சோதனை இருப்பு',
    financialStatements: 'நிதி அறிக்கைகள்',
    createEntry: 'ஜர்னல் உள்ளீட்டை உருவாக்கவும்',
    date: 'தேதி',
    description: 'விவரம்',
    reference: 'குறிப்பு',
    debitAccount: 'பற்று கணக்கு',
    creditAccount: 'வரவு கணக்கு',
    amount: 'தொகை',
    debit: 'பற்று',
    credit: 'வரவு',
    status: 'நிலை',
    actions: 'செயல்கள்',
    draft: 'வரைவு',
    posted: 'இடுகையிடப்பட்டது',
    noEntries: 'இன்னும் ஜர்னல் உள்ளீடுகள் இல்லை',
    createFirst: 'உங்கள் முதல் ஜர்னல் உள்ளீட்டை உருவாக்கவும்',
    save: 'உள்ளீட்டைச் சேமிக்கவும்',
    cancel: 'ரத்து செய்',
    export: 'ஏற்றுமதி',
    account: 'கணக்கு',
    balance: 'இருப்பு',
    totalDebits: 'மொத்த பற்றுகள்',
    totalCredits: 'மொத்த வரவுகள்',
    profitLoss: 'இலாபம் & நஷ்டம்',
    balanceSheet: 'இருப்புநிலை',
    cashFlow: 'பண ஓட்ட அறிக்கை',
    generateReport: 'அறிக்கையை உருவாக்கவும்',
  };

  if (!selectedCompanyId) {
    return (
      <div className="container mx-auto p-6">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{t.selectCompany}</AlertDescription>
        </Alert>
      </div>
    );
  }

  const handleCreateEntry = () => {
    if (!formData.debitAccount || !formData.creditAccount || !formData.debitAmount) {
      toast.error(language === 'en' ? 'Please fill all required fields' : 'அனைத்து தேவையான புலங்களையும் நிரப்பவும்');
      return;
    }

    const debitAmount = parseFloat(formData.debitAmount);
    const creditAmount = parseFloat(formData.creditAmount || formData.debitAmount);

    if (debitAmount !== creditAmount) {
      toast.error(language === 'en' ? 'Debit and credit amounts must be equal' : 'பற்று மற்றும் வரவு தொகைகள் சமமாக இருக்க வேண்டும்');
      return;
    }

    const newEntry: JournalEntry = {
      id: `JE-${Date.now()}`,
      date: new Date(formData.date),
      description: formData.description,
      reference: formData.reference,
      entries: [
        {
          account: formData.debitAccount,
          debit: debitAmount,
          credit: 0,
        },
        {
          account: formData.creditAccount,
          debit: 0,
          credit: creditAmount,
        },
      ],
      status: 'draft',
    };

    setJournalEntries(prev => [newEntry, ...prev]);
    setIsDialogOpen(false);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      description: '',
      reference: '',
      debitAccount: '',
      debitAmount: '',
      creditAccount: '',
      creditAmount: '',
    });
    toast.success(language === 'en' ? 'Journal entry created' : 'ஜர்னல் உள்ளீடு உருவாக்கப்பட்டது');
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">{t.title}</h2>
          <p className="text-muted-foreground">
            {companies.find((c) => c.id === selectedCompanyId)?.name || 'Company'}
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          {t.export}
        </Button>
      </div>

      <Tabs defaultValue="journal" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="journal">
            <BookOpen className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t.journalEntries}</span>
          </TabsTrigger>
          <TabsTrigger value="ledger">
            <Calculator className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t.generalLedger}</span>
          </TabsTrigger>
          <TabsTrigger value="trial">
            <FileText className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t.trialBalance}</span>
          </TabsTrigger>
          <TabsTrigger value="statements">
            <BarChart3 className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t.financialStatements}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="journal" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{t.journalEntries}</CardTitle>
                  <CardDescription>Create and manage journal entries</CardDescription>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      {t.createEntry}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>{t.createEntry}</DialogTitle>
                      <DialogDescription>Create a new journal entry with balanced debits and credits</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="date">{t.date}</Label>
                          <Input
                            id="date"
                            type="date"
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="reference">{t.reference}</Label>
                          <Input
                            id="reference"
                            placeholder="e.g., INV-001"
                            value={formData.reference}
                            onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description">{t.description}</Label>
                        <Textarea
                          id="description"
                          placeholder="Enter transaction description"
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          rows={2}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="debitAccount">{t.debitAccount}</Label>
                          <Select
                            value={formData.debitAccount}
                            onValueChange={(value) => setFormData({ ...formData, debitAccount: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select account" />
                            </SelectTrigger>
                            <SelectContent>
                              {accounts?.map((account) => (
                                <SelectItem key={account.id} value={`${account.name} (${account.code})`}>
                                  {account.code} - {account.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="creditAccount">{t.creditAccount}</Label>
                          <Select
                            value={formData.creditAccount}
                            onValueChange={(value) => setFormData({ ...formData, creditAccount: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select account" />
                            </SelectTrigger>
                            <SelectContent>
                              {accounts?.map((account) => (
                                <SelectItem key={account.id} value={`${account.name} (${account.code})`}>
                                  {account.code} - {account.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="amount">{t.amount}</Label>
                        <Input
                          id="amount"
                          type="number"
                          placeholder="0.00"
                          value={formData.debitAmount}
                          onChange={(e) => setFormData({ ...formData, debitAmount: e.target.value, creditAmount: e.target.value })}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                        {t.cancel}
                      </Button>
                      <Button onClick={handleCreateEntry}>
                        {t.save}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              {journalEntries.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">{t.noEntries}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{t.createFirst}</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t.date}</TableHead>
                      <TableHead>{t.reference}</TableHead>
                      <TableHead>{t.description}</TableHead>
                      <TableHead className="text-right">{t.debit}</TableHead>
                      <TableHead className="text-right">{t.credit}</TableHead>
                      <TableHead>{t.status}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {journalEntries.map((entry) => (
                      <TableRow key={entry.id}>
                        <TableCell>{entry.date.toLocaleDateString()}</TableCell>
                        <TableCell className="font-mono text-sm">{entry.reference}</TableCell>
                        <TableCell>{entry.description}</TableCell>
                        <TableCell className="text-right font-mono">
                          ₹{entry.entries[0].debit.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          ₹{entry.entries[1].credit.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Badge variant={entry.status === 'posted' ? 'default' : 'secondary'}>
                            {t[entry.status]}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ledger" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.generalLedger}</CardTitle>
              <CardDescription>View all account transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Account</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Debit</TableHead>
                    <TableHead>Credit</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Cash</TableCell>
                    <TableCell>2025-11-24</TableCell>
                    <TableCell>Opening Balance</TableCell>
                    <TableCell>₹50,000</TableCell>
                    <TableCell>-</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Sales</TableCell>
                    <TableCell>2025-11-24</TableCell>
                    <TableCell>Product Sale</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>₹20,000</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trial" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.trialBalance}</CardTitle>
              <CardDescription>Verify accounting equation balance</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Account</TableHead>
                    <TableHead>Debit</TableHead>
                    <TableHead>Credit</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Cash</TableCell>
                    <TableCell>₹50,000</TableCell>
                    <TableCell>-</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Sales</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>₹20,000</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="statements" className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">{t.profitLoss}</CardTitle>
                <CardDescription>Income statement</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  {t.generateReport}
                </Button>
              </CardContent>
            </Card>
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">{t.balanceSheet}</CardTitle>
                <CardDescription>Financial position</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  {t.generateReport}
                </Button>
              </CardContent>
            </Card>
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">{t.cashFlow}</CardTitle>
                <CardDescription>Cash movements</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  {t.generateReport}
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
