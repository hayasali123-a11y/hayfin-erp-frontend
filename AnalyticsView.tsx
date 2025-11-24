import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { BarChart3, TrendingUp, DollarSign, Users, Package, Brain, AlertCircle, CheckCircle } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Company } from '../backend';

interface AnalyticsViewProps {
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany: (id: string | null) => void;
  language: 'en' | 'ta';
}

export default function AnalyticsView({
  selectedCompanyId,
  companies,
  onSelectCompany,
  language,
}: AnalyticsViewProps) {
  const [timePeriod, setTimePeriod] = useState('month');
  const [chartData, setChartData] = useState<any[]>([]);
  const [kpiData, setKpiData] = useState({
    revenue: 328000,
    expenses: 214000,
    profit: 114000,
    profitMargin: 34.8,
    revenueGrowth: 12.5,
    expenseGrowth: 5.2,
    profitGrowth: 24.8,
  });

  const t = language === 'en' ? {
    title: 'Analytics & Insights',
    subtitle: 'Real-time business intelligence and financial analytics',
    selectCompany: 'Select a company to view analytics',
    financial: 'Financial KPIs',
    aiAnalytics: 'AI Analytics',
    modules: 'Module Metrics',
    trends: 'Trends',
    revenue: 'Revenue',
    expenses: 'Expenses',
    profit: 'Profit',
    cashFlow: 'Cash Flow',
    timePeriod: 'Time Period',
    today: 'Today',
    week: 'This Week',
    month: 'This Month',
    quarter: 'This Quarter',
    year: 'This Year',
    aiConfidence: 'AI Confidence Distribution',
    highConfidence: 'High Confidence',
    mediumConfidence: 'Medium Confidence',
    lowConfidence: 'Low Confidence',
    classificationBreakdown: 'Classification Breakdown',
    exceptionQueue: 'Exception Queue',
    pendingReview: 'Pending Review',
    autoProcessed: 'Auto-Processed',
    manualReview: 'Manual Review',
    salesMetrics: 'Sales Metrics',
    purchaseMetrics: 'Purchase Metrics',
    inventoryMetrics: 'Inventory Metrics',
    hrMetrics: 'HR Metrics',
    totalSales: 'Total Sales',
    totalPurchases: 'Total Purchases',
    stockValue: 'Stock Value',
    employees: 'Employees',
    revenueGrowth: 'Revenue Growth',
    profitMargin: 'Profit Margin',
    operatingExpenses: 'Operating Expenses',
    netIncome: 'Net Income',
  } : {
    title: 'பகுப்பாய்வு & நுண்ணறிவு',
    subtitle: 'நிகழ்நேர வணிக நுண்ணறிவு மற்றும் நிதி பகுப்பாய்வு',
    selectCompany: 'பகுப்பாய்வைக் காண ஒரு நிறுவனத்தைத் தேர்ந்தெடுக்கவும்',
    financial: 'நிதி KPIகள்',
    aiAnalytics: 'AI பகுப்பாய்வு',
    modules: 'தொகுதி அளவீடுகள்',
    trends: 'போக்குகள்',
    revenue: 'வருவாய்',
    expenses: 'செலவுகள்',
    profit: 'லாபம்',
    cashFlow: 'பண ஓட்டம்',
    timePeriod: 'கால அளவு',
    today: 'இன்று',
    week: 'இந்த வாரம்',
    month: 'இந்த மாதம்',
    quarter: 'இந்த காலாண்டு',
    year: 'இந்த ஆண்டு',
    aiConfidence: 'AI நம்பிக்கை விநியோகம்',
    highConfidence: 'அதிக நம்பிக்கை',
    mediumConfidence: 'நடுத்தர நம்பிக்கை',
    lowConfidence: 'குறைந்த நம்பிக்கை',
    classificationBreakdown: 'வகைப்பாடு பிரிவு',
    exceptionQueue: 'விதிவிலக்கு வரிசை',
    pendingReview: 'மதிப்பாய்வு நிலுவையில்',
    autoProcessed: 'தானாக செயலாக்கப்பட்டது',
    manualReview: 'கைமுறை மதிப்பாய்வு',
    salesMetrics: 'விற்பனை அளவீடுகள்',
    purchaseMetrics: 'கொள்முதல் அளவீடுகள்',
    inventoryMetrics: 'சரக்கு அளவீடுகள்',
    hrMetrics: 'HR அளவீடுகள்',
    totalSales: 'மொத்த விற்பனை',
    totalPurchases: 'மொத்த கொள்முதல்',
    stockValue: 'பங்கு மதிப்பு',
    employees: 'ஊழியர்கள்',
    revenueGrowth: 'வருவாய் வளர்ச்சி',
    profitMargin: 'லாப விளிம்பு',
    operatingExpenses: 'இயக்க செலவுகள்',
    netIncome: 'நிகர வருமானம்',
  };

  const selectedCompany = companies.find((c) => c.id === selectedCompanyId);

  // Dynamic data generation based on time period
  useEffect(() => {
    const generateData = () => {
      switch (timePeriod) {
        case 'today':
          return [
            { period: '9 AM', revenue: 5000, expenses: 3200, profit: 1800 },
            { period: '12 PM', revenue: 8000, expenses: 4500, profit: 3500 },
            { period: '3 PM', revenue: 12000, expenses: 6800, profit: 5200 },
            { period: '6 PM', revenue: 15000, expenses: 8500, profit: 6500 },
          ];
        case 'week':
          return [
            { period: 'Mon', revenue: 45000, expenses: 32000, profit: 13000 },
            { period: 'Tue', revenue: 52000, expenses: 35000, profit: 17000 },
            { period: 'Wed', revenue: 48000, expenses: 33000, profit: 15000 },
            { period: 'Thu', revenue: 61000, expenses: 38000, profit: 23000 },
            { period: 'Fri', revenue: 55000, expenses: 36000, profit: 19000 },
            { period: 'Sat', revenue: 67000, expenses: 40000, profit: 27000 },
            { period: 'Sun', revenue: 42000, expenses: 28000, profit: 14000 },
          ];
        case 'quarter':
          return [
            { period: 'Jan', revenue: 145000, expenses: 92000, profit: 53000 },
            { period: 'Feb', revenue: 152000, expenses: 95000, profit: 57000 },
            { period: 'Mar', revenue: 168000, expenses: 103000, profit: 65000 },
          ];
        case 'year':
          return [
            { period: 'Q1', revenue: 465000, expenses: 290000, profit: 175000 },
            { period: 'Q2', revenue: 512000, expenses: 315000, profit: 197000 },
            { period: 'Q3', revenue: 548000, expenses: 335000, profit: 213000 },
            { period: 'Q4', revenue: 595000, expenses: 360000, profit: 235000 },
          ];
        default: // month
          return [
            { period: 'Jan', revenue: 45000, expenses: 32000, profit: 13000 },
            { period: 'Feb', revenue: 52000, expenses: 35000, profit: 17000 },
            { period: 'Mar', revenue: 48000, expenses: 33000, profit: 15000 },
            { period: 'Apr', revenue: 61000, expenses: 38000, profit: 23000 },
            { period: 'May', revenue: 55000, expenses: 36000, profit: 19000 },
            { period: 'Jun', revenue: 67000, expenses: 40000, profit: 27000 },
          ];
      }
    };

    const data = generateData();
    setChartData(data);

    // Update KPIs based on time period
    const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);
    const totalExpenses = data.reduce((sum, item) => sum + item.expenses, 0);
    const totalProfit = data.reduce((sum, item) => sum + item.profit, 0);
    const margin = (totalProfit / totalRevenue) * 100;

    setKpiData({
      revenue: totalRevenue,
      expenses: totalExpenses,
      profit: totalProfit,
      profitMargin: margin,
      revenueGrowth: 12.5,
      expenseGrowth: 5.2,
      profitGrowth: 24.8,
    });
  }, [timePeriod]);

  const aiConfidenceData = [
    { name: t.highConfidence, value: 75, color: '#22c55e' },
    { name: t.mediumConfidence, value: 18, color: '#f59e0b' },
    { name: t.lowConfidence, value: 7, color: '#ef4444' },
  ];

  const classificationData = [
    { category: 'Sales', count: 245, color: '#3b82f6' },
    { category: 'Purchases', count: 189, color: '#8b5cf6' },
    { category: 'Expenses', count: 156, color: '#ec4899' },
    { category: 'Assets', count: 78, color: '#10b981' },
  ];

  if (!selectedCompanyId) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
          <BarChart3 className="h-16 w-16 text-muted-foreground" />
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
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">{t.title}</h2>
          <p className="text-muted-foreground">{t.subtitle}</p>
          {selectedCompany && (
            <p className="text-sm text-muted-foreground mt-1">{selectedCompany.name}</p>
          )}
        </div>
        <Select value={timePeriod} onValueChange={setTimePeriod}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">{t.today}</SelectItem>
            <SelectItem value="week">{t.week}</SelectItem>
            <SelectItem value="month">{t.month}</SelectItem>
            <SelectItem value="quarter">{t.quarter}</SelectItem>
            <SelectItem value="year">{t.year}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="financial" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="financial">
            <DollarSign className="h-4 w-4 mr-2" />
            {t.financial}
          </TabsTrigger>
          <TabsTrigger value="ai">
            <Brain className="h-4 w-4 mr-2" />
            {t.aiAnalytics}
          </TabsTrigger>
          <TabsTrigger value="modules">
            <Package className="h-4 w-4 mr-2" />
            {t.modules}
          </TabsTrigger>
          <TabsTrigger value="trends">
            <TrendingUp className="h-4 w-4 mr-2" />
            {t.trends}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="financial" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t.revenue}</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{kpiData.revenue.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+{kpiData.revenueGrowth}%</span> from last period
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t.expenses}</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{kpiData.expenses.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-orange-600">+{kpiData.expenseGrowth}%</span> from last period
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t.profit}</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">₹{kpiData.profit.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+{kpiData.profitGrowth}%</span> from last period
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t.profitMargin}</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpiData.profitMargin.toFixed(1)}%</div>
                <Progress value={kpiData.profitMargin} className="mt-2" />
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{t.revenueGrowth}</CardTitle>
              <CardDescription>Revenue, expenses, and profit trends for {timePeriod}</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="period" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="revenue" fill="#3b82f6" name={t.revenue} />
                  <Bar dataKey="expenses" fill="#ef4444" name={t.expenses} />
                  <Bar dataKey="profit" fill="#22c55e" name={t.profit} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>{t.aiConfidence}</CardTitle>
                <CardDescription>AI processing confidence levels</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={aiConfidenceData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {aiConfidenceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t.classificationBreakdown}</CardTitle>
                <CardDescription>Transaction classification by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={classificationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#8b5cf6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{t.exceptionQueue}</CardTitle>
              <CardDescription>Transactions requiring manual review</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-orange-500" />
                    <span>{t.pendingReview}</span>
                  </div>
                  <Badge variant="outline">12 items</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>{t.autoProcessed}</span>
                  </div>
                  <Badge variant="outline">245 items</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-500" />
                    <span>{t.manualReview}</span>
                  </div>
                  <Badge variant="outline">8 items</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="modules" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">{t.salesMetrics}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹2,45,000</div>
                <p className="text-xs text-muted-foreground mt-1">{t.totalSales}</p>
                <Progress value={78} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">{t.purchaseMetrics}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹1,89,000</div>
                <p className="text-xs text-muted-foreground mt-1">{t.totalPurchases}</p>
                <Progress value={65} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">{t.inventoryMetrics}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹3,56,000</div>
                <p className="text-xs text-muted-foreground mt-1">{t.stockValue}</p>
                <Progress value={82} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">{t.hrMetrics}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">45</div>
                <p className="text-xs text-muted-foreground mt-1">{t.employees}</p>
                <Progress value={90} className="mt-2" />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.trends}</CardTitle>
              <CardDescription>Financial trends for {timePeriod}</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="period" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} name={t.revenue} />
                  <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} name={t.expenses} />
                  <Line type="monotone" dataKey="profit" stroke="#22c55e" strokeWidth={2} name={t.profit} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
