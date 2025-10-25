import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SamsthanaPratimaPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-primary">
        Samsthana Pratima
      </h1>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>The Sacred Deities of Our Institution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose max-w-none">
            <p className="text-lg mb-4">
              Samsthana Pratima refers to the principal deities worshipped in our sacred institution. 
              These divine forms are the very heart of our spiritual practice and the source of our 
              institution's spiritual power.
            </p>
            
            <h3 className="text-xl font-semibold mt-6 mb-3">Sri Adhokshaja</h3>
            <p className="mb-4">
              Lord Adhokshaja, a form of Lord Vishnu, is the presiding deity of Pejawara Matha. The name 
              "Adhokshaja" signifies "One who never diminishes" - representing the eternal and unchanging 
              nature of the Supreme Lord. Daily worship and special ceremonies are performed to honor 
              this divine presence.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Sacred Worship Traditions</h3>
            <p className="mb-4">
              The worship of our Samsthana Pratima follows strict Vedic protocols established by 
              Sri Madhwacharya. Every ritual, from the early morning Suprabhata to the evening Ekanta Seva, 
              is performed with utmost devotion and precision, maintaining traditions that are centuries old.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Daily Sevas and Pujas</h3>
            <p className="mb-4">
              Our temple conducts multiple sevas throughout the day:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Suprabhata Seva - Early morning awakening of the Lord</li>
              <li>Panchamrita Abhisheka - Sacred bathing ceremony</li>
              <li>Alankara - Divine decoration and adornment</li>
              <li>Naivedya - Offering of sacred food</li>
              <li>Ekanta Seva - Evening rest ceremony</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">Special Festivals</h3>
            <p className="mb-4">
              Throughout the year, grand celebrations are held to honor various aspects of the Lord. 
              These festivals include Madhwa Navami, Krishna Janmashtami, Ramanavami, and many other 
              auspicious occasions that bring the community together in divine celebration.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Spiritual Significance</h3>
            <p>
              The presence of our Samsthana Pratima transforms our institution into a living temple, 
              where learning and devotion merge seamlessly. Students and devotees alike benefit from 
              the divine grace emanating from these sacred forms, making spiritual progress an integral 
              part of daily life.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
