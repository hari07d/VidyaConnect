import FitnessPreferences from "@/components/fitness/FitnessPreferences";
import FitnessRecommendations from "@/components/fitness/FitnessRecommendations";

// For demo purposes, using a static userId. In a real app, this would come from authentication
const DEMO_USER_ID = "demo-user-123";

export default function FitnessPage() {
  return (
    <div className="container py-8 space-y-8">
      <section>
        <h1 className="text-4xl font-bold">Wellness Journey</h1>
        <p className="text-xl text-muted-foreground mt-2">
          Personalized fitness recommendations based on your preferences
        </p>
      </section>

      <div className="grid gap-8 md:grid-cols-2">
        <section>
          <FitnessPreferences userId={DEMO_USER_ID} />
        </section>

        <section>
          <FitnessRecommendations userId={DEMO_USER_ID} />
        </section>
      </div>
    </div>
  );
}
