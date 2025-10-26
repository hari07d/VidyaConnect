import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function OriginPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-primary">
        Origin
      </h1>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>The Beginning of Poornaprajna Vidyapeetha</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose max-w-none">
            <p className="text-lg mb-4">
              Poornaprajna Vidyapeetha stands as a testament to the rich spiritual and educational heritage 
              of the Madhwa tradition. Our institution was established with the divine vision of preserving 
              and propagating the sacred teachings of Acharya Madhwa.
            </p>
            
            <h3 className="text-xl font-semibold mt-6 mb-3">Historical Foundation</h3>
            <p className="mb-4">
              The roots of our Vidyapeetha trace back to the lineage of Sri Pejawara Adhokshaja Matha, 
              one of the eight mathas established by Sri Madhwacharya. Under the guidance of revered saints 
              and scholars, this institution has been a beacon of Vedic learning and spiritual wisdom.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Sacred Mission</h3>
            <p className="mb-4">
              Our mission is to nurture spiritual seekers and scholars in the profound philosophy of Dvaita 
              Vedanta, while maintaining the highest standards of traditional Vedic education. We strive to 
              create an environment where ancient wisdom meets contemporary understanding.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Heritage and Legacy</h3>
            <p>
              Through decades of dedicated service, Poornaprajna Vidyapeetha has produced numerous scholars, 
              priests, and spiritual leaders who continue to spread the teachings of Madhwacharya across the globe. 
              Our institution remains committed to preserving this sacred heritage for future generations.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
