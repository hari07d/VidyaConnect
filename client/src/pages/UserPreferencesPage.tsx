import UserPreferences from "@/components/UserPreferences";
import { Card } from "@/components/ui/card";

export default function UserPreferencesPage() {
  return (
    <div className="container mx-auto py-8">
      <Card className="p-6">
        <UserPreferences />
      </Card>
    </div>
  );
}
