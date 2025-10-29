import { Switch, Route, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SkipToContent } from "@/components/SkipToContent";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import OriginPage from "@/pages/OriginPage";
import GuruParamparaPage from "@/pages/GuruParamparaPage";
import SamsthanaPratimaPage from "@/pages/SamsthanaPratimaPage";
import TemplePage from "@/pages/TemplePage";
import EducationPage from "@/pages/EducationPage";
import SocialActivitiesPage from "@/pages/SocialActivitiesPage";
import ContactPage from "@/pages/ContactPage";
import DevoteesPage from "@/pages/DevoteesPage";
import SpiritualActivityPage from "@/pages/SpiritualActivityPage";
import AdminLoginPage from "@/pages/admin/LoginPage";
import AdminDashboard from "@/pages/admin/Dashboard";
import SchedulesManager from "@/pages/admin/SchedulesManager";
import ProgramsManager from "@/pages/admin/ProgramsManager";
import ActivitiesManager from "@/pages/admin/ActivitiesManager";
import SurveyManager from "@/pages/admin/SurveyManager";
import UserPreferencesPage from "@/pages/UserPreferencesPage";
import FitnessPage from "@/pages/FitnessPage";
import NotFound from "@/pages/not-found";
import AdminLayout from "@/components/admin/AdminLayout";
import { withAdminAuth } from "@/lib/adminAuth";
import OnboardingPage from "@/pages/OnboardingPage";
import { SurveyModal } from "@/components/feedback/SurveyModal";

import OnlineServicesPage from "@/pages/OnlineServicesPage";
import OnlinePujaBookingPage from "@/pages/OnlinePujaBookingPage";
import SevaBookingPage from "@/pages/SevaBookingPage";
import DonationPage from "@/pages/DonationPage";
import LiveStreamPage from "@/pages/LiveStreamPage";
import DevoteesManager from "@/pages/admin/DevoteesManager";
import { AccessibilityProvider } from "@/contexts/AccessibilityContext";
import { PrivacyProvider } from "@/contexts/PrivacyContext";
import SevaItemsManager from "@/pages/admin/SevaItemsManager";
import SevaTypesManager from "@/pages/admin/SevaTypesManager";
import SevaGroupsManager from "@/pages/admin/SevaGroupsManager";
import SevaBookingsManager from "@/pages/admin/SevaBookingsManager";
import DonationsManager from "@/pages/admin/DonationsManager";
import ProjectsManager from "@/pages/admin/ProjectsManager";
import GalleryManager from "@/pages/admin/GalleryManager";
import EventsManager from "@/pages/admin/EventsManager";
import NotificationsManager from "@/pages/admin/NotificationsManager";
import CalendarBlocksManager from "@/pages/admin/CalendarBlocksManager";
import YoutubeLinksManager from "@/pages/admin/YoutubeLinksManager";
import ReportsManager from "@/pages/admin/ReportsManager";
import AdminUsersManager from "@/pages/admin/AdminUsersManager";

import HeroImagesManager from "@/pages/admin/HeroImagesManager";
import LiveStreamManager from "@/pages/admin/LiveStreamManager";
import WelcomeScreenManager from "@/pages/admin/WelcomeScreenManager";
import SpinnerShowcase from "@/pages/admin/SpinnerShowcase";
import AnnadanaSeva from "@/pages/admin/AnnadanaSeva";
import VedicChanting from "@/pages/admin/VedicChanting";
import DailyPoojaSeva from "@/pages/admin/DailyPoojaSeva";

import TranslationTestPage from "@/pages/TranslationTestPage";
import AccessibilityTestPage from "@/pages/AccessibilityTestPage";
import GalleryPage from "@/pages/GalleryPage";
import MoodMusicPage from "@/pages/MoodMusicPage";
import PageTransition from "@/components/PageTransition";
import WelcomeScreen from "@/components/WelcomeScreen";
import MobileOptimizedLayout from "@/components/mobile/MobileOptimizedLayout";
import MobileGestureDemo from "@/components/mobile/MobileGestureDemo";
import UserRegistrationPage from "@/pages/UserRegistrationPage";
import UserLoginPage from "@/pages/UserLoginPage";
import EnhancedAuthPage from "@/pages/EnhancedAuthPage";
// Import the new pages
import UserForgotPasswordPage from "@/pages/UserForgotPasswordPage";
import UserResetPasswordPage from "@/pages/UserResetPasswordPage";
import DevoteeRegistration from "@/pages/DevoteeRegistration";
import MyProfilePage from "@/pages/MyProfilePage";
import PWAFeaturesPage from "@/pages/PWAFeaturesPage";
import { InstallPrompt } from "@/components/pwa/InstallPrompt";
import { OfflineIndicator } from "@/components/pwa/OfflineIndicator";


import "./index.css";
import "./styles/enhanced-effects.css";
import "./styles/mobile-optimized.css";

// Version 2.0 - Removed JourneyProvider dependency
function Router() {
  const [location] = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <MobileOptimizedLayout>
        <Switch>
        {/* Admin Routes */}
        <Route path="/admin/login" component={AdminLoginPage} />

        <Route path="/admin/users">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(AdminUsersManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/devotees">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(DevoteesManager)} />
            </Switch>
          </AdminLayout>
        </Route>


        <Route path="/admin/seva-items">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(SevaItemsManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/seva-types">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(SevaTypesManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/seva-groups">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(SevaGroupsManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/annadana-seva">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(AnnadanaSeva)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/vedic-chanting">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(VedicChanting)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/daily-pooja-seva">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(DailyPoojaSeva)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/seva-bookings">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(SevaBookingsManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/donations">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(DonationsManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/projects">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(ProjectsManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/gallery">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(GalleryManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/events">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(EventsManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/notifications">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(NotificationsManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/calendar-blocks">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(CalendarBlocksManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/youtube-links">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(YoutubeLinksManager)} />
            </Switch>
          </AdminLayout>
        </Route>



        <Route path="/admin/hero-images">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(HeroImagesManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/livestream">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(LiveStreamManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/welcome-screen">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(WelcomeScreenManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/translation-test">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(TranslationTestPage)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/accessibility-test">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(AccessibilityTestPage)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/reports">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(ReportsManager)} />
            </Switch>
          </AdminLayout>
        </Route>

        <Route path="/admin/spinners">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(SpinnerShowcase)} />
            </Switch>
          </AdminLayout>
        </Route>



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

        {/* Default Admin Dashboard Route - Must be LAST among admin routes */}
        <Route path="/admin">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(AdminDashboard)} />
            </Switch>
          </AdminLayout>
        </Route>

        {/* Add Onboarding Route */}
        <Route path="/onboarding" component={OnboardingPage} />

        {/* User Authentication Routes - These are outside the main layout */}
        <Route path="/users/register" component={UserRegistrationPage} />
        <Route path="/users/login" component={EnhancedAuthPage} />
        <Route path="/auth" component={EnhancedAuthPage} />
        <Route path="/users/forgot-password" component={UserForgotPasswordPage} />
        <Route path="/users/reset-password" component={UserResetPasswordPage} />

        {/* Public Routes */}
        <Route>
          <>
            <SkipToContent />
            <Navbar />
            <PageTransition location={location}>
              <main id="main-content" className="flex-1" tabIndex={-1}>
                <Switch>
                  <Route path="/" component={HomePage} />
                  <Route path="/about" component={AboutPage} />
                  <Route path="/origin" component={OriginPage} />
                  <Route path="/guru-parampara" component={GuruParamparaPage} />
                  <Route path="/samsthana-pratima" component={SamsthanaPratimaPage} />
                  <Route path="/social-service" component={AboutPage} />
                  <Route path="/temple" component={TemplePage} />
                  <Route path="/education" component={EducationPage} />
                  <Route path="/activities" component={SocialActivitiesPage} />
                  <Route path="/contact" component={ContactPage} />
                  <Route path="/devotee-registration" component={DevoteeRegistration} />
                  <Route path="/my-profile" component={MyProfilePage} />
                  <Route path="/pwa-features" component={PWAFeaturesPage} />

                  <Route path="/preferences" component={UserPreferencesPage} />
                  <Route path="/fitness" component={FitnessPage} />

                  <Route path="/online-services" component={OnlineServicesPage} />
                  <Route path="/services" component={OnlineServicesPage} />
                  <Route path="/online-puja" component={OnlinePujaBookingPage} />
                  <Route path="/seva-booking" component={() => <SevaBookingPage />} />
                  <Route path="/seva-booking/:id">
                    {(params: { id?: string }) => <SevaBookingPage sevaItemId={params.id ? Number(params.id) : undefined} />}
                  </Route>
                  <Route path="/donations" component={DonationPage} />
                  <Route path="/live-stream" component={LiveStreamPage} />
                  <Route path="/gallery" component={GalleryPage} />
                  <Route path="/mood-music" component={MoodMusicPage} />
                  <Route path="/spiritual-activity" component={SpiritualActivityPage} />
                  <Route path="/devotees" component={DevoteesPage} />
                  {/* Routes below are handled by dialog components - we redirect to home if they're accessed directly */}
                  <Route path="/language">
                    <script dangerouslySetInnerHTML={{
                      __html: `window.location.href = '/';`
                    }} />
                  </Route>
                  <Route path="/notifications">
                    <script dangerouslySetInnerHTML={{
                      __html: `window.location.href = '/';`
                    }} />
                  </Route>
                  <Route path="/settings">
                    <script dangerouslySetInnerHTML={{
                      __html: `window.location.href = '/';`
                    }} />
                  </Route>
                  <Route path="/language-settings">
                    <script dangerouslySetInnerHTML={{
                      __html: `window.location.href = '/';`
                    }} />
                  </Route>
                  <Route component={NotFound} />
                </Switch>
              </main>
            </PageTransition>
            <Footer />
            <SurveyModal />
          </>
        </Route>
      </Switch>
      </MobileOptimizedLayout>
    </div>
  );
}

function App() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    // Only show welcome screen on homepage, not on admin routes or auth pages
    const isHomePage = location === '/';
    const isAdminRoute = location.startsWith('/admin');
    const isAuthRoute = location.startsWith('/users/') || location.startsWith('/auth');
    
    if (isHomePage && !isAdminRoute && !isAuthRoute) {
      setShowWelcome(true);
    } else {
      setShowWelcome(false);
    }
  }, [location]);

  const handleCloseWelcome = () => {
    setShowWelcome(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
        <AccessibilityProvider>
          <PrivacyProvider>
            <WelcomeScreen show={showWelcome} onClose={handleCloseWelcome} />
            <MobileGestureDemo />
            <InstallPrompt />
            <OfflineIndicator />
            <Router />
            <Toaster />
          </PrivacyProvider>
        </AccessibilityProvider>
    </QueryClientProvider>
  );
}

export default App;