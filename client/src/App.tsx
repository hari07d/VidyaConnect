import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HomePage from "@/pages/HomePage";
import TemplePage from "@/pages/TemplePage";
import EducationPage from "@/pages/EducationPage";
import SocialActivitiesPage from "@/pages/SocialActivitiesPage";
import ContactPage from "@/pages/ContactPage";
import DevoteeRegistrationPage from "@/pages/DevoteeRegistrationPage";
import AdminLoginPage from "@/pages/admin/LoginPage";
import AdminDashboard from "@/pages/admin/Dashboard";
import NotFound from "@/pages/not-found";
import AdminLayout from "@/components/admin/AdminLayout";
import { useAdminAuth } from "@/lib/adminAuth";
import { JourneyProvider } from "@/components/JourneyTracker";
import { SurveyModal } from "@/components/feedback/SurveyModal";
import WellnessDashboardPage from "@/pages/WellnessDashboardPage";
import OnlineServicesPage from "@/pages/OnlineServicesPage";
import SevaBookingPage from "@/pages/SevaBookingPage";
import DevoteesManager from "@/pages/admin/DevoteesManager";
import { AccessibilityProvider } from "@/contexts/AccessibilityContext";
import SevaGroupsManager from "@/pages/admin/SevaGroupsManager";
import SevaItemsManager from "@/pages/admin/SevaItemsManager";
import SevaBookingsManager from "@/pages/admin/SevaBookingsManager";
import DonationsManager from "@/pages/admin/DonationsManager";
import EventsManager from "@/pages/admin/EventsManager";
import ReportsManager from "@/pages/admin/ReportsManager";
import AdminUsersManager from "@/pages/admin/AdminUsersManager";
import WellnessMetricsManager from "@/pages/admin/WellnessMetricsManager";
import HeroImagesManager from "@/pages/admin/HeroImagesManager";

// Generate a temporary user ID for demo purposes
const tempUserId = Math.random().toString(36).substring(7);

function Router() {
  const { isAuthenticated } = useAdminAuth();
  const [, setLocation] = useLocation();

  // Redirect to login if not authenticated (for admin routes)
  const RequireAuth = ({ children }: { children: React.ReactNode }) => {
    useEffect(() => {
      if (!isAuthenticated) {
        setLocation('/admin/login');
      }
    }, [isAuthenticated, setLocation]);
    
    return isAuthenticated ? <>{children}</> : null;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Switch>
        {/* Admin Routes */}
        <Route path="/admin/login">
          <AdminLoginPage />
        </Route>

        <Route path="/admin/users">
          <RequireAuth>
            <AdminLayout>
              <AdminUsersManager />
            </AdminLayout>
          </RequireAuth>
        </Route>

        <Route path="/admin/devotees">
          <RequireAuth>
            <AdminLayout>
              <DevoteesManager />
            </AdminLayout>
          </RequireAuth>
        </Route>

        <Route path="/admin/seva-groups">
          <RequireAuth>
            <AdminLayout>
              <SevaGroupsManager />
            </AdminLayout>
          </RequireAuth>
        </Route>
        
        <Route path="/admin/seva-items">
          <RequireAuth>
            <AdminLayout>
              <SevaItemsManager />
            </AdminLayout>
          </RequireAuth>
        </Route>

        <Route path="/admin/seva-bookings">
          <RequireAuth>
            <AdminLayout>
              <SevaBookingsManager />
            </AdminLayout>
          </RequireAuth>
        </Route>

        <Route path="/admin/donations">
          <RequireAuth>
            <AdminLayout>
              <DonationsManager />
            </AdminLayout>
          </RequireAuth>
        </Route>

        <Route path="/admin/events">
          <RequireAuth>
            <AdminLayout>
              <EventsManager />
            </AdminLayout>
          </RequireAuth>
        </Route>
        
        <Route path="/admin/wellness-metrics">
          <RequireAuth>
            <AdminLayout>
              <WellnessMetricsManager />
            </AdminLayout>
          </RequireAuth>
        </Route>

        <Route path="/admin/hero-images">
          <RequireAuth>
            <AdminLayout>
              <HeroImagesManager />
            </AdminLayout>
          </RequireAuth>
        </Route>

        <Route path="/admin/reports">
          <RequireAuth>
            <AdminLayout>
              <ReportsManager />
            </AdminLayout>
          </RequireAuth>
        </Route>

        <Route path="/admin">
          <RequireAuth>
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          </RequireAuth>
        </Route>

        {/* Public Routes */}
        <Route>
          <>
            <Navbar />
            <main className="flex-1">
              <Switch>
                <Route path="/">
                  <HomePage />
                </Route>
                <Route path="/temple">
                  <TemplePage />
                </Route>
                <Route path="/education">
                  <EducationPage />
                </Route>
                <Route path="/activities">
                  <SocialActivitiesPage />
                </Route>
                <Route path="/contact">
                  <ContactPage />
                </Route>
                <Route path="/devotee/register">
                  <DevoteeRegistrationPage />
                </Route>
                <Route path="/wellness">
                  <WellnessDashboardPage />
                </Route>
                <Route path="/online-services">
                  <OnlineServicesPage />
                </Route>
                <Route path="/seva-booking">
                  <SevaBookingPage />
                </Route>
                <Route path="/seva-booking/:id">
                  {(params) => <SevaBookingPage sevaItemId={Number(params.id)} />}
                </Route>
                <Route>
                  <NotFound />
                </Route>
              </Switch>
            </main>
            <Footer />
            <SurveyModal />
          </>
        </Route>
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <JourneyProvider userId={tempUserId}>
        <AccessibilityProvider>
          <Router />
          <Toaster />
        </AccessibilityProvider>
      </JourneyProvider>
    </QueryClientProvider>
  );
}

export default App;