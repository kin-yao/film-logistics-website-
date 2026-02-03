import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { ArrowRight, Film, MapPin, Briefcase, Users } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero Section with Image */}
        <section className="relative bg-background overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-screen lg:min-h-auto">
            {/* Text Content */}
            <div className="py-20 lg:py-32 px-6 flex flex-col justify-center lg:order-1">
              <div className="max-w-lg">
                <div className="inline-block px-6 py-3 bg-accent/10 border border-accent rounded-lg mb-6">
                  <p className="text-accent font-semibold text-sm">Serving the Global Media Industry</p>
                </div>
                <h1 className="font-serif text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
                  29 Years of Global <span className="text-primary">Operations</span>
                </h1>
                <p className="text-lg text-foreground/70 mb-12 text-balance">
                  Full permits in Kenya. Location scouting and coordination worldwide. From East Africa to Japan and beyond — we specialize in complex, remote productions.
                </p>

                {/* Dual Path CTA */}
                <div className="space-y-4">
                  <Link href="/film-facilitation"
                    className="group block relative overflow-hidden rounded-lg border border-border p-6 hover:border-primary transition-colors"
                  >
                    <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
                    <div className="relative flex items-center justify-between">
                      <div>
                        <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mb-2 inline-flex">
                          <Film className="w-5 h-5 text-primary" />
                        </div>
                        <h2 className="font-serif text-lg font-bold text-foreground">Film & Media Facilitation</h2>
                      </div>
                      <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-2 transition-transform" />
                    </div>
                  </Link>

                  <Link href="/expeditions"
                    className="group block relative overflow-hidden rounded-lg border border-border p-6 hover:border-primary transition-colors"
                  >
                    <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
                    <div className="relative flex items-center justify-between">
                      <div>
                        <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mb-2 inline-flex">
                          <MapPin className="w-5 h-5 text-primary" />
                        </div>
                        <h2 className="font-serif text-lg font-bold text-foreground">Purpose-Driven Expeditions</h2>
                      </div>
                      <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-2 transition-transform" />
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative h-96 lg:h-auto lg:order-2">
              <Image
                src="/images/hero-film-crew.jpg"
                alt="Professional film crew setting up camera equipment in East Africa"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-background/20" />
            </div>
          </div>
        </section>

        {/* Why Jack & Shoko */}
        <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
          {/* Decorative Background Elements */}
          <div className="absolute top-10 right-10 w-40 h-40 rounded-full border-2 border-primary/10 opacity-50" />
          <div className="absolute bottom-20 left-10 w-60 h-60 rounded-full border-2 border-accent/10 opacity-30" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
              {[
                {
                  icon: Briefcase,
                  title: 'Veteran Expertise',
                  desc: 'Since 1997. Licensed in Kenya. Full permit authority. A 29-year contact book that opens doors worldwide.'
                },
                {
                  icon: Users,
                  title: 'Kenya to Japan',
                  desc: 'Deep relationships in East Africa + extensive experience in Japan and Asia. We know the landscape, the agencies, the fixers.'
                },
                {
                  icon: MapPin,
                  title: 'Global Coordination',
                  desc: 'Full permits in Kenya. Location scouting and production support across East Africa, Asia, and beyond.'
                }
              ].map((item, i) => (
                <div key={i} className="p-8 bg-primary/5 border border-primary/20 rounded-lg hover:border-primary transition-colors group">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-foreground mb-3">{item.title}</h3>
                  <p className="text-foreground/70">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Stats Section with Poiret Typography */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
              {[
                { stat: '29', label: 'Years Operating' },
                { stat: '100+', label: 'Productions Facilitated' },
                { stat: '50+', label: 'Countries Reached' },
                { stat: '1997', label: 'Est. Jack & Shoko' }
              ].map((item, i) => (
                <div key={i} className="text-center p-6 border-t-2 border-primary/30 hover:border-primary transition-colors">
                  <div className="font-display text-4xl lg:text-5xl text-primary font-bold mb-2">
                    {item.stat}
                  </div>
                  <p className="text-foreground/70 font-semibold text-sm">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-32 bg-primary text-background">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold mb-6">
              Ready to Work with Us?
            </h2>
            <p className="text-lg text-background/90 mb-10 text-balance">
              Tell us about your project. We'll respond within 24 hours with a tailored approach.
            </p>
            <Link href="/contact"
              className="inline-block px-8 py-4 bg-background text-primary font-semibold rounded-lg hover:bg-background/90 transition-colors"
            >
              Start Your Briefing
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
