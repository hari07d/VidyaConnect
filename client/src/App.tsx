import { Switch, Route, useLocation } from "wouter";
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
import { useAdminAuth } from "@/lib/adminAuth";
import { useEffect } from "react";

// Generate a temporary user ID for demo purposes
const tempUserId = Math.random().toString(36).substring(7);

// Protected route component
function AdminRoute({ component: Component }: { component: React.ComponentType }) {
  const isAuthenticated = useAdminAuth((state) => state.isAuthenticated);
  const [, navigate] = useLocation();
  
  useEffect(() => {
    if (!isAuthenticated) {
      console.log("Not authenticated, redirecting to login page");
      navigate("/admin/login");
    }
  }, [isAuthenticated, navigate]);
  
  if (!isAuthenticated) return null;
  
  return (
    <AdminLayout>
      <Component />
    </AdminLayout>
  );
}

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <Switch>
        {/* Admin Login Route */}
        <Route path="/admin/login">
          <AdminLoginPage />
        </Route>

        {/* Admin Dashboard */}
        <Route path="/admin">
          <AdminRoute component={AdminDashboard} />
        </Route>

        {/* Admin Users Manager */}
        <Route path="/admin/users">
          <AdminRoute component={AdminUsersManager} />
        </Route>

        {/* Admin Devotees Manager */}
        <Route path="/admin/devotees">
          <AdminRoute component={DevoteesManager} />
        </Route>

        {/* Admin Seva Groups Manager */}
        <Route path="/admin/seva-groups">
          <AdminRoute component={SevaGroupsManager} />
        </Route>

        {/* Admin Seva Items Manager */}
        <Route path="/admin/seva-items">
          <AdminRoute component={SevaItemsManager} />
        </Route>

        {/* Admin Seva Bookings Manager */}
        <Route path="/admin/seva-bookings">
          <AdminRoute component={SevaBookingsManager} />
        </Route>

        {/* Admin Donations Manager */}
        <Route path="/admin/donations">
          <AdminRoute component={DonationsManager} />
        </Route>

        {/* Admin Events Manager */}
        <Route path="/admin/events">
          <AdminRoute component={EventsManager} />
        </Route>

        {/* Admin Wellness Metrics Manager */}
        <Route path="/admin/wellness-metrics">
          <AdminRoute component={WellnessMetricsManager} />
        </Route>

        {/* Admin Hero Images Manager */}
        <Route path="/admin/hero-images">
          <AdminRoute component={HeroImagesManager} />
        </Route>

        {/* Admin Reports Manager */}
        <Route path="/admin/reports">
          <AdminRoute component={ReportsManager} />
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

// Import the new language transition provider
import { LanguageTransitionProvider } from "./components/LanguageTransitionProvider";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <JourneyProvider userId={tempUserId}>
        <AccessibilityProvider>
          <LanguageTransitionProvider defaultStyle="classic">
            <Router />
            <Toaster />
          </LanguageTransitionProvider>
        </AccessibilityProvider>
      </JourneyProvider>
    </QueryClientProvider>
  );
}

export default App;