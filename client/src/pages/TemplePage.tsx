import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function TemplePage() {
  const { data: schedules, isLoading } = useQuery({
    queryKey: ["/api/schedules"],
  });

  return (
    <div className="container py-16 space-y-12">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold">Temple</h1>
        <p className="text-xl text-muted-foreground">
          Experience the divine atmosphere and spiritual practices at our temple
        </p>
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-semibold">Daily Schedule</h2>
        {isLoading ? (
          <div>Loading schedules...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {schedules?.map((schedule) => (
              <Card key={schedule.id}>
                <CardHeader>
                  <CardTitle className="flex justify-between">
                    <span>{schedule.title}</span>
                    <span className="text-primary">{schedule.time}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{schedule.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-semibold">Important Dates</h2>
        <ScrollArea className="h-72 rounded-md border p-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-medium">Guru Purnima</h3>
              <p className="text-sm text-muted-foreground">
                Annual celebration honoring spiritual teachers
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium">Krishna Janmashtami</h3>
              <p className="text-sm text-muted-foreground">
                Celebration of Lord Krishna's birth
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium">Navaratri</h3>
              <p className="text-sm text-muted-foreground">
                Nine nights of divine celebration
              </p>
            </div>
          </div>
        </ScrollArea>
      </section>
    </div>
  );
}
