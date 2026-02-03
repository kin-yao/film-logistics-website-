import Header from '@/components/header'
import Footer from '@/components/footer'
import { Award, Users, Globe, Zap } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/5 to-background py-20 lg:py-40 relative overflow-hidden">
          {/* Decorative Background */}
          <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-20 left-10 w-72 h-72 rounded-full bg-accent/5 blur-3xl" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="max-w-3xl">
              <p className="text-primary font-semibold mb-4">Our Story</p>
              <h1 className="font-serif text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
                29 Years of East African Logistics
              </h1>
              <p className="text-xl text-foreground/70 mb-8 text-balance">
                From the early days of film in Kenya to complex multi-country expeditions. We've been here since 1997.
              </p>
              
              {/* Timeline Badge */}
              <div className="inline-flex items-center gap-4 mt-8 p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <div className="font-display text-3xl text-primary font-bold">1997</div>
                <div className="h-8 w-px bg-primary/30" />
                <div className="text-sm text-foreground/80">
                  <p className="font-semibold">Est. Jack & Shoko Co</p>
                  <p className="text-foreground/60">29 Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Origin Story */}
        <section className="py-20 lg:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative h-96 rounded-lg overflow-hidden border border-border lg:order-2">
                <Image
                  src="/images/legacy-1997.jpg"
                  alt="Historic 1997 origin story - early expedition photography"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="lg:order-1">
                <h2 className="font-serif text-4xl font-bold text-foreground mb-8">
                  Founded in 1997
                </h2>
                <p className="text-foreground/70 text-lg leading-relaxed mb-6">
                  Jack and Shoko Co. was built on a simple observation: international production teams and researchers needed local partners who understood East African terrain, regulations, and culture.
                </p>
                <p className="text-foreground/70 text-lg leading-relaxed mb-6">
                  What started as film facilitation in Kenya has evolved into a comprehensive logistics operation spanning film, media, research, and expeditions across five countries.
                </p>
                <p className="text-foreground/70 text-lg leading-relaxed">
                  Our founders understood that logistics isn't just paperwork. It's about relationships, trust, and the ability to solve problems when plans change on the ground.
                </p>
              </div>
              <div className="bg-primary/10 rounded-lg p-8 border border-primary/20 space-y-6">
                <div>
                  <p className="text-primary font-semibold text-sm mb-2">EST. 1997</p>
                  <p className="font-serif text-2xl font-bold text-foreground">Founded</p>
                </div>
                <div className="h-px bg-border" />
                <div>
                  <p className="text-primary font-semibold text-sm mb-2">29 YEARS</p>
                  <p className="font-serif text-2xl font-bold text-foreground">Experience</p>
                </div>
                <div className="h-px bg-border" />
                <div>
                  <p className="text-primary font-semibold text-sm mb-2">5 COUNTRIES</p>
                  <p className="font-serif text-2xl font-bold text-foreground">Coverage</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Evolution Timeline */}
        <section className="py-20 lg:py-32 bg-foreground text-background">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold mb-12">
              Our Evolution
            </h2>
            <div className="space-y-8">
              {[
                {
                  year: '1997',
                  title: 'The Beginning',
                  desc: 'Founded as a film facilitation partner in Nairobi. Early work with BBC Natural History Unit and independent documentarians.'
                },
                {
                  year: '2000s',
                  title: 'Industry Recognition',
                  desc: 'Became licensed film agent. Joined KATO (Kenya Association of Tour Operators). Expanded into TV production support.'
                },
                {
                  year: '2010s',
                  title: 'Regional Expansion',
                  desc: 'Built on-ground teams in Tanzania, Uganda, and Rwanda. Specialized in research expeditions and scientific filming.'
                },
                {
                  year: '2015+',
                  title: 'Integrated Services',
                  desc: 'Full-service logistics: film, media, research, expeditions, and cross-border operations. Deep community partnerships.'
                },
                {
                  year: '2020s',
                  title: 'Modern Operations',
                  desc: 'Advanced logistics systems, satellite communication, remote support. Still built on relationships and field expertise.'
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-8 pb-8 last:pb-0 border-b border-background/20 last:border-0">
                  <div className="flex-shrink-0 w-20">
                    <p className="font-serif text-3xl font-bold text-accent">{item.year}</p>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-xl mb-2">{item.title}</h3>
                    <p className="text-background/80">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why We're Different */}
        <section className="py-20 lg:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              Why Jack & Shoko Is Different
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: Award,
                  title: 'Proven Track Record',
                  desc: 'We measure success by our client relationships. Many clients return because they trust us to solve complex problems.'
                },
                {
                  icon: Users,
                  title: 'Local Expertise',
                  desc: 'Not a diaspora operation. Our team lives in East Africa and understands the landscape, regulations, and culture intimately.'
                },
                {
                  icon: Globe,
                  title: 'Multi-Country Reach',
                  desc: 'Most operators specialize in one country. We operate seamlessly across five, with dedicated teams in each.'
                },
                {
                  icon: Zap,
                  title: 'Problem Solvers',
                  desc: 'Plans change in the field. We respond quickly, adapt, and find solutions without escalating to your HQ.'
                }
              ].map((item, i) => (
                <div key={i} className="p-8 border border-border rounded-lg hover:border-primary transition-colors group">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-foreground/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Credentials & Memberships */}
        <section className="py-20 lg:py-32 bg-primary text-background">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold mb-12">
              Credentials & Partnerships
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-lg mb-6">Professional Memberships</h3>
                <ul className="space-y-3">
                  {[
                    'KATO (Kenya Association of Tour Operators)',
                    'Licensed Film Agent (Kenya)',
                    'KFCB Registration (Kenya Film Classification Board)',
                    'KWS Partner (Kenya Wildlife Service)',
                    'Regional Fixer Network'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-accent mt-1">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-6">Key Partnerships</h3>
                <ul className="space-y-3">
                  {[
                    'Government film agencies (Kenya, Tanzania, Uganda)',
                    'National park authorities across East Africa',
                    'Academic & research institutions',
                    'International production companies',
                    'Conservation & NGO networks'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-accent mt-1">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Our Network */}
        <section className="py-20 lg:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12">
              The Network
            </h2>
            <p className="text-lg text-foreground/70 mb-12 max-w-3xl">
              Our greatest asset is our contact book. 29 years of relationships with government agencies, park authorities, film boards, community leaders, and production professionals across East Africa.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  category: 'Government Relations',
                  items: ['Film boards & media authorities', 'Immigration & customs officers', 'Parks & conservation authorities', 'Regional government representatives']
                },
                {
                  category: 'Production Ecosystem',
                  items: ['International production companies', 'Local crew & talent networks', 'Equipment rental partners', 'Catering & accommodation providers']
                },
                {
                  category: 'Research & Access',
                  items: ['Academic institutions', 'Conservation projects', 'Community organizations', 'Field research networks']
                },
                {
                  category: 'Logistics & Operations',
                  items: ['Charter flight operators', 'Vehicle & equipment providers', 'Customs brokers', 'Insurance & compliance specialists']
                }
              ].map((section, i) => (
                <div key={i} className="p-8 border border-border rounded-lg">
                  <h3 className="font-semibold text-lg text-foreground mb-4">{section.category}</h3>
                  <ul className="space-y-2">
                    {section.items.map((item, j) => (
                      <li key={j} className="text-foreground/70 text-sm flex items-start gap-2">
                        <span className="text-primary">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="py-20 lg:py-32 bg-foreground text-background">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="font-serif text-4xl font-bold mb-8">
              Our Philosophy
            </h2>
            <p className="text-xl text-background/90 leading-relaxed mb-8">
              "We are humble facilitators. We don't insert ourselves into your story. We remove barriers so you can focus on your mission—whether it's capturing a cinematic moment, securing critical research data, or deepening community connections."
            </p>
            <p className="text-lg text-background/80 italic">
              — Jack and Shoko Co.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-32 bg-background">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Ready to Collaborate?
            </h2>
            <p className="text-lg text-foreground/70 mb-10">
              Let's discuss your project and how our 29 years of experience can support your goals.
            </p>
            <Link href="/contact"
              className="inline-block px-8 py-4 bg-primary text-background font-semibold rounded-lg hover:bg-primary/90 transition-colors"
            >
              Start a Conversation
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
