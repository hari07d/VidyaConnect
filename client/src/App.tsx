import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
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
import NotFound from "@/pages/not-found";
import AdminLayout from "@/components/admin/AdminLayout";
import { withAdminAuth } from "@/lib/adminAuth";

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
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
        <Route path="/admin">
          <AdminLayout>
            <Switch>
              <Route component={withAdminAuth(AdminDashboard)} />
            </Switch>
          </AdminLayout>
        </Route>

        {/* Public Routes */}
        <Route>
          <>
            <div className="fixed top-4 right-4 z-50">
              <ThemeSwitcher />
            </div>
            <Navbar />
            <main className="flex-1">
              <Switch>
                <Route path="/" component={HomePage} />
                <Route path="/temple" component={TemplePage} />
                <Route path="/education" component={EducationPage} />
                <Route path="/activities" component={SocialActivitiesPage} />
                <Route path="/contact" component={ContactPage} />
                <Route component={NotFound} />
              </Switch>
            </main>
            <Footer />
          </>
        </Route>
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;