import { useQuery } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SocialActivitiesPage() {
  const { data: activities, isLoading } = useQuery({
    queryKey: ["/api/activities"],
  });

  return (
    <div className="container py-16 space-y-12">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold">Social Activities</h1>
        <p className="text-xl text-muted-foreground">
          Making a positive impact in our community through various social
          initiatives
        </p>
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-semibold">Current Programs</h2>
        {isLoading ? (
          <div>Loading activities...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activities?.map((activity) => (
              <Card key={activity.id}>
                <CardHeader>
                  <CardTitle>{activity.title}</CardTitle>
                  <CardDescription>{activity.date}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">{activity.description}</p>
                  <div className="bg-primary/10 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">Impact</h4>
                    <p className="text-sm">{activity.impact}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-semibold">Get Involved</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Volunteer</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Join our team of dedicated volunteers and make a difference
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Donate</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Support our initiatives through monetary contributions
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Spread Awareness</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Help us reach more people by sharing our message
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
