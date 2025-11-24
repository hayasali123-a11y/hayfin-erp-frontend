import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertCircle, Construction } from 'lucide-react';
import type { Company } from '../backend';
import type { ViewType } from '../pages/Dashboard';

interface ModulesViewProps {
  module: ViewType;
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany: (id: string | null) => void;
}

const moduleInfo: Record<string, { title: string; description: string; features: string[] }> = {
  sales: {
    title: 'Sales Module',
    description: 'Manage sales orders, invoicing, and customer relationships',
    features: [
      'Sales order management',
      'Invoice generation and tracking',
      'Customer management',
      'Payment tracking',
      'Sales reports and analytics',
      'Integration with Chart of Accounts',
    ],
  },
  purchases: {
    title: 'Purchases Module',
    description: 'Handle purchase orders, vendor management, and bill processing',
    features: [
      'Purchase order creation',
      'Vendor management',
      'Bill processing and approval',
      'Payment scheduling',
      'Purchase analytics',
      'Integration with Chart of Accounts',
    ],
  },
  inventory: {
    title: 'Inventory Module',
    description: 'Track stock levels, manage items, and warehouse operations',
    features: [
      'Item master management',
      'Stock tracking and adjustments',
      'Warehouse management',
      'Reorder point alerts',
      'Inventory valuation',
      'Integration with Chart of Accounts',
    ],
  },
  hr: {
    title: 'Human Resources Module',
    description: 'Employee management, attendance, and HR operations',
    features: [
      'Employee records management',
      'Attendance tracking',
      'Leave management',
      'Performance reviews',
      'Document management',
      'HR analytics',
    ],
  },
  payroll: {
    title: 'Payroll Module',
    description: 'Process salaries, manage tax calculations, and payroll reports',
    features: [
      'Salary processing',
      'Tax calculations (TDS, PF, ESI)',
      'Payslip generation',
      'Statutory compliance',
      'Payroll reports',
      'Integration with Chart of Accounts',
    ],
  },
  crm: {
    title: 'CRM Module',
    description: 'Customer relationship management and lead tracking',
    features: [
      'Lead management',
      'Contact management',
      'Opportunity tracking',
      'Sales pipeline',
      'Customer communication history',
      'CRM analytics',
    ],
  },
  analytics: {
    title: 'Analytics Module',
    description: 'Financial reports, business intelligence, and dashboards',
    features: [
      'Financial statements (P&L, Balance Sheet)',
      'Cash flow analysis',
      'Custom reports',
      'Business intelligence dashboards',
      'Trend analysis',
      'Export to Excel/PDF',
    ],
  },
};

export default function ModulesView({
  module,
  selectedCompanyId,
  companies,
  onSelectCompany,
}: ModulesViewProps) {
  const info = moduleInfo[module];

  if (!selectedCompanyId) {
    return (
      <div className="container mx-auto p-6">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Please select a company first to access this module.
          </AlertDescription>
        </Alert>
        {companies.length > 0 && (
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Select Company</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedCompanyId || ''} onValueChange={(value) => onSelectCompany(value || null)}>
                <SelectTrigger className="w-full max-w-md">
                  <SelectValue placeholder="Select a company" />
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

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">{info.title}</h2>
        <p className="text-muted-foreground">
          {companies.find((c) => c.id === selectedCompanyId)?.name || 'Company'}
        </p>
      </div>

      <Card className="border-dashed bg-muted/30">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Construction className="h-16 w-16 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">Module Under Development</h3>
          <p className="text-muted-foreground text-center max-w-md mb-6">
            {info.description}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Planned Features</CardTitle>
          <CardDescription>Features that will be available in this module</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {info.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          This module is currently under development. The backend infrastructure is ready, and the
          frontend interface will be implemented in future updates.
        </AlertDescription>
      </Alert>
    </div>
  );
}
