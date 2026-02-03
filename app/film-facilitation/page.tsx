import Header from '@/components/header'
import Footer from '@/components/footer'
import { FileCheck, Users, Zap, Compass, MapPin } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function FilmFacilitationPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/10 via-primary/5 to-background py-24 lg:py-40">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-4xl">
              <p className="text-primary font-semibold tracking-wide mb-5 uppercase text-sm">
                Film & Media Facilitation
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-8 leading-tight tracking-tight">
                Kenya Permits.<br />Global Operations.
              </h1>
              <p className="text-xl md:text-2xl text-foreground/80 max-w-3xl leading-relaxed">
                Full permit licensing in Kenya. Worldwide location scouting, research coordination, and production logistics. We handle the complexity — you focus on the story.
              </p>
            </div>
          </div>
        </section>

        {/* Main Services */}
        <section className="py-20 lg:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
              {/* Permits Image */}
              <div className="relative h-[500px] rounded-2xl overflow-hidden border border-border/50 shadow-xl lg:order-2">
                <Image
                  src="/images/film-permits.jpg"
                  alt="Film permits and official documentation"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  priority
                />
              </div>

              <div className="lg:order-1 space-y-16">
                {/* Kenya Permits */}
                <div className="border-l-4 border-primary pl-8">
                  <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
                    Kenya Film Permits
                  </h2>
                  <p className="text-foreground/60 italic mb-6">Full permit authority — Kenya only</p>
                  <ul className="space-y-5 text-foreground/80">
                    <li className="flex gap-4">
                      <FileCheck className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <span><strong>KFCB License:</strong> Film board licensing & classification</span>
                    </li>
                    <li className="flex gap-4">
                      <FileCheck className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <span><strong>KWS National Parks:</strong> Protected area filming permits</span>
                    </li>
                    <li className="flex gap-4">
                      <FileCheck className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <span><strong>KCAA Drone Clearance:</strong> Aerial cinematography approval</span>
                    </li>
                    <li className="flex gap-4">
                      <FileCheck className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <span><strong>County Permits:</strong> All 47 counties local approvals</span>
                    </li>
                  </ul>
                </div>

                {/* Global Operations */}
                <div className="border-l-4 border-accent pl-8">
                  <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
                    Global Operations
                  </h2>
                  <p className="text-foreground/60 italic mb-6">Location scouting, research & coordination worldwide</p>
                  <ul className="space-y-5 text-foreground/80">
                    <li className="flex gap-4">
                      <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <span><strong>Location Scouting:</strong> Remote access & logistics planning</span>
                    </li>
                    <li className="flex gap-4">
                      <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <span><strong>Research & Coordination:</strong> Local liaison & permit navigation</span>
                    </li>
                    <li className="flex gap-4">
                      <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <span><strong>Production Support:</strong> Crew movement, remote facilities</span>
                    </li>
                    <li className="flex gap-4">
                      <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <span><strong>Regional Expertise:</strong> Japan, Southeast Asia, wider Africa</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Past Partners & Films – Clean hover-only reveal (no visible text by default) */}
        <section className="py-24 lg:py-32 bg-gradient-to-b from-background via-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-5xl font-bold text-foreground mb-6 text-center tracking-tight">
              Trusted by Visionary Storytellers
            </h2>
            <p className="text-foreground/70 text-lg mb-16 max-w-3xl mx-auto text-center">
              Leading Japanese broadcasters, production companies, and international media teams have relied on us to bring their visions to life across Kenya and East Africa.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {[
                {
                  partner: 'NHK Japan Broadcasting',
                  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/NHK_logo.svg/512px-NHK_logo.svg.png',
                  films: ['PON CANDY', 'The wise man of the world will save Japan', 'Maasai cultural activities in Amboseli', 'SGR Modern Train', 'Human Elephant conflict']
                },
                {
                  partner: 'Fuji Television Network',
                  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Fuji_Television_logo.svg/512px-Fuji_Television_logo.svg.png',
                  films: ['Tokyo Marathon 2020']
                },
                {
                  partner: 'Voice Tokyo / InterFM',
                  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/InterFM897_logo.png/220px-InterFM897_logo.png',
                  films: ['Compare the World', 'Migingo Island', 'Jica Educational Program', 'Facing Extinction']
                },
                {
                  partner: 'Nippon Television Network',
                  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Nippon_TV_logo.svg/512px-Nippon_TV_logo.svg.png',
                  films: ['Marathon Grand Championship']
                },
                {
                  partner: 'Max Safari Co Ltd',
                  logo: 'https://www.maxsafari.com/img/header/logo.png',
                  films: ['Find the Money Kaneo', 'Who Am I', 'Zero Kara Hatsudeuman']
                },
                {
                  partner: 'Chukyo Broadcasting Television',
                  logo: 'https://cdn.c21media.net/wp-content/uploads/2021/02/chukyotvbroadcasting_logo_420x237_thumb.jpg',
                  films: ['Difference of Stringa Flower from Others']
                },
                {
                  partner: 'Japan International Broadcasting Inc.',
                  logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2jpIVm46LUMFAJpwRXiMgS9YSN_nbJS6WRw&s',
                  films: ['90 Years of Progress']
                },
                {
                  partner: 'C3 Film Company Ltd',
                  logo: 'https://c3film.co.jp/c3film/wp-content/themes/c3_theme/assets/ogp.jpg',
                  films: ['Junichi Noguchi']
                },
                {
                  partner: 'Niban Cabo Productions',
                  logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKxGIg8yMOJK-PCOqZGs-7XDK0Pjyuo5qWSw&s',
                  films: ['Crowd Credit']
                },
                {
                  partner: 'Win-K Corporation',
                  logo: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%231E90FF%22 width=%22200%22 height=%22200%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 fontSize=%2224%22 fill=%22white%22 textAnchor=%22middle%22 dominantBaseline=%22middle%22 fontWeight=%22bold%22%3EWin-K%3C/text%3E%3C/svg%3E',
                  films: ['Wildlife']
                },
                {
                  partner: 'Nextep TV Workshop',
                  logo: 'https://www.nxtp.jp/cms/wp-content/themes/nextep/assets/img/logo.png',
                  films: ['Water Problems in Urban and Rural Areas']
                },
                {
                  partner: 'Nihon Denpa News',
                  logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO-QGTZAXPYbCbxDarcU0Lh1z1WfjQYp756g&s',
                  films: ['Lake Victoria and its Environs']
                },
              ].map((partner, i) => (
                <div
                  key={i}
                  className="group relative bg-gradient-to-br from-background to-primary/5 rounded-2xl overflow-hidden border border-border/60 hover:border-primary/60 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/15 aspect-[4/5] flex flex-col"
                >
                  {/* Logo takes full available space */}
                  <div className="flex-1 flex items-center justify-center p-10 bg-gradient-to-t from-black/5 to-transparent transition-all duration-500 group-hover:scale-105 group-hover:bg-gradient-to-t group-hover:from-primary/10 group-hover:to-transparent">
                    <img
                      src={partner.logo || "/placeholder.svg"}
                      alt={`${partner.partner} logo`}
                      className="max-h-[85%] max-w-[90%] object-contain transition-all duration-700 group-hover:brightness-110 group-hover:drop-shadow-2xl"
                    />
                  </div>

                  {/* Hover reveal – only visible on hover, covers bottom portion */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out pointer-events-none group-hover:pointer-events-auto">
                    {/* Strong overlay for readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/75 to-transparent" />

                    <div className="relative z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="font-serif font-bold text-white text-xl mb-4 drop-shadow-lg">
                        {partner.partner}
                      </h3>
                      <div className="space-y-1.5">
                        {partner.films.map((film, j) => (
                          <p
                            key={j}
                            className="text-white/95 text-sm leading-relaxed drop-shadow"
                          >
                            • {film}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-center text-foreground/60 mt-16 text-sm italic">
              And many more collaborations — your story could be next.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 lg:py-40 bg-foreground text-background relative overflow-hidden">
          {/* Decorative Circles */}
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full border-2 border-background/20" />
          <div className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full border-2 border-background/10" />
          
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <div className="mb-6">
              <p className="font-display text-7xl lg:text-8xl text-background/20 font-bold tracking-tighter mb-4">
                Let's Create
              </p>
            </div>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold mb-8">
              Ready to Film in Kenya?
            </h2>
            <p className="text-lg text-background/90 mb-12 max-w-2xl mx-auto">
              Share your project vision. We'll return with a precise permit strategy, timeline, and support plan.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-10 py-5 bg-background text-foreground font-semibold text-lg rounded-xl hover:bg-background/90 transition-colors shadow-lg hover:shadow-xl"
            >
              Request Production Support
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
