import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function GuruParamparaPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-primary">
        Guru Parampara
      </h1>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>The Sacred Lineage of Spiritual Masters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose max-w-none">
            <p className="text-lg mb-4">
              The Guru Parampara represents the unbroken chain of spiritual masters who have transmitted 
              the divine knowledge from generation to generation, beginning from Lord Narayana himself.
            </p>
            
            <h3 className="text-xl font-semibold mt-6 mb-3">The Divine Lineage</h3>
            <p className="mb-4">
              Our sacred lineage flows from:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>श्री नारायण (Sri Narayana) - The Supreme Lord</li>
              <li>श्री चतुर्मुख ब्रह्मा (Sri Brahma) - The Creator</li>
              <li>श्री वायुदेव (Sri Vayu Deva) - The Life Force</li>
              <li>श्री मध्वाचार्य (Sri Madhwacharya) - The Founder of Dvaita Philosophy</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">Pejawara Matha Lineage</h3>
            <p className="mb-4">
              The Pejawara Matha, one of the eight mathas established by Sri Madhwacharya, has been blessed 
              with an illustrious line of saints and scholars. Each pontiff (Swamiji) has contributed uniquely 
              to the preservation and spread of Dvaita philosophy.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Recent Spiritual Leaders</h3>
            <p className="mb-4">
              The modern era has been graced by the presence of revered saints who have modernized the approach 
              to spiritual education while maintaining the sanctity of traditional teachings. Their tireless 
              efforts have brought the wisdom of our ancestors to contemporary seekers worldwide.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Continuing the Legacy</h3>
            <p>
              Today, Poornaprajna Vidyapeetha continues this sacred tradition under the guidance of our 
              current spiritual leadership, ensuring that the flame of knowledge passed down through countless 
              generations continues to illuminate the path for future seekers.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
