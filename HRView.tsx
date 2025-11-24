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
import { Users, Plus, Calendar, TrendingUp, AlertCircle, Download, Upload } from 'lucide-react';
import type { Company } from '../backend';

interface HRViewProps {
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany: (id: string | null) => void;
  language: 'en' | 'ta';
}

interface Employee {
  id: string;
  employeeCode: string;
  name: string;
  department: string;
  designation: string;
  email: string;
  phone: string;
  joinDate: string;
  salary: number;
  status: 'active' | 'inactive';
}

export default function HRView({ selectedCompanyId, companies, onSelectCompany, language }: HRViewProps) {
  const [employees, setEmployees] = useState<Employee[]>([
    { id: '1', employeeCode: 'EMP-001', name: 'Rajesh Kumar', department: 'Finance', designation: 'Accountant', email: 'rajesh@company.com', phone: '+91-9876543230', joinDate: '2024-01-15', salary: 50000, status: 'active' },
    { id: '2', employeeCode: 'EMP-002', name: 'Priya Sharma', department: 'Sales', designation: 'Sales Manager', email: 'priya@company.com', phone: '+91-9876543231', joinDate: '2024-02-01', salary: 60000, status: 'active' },
  ]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    department: '',
    designation: '',
    email: '',
    phone: '',
    salary: '',
  });

  const t = language === 'en' ? {
    title: 'Human Resources Module',
    selectCompany: 'Please select a company to access HR',
    selectCompanyTitle: 'Select Company',
    employees: 'Employees',
    attendance: 'Attendance',
    leave: 'Leave Management',
    payroll: 'Payroll',
    addEmployee: 'Add Employee',
    employeeCode: 'Employee Code',
    name: 'Name',
    department: 'Department',
    designation: 'Designation',
    email: 'Email',
    phone: 'Phone',
    joinDate: 'Join Date',
    salary: 'Salary',
    status: 'Status',
    actions: 'Actions',
    active: 'Active',
    inactive: 'Inactive',
    cancel: 'Cancel',
    create: 'Create',
    importExport: 'Import/Export',
    exportData: 'Export Data',
    importData: 'Import Data',
    totalEmployees: 'Total Employees',
    activeEmployees: 'Active Employees',
    totalPayroll: 'Total Monthly Payroll',
  } : {
    title: 'மனித வள தொகுதி',
    selectCompany: 'HR ஐ அணுக ஒரு நிறுவனத்தைத் தேர்ந்தெடுக்கவும்',
    selectCompanyTitle: 'நிறுவனத்தைத் தேர்ந்தெடுக்கவும்',
    employees: 'பணியாளர்கள்',
    attendance: 'வருகை',
    leave: 'விடுப்பு மேலாண்மை',
    payroll: 'ஊதியம்',
    addEmployee: 'பணியாளரைச் சேர்க்கவும்',
    employeeCode: 'பணியாளர் குறியீடு',
    name: 'பெயர்',
    department: 'துறை',
    designation: 'பதவி',
    email: 'மின்னஞ்சல்',
    phone: 'தொலைபேசி',
    joinDate: 'சேர்ந்த தேதி',
    salary: 'சம்பளம்',
    status: 'நிலை',
    actions: 'செயல்கள்',
    active: 'செயலில்',
    inactive: 'செயலற்றது',
    cancel: 'ரத்து செய்',
    create: 'உருவாக்கு',
    importExport: 'இறக்குமதி/ஏற்றுமதி',
    exportData: 'தரவை ஏற்றுமதி செய்',
    importData: 'தரவை இறக்குமதி செய்',
    totalEmployees: 'மொத்த பணியாளர்கள்',
    activeEmployees: 'செயலில் உள்ள பணியாளர்கள்',
    totalPayroll: 'மொத்த மாதாந்திர ஊதியம்',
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

  const handleCreateEmployee = () => {
    const employee: Employee = {
      id: String(employees.length + 1),
      employeeCode: `EMP-${String(employees.length + 1).padStart(3, '0')}`,
      name: newEmployee.name,
      department: newEmployee.department,
      designation: newEmployee.designation,
      email: newEmployee.email,
      phone: newEmployee.phone,
      joinDate: new Date().toISOString().split('T')[0],
      salary: parseFloat(newEmployee.salary),
      status: 'active',
    };
    setEmployees([...employees, employee]);
    setNewEmployee({ name: '', department: '', designation: '', email: '', phone: '', salary: '' });
    setIsCreateDialogOpen(false);
  };

  const activeEmployees = employees.filter(e => e.status === 'active').length;
  const totalPayroll = employees.filter(e => e.status === 'active').reduce((sum, e) => sum + e.salary, 0);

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
            <CardDescription>{t.totalEmployees}</CardDescription>
            <CardTitle className="text-2xl">{employees.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>{t.activeEmployees}</CardDescription>
            <CardTitle className="text-2xl">{activeEmployees}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>{t.totalPayroll}</CardDescription>
            <CardTitle className="text-2xl">₹{totalPayroll.toLocaleString()}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Tabs defaultValue="employees" className="space-y-4">
        <TabsList>
          <TabsTrigger value="employees">
            <Users className="h-4 w-4 mr-2" />
            {t.employees}
          </TabsTrigger>
          <TabsTrigger value="attendance">
            <Calendar className="h-4 w-4 mr-2" />
            {t.attendance}
          </TabsTrigger>
          <TabsTrigger value="leave">
            <Calendar className="h-4 w-4 mr-2" />
            {t.leave}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="employees" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{t.employees}</CardTitle>
                <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      {t.addEmployee}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{t.addEmployee}</DialogTitle>
                      <DialogDescription>Add a new employee to your organization</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>{t.name}</Label>
                        <Input
                          value={newEmployee.name}
                          onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>{t.department}</Label>
                          <Input
                            value={newEmployee.department}
                            onChange={(e) => setNewEmployee({ ...newEmployee, department: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>{t.designation}</Label>
                          <Input
                            value={newEmployee.designation}
                            onChange={(e) => setNewEmployee({ ...newEmployee, designation: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>{t.email}</Label>
                        <Input
                          type="email"
                          value={newEmployee.email}
                          onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t.phone}</Label>
                        <Input
                          value={newEmployee.phone}
                          onChange={(e) => setNewEmployee({ ...newEmployee, phone: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t.salary}</Label>
                        <Input
                          type="number"
                          value={newEmployee.salary}
                          onChange={(e) => setNewEmployee({ ...newEmployee, salary: e.target.value })}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                        {t.cancel}
                      </Button>
                      <Button onClick={handleCreateEmployee}>{t.create}</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.employeeCode}</TableHead>
                    <TableHead>{t.name}</TableHead>
                    <TableHead>{t.department}</TableHead>
                    <TableHead>{t.designation}</TableHead>
                    <TableHead>{t.email}</TableHead>
                    <TableHead>{t.salary}</TableHead>
                    <TableHead>{t.status}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employees.map((employee) => (
                    <TableRow key={employee.id}>
                      <TableCell className="font-medium">{employee.employeeCode}</TableCell>
                      <TableCell>{employee.name}</TableCell>
                      <TableCell>{employee.department}</TableCell>
                      <TableCell>{employee.designation}</TableCell>
                      <TableCell>{employee.email}</TableCell>
                      <TableCell>₹{employee.salary.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant={employee.status === 'active' ? 'default' : 'secondary'}>
                          {t[employee.status]}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.attendance}</CardTitle>
              <CardDescription>Employee attendance tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Rajesh Kumar</TableCell>
                    <TableCell>2025-11-24</TableCell>
                    <TableCell><Badge variant="default">Present</Badge></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Priya Sharma</TableCell>
                    <TableCell>2025-11-24</TableCell>
                    <TableCell><Badge variant="secondary">Absent</Badge></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leave" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.leave}</CardTitle>
              <CardDescription>Leave requests and approvals</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>From</TableHead>
                    <TableHead>To</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Rajesh Kumar</TableCell>
                    <TableCell>Annual</TableCell>
                    <TableCell>2025-11-20</TableCell>
                    <TableCell>2025-11-22</TableCell>
                    <TableCell><Badge variant="default">Approved</Badge></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Priya Sharma</TableCell>
                    <TableCell>Sick</TableCell>
                    <TableCell>2025-11-23</TableCell>
                    <TableCell>2025-11-24</TableCell>
                    <TableCell><Badge variant="secondary">Pending</Badge></TableCell>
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
