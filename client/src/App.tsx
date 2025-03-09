import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { AccessibilityProvider } from "./lib/accessibility-context";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HomePage from "@/pages/HomePage";
import TemplePage from "@/pages/TemplePage";
import EducationPage from "@/pages/EducationPage";
import SocialActivitiesPage from "@/pages/SocialActivitiesPage";
import ContactPage from "@/pages/ContactPage";
import AdminLoginPage from "@/pages/admin/LoginPage";
import AdminDashboard from "@/pages/admin/Dashboard";
import SchedulesManager from "@/pages/admin/SchedulesManager";
import ProgramsManager from "@/pages/admin/ProgramsManager";
import ActivitiesManager from "@/pages/admin/ActivitiesManager";
import SurveyManager from "@/pages/admin/SurveyManager";
import UserPreferencesPage from "@/pages/UserPreferencesPage";
import NotFound from "@/pages/not-found";
import AdminLayout from "@/components/admin/AdminLayout";
import { withAdminAuth } from "@/lib/adminAuth";
import { JourneyProvider } from "@/components/JourneyTracker";
import OnboardingPage from "@/pages/OnboardingPage";
import { SurveyModal } from "@/components/feedback/SurveyModal";
import { TooltipGuideProvider } from "@/components/ui/tooltip-guide";

// Generate a temporary user ID for demo purposes
const tempUserId = Math.random().toString(36).substring(7);

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Switch>
        {/* Admin Routes */}
        <Route path="/admin/login" component={AdminLoginPage} />
        <Route path="/admin/schedules">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(SchedulesManager)} />
            </Switch>
          </AdminLayout>
        </Route>
        <Route path="/admin/programs">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(ProgramsManager)} />
            </Switch>
          </AdminLayout>
        </Route>
        <Route path="/admin/activities">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(ActivitiesManager)} />
            </Switch>
          </AdminLayout>
        </Route>
        <Route path="/admin/surveys">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(SurveyManager)} />
            </Switch>
          </AdminLayout>
        </Route>
        <Route path="/admin">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(AdminDashboard)} />
            </Switch>
          </AdminLayout>
        </Route>

        {/* Add Onboarding Route */}
        <Route path="/onboarding" component={OnboardingPage} />

        {/* Public Routes */}
        <Route>
          <>
            <Navbar />
            <main id="main-content" className="flex-1" tabIndex={-1}>
              <Switch>
                <Route path="/" component={HomePage} />
                <Route path="/temple" component={TemplePage} />
                <Route path="/education" component={EducationPage} />
                <Route path="/activities" component={SocialActivitiesPage} />
                <Route path="/contact" component={ContactPage} />
                <Route path="/preferences" component={UserPreferencesPage} />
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
      <AccessibilityProvider>
        <TooltipGuideProvider>
          <JourneyProvider userId={tempUserId}>
            <Router />
            <Toaster />
          </JourneyProvider>
        </TooltipGuideProvider>
      </AccessibilityProvider>
    </QueryClientProvider>
  );
}

export default App;