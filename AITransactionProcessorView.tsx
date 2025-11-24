import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Brain, Mic, FileText, Camera, Upload, Sparkles, AlertCircle, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';
import type { Company } from '../backend';

interface AITransactionProcessorViewProps {
  selectedCompanyId: string | null;
  companies: Company[];
  onSelectCompany: (id: string | null) => void;
  isAdmin: boolean;
  language: 'en' | 'ta';
}

interface ProcessedTransaction {
  id: string;
  description: string;
  amount: number;
  confidence: number;
  suggestedDebit: string;
  suggestedCredit: string;
  status: 'pending' | 'approved' | 'rejected';
  timestamp: Date;
}

export default function AITransactionProcessorView({
  selectedCompanyId,
  language,
}: AITransactionProcessorViewProps) {
  const [input, setInput] = useState('');
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [processedTransactions, setProcessedTransactions] = useState<ProcessedTransaction[]>([]);

  const t = language === 'en' ? {
    title: 'AI Transaction Processor',
    subtitle: 'Process transactions using natural language, OCR, or voice input',
    naturalLanguage: 'Natural Language',
    ocr: 'OCR / Document Scan',
    voice: 'Voice Input',
    fileUpload: 'File Upload',
    placeholder: 'Describe your transaction in natural language...\n\nExamples:\n• "Paid rent of ₹50,000 to landlord via bank transfer"\n• "Received ₹25,000 from customer ABC for invoice #123"\n• "Purchased office supplies worth ₹5,000 on credit"',
    process: 'Process Transaction',
    processing: 'Processing with AI...',
    confidence: 'Confidence Score',
    suggestedMapping: 'Suggested GL Mapping',
    features: 'AI Features',
    nlp: 'Natural Language Processing',
    nlpDesc: 'Understand transactions in Tamil and English',
    ocrFeature: 'OCR Processing',
    ocrDesc: 'Extract data from invoices and receipts',
    voiceFeature: 'Voice Input',
    voiceDesc: 'Speak your transactions',
    autoPost: 'Auto-posting',
    autoPostDesc: 'Automatic posting with approval workflow',
    selectCompany: 'Please select a company to use AI Transaction Processor',
    recentTransactions: 'Recent AI Processed Transactions',
    noTransactions: 'No transactions processed yet',
    debit: 'Debit',
    credit: 'Credit',
    approve: 'Approve',
    reject: 'Reject',
    pending: 'Pending Review',
    approved: 'Approved',
    rejected: 'Rejected',
    amount: 'Amount',
    description: 'Description',
    uploadDoc: 'Upload Document',
    startRecording: 'Start Recording',
    chooseFile: 'Choose File',
    supportedFormats: 'Supported: CSV, Excel, PDF, Images',
  } : {
    title: 'AI பரிவர்த்தனை செயலி',
    subtitle: 'இயற்கை மொழி, OCR அல்லது குரல் உள்ளீட்டைப் பயன்படுத்தி பரிவர்த்தனைகளை செயலாக்கவும்',
    naturalLanguage: 'இயற்கை மொழி',
    ocr: 'OCR / ஆவண ஸ்கேன்',
    voice: 'குரல் உள்ளீடு',
    fileUpload: 'கோப்பு பதிவேற்றம்',
    placeholder: 'உங்கள் பரிவர்த்தனையை இயற்கை மொழியில் விவரிக்கவும்...\n\nஉதாரணங்கள்:\n• "வங்கி பரிமாற்றம் மூலம் வீட்டு உரிமையாளருக்கு ₹50,000 வாடகை செலுத்தப்பட்டது"\n• "விலைப்பட்டியல் #123க்கு வாடிக்கையாளர் ABCயிடமிருந்து ₹25,000 பெறப்பட்டது"\n• "கடனில் ₹5,000 மதிப்புள்ள அலுவலக பொருட்கள் வாங்கப்பட்டன"',
    process: 'பரிவர்த்தனையை செயலாக்கவும்',
    processing: 'AI உடன் செயலாக்குகிறது...',
    confidence: 'நம்பிக்கை மதிப்பெண்',
    suggestedMapping: 'பரிந்துரைக்கப்பட்ட GL மேப்பிங்',
    features: 'AI அம்சங்கள்',
    nlp: 'இயற்கை மொழி செயலாக்கம்',
    nlpDesc: 'தமிழ் மற்றும் ஆங்கிலத்தில் பரிவர்த்தனைகளைப் புரிந்து கொள்ளுங்கள்',
    ocrFeature: 'OCR செயலாக்கம்',
    ocrDesc: 'விலைப்பட்டியல்கள் மற்றும் ரசீதுகளிலிருந்து தரவைப் பிரித்தெடுக்கவும்',
    voiceFeature: 'குரல் உள்ளீடு',
    voiceDesc: 'உங்கள் பரிவர்த்தனைகளைப் பேசுங்கள்',
    autoPost: 'தானாக இடுகையிடுதல்',
    autoPostDesc: 'ஒப்புதல் பணிப்பாய்வுடன் தானியங்கி இடுகையிடுதல்',
    selectCompany: 'AI பரிவர்த்தனை செயலியைப் பயன்படுத்த ஒரு நிறுவனத்தைத் தேர்ந்தெடுக்கவும்',
    recentTransactions: 'சமீபத்திய AI செயலாக்கப்பட்ட பரிவர்த்தனைகள்',
    noTransactions: 'இன்னும் பரிவர்த்தனைகள் செயலாக்கப்படவில்லை',
    debit: 'பற்று',
    credit: 'வரவு',
    approve: 'ஒப்புதல்',
    reject: 'நிராகரி',
    pending: 'மதிப்பாய்வு நிலுவையில்',
    approved: 'ஒப்புதல் அளிக்கப்பட்டது',
    rejected: 'நிராகரிக்கப்பட்டது',
    amount: 'தொகை',
    description: 'விவரம்',
    uploadDoc: 'ஆவணத்தைப் பதிவேற்றவும்',
    startRecording: 'பதிவைத் தொடங்கவும்',
    chooseFile: 'கோப்பைத் தேர்வு செய்யவும்',
    supportedFormats: 'ஆதரவு: CSV, Excel, PDF, படங்கள்',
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

  const simulateAIProcessing = async () => {
    setProcessing(true);
    setProgress(0);

    // Simulate AI processing with progress
    const steps = [
      { progress: 20, delay: 300 },
      { progress: 40, delay: 400 },
      { progress: 60, delay: 500 },
      { progress: 80, delay: 400 },
      { progress: 100, delay: 300 },
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, step.delay));
      setProgress(step.progress);
    }

    // Simulate AI result
    const confidence = Math.floor(Math.random() * 30) + 70; // 70-100%
    const newTransaction: ProcessedTransaction = {
      id: `TXN-${Date.now()}`,
      description: input,
      amount: Math.floor(Math.random() * 100000) + 1000,
      confidence,
      suggestedDebit: 'Rent Expense (5200)',
      suggestedCredit: 'Bank Account (1100)',
      status: 'pending',
      timestamp: new Date(),
    };

    setProcessedTransactions(prev => [newTransaction, ...prev]);
    setProcessing(false);
    setProgress(0);
    setInput('');
    
    toast.success(
      language === 'en' 
        ? `Transaction processed with ${confidence}% confidence` 
        : `${confidence}% நம்பிக்கையுடன் பரிவர்த்தனை செயலாக்கப்பட்டது`
    );
  };

  const handleApprove = (id: string) => {
    setProcessedTransactions(prev =>
      prev.map(txn => txn.id === id ? { ...txn, status: 'approved' as const } : txn)
    );
    toast.success(language === 'en' ? 'Transaction approved and posted' : 'பரிவர்த்தனை ஒப்புதல் அளிக்கப்பட்டு இடுகையிடப்பட்டது');
  };

  const handleReject = (id: string) => {
    setProcessedTransactions(prev =>
      prev.map(txn => txn.id === id ? { ...txn, status: 'rejected' as const } : txn)
    );
    toast.error(language === 'en' ? 'Transaction rejected' : 'பரிவர்த்தனை நிராகரிக்கப்பட்டது');
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600 dark:text-green-400';
    if (confidence >= 75) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-orange-600 dark:text-orange-400';
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">{t.title}</h2>
        <p className="text-muted-foreground">{t.subtitle}</p>
      </div>

      <Tabs defaultValue="natural" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="natural">
            <Brain className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t.naturalLanguage}</span>
          </TabsTrigger>
          <TabsTrigger value="ocr">
            <Camera className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t.ocr}</span>
          </TabsTrigger>
          <TabsTrigger value="voice">
            <Mic className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t.voice}</span>
          </TabsTrigger>
          <TabsTrigger value="file">
            <Upload className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t.fileUpload}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="natural" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                {t.naturalLanguage}
              </CardTitle>
              <CardDescription>{t.subtitle}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder={t.placeholder}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={8}
                className="font-mono text-sm"
                disabled={processing}
              />
              {processing && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{t.processing}</span>
                    <span className="font-medium">{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
              )}
              <Button 
                onClick={simulateAIProcessing} 
                disabled={!input || processing} 
                className="w-full"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                {processing ? t.processing : t.process}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ocr" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                {t.ocr}
              </CardTitle>
              <CardDescription>{t.ocrDesc}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary/50 transition-colors">
                <Camera className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-2">{t.ocrDesc}</p>
                <p className="text-xs text-muted-foreground mb-4">{t.supportedFormats}</p>
                <Button>
                  <Upload className="mr-2 h-4 w-4" />
                  {t.uploadDoc}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="voice" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="h-5 w-5" />
                {t.voice}
              </CardTitle>
              <CardDescription>{t.voiceDesc}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary/50 transition-colors">
                <Mic className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-4">{t.voiceDesc}</p>
                <Button>
                  <Mic className="mr-2 h-4 w-4" />
                  {t.startRecording}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="file" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {t.fileUpload}
              </CardTitle>
              <CardDescription>{t.supportedFormats}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary/50 transition-colors">
                <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-2">Upload CSV, Excel, or PDF files</p>
                <p className="text-xs text-muted-foreground mb-4">Bulk transaction processing with AI mapping</p>
                <Button>
                  <Upload className="mr-2 h-4 w-4" />
                  {t.chooseFile}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Recent Transactions */}
      {processedTransactions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>{t.recentTransactions}</CardTitle>
            <CardDescription>
              {processedTransactions.filter(t => t.status === 'pending').length} {t.pending.toLowerCase()}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {processedTransactions.map((txn) => (
              <div key={txn.id} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{txn.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {txn.timestamp.toLocaleString()}
                    </p>
                  </div>
                  <Badge 
                    variant={txn.status === 'approved' ? 'default' : txn.status === 'rejected' ? 'destructive' : 'secondary'}
                    className="ml-2"
                  >
                    {txn.status === 'pending' && <Clock className="h-3 w-3 mr-1" />}
                    {txn.status === 'approved' && <CheckCircle2 className="h-3 w-3 mr-1" />}
                    {txn.status === 'rejected' && <XCircle className="h-3 w-3 mr-1" />}
                    {t[txn.status]}
                  </Badge>
                </div>

                <Separator />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs">{t.amount}</p>
                    <p className="font-semibold">₹{txn.amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">{t.confidence}</p>
                    <p className={`font-semibold ${getConfidenceColor(txn.confidence)}`}>
                      {txn.confidence}%
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">{t.suggestedMapping}</p>
                    <p className="text-xs font-mono">
                      {t.debit}: {txn.suggestedDebit}<br />
                      {t.credit}: {txn.suggestedCredit}
                    </p>
                  </div>
                </div>

                {txn.status === 'pending' && (
                  <div className="flex gap-2 pt-2">
                    <Button 
                      size="sm" 
                      onClick={() => handleApprove(txn.id)}
                      className="flex-1"
                    >
                      <CheckCircle2 className="h-4 w-4 mr-1" />
                      {t.approve}
                    </Button>
                    <Button 
                      size="sm" 
                      variant="destructive"
                      onClick={() => handleReject(txn.id)}
                      className="flex-1"
                    >
                      <XCircle className="h-4 w-4 mr-1" />
                      {t.reject}
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* AI Features */}
      <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
        <CardHeader>
          <CardTitle>{t.features}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Badge variant="outline" className="bg-blue-500/10 text-blue-600 border-blue-500/20">
                {t.nlp}
              </Badge>
              <p className="text-xs text-muted-foreground">{t.nlpDesc}</p>
            </div>
            <div className="space-y-2">
              <Badge variant="outline" className="bg-purple-500/10 text-purple-600 border-purple-500/20">
                {t.ocrFeature}
              </Badge>
              <p className="text-xs text-muted-foreground">{t.ocrDesc}</p>
            </div>
            <div className="space-y-2">
              <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20">
                {t.voiceFeature}
              </Badge>
              <p className="text-xs text-muted-foreground">{t.voiceDesc}</p>
            </div>
            <div className="space-y-2">
              <Badge variant="outline" className="bg-orange-500/10 text-orange-600 border-orange-500/20">
                {t.autoPost}
              </Badge>
              <p className="text-xs text-muted-foreground">{t.autoPostDesc}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
