import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, Heart, Users, BookOpen, Building2, Sparkles, UserCircle, Church } from "lucide-react";
import TranslatedText from "@/components/TranslatedText";

export default function AboutPage() {
  const pdfUrl = "/attached_assets/PPVP Redev Hostel Block All floors - CSR Appeal_1760688721648.pdf";

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50">
      {/* Hero Section */}
      <section className="relative py-8 sm:py-16 px-3 sm:px-4 bg-gradient-to-r from-orange-100 to-amber-100">
        <div className="container max-w-[1400px] mx-auto">
          <div className="text-center space-y-3 sm:space-y-6">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-orange-800">
              <TranslatedText textKey="aboutUs" defaultText="About Us" />
            </h1>
            <p className="text-sm sm:text-xl text-orange-700 max-w-3xl mx-auto">
              <TranslatedText 
                textKey="aboutPurnaprajna" 
                defaultText="Premier and Pioneer Centre for Samskrt and Shastra Studies" 
              />
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-6 sm:py-12 px-3 sm:px-4">
        <div className="container max-w-[1400px] mx-auto space-y-6 sm:space-y-8">
          
          {/* Introduction */}
          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl text-orange-800 flex items-center gap-2">
                <BookOpen className="h-5 w-5 sm:h-6 sm:w-6" />
                <TranslatedText textKey="ourHeritage" defaultText="Our Heritage" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 sm:space-y-4 text-sm sm:text-base">
              <p className="text-gray-700">
                Purnaprajna Vidyapeetha is among the first entrepreneurial ventures of Padma Vibhushana 
                Sri Vishwesha Teertha Swamiji. Established in 1956 when Swamiji was just 26 years old, 
                this Gurukul has become a landmark and heritage center in Bangalore.
              </p>
              <p className="text-gray-700">
                During a time when India was recovering from post-independence poverty, Swamiji ventured 
                to establish a Gurukul with free boarding and education, preserving the Indian Knowledge 
                System that had faced near extinction during centuries of foreign rule.
              </p>
              <p className="text-gray-700">
                Today, Purnaprajna Vidyapeetha stands as a testament to this vision, having trained 
                scholars who have become Ascetics, Vice Chancellors, Philosophical and Spiritual Guides, 
                Astrologers, Teachers, and Yajniks guiding society.
              </p>
            </CardContent>
          </Card>

          {/* Origin */}
          <Card id="origin" className="border-orange-200 scroll-mt-20">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl text-orange-800 flex items-center gap-2">
                <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />
                <TranslatedText textKey="origin" defaultText="Origin" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 sm:space-y-4 text-sm sm:text-base">
              <p className="text-gray-700">
                Poornaprajna Vidyapeetha traces its origins to the sacred vision of preserving and propagating 
                the ancient Vedic knowledge system. Founded in 1956 by His Holiness Padma Vibhushan Sri Vishwesha 
                Teertha Swamiji, the institution was established at a time when traditional Indian education systems 
                were facing decline in the post-independence era.
              </p>
              <p className="text-gray-700">
                The foundation of this Vidyapeetha was laid with the divine blessings of the Dvaita philosophy 
                propagated by Sri Madhvacharya. It stands as a beacon of traditional learning, combining spiritual 
                wisdom with modern educational methodologies to serve the society while preserving our ancient heritage.
              </p>
            </CardContent>
          </Card>

          {/* Guru Parampara */}
          <Card id="guru-parampara" className="border-orange-200 scroll-mt-20">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl text-orange-800 flex items-center gap-2">
                <UserCircle className="h-5 w-5 sm:h-6 sm:w-6" />
                <TranslatedText textKey="guruParampara" defaultText="Guru Parampara" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 sm:space-y-4 text-sm sm:text-base">
              <p className="text-gray-700">
                The sacred lineage of spiritual masters (Guru Parampara) is the foundation of our institution. 
                This unbroken chain of knowledge transmission begins from Lord Sri Krishna through Brahma, 
                Vayudeva, and continues through Sri Madhvacharya, the founder of Dvaita philosophy.
              </p>
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <h3 className="font-semibold text-orange-700 mb-3">The Sacred Lineage:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>Sri Madhvacharya (1238-1317) - Founder of Dvaita Vedanta</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>The lineage continues through the Pejawara Matha tradition</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>His Holiness Sri Vishwesha Teertha Swamiji - Current Pontiff and Founder of Vidyapeetha</span>
                  </li>
                </ul>
              </div>
              <p className="text-gray-700">
                This unbroken spiritual lineage ensures the authentic transmission of Vedic wisdom and maintains 
                the purity of philosophical teachings that guide our institution's educational approach.
              </p>
            </CardContent>
          </Card>

          {/* Samsthana Pratima */}
          <Card id="samsthana-pratima" className="border-orange-200 scroll-mt-20">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl text-orange-800 flex items-center gap-2">
                <Church className="h-5 w-5 sm:h-6 sm:w-6" />
                <TranslatedText textKey="samsthanaPratima" defaultText="Samsthana Pratima" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 sm:space-y-4 text-sm sm:text-base">
              <p className="text-gray-700">
                The Samsthana Pratima (presiding deity) holds a sacred place in our institution, serving as 
                the spiritual cornerstone of all activities conducted at Poornaprajna Vidyapeetha. The divine 
                presence guides and blesses all students, teachers, and devotees who seek knowledge and spiritual growth.
              </p>
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg border border-orange-200">
                <h3 className="font-semibold text-orange-700 mb-2">Sacred Deities:</h3>
                <p className="text-gray-700">
                  The institution is blessed with the divine presence of Lord Sri Krishna and other sacred deities 
                  worshipped according to the Dvaita tradition. Daily pujas and rituals are performed to invoke 
                  divine blessings for the welfare of students and the propagation of Vedic knowledge.
                </p>
              </div>
              <p className="text-gray-700">
                The Samsthana Pratima represents not just a physical deity, but the embodiment of the institution's 
                spiritual mission - to enlighten minds while nurturing souls through the eternal wisdom of our scriptures.
              </p>
            </CardContent>
          </Card>

          {/* Pejawara Matha Legacy */}
          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl text-orange-800 flex items-center gap-2">
                <Users className="h-5 w-5 sm:h-6 sm:w-6" />
                <TranslatedText textKey="pejawaraMatha" defaultText="Pejawara Matha Legacy" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 sm:space-y-4 text-sm sm:text-base">
              <p className="text-gray-700">
                Pejawara Matha, established by Acharya Madhwa after consecrating Lord Sri Krishna idol 
                at Udupi Krishna Matha, is one of the eight Mathas in the unique Paryaya System. With 
                over 7 centuries of legacy, it has been serving social and spiritual causes.
              </p>
              <p className="text-gray-700">
                Acharya Madhwa's 13th-century philosophy emphasized that the privileged must mandatorily 
                engage in social service as a duty to the Almighty. This philosophy inspired historical 
                reformers like Kanaka Dasa, Purandara Dasa, and Mantralaya Sri Raghavendra Teertha.
              </p>
            </CardContent>
          </Card>

          {/* Social Initiatives */}
          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl text-orange-800 flex items-center gap-2">
                <Heart className="h-5 w-5 sm:h-6 sm:w-6" />
                <TranslatedText textKey="socialInitiatives" defaultText="Social Initiatives" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 sm:space-y-4 text-sm sm:text-base">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-orange-700">Medical Care</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 text-xs sm:text-sm">
                    <li>Krishna Sevashrama - 50 bedded nursing home in Bangalore</li>
                    <li>100 bed multi-specialty hospital at Marathhalli</li>
                    <li>Sumedha - Free care center for special children</li>
                    <li>Regular free medical camps</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-orange-700">Education</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 text-xs sm:text-sm">
                    <li>13 educational institutions serving 12,000+ students</li>
                    <li>Multiple hostels across Karnataka</li>
                    <li>Dalit women's hostel in Udupi</li>
                    <li>Free meals and holistic personality development</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-orange-700">Child Protection</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 text-xs sm:text-sm">
                    <li>Balaniketana - care for children without parental support</li>
                    <li>Educational and nutritional support programs</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-orange-700">Other Initiatives</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 text-xs sm:text-sm">
                    <li>Multiple Gau Shalas for cattle protection</li>
                    <li>Environmental sustainability programs</li>
                    <li>Natural calamity relief efforts</li>
                    <li>Rama Rajyam - housing & medical care for underprivileged</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Other Social Initiatives - Detailed Section */}
          <Card className="border-orange-200 bg-gradient-to-br from-amber-50 to-orange-50">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl text-orange-800">
                <TranslatedText 
                  textKey="otherSocialInitiatives" 
                  defaultText="Other Social Initiatives Of Udupi Pejawara Matha" 
                />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 sm:space-y-6">
              <div className="space-y-4 text-sm sm:text-base text-gray-700">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                  </div>
                  <p>
                    <span className="font-semibold text-orange-700">Balaniketana of Udupi</span> is a child protection 
                    initiative taking care of Children deprived of Parental care
                  </p>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                  </div>
                  <p>
                    <span className="font-semibold text-orange-700">Multiple Gau Shalas</span> are established to 
                    protect abandoned and rescued Cattle
                  </p>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                  </div>
                  <p>
                    <span className="font-semibold text-orange-700">Reforms in Naxal affected areas</span>, Rescue 
                    during natural calamities, fight against Untouchability, Environmental sustainability of Industrial 
                    development – Any causes of society finds support of Pejawara Matha
                  </p>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                  </div>
                  <p>
                    <span className="font-semibold text-orange-700">Rama Rajyam</span> is a unique initiative of 
                    blending devotion with social concern - providing housing, medical and educational care to under 
                    privileged are promoted as Rama Seva
                  </p>
                </div>
              </div>

              <div className="bg-orange-100/50 p-4 rounded-lg border border-orange-200 mt-4">
                <p className="text-sm sm:text-base text-orange-800 font-medium text-center">
                  Any causes of society finds support of Pejawara Matha in the spirit of service to humanity
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Hostel Redevelopment Project */}
          <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl text-orange-800 flex items-center gap-2">
                <Building2 className="h-5 w-5 sm:h-6 sm:w-6" />
                <TranslatedText textKey="hostelRedevelopment" defaultText="Hostel Redevelopment Project" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 sm:space-y-6">
              <p className="text-sm sm:text-base text-gray-700">
                After 7 decades of service, the facilities and infrastructure of Purnaprajna Vidyapeetha 
                require comprehensive redevelopment. Upon professional architect's advice regarding safety 
                risks, students were vacated from the old hostel building.
              </p>
              
              <div className="bg-white p-3 sm:p-4 rounded-lg border border-orange-200">
                <h3 className="font-semibold text-orange-700 mb-2 text-sm sm:text-base">Project Highlights:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 text-xs sm:text-sm">
                  <li>Blend of heritage design with modern requirements</li>
                  <li>Phase 1: Kitchen, Dining, and Hostel Block with office space</li>
                  <li>Central courtyard with study-friendly layout</li>
                  <li>Environment-friendly design features</li>
                  <li>8 floors including 475-seater auditorium</li>
                  <li>Solar devices for hot water and lighting</li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Button 
                  className="bg-orange-600 hover:bg-orange-700 text-white flex items-center gap-2"
                  asChild
                >
                  <a href={pdfUrl} target="_blank" rel="noopener noreferrer">
                    <FileText className="h-4 w-4" />
                    <span className="text-xs sm:text-sm">View Full CSR Proposal</span>
                  </a>
                </Button>
                
                <Button 
                  variant="outline"
                  className="border-orange-600 text-orange-600 hover:bg-orange-50 flex items-center gap-2"
                  asChild
                >
                  <a href={pdfUrl} download>
                    <Download className="h-4 w-4" />
                    <span className="text-xs sm:text-sm">Download PDF</span>
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* CSR Appeal */}
          <Card className="border-orange-300 bg-gradient-to-r from-orange-100 to-amber-100">
            <CardContent className="py-4 sm:py-6">
              <div className="text-center space-y-3 sm:space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-orange-800">
                  <TranslatedText textKey="supportOurMission" defaultText="Support Our Mission" />
                </h3>
                <p className="text-sm sm:text-base text-gray-700 max-w-2xl mx-auto">
                  Purnaprajna Vidyapeetha is a complete non-profit organization. Generous contributions 
                  from society are essential for the redevelopment of this heritage organization, the 
                  pioneer torchbearer of the Indian Knowledge System.
                </p>
                <p className="text-xs sm:text-sm text-orange-700 font-semibold">
                  Sri Rama Vittala Trust (CSR Registered: CSR00009247 | 80G Recognized)
                </p>
              </div>
            </CardContent>
          </Card>

        </div>
      </section>
    </div>
  );
}
