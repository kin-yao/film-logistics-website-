import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">Jack & Shoko Co.</h3>
            <p className="text-sm text-background/80">
              Est. 1997 • Film & Media Logistics Partner
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/film-facilitation" className="hover:text-accent transition">Film Facilitation</Link></li>
              <li><Link href="/expeditions" className="hover:text-accent transition">Expeditions</Link></li>
              <li><Link href="/cross-border" className="hover:text-accent transition">Cross-Border Logistics</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-accent transition">Our Legacy</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition">Contact</Link></li>
              <li><a href="#" className="hover:text-accent transition">Credentials</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="tel:+254712345678" className="hover:text-accent transition">+254 (0) 712 345 678</a></li>
              <li><a href="mailto:inquiry@jackandshoko.com" className="hover:text-accent transition">inquiry@jackandshoko.com</a></li>
              <li>Nairobi, Kenya</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-background/20 flex flex-col md:flex-row justify-between items-center text-sm text-background/70">
          <p>&copy; 1997–2026 Jack and Shoko Co. Ltd. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-background transition">Privacy</a>
            <a href="#" className="hover:text-background transition">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
