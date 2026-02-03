import Header from '@/components/header'
import Footer from '@/components/footer'
import { Microscope, Camera, Heart, Zap, Users, MapPin } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function ExpeditionsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/5 to-background py-20 lg:py-40 relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-20 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-10 left-0 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="max-w-3xl">
              <p className="text-primary font-semibold mb-4">Expedition Services</p>
              <h1 className="font-serif text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
                Purpose-Driven Expeditions
              </h1>
              <p className="text-xl text-foreground/70 mb-10 text-balance">
                For researchers, filmmakers, and documentarians. Deep access. Light movement. Maximum resource for your mission.
              </p>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                {[
                  { label: 'Expedition Types', value: '3' },
                  { label: 'Avg. Duration', value: '2-6 Weeks' },
                  { label: 'Crew Support', value: '24/7' }
                ].map((item, i) => (
                  <div key={i} className="text-center">
                    <div className="font-display text-3xl font-bold text-primary mb-1">{item.value}</div>
                    <p className="text-sm text-foreground/70">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Expedition Types */}
        <section className="py-20 lg:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              Expedition Categories
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Research & Scientific */}
              <div className="border border-border rounded-lg overflow-hidden hover:border-primary transition-colors">
                <div className="relative h-48 bg-primary/5">
                  <Image
                    src="/images/research-expedition.jpg"
                    alt="Scientists conducting biodiversity research in East Africa"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                    <Microscope className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                    Research & Scientific
                  </h3>
                  <p className="text-foreground/70 mb-4 text-sm">
                    Biodiversity studies, conservation projects, and academic fieldwork. We provide secure base camps, local guides, and research logistics.
                  </p>
                  <ul className="space-y-2 text-xs text-foreground/70">
                    <li>• Long-term camp setup</li>
                    <li>• Equipment transport & storage</li>
                    <li>• Scientific permit coordination</li>
                    <li>• Local community partnerships</li>
                    <li>• Data security & backup systems</li>
                  </ul>
                </div>
              </div>

              {/* Photography & Cinema */}
              <div className="border border-border rounded-lg overflow-hidden hover:border-primary transition-colors">
                <div className="relative h-48 bg-primary/5">
                  <Image
                    src="/images/photography-expedition.jpg"
                    alt="Professional photographer with camera equipment during golden hour in East Africa"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                    <Camera className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                    Photography & Cinematic
                  </h3>
                  <p className="text-foreground/70 mb-4 text-sm">
                    Long-stay, light-driven itineraries. Minimal movement, maximum access. Optimal timing for natural light and wildlife behavior.
                  </p>
                  <ul className="space-y-2 text-xs text-foreground/70">
                    <li>• Seasonal planning & timing</li>
                    <li>• Light scouting & positioning</li>
                    <li>• Wildlife movement prediction</li>
                    <li>• Minimal crew logistics</li>
                    <li>• Remote charging infrastructure</li>
                  </ul>
                </div>
              </div>

              {/* Community & Impact */}
              <div className="border border-border rounded-lg overflow-hidden hover:border-primary transition-colors">
                <div className="relative h-48 bg-primary/5">
                  <Image
                    src="/images/community-impact.jpg"
                    alt="Cultural exchange and community engagement visit in East Africa"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                    Community & Impact Travel
                  </h3>
                  <p className="text-foreground/70 mb-4 text-sm">
                    Deep-access visits to our Maasai and Samburu partners. Exchange, not performance. Meaningful engagement with cultures.
                  </p>
                  <ul className="space-y-2 text-xs text-foreground/70">
                    <li>• Community liaison & translation</li>
                    <li>• Cultural protocol & respect</li>
                    <li>• Fair compensation structure</li>
                    <li>• Educational opportunities</li>
                    <li>• Impact measurement & reporting</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Expedition Features */}
        <section className="py-20 lg:py-32 bg-foreground text-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
              <div>
                <h2 className="font-serif text-4xl font-bold mb-4">
                  What's Included
                </h2>
                <p className="text-background/80">Everything you need for a fully supported expedition, from vehicles and personnel to logistics and technical infrastructure.</p>
              </div>
              <div className="relative h-80 rounded-lg overflow-hidden border border-background/20">
                <Image
                  src="/images/land-rover-logistics.jpg"
                  alt="Modified Land Rover 4x4 vehicle with filming equipment and roof hatch"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                {
                  icon: Zap,
                  title: 'Vehicle Fleet',
                  items: ['Modified Land Rovers', 'Roof hatches for photography', 'High-capacity charging ports', 'Equipment storage solutions']
                },
                {
                  icon: Users,
                  title: 'Expert Team',
                  items: ['Experienced guides & fixers', 'Drivers & logistics coordinators', 'Medical & safety support', 'Cultural liaisons']
                },
                {
                  icon: MapPin,
                  title: 'Logistics',
                  items: ['Camp setup & breakdown', 'Field catering', 'Water & fuel supply', 'Waste management']
                },
                {
                  icon: Camera,
                  title: 'Technical Support',
                  items: ['Generator & solar power', 'Satellite comms backup', 'Equipment protection', 'Remote monitoring']
                }
              ].map((section, i) => (
                <div key={i}>
                  <h3 className="font-semibold text-xl mb-6 flex items-center gap-3">
                    <section.icon className="w-6 h-6" />
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.items.map((item, j) => (
                      <li key={j} className="text-background/80 flex items-start gap-3">
                        <span className="text-accent mt-1">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Regional Access */}
        <section className="py-20 lg:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              East African Access
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  region: 'Kenya',
                  areas: ['Masai Mara', 'Amboseli', 'Tsavo', 'Mount Kenya region', 'Great Rift Valley']
                },
                {
                  region: 'Tanzania',
                  areas: ['Serengeti', 'Ngorongoro', 'Kilimanjaro', 'Selous', 'Lake Natron']
                },
                {
                  region: 'Uganda',
                  areas: ['Rwenzori Mountains', 'Bwindi Impenetrable', 'Queen Elizabeth', 'Murchison Falls']
                },
                {
                  region: 'Cross-Border',
                  areas: ['Rwanda', 'Ethiopia', 'Regional permits', 'Multi-country logistics']
                }
              ].map((item, i) => (
                <div key={i} className="p-8 border border-border rounded-lg hover:border-primary transition-colors">
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-4">{item.region}</h3>
                  <ul className="space-y-2 text-foreground/70">
                    {item.areas.map((area, j) => (
                      <li key={j} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Planning Process */}
        <section className="py-20 lg:py-32 bg-primary text-background">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold mb-12 text-center">
              Expedition Planning Process
            </h2>
            <div className="max-w-3xl mx-auto">
              {[
                { step: '01', title: 'Discovery Call', desc: 'Your objectives, timeline, group size, and desired locations.' },
                { step: '02', title: 'Seasonal Analysis', desc: 'Best timing for wildlife, weather, and access.' },
                { step: '03', title: 'Logistics Design', desc: 'Vehicles, camps, personnel, and equipment needs.' },
                { step: '04', title: 'Permits & Coordination', desc: 'Park fees, conservation partnerships, community engagement.' },
                { step: '05', title: 'Pre-Expedition Briefing', desc: 'Safety, protocols, expectations, and final logistics.' },
                { step: '06', title: 'On-Ground Support', desc: 'Real-time coordination, problem-solving, and documentation.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-background/20 flex items-center justify-center font-serif font-bold text-lg">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-background/90">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-32 bg-background">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Start Planning Your Expedition
            </h2>
            <p className="text-lg text-foreground/70 mb-10">
              Tell us about your mission. We'll design a journey tailored to your needs.
            </p>
            <Link href="/contact"
              className="inline-block px-8 py-4 bg-primary text-background font-semibold rounded-lg hover:bg-primary/90 transition-colors"
            >
              Request an Expedition Brief
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
