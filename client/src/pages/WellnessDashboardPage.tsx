import WellnessDashboard from "@/components/wellness/WellnessDashboard";

// For demo purposes, using a static userId. In a real app, this would come from authentication
const DEMO_USER_ID = "demo-user-123";

export default function WellnessDashboardPage() {
  return (
    <div className="container py-8">
      <WellnessDashboard userId={DEMO_USER_ID} />
    </div>
  );
}
