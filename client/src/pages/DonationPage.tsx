import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import DonationForm from '@/components/donations/DonationForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import TranslatedText from '@/components/TranslatedText';
import PageHeader from '@/components/layout/PageHeader';
import { Loader2, Scroll, Gift, Calendar } from 'lucide-react';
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

  const renderDonationsList = () => {
    if (isLoadingDonations) {
      return (
        <div className="flex justify-center items-center p-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      );
    }

    if (isErrorDonations) {
      return (
        <div className="text-center p-8 text-red-500">
          <TranslatedText en="Failed to load donation history. Please try again later." />
        </div>
      );
    }

    if (!donations || donations.length === 0) {
      return (
        <div className="text-center p-8 text-gray-500">
          <TranslatedText en="No donation records found." />
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {donations.map((donation: any) => (
          <Card key={donation.id} className="overflow-hidden">
            <div className={`h-2 ${getStatusColor(donation.status)}`} />
            <CardContent className="pt-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-lg font-medium">
                    ₹{donation.amount} - {donation.category || 'General'}
                  </div>
                  <div className="text-sm text-gray-500">
                    {donation.purpose || <TranslatedText en="No specific purpose" />}
                  </div>
                  <div className="mt-2 flex gap-2 text-xs">
                    <span className={`px-2 py-0.5 rounded-full ${getStatusBadgeColor(donation.status)}`}>
                      {donation.status}
                    </span>
                    {donation.paymentType && (
                      <span className="px-2 py-0.5 rounded-full bg-gray-100">
                        {donation.paymentType}
                      </span>
                    )}
                    {donation.taxBenefits && (
                      <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-800">
                        <TranslatedText en="Tax Benefits" />
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">
                    {format(new Date(donation.date), 'PPP')}
                  </div>
                  {donation.receiptUrl && (
                    <a 
                      href={donation.receiptUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary text-sm hover:underline"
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
        <div className="flex justify-center items-center p-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      );
    }

    if (isErrorProjects) {
      return (
        <div className="text-center p-8 text-red-500">
          <TranslatedText en="Failed to load projects. Please try again later." />
        </div>
      );
    }

    if (!projects || projects.length === 0) {
      return (
        <div className="text-center p-8 text-gray-500">
          <TranslatedText en="No active projects at this time." />
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project: any) => (
          <Card key={project.id} className="overflow-hidden">
            <div className={`h-2 ${project.status === 'active' ? 'bg-green-500' : 'bg-amber-500'}`} />
            <CardHeader className="pb-2">
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>
                {project.status === 'active' ? (
                  <span className="text-green-600">
                    <TranslatedText en="Active Project" />
                  </span>
                ) : (
                  <span className="text-amber-600">
                    <TranslatedText en="Completed Project" />
                  </span>
                )}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm mb-4">{project.description}</p>
              <div className="flex justify-between items-center">
                <div>
                  {project.startDate && (
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {format(new Date(project.startDate), 'MMM yyyy')}
                    </div>
                  )}
                </div>
                {project.status === 'active' && (
                  <Button 
                    size="sm"
                    onClick={() => {
                      setShowDonationForm(true);
                      // Can set projectId here if implementing project-specific donations
                    }}
                  >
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

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'bg-green-500';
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
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-amber-100 text-amber-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title={<TranslatedText en="Donations" />}
        description={<TranslatedText en="Support our temple's activities and projects" />}
        icon={<Gift className="h-8 w-8 text-primary" />}
      />

      {showDonationForm ? (
        <DonationForm onSuccess={handleDonationComplete} />
      ) : (
        <>
          <div className="mb-6 flex justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-8"
              onClick={() => setShowDonationForm(true)}
            >
              <Gift className="mr-2 h-5 w-5" />
              <TranslatedText en="Make a Donation" />
            </Button>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="donate">
                <Gift className="mr-2 h-4 w-4" />
                <TranslatedText en="Donate" />
              </TabsTrigger>
              <TabsTrigger value="history">
                <Scroll className="mr-2 h-4 w-4" />
                <TranslatedText en="Your Donations" />
              </TabsTrigger>
              <TabsTrigger value="projects">
                <Calendar className="mr-2 h-4 w-4" />
                <TranslatedText en="Projects" />
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="donate" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>
                    <TranslatedText en="Support Our Temple" />
                  </CardTitle>
                  <CardDescription>
                    <TranslatedText en="Your donations help us maintain the temple, conduct religious ceremonies, and support community services." />
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <DonationCategory 
                      title="Temple Maintenance" 
                      description="Help us maintain the sanctity and beauty of our temple." 
                      onClick={() => setShowDonationForm(true)}
                    />
                    <DonationCategory 
                      title="Education Programs" 
                      description="Support Vedic and spiritual education for all age groups."
                      onClick={() => setShowDonationForm(true)}
                    />
                    <DonationCategory 
                      title="Annadanam" 
                      description="Contribute to our free food distribution program."
                      onClick={() => setShowDonationForm(true)}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="history" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>
                    <TranslatedText en="Your Donation History" />
                  </CardTitle>
                  <CardDescription>
                    <TranslatedText en="View your past contributions and their status." />
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {renderDonationsList()}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="projects" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>
                    <TranslatedText en="Temple Projects" />
                  </CardTitle>
                  <CardDescription>
                    <TranslatedText en="Special initiatives and projects that need your support." />
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {renderProjectsList()}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
};

// Helper component for donation categories
const DonationCategory: React.FC<{
  title: string;
  description: string;
  onClick: () => void;
}> = ({ title, description, onClick }) => {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <div className="h-2 bg-gradient-to-r from-orange-500 to-amber-500" />
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm mb-4">{description}</p>
        <Button onClick={onClick} size="sm" variant="outline" className="w-full">
          <TranslatedText en="Donate Now" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default DonationPage;