import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Shield, FileCheck, AlertTriangle, CheckCircle, AlertCircle, Download, Upload } from 'lucide-react';
import type { Company } from '../backend';

interface ComplianceViewProps {
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany: (id: string | null) => void;
  language: 'en' | 'ta';
}

export default function ComplianceView({ selectedCompanyId, companies, onSelectCompany, language }: ComplianceViewProps) {
  const t = language === 'en' ? {
    title: 'Compliance Module',
    selectCompany: 'Please select a company to access compliance',
    selectCompanyTitle: 'Select Company',
    auditTrail: 'Audit Trail',
    regulations: 'Regulations',
    reports: 'Compliance Reports',
    checklist: 'Compliance Checklist',
    importExport: 'Import/Export',
    exportData: 'Export Data',
    importData: 'Import Data',
    totalChecks: 'Total Compliance Checks',
    compliant: 'Compliant',
    pending: 'Pending Review',
    nonCompliant: 'Non-Compliant',
    item: 'Item',
    status: 'Status',
    lastChecked: 'Last Checked',
    nextReview: 'Next Review',
    gstCompliance: 'GST Compliance',
    taxFiling: 'Tax Filing',
    auditReady: 'Audit Ready',
    dataProtection: 'Data Protection',
    financialReporting: 'Financial Reporting',
  } : {
    title: 'இணக்க தொகுதி',
    selectCompany: 'இணக்கத்தை அணுக ஒரு நிறுவனத்தைத் தேர்ந்தெடுக்கவும்',
    selectCompanyTitle: 'நிறுவனத்தைத் தேர்ந்தெடுக்கவும்',
    auditTrail: 'தணிக்கை பாதை',
    regulations: 'விதிமுறைகள்',
    reports: 'இணக்க அறிக்கைகள்',
    checklist: 'இணக்க சரிபார்ப்பு பட்டியல்',
    importExport: 'இறக்குமதி/ஏற்றுமதி',
    exportData: 'தரவை ஏற்றுமதி செய்',
    importData: 'தரவை இறக்குமதி செய்',
    totalChecks: 'மொத்த இணக்க சரிபார்ப்புகள்',
    compliant: 'இணக்கமானது',
    pending: 'மதிப்பாய்வு நிலுவையில்',
    nonCompliant: 'இணக்கமற்றது',
    item: 'பொருள்',
    status: 'நிலை',
    lastChecked: 'கடைசியாக சரிபார்க்கப்பட்டது',
    nextReview: 'அடுத்த மதிப்பாய்வு',
    gstCompliance: 'GST இணக்கம்',
    taxFiling: 'வரி தாக்கல்',
    auditReady: 'தணிக்கை தயார்',
    dataProtection: 'தரவு பாதுகாப்பு',
    financialReporting: 'நிதி அறிக்கை',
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

  const complianceItems = [
    { id: '1', item: t.gstCompliance, status: 'compliant', lastChecked: '2025-01-20', nextReview: '2025-02-20' },
    { id: '2', item: t.taxFiling, status: 'compliant', lastChecked: '2025-01-15', nextReview: '2025-02-15' },
    { id: '3', item: t.auditReady, status: 'pending', lastChecked: '2025-01-10', nextReview: '2025-02-10' },
    { id: '4', item: t.dataProtection, status: 'compliant', lastChecked: '2025-01-18', nextReview: '2025-02-18' },
    { id: '5', item: t.financialReporting, status: 'compliant', lastChecked: '2025-01-22', nextReview: '2025-02-22' },
  ];

  const compliantCount = complianceItems.filter(i => i.status === 'compliant').length;
  const pendingCount = complianceItems.filter(i => i.status === 'pending').length;

  const getStatusBadge = (status: string) => {
    if (status === 'compliant') {
      return (
        <Badge variant="default" className="gap-1">
          <CheckCircle className="h-3 w-3" />
          {t.compliant}
        </Badge>
      );
    } else if (status === 'pending') {
      return (
        <Badge variant="secondary" className="gap-1">
          <AlertTriangle className="h-3 w-3" />
          {t.pending}
        </Badge>
      );
    } else {
      return (
        <Badge variant="destructive" className="gap-1">
          <AlertCircle className="h-3 w-3" />
          {t.nonCompliant}
        </Badge>
      );
    }
  };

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
            <CardDescription>{t.totalChecks}</CardDescription>
            <CardTitle className="text-2xl">{complianceItems.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>{t.compliant}</CardDescription>
            <CardTitle className="text-2xl text-green-600">{compliantCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>{t.pending}</CardDescription>
            <CardTitle className="text-2xl text-amber-600">{pendingCount}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Tabs defaultValue="checklist" className="space-y-4">
        <TabsList>
          <TabsTrigger value="checklist">
            <FileCheck className="h-4 w-4 mr-2" />
            {t.checklist}
          </TabsTrigger>
          <TabsContent value="audit" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>{t.auditTrail}</CardTitle>
                <CardDescription>Audit trail and review logs</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Checked</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>GST Filing</TableCell>
                      <TableCell><Badge variant="default">Compliant</Badge></TableCell>
                      <TableCell>2025-11-20</TableCell>
                      <TableCell><Button size="sm">View</Button></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Data Protection</TableCell>
                      <TableCell><Badge variant="secondary">Pending</Badge></TableCell>
                      <TableCell>2025-11-18</TableCell>
                      <TableCell><Button size="sm">View</Button></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>{t.reports}</CardTitle>
                <CardDescription>Compliance reports and summaries</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Annual Compliance</TableCell>
                      <TableCell>2025-11-01</TableCell>
                      <TableCell><Badge variant="default">Completed</Badge></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>GST Audit</TableCell>
                      <TableCell>2025-10-15</TableCell>
                      <TableCell><Badge variant="secondary">Pending</Badge></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
          <TableHead>{t.nextReview}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {complianceItems.map((item) => (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.item}</TableCell>
            <TableCell>{getStatusBadge(item.status)}</TableCell>
            <TableCell>{item.lastChecked}</TableCell>
            <TableCell>{item.nextReview}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
            </CardContent >
          </Card >
        </TabsContent >

        <TabsContent value="audit">
          <Card>
            <CardHeader>
              <CardTitle>{t.auditTrail}</CardTitle>
              <CardDescription>Complete audit trail of all system activities</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Audit trail logs will be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>{t.reports}</CardTitle>
              <CardDescription>Generate compliance reports</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Compliance report generation interface will be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs >
    </div >
  );
}
