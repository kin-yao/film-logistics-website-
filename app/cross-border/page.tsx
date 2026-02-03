import Header from '@/components/header'
import Footer from '@/components/footer'
import { MapPin, Truck, FileText, Plane } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function CrossBorderPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/5 to-background py-20 lg:py-40 relative overflow-hidden">
          {/* Decorative Circles */}
          <div className="absolute top-10 right-10 w-80 h-80 rounded-full border-2 border-primary/15 opacity-60" />
          <div className="absolute -bottom-20 -left-40 w-96 h-96 rounded-full border-2 border-accent/10 opacity-40" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="max-w-3xl">
              <p className="text-primary font-semibold mb-4">Global Operations</p>
              <h1 className="font-serif text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
                Worldwide Location Scouting & Coordination
              </h1>
              <p className="text-xl text-foreground/70 mb-10 text-balance">
                We facilitate productions across the world. Full permits in Kenya. Location scouting, research coordination, and production logistics everywhere else — from Japan to East Africa to beyond.
              </p>
              
              {/* Service Highlights */}
              <div className="flex flex-wrap gap-4">
                {['Kenya Permits', 'Global Scouting', 'Production Logistics', 'Japan Expertise'].map((service, i) => (
                  <div key={i} className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm text-foreground font-semibold">
                    {service}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Global Reach Section */}
        <section className="py-20 lg:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              Our Global Network
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="relative h-96 rounded-lg overflow-hidden border border-border">
                <Image
                  src="/images/regional-map.jpg"
                  alt="East African countries map showing regional operations"
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <h3 className="font-serif text-3xl font-bold text-foreground mb-2">
                  East Africa Hub
                </h3>
                <p className="text-foreground/70 mb-6">
                  Based in Kenya since 1997 with deep regional expertise. Full permits in Kenya; location scouting and coordination across Tanzania, Uganda, Rwanda, and Ethiopia.
                </p>
                <ul className="space-y-3 text-foreground/70 mb-8">
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span><strong>Kenya:</strong> Full KFCB permits, park access, drone clearance</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span><strong>Tanzania, Uganda, Rwanda, Ethiopia:</strong> Location scouting, permit coordination, production logistics</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span><strong>Regional Network:</strong> Fixers, local coordinators, charter flight contacts</span>
                  </li>
                </ul>

                <h3 className="font-serif text-3xl font-bold text-foreground mb-2 mt-8">
                  Global Reach
                </h3>
                <p className="text-foreground/70 mb-6">
                  Beyond Africa. We coordinate location scouting and production support across Asia, Europe, and beyond.
                </p>
                <ul className="space-y-3 text-foreground/70">
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">→</span>
                    <span><strong>Japan:</strong> Extensive experience in Tokyo, Kyoto, rural communities. Strong fixer network.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">→</span>
                    <span><strong>Southeast Asia:</strong> Thailand, Vietnam, Indonesia. Location coordination and crew support.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">→</span>
                    <span><strong>Other Regions:</strong> Available for consultation on global productions.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Services by Region */}
        <section className="py-20 lg:py-32 bg-foreground text-background">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold mb-12 text-center">
              What We Offer by Region
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {[
                {
                  country: 'Kenya',
                  focus: 'Full Permit Authority',
                  services: [
                    'KFCB film licensing',
                    'KWS national park permits',
                    'KCAA drone clearance',
                    'Immigration crew processing',
                    'County authority permits'
                  ]
                },
                {
                  country: 'East Africa (Tanzania, Uganda, Rwanda, Ethiopia)',
                  focus: 'Location Scouting & Coordination',
                  services: [
                    'Location scouting & safety assessment',
                    'Permit liaison & research coordination',
                    'Park authority connections',
                    'Crew logistics & transportation',
                    'Production support & catering'
                  ]
                },
                {
                  country: 'Japan',
                  focus: 'Strong Regional Expertise',
                  services: [
                    'Tokyo, Kyoto, and regional locations',
                    'Production fixer coordination',
                    'Crew accommodation & logistics',
                    'Cultural liaison & permissions',
                    'Equipment & transport coordination'
                  ]
                },
                {
                  country: 'Global (Asia, Europe, etc.)',
                  focus: 'Consultation & Coordination',
                  services: [
                    'Location scouting support',
                    'Local fixer referrals',
                    'Research & planning coordination',
                    'Production logistics consultation',
                    'Cross-border crew support'
                  ]
                }
              ].map((item, i) => (
                <div key={i} className="p-8 border border-background/30 rounded-lg">
                  <h3 className="font-serif text-2xl font-bold mb-2">{item.country}</h3>
                  <p className="text-background/80 text-sm mb-6 font-semibold">{item.focus}</p>
                  <ul className="space-y-3">
                    {item.services.map((service, j) => (
                      <li key={j} className="text-background/90 text-sm flex items-start gap-2">
                        <span className="text-accent mt-1">✓</span>
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Permit Scope Clarification */}
            <div className="bg-background/10 border border-background/30 rounded-lg p-8 mt-12">
              <h3 className="font-semibold text-xl mb-4">Permit Authority Scope</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="font-semibold text-accent mb-3">Full Permits Authority</p>
                  <p className="text-background/80 text-sm">
                    We hold official permits authority in <strong>Kenya only</strong>. KFCB licensing, park access, drone clearance, and immigration processing are our responsibility.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-accent mb-3">Outside Kenya</p>
                  <p className="text-background/80 text-sm">
                    In all other countries, we provide <strong>location scouting, permit liaison, and production coordination</strong>. We research requirements and connect you with local agencies and fixers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Services */}
        <section className="py-20 lg:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12">
              Global Production Coordination
            </h2>

            <div className="space-y-12">
              {[
                {
                  icon: FileText,
                  title: 'Kenya Permits & Licensing',
                  desc: 'KFCB film licenses, KWS park permits, KCAA drone clearance, county authority approvals. Full permit handling in Kenya.'
                },
                {
                  icon: Truck,
                  title: 'International Equipment Logistics',
                  desc: 'ATA carnets for Kenya. Equipment liaison and customs coordination for destinations worldwide. Temporary import certificates and carnet documentation.'
                },
                {
                  icon: Plane,
                  title: 'Global Charter & Transport',
                  desc: 'Regional charter flights across East Africa. International travel coordination, crew transport, and logistics support for global productions.'
                },
                {
                  icon: MapPin,
                  title: 'Location Scouting & Research',
                  desc: 'Worldwide location scouting, permit research, and production coordination. From Kenya to Japan to beyond—we assess and plan your shoot locations.'
                }
              ].map((item, i) => (
                <div key={i} className="border-l-4 border-primary pl-8 py-4">
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-3 flex items-center gap-3">
                    <item.icon className="w-6 h-6 text-primary" />
                    {item.title}
                  </h3>
                  <p className="text-foreground/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Regional Fixer Network */}
        <section className="py-20 lg:py-32 bg-primary text-background">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold mb-8">
              The Regional Network
            </h2>
            <p className="text-xl text-background/90 mb-12 text-balance">
              29 years of relationships across East Africa. Our local fixers in each country are the foundation of seamless operations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                'Agency relationships with government entities',
                'Direct connections to film boards & ministries',
                'Park authority contacts & liaison teams',
                'Local production coordinators in each city',
                'Customs brokers & import specialists',
                'Charter flight operators & aviation partners'
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-accent font-bold mt-1">→</span>
                  <span className="text-background/90">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-20 lg:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12">
              Global Production Examples
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {[
                {
                  title: 'East Africa Documentary',
                  region: 'Kenya, Tanzania, Uganda',
                  desc: 'Multi-country wildlife production. Full permits in Kenya, permit liaison in Tanzania and Uganda. Charter flights, crew coordination, park access coordination.'
                },
                {
                  title: 'Japan Television Series',
                  region: 'Tokyo & Regional Japan',
                  desc: 'Broadcast production across Tokyo and rural locations. Location scouting, crew accommodation, cultural liaison, equipment logistics.'
                },
                {
                  title: 'Global Research Expedition',
                  region: 'Kenya → Japan → Asia',
                  desc: 'Research film spanning multiple continents. Kenya permit authority, Japan location coordination, Southeast Asia production support.'
                }
              ].map((item, i) => (
                <div key={i} className="p-8 border border-border rounded-lg hover:border-primary transition-colors group">
                  <p className="text-primary text-sm font-semibold mb-2">{item.region}</p>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-foreground/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-32 bg-foreground text-background">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="font-serif text-4xl font-bold mb-6">
              Shooting Beyond Kenya?
            </h2>
            <p className="text-lg text-background/90 mb-10">
              Whether you're scouting in East Africa, Japan, or anywhere in between, we'll coordinate the logistics and research your locations.
            </p>
            <Link href="/contact"
              className="inline-block px-8 py-4 bg-background text-foreground font-semibold rounded-lg hover:bg-background/90 transition-colors"
            >
              Request a Global Brief
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
