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
import { UserPlus, Plus, Target, TrendingUp, AlertCircle, Download, Upload } from 'lucide-react';
import type { Company } from '../backend';

interface CRMViewProps {
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany: (id: string | null) => void;
  language: 'en' | 'ta';
}

interface Lead {
  id: string;
  leadNumber: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  value: number;
  stage: 'new' | 'contacted' | 'qualified' | 'proposal' | 'won' | 'lost';
  source: string;
}

export default function CRMView({ selectedCompanyId, companies, onSelectCompany, language }: CRMViewProps) {
  const [leads, setLeads] = useState<Lead[]>([
    { id: '1', leadNumber: 'LEAD-001', name: 'Arun Kumar', company: 'Tech Solutions', email: 'arun@tech.com', phone: '+91-9876543240', value: 100000, stage: 'qualified', source: 'Website' },
    { id: '2', leadNumber: 'LEAD-002', name: 'Meena Patel', company: 'Digital Corp', email: 'meena@digital.com', phone: '+91-9876543241', value: 150000, stage: 'proposal', source: 'Referral' },
  ]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newLead, setNewLead] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    value: '',
    source: 'Website',
  });

  const t = language === 'en' ? {
    title: 'CRM Module',
    selectCompany: 'Please select a company to access CRM',
    selectCompanyTitle: 'Select Company',
    leads: 'Leads',
    opportunities: 'Opportunities',
    pipeline: 'Sales Pipeline',
    addLead: 'Add Lead',
    leadNumber: 'Lead Number',
    name: 'Name',
    company: 'Company',
    email: 'Email',
    phone: 'Phone',
    value: 'Value',
    stage: 'Stage',
    source: 'Source',
    actions: 'Actions',
    new: 'New',
    contacted: 'Contacted',
    qualified: 'Qualified',
    proposal: 'Proposal',
    won: 'Won',
    lost: 'Lost',
    cancel: 'Cancel',
    create: 'Create',
    importExport: 'Import/Export',
    exportData: 'Export Data',
    importData: 'Import Data',
    totalLeads: 'Total Leads',
    qualifiedLeads: 'Qualified Leads',
    pipelineValue: 'Pipeline Value',
  } : {
    title: 'CRM தொகுதி',
    selectCompany: 'CRM ஐ அணுக ஒரு நிறுவனத்தைத் தேர்ந்தெடுக்கவும்',
    selectCompanyTitle: 'நிறுவனத்தைத் தேர்ந்தெடுக்கவும்',
    leads: 'லீட்ஸ்',
    opportunities: 'வாய்ப்புகள்',
    pipeline: 'விற்பனை பைப்லைன்',
    addLead: 'லீட் சேர்க்கவும்',
    leadNumber: 'லீட் எண்',
    name: 'பெயர்',
    company: 'நிறுவனம்',
    email: 'மின்னஞ்சல்',
    phone: 'தொலைபேசி',
    value: 'மதிப்பு',
    stage: 'நிலை',
    source: 'மூலம்',
    actions: 'செயல்கள்',
    new: 'புதிய',
    contacted: 'தொடர்பு கொள்ளப்பட்டது',
    qualified: 'தகுதியானது',
    proposal: 'முன்மொழிவு',
    won: 'வென்றது',
    lost: 'இழந்தது',
    cancel: 'ரத்து செய்',
    create: 'உருவாக்கு',
    importExport: 'இறக்குமதி/ஏற்றுமதி',
    exportData: 'தரவை ஏற்றுமதி செய்',
    importData: 'தரவை இறக்குமதி செய்',
    totalLeads: 'மொத்த லீட்ஸ்',
    qualifiedLeads: 'தகுதியான லீட்ஸ்',
    pipelineValue: 'பைப்லைன் மதிப்பு',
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

  const handleCreateLead = () => {
    const lead: Lead = {
      id: String(leads.length + 1),
      leadNumber: `LEAD-${String(leads.length + 1).padStart(3, '0')}`,
      name: newLead.name,
      company: newLead.company,
      email: newLead.email,
      phone: newLead.phone,
      value: parseFloat(newLead.value),
      stage: 'new',
      source: newLead.source,
    };
    setLeads([...leads, lead]);
    setNewLead({ name: '', company: '', email: '', phone: '', value: '', source: 'Website' });
    setIsCreateDialogOpen(false);
  };

  const qualifiedLeads = leads.filter(l => l.stage === 'qualified' || l.stage === 'proposal').length;
  const pipelineValue = leads.filter(l => l.stage !== 'lost' && l.stage !== 'won').reduce((sum, l) => sum + l.value, 0);

  const getStageColor = (stage: Lead['stage']) => {
    const colors = {
      new: 'secondary',
      contacted: 'default',
      qualified: 'default',
      proposal: 'default',
      won: 'default',
      lost: 'destructive',
    };
    return colors[stage];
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
            <CardDescription>{t.totalLeads}</CardDescription>
            <CardTitle className="text-2xl">{leads.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>{t.qualifiedLeads}</CardDescription>
            <CardTitle className="text-2xl">{qualifiedLeads}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>{t.pipelineValue}</CardDescription>
            <CardTitle className="text-2xl">₹{pipelineValue.toLocaleString()}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Tabs defaultValue="leads" className="space-y-4">
        <TabsList>
          <TabsTrigger value="leads">
            <UserPlus className="h-4 w-4 mr-2" />
            {t.leads}
          </TabsTrigger>
          <TabsTrigger value="opportunities">
            <Target className="h-4 w-4 mr-2" />
            {t.opportunities}
          </TabsTrigger>
          <TabsTrigger value="pipeline">
            <TrendingUp className="h-4 w-4 mr-2" />
            {t.pipeline}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="leads" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{t.leads}</CardTitle>
                <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      {t.addLead}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{t.addLead}</DialogTitle>
                      <DialogDescription>Add a new lead to your CRM</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>{t.name}</Label>
                        <Input
                          value={newLead.name}
                          onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t.company}</Label>
                        <Input
                          value={newLead.company}
                          onChange={(e) => setNewLead({ ...newLead, company: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t.email}</Label>
                        <Input
                          type="email"
                          value={newLead.email}
                          onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t.phone}</Label>
                        <Input
                          value={newLead.phone}
                          onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t.value}</Label>
                        <Input
                          type="number"
                          value={newLead.value}
                          onChange={(e) => setNewLead({ ...newLead, value: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t.source}</Label>
                        <Select value={newLead.source} onValueChange={(value) => setNewLead({ ...newLead, source: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Website">Website</SelectItem>
                            <SelectItem value="Referral">Referral</SelectItem>
                            <SelectItem value="Social Media">Social Media</SelectItem>
                            <SelectItem value="Cold Call">Cold Call</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                        {t.cancel}
                      </Button>
                      <Button onClick={handleCreateLead}>{t.create}</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.leadNumber}</TableHead>
                    <TableHead>{t.name}</TableHead>
                    <TableHead>{t.company}</TableHead>
                    <TableHead>{t.email}</TableHead>
                    <TableHead>{t.value}</TableHead>
                    <TableHead>{t.stage}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leads.map((lead) => (
                    <TableRow key={lead.id}>
                      <TableCell className="font-medium">{lead.leadNumber}</TableCell>
                      <TableCell>{lead.name}</TableCell>
                      <TableCell>{lead.company}</TableCell>
                      <TableCell>{lead.email}</TableCell>
                      <TableCell>₹{lead.value.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant={getStageColor(lead.stage) as any}>
                          {t[lead.stage]}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="opportunities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.opportunities}</CardTitle>
              <CardDescription>Opportunity tracking and management</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Opportunity</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Website Redesign</TableCell>
                    <TableCell>₹80,000</TableCell>
                    <TableCell><Badge variant="default">Proposal</Badge></TableCell>
                    <TableCell><Button size="sm">View</Button></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Mobile App</TableCell>
                    <TableCell>₹120,000</TableCell>
                    <TableCell><Badge variant="secondary">Qualified</Badge></TableCell>
                    <TableCell><Button size="sm">View</Button></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pipeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.pipeline}</CardTitle>
              <CardDescription>Sales pipeline visualization</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Stage</TableHead>
                    <TableHead>Leads</TableHead>
                    <TableHead>Value</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Qualified</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>₹250,000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Proposal</TableCell>
                    <TableCell>1</TableCell>
                    <TableCell>₹100,000</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
