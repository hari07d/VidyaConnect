import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import DonationForm from '@/components/donations/DonationForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import TranslatedText from '@/components/TranslatedText';
import { Loader2, Gift, Calendar, Heart, BookOpen, Wheat, Home, Sparkles, TrendingUp, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';

const DonationPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('donate');
  const [showDonationForm, setShowDonationForm] = useState(false);

  const { 
    data: donations,
    isLoading: isLoadingDonations,
    isError: isErrorDonations
  } = useQuery({
    queryKey: ['/api/donations'],
    queryFn: async () => {
      const response = await fetch('/api/donations');
      if (!response.ok) {
        throw new Error('Failed to fetch donations');
      }
      return response.json();
    },
    enabled: activeTab === 'history'
  });
  
  const { 
    data: projects,
    isLoading: isLoadingProjects,
    isError: isErrorProjects
  } = useQuery({
    queryKey: ['/api/projects'],
    queryFn: async () => {
      const response = await fetch('/api/projects');
      if (!response.ok) {
        throw new Error('Failed to fetch projects');
      }
      return response.json();
    },
    enabled: activeTab === 'projects'
  });

  const handleDonationComplete = () => {
    setShowDonationForm(false);
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'bg-emerald-500';
      case 'pending':
        return 'bg-amber-500';
      case 'failed':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'failed':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const renderDonationsList = () => {
    if (isLoadingDonations) {
      return (
        <div className="flex justify-center items-center p-12">
          <Loader2 className="h-10 w-10 animate-spin text-orange-500" />
        </div>
      );
    }

    if (isErrorDonations) {
      return (
        <div className="text-center p-12 bg-red-50 rounded-lg">
          <p className="text-red-600 font-medium">
            <TranslatedText en="Failed to load donation history. Please try again later." />
          </p>
        </div>
      );
    }

    if (!donations || donations.length === 0) {
      return (
        <div className="text-center py-16 bg-gradient-to-b from-orange-50 to-white rounded-lg">
          <Gift className="h-16 w-16 text-orange-300 mx-auto mb-4" />
          <p className="text-gray-600">
            <TranslatedText en="No donation records found." />
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {donations.map((donation: any) => (
          <Card key={donation.id} className="overflow-hidden border-2 border-orange-100 hover:shadow-lg transition-all">
            <div className={`h-1.5 ${getStatusColor(donation.status)}`} />
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center">
                      <Gift className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <div className="text-xl font-bold text-orange-900">
                        ₹{donation.amount}
                      </div>
                      <div className="text-sm text-gray-600">
                        {donation.category || 'General'} {donation.purpose && `• ${donation.purpose}`}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className={`${getStatusBadgeColor(donation.status)}`}>
                      {donation.status}
                    </Badge>
                    {donation.paymentType && (
                      <Badge variant="outline" className="bg-gray-50">
                        {donation.paymentType}
                      </Badge>
                    )}
                    {donation.taxBenefits && (
                      <Badge variant="outline" className="bg-emerald-50 border-emerald-200 text-emerald-800">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        <TranslatedText en="Tax Benefits" />
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500 mb-2">
                    {format(new Date(donation.date), 'PPP')}
                  </div>
                  {donation.receiptUrl && (
                    <a 
                      href={donation.receiptUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-orange-600 text-sm hover:underline font-medium"
                    >
                      <TranslatedText en="View Receipt" />
                    </a>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  const renderProjectsList = () => {
    if (isLoadingProjects) {
      return (
        <div className="flex justify-center items-center p-12">
          <Loader2 className="h-10 w-10 animate-spin text-orange-500" />
        </div>
      );
    }

    if (isErrorProjects) {
      return (
        <div className="text-center p-12 bg-red-50 rounded-lg">
          <p className="text-red-600 font-medium">
            <TranslatedText en="Failed to load projects. Please try again later." />
          </p>
        </div>
      );
    }

    if (!projects || projects.length === 0) {
      return (
        <div className="text-center py-16 bg-gradient-to-b from-orange-50 to-white rounded-lg">
          <Calendar className="h-16 w-16 text-orange-300 mx-auto mb-4" />
          <p className="text-gray-600">
            <TranslatedText en="No active projects at this time." />
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project: any) => (
          <Card 
            key={project.id} 
            className="overflow-hidden border-2 border-orange-100 hover:shadow-lg transition-all group"
          >
            <div className={`h-1.5 ${project.status === 'active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between mb-2">
                <div className="h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Calendar className="h-6 w-6 text-orange-600" />
                </div>
                <Badge variant="outline" className={
                  project.status === 'active' 
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                    : 'bg-amber-50 border-amber-200 text-amber-700'
                }>
                  {project.status === 'active' ? (
                    <><TrendingUp className="h-3 w-3 mr-1" /> <TranslatedText en="Active" /></>
                  ) : (
                    <TranslatedText en="Completed" />
                  )}
                </Badge>
              </div>
              <CardTitle className="text-xl text-orange-900">{project.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">{project.description}</p>
              <div className="flex justify-between items-center">
                {project.startDate && (
                  <div className="text-xs text-gray-500 flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {format(new Date(project.startDate), 'MMM yyyy')}
                  </div>
                )}
                {project.status === 'active' && (
                  <Button 
                    size="sm"
                    onClick={() => {
                      setShowDonationForm(true);
                      setActiveTab('donate');
                    }}
                    className="bg-orange-600 hover:bg-orange-700"
                  >
                    <Gift className="h-4 w-4 mr-1" />
                    <TranslatedText en="Donate" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-50/30">
      {/* Hero Header */}
      <div className="relative bg-gradient-to-br from-orange-600 via-orange-700 to-amber-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-[url('/patterns/mandala.svg')] opacity-5"></div>
        <div className="relative container mx-auto px-6 py-20">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Support Our Temple</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Donations
            </h1>
            <p className="text-lg text-orange-100">
              Support our temple's activities, projects, and community services
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {showDonationForm ? (
          <div className="max-w-3xl mx-auto">
            <Button
              variant="outline"
              onClick={() => setShowDonationForm(false)}
              className="mb-6 border-orange-200 text-orange-700 hover:bg-orange-50"
            >
              ← Back to Options
            </Button>
            <DonationForm onSuccess={handleDonationComplete} />
          </div>
        ) : (
          <>
            <div className="mb-8 flex justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-10 py-6 text-lg shadow-xl hover:shadow-2xl transition-all"
                onClick={() => setShowDonationForm(true)}
                data-testid="button-make-donation"
              >
                <Gift className="mr-3 h-6 w-6" />
                <TranslatedText en="Make a Donation" />
              </Button>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8 bg-orange-100 p-1">
                <TabsTrigger 
                  value="donate" 
                  className="data-[state=active]:bg-white data-[state=active]:text-orange-900 data-[state=active]:shadow-md"
                  data-testid="tab-donate"
                >
                  <Gift className="mr-2 h-4 w-4" />
                  <TranslatedText en="Donate" />
                </TabsTrigger>
                <TabsTrigger 
                  value="history"
                  className="data-[state=active]:bg-white data-[state=active]:text-orange-900 data-[state=active]:shadow-md"
                  data-testid="tab-history"
                >
                  <Heart className="mr-2 h-4 w-4" />
                  <TranslatedText en="Your Donations" />
                </TabsTrigger>
                <TabsTrigger 
                  value="projects"
                  className="data-[state=active]:bg-white data-[state=active]:text-orange-900 data-[state=active]:shadow-md"
                  data-testid="tab-projects"
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  <TranslatedText en="Projects" />
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="donate" className="mt-0">
                <Card className="border-2 border-orange-100 shadow-lg">
                  <CardHeader className="bg-gradient-to-br from-orange-50 to-amber-50">
                    <CardTitle className="text-2xl text-orange-900">
                      <TranslatedText en="Support Our Temple" />
                    </CardTitle>
                    <CardDescription className="text-base">
                      <TranslatedText en="Your donations help us maintain the temple, conduct religious ceremonies, and support community services." />
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <DonationCategory 
                        title="Temple Maintenance" 
                        description="Help us maintain the sanctity and beauty of our temple." 
                        icon={<Home className="h-6 w-6 text-orange-600" />}
                        onClick={() => setShowDonationForm(true)}
                      />
                      <DonationCategory 
                        title="Education Programs" 
                        description="Support Vedic and spiritual education for all age groups."
                        icon={<BookOpen className="h-6 w-6 text-orange-600" />}
                        onClick={() => setShowDonationForm(true)}
                      />
                      <DonationCategory 
                        title="Annadanam" 
                        description="Contribute to our free food distribution program."
                        icon={<Wheat className="h-6 w-6 text-orange-600" />}
                        onClick={() => setShowDonationForm(true)}
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="history" className="mt-0">
                <Card className="border-2 border-orange-100 shadow-lg">
                  <CardHeader className="bg-gradient-to-br from-orange-50 to-amber-50">
                    <CardTitle className="text-2xl text-orange-900">
                      <TranslatedText en="Your Donation History" />
                    </CardTitle>
                    <CardDescription className="text-base">
                      <TranslatedText en="View your past contributions and their status." />
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8">
                    {renderDonationsList()}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="projects" className="mt-0">
                <Card className="border-2 border-orange-100 shadow-lg">
                  <CardHeader className="bg-gradient-to-br from-orange-50 to-amber-50">
                    <CardTitle className="text-2xl text-orange-900">
                      <TranslatedText en="Temple Projects" />
                    </CardTitle>
                    <CardDescription className="text-base">
                      <TranslatedText en="Special initiatives and projects that need your support." />
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8">
                    {renderProjectsList()}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </div>
  );
};

const DonationCategory: React.FC<{
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
}> = ({ title, description, icon, onClick }) => {
  return (
    <Card className="group overflow-hidden border-2 border-orange-100 hover:border-orange-300 hover:shadow-xl transition-all cursor-pointer">
      <div className="h-1 bg-gradient-to-r from-orange-500 to-amber-500" />
      <CardHeader className="pb-4">
        <div className="h-14 w-14 rounded-xl bg-orange-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <CardTitle className="text-lg text-orange-900">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600 mb-4">{description}</p>
        <Button 
          onClick={onClick} 
          className="w-full bg-orange-600 hover:bg-orange-700"
          data-testid={`button-donate-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          <Gift className="h-4 w-4 mr-2" />
          <TranslatedText en="Donate Now" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default DonationPage;
