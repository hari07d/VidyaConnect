import { Switch, Route } from "wouter";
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
import { ProtectedRoute } from "./lib/protected-route";

// Generate a temporary user ID for demo purposes
const tempUserId = Math.random().toString(36).substring(7);

// Higher-order component to wrap admin pages with the AdminLayout
const withAdminLayout = (Component: React.ComponentType<any>) => {
  return () => (
    <AdminLayout>
      <Component />
    </AdminLayout>
  );
};

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <Switch>
        {/* Admin Login Route (Unprotected) */}
        <Route path="/admin/login" component={AdminLoginPage} />

        {/* Protected Admin Routes */}
        <ProtectedRoute path="/admin" component={withAdminLayout(AdminDashboard)} />
        <ProtectedRoute path="/admin/users" component={withAdminLayout(AdminUsersManager)} />
        <ProtectedRoute path="/admin/devotees" component={withAdminLayout(DevoteesManager)} />
        <ProtectedRoute path="/admin/seva-groups" component={withAdminLayout(SevaGroupsManager)} />
        <ProtectedRoute path="/admin/seva-items" component={withAdminLayout(SevaItemsManager)} />
        <ProtectedRoute path="/admin/seva-bookings" component={withAdminLayout(SevaBookingsManager)} />
        <ProtectedRoute path="/admin/donations" component={withAdminLayout(DonationsManager)} />
        <ProtectedRoute path="/admin/events" component={withAdminLayout(EventsManager)} />
        <ProtectedRoute path="/admin/wellness-metrics" component={withAdminLayout(WellnessMetricsManager)} />
        <ProtectedRoute path="/admin/hero-images" component={withAdminLayout(HeroImagesManager)} />
        <ProtectedRoute path="/admin/reports" component={withAdminLayout(ReportsManager)} />

        {/* Public Routes */}
        <Route>
          <>
            <Navbar />
            <main className="flex-1">
              <Switch>
                <Route path="/" component={HomePage} />
                <Route path="/temple" component={TemplePage} />
                <Route path="/education" component={EducationPage} />
                <Route path="/activities" component={SocialActivitiesPage} />
                <Route path="/contact" component={ContactPage} />
                <Route path="/devotee/register" component={DevoteeRegistrationPage} />
                <Route path="/wellness" component={WellnessDashboardPage} />
                <Route path="/online-services" component={OnlineServicesPage} />
                <Route path="/seva-booking">
                  <SevaBookingPage />
                </Route>
                <Route path="/seva-booking/:id">
                  {(params) => <SevaBookingPage sevaItemId={Number(params.id)} />}
                </Route>
                <Route component={NotFound} />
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