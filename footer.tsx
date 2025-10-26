import Link from "next/link"
import { Mail, Github, Linkedin, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">K</span>
              </div>
              <span className="font-bold gradient-text">KrespoTechs</span>
            </div>
            <p className="text-sm text-foreground/60">Innovating Tomorrow's Technology, Today.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-primary">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop" className="text-foreground/60 hover:text-primary transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/lessons" className="text-foreground/60 hover:text-primary transition-colors">
                  Academy
                </Link>
              </li>
              <li>
                <Link href="/ai-support" className="text-foreground/60 hover:text-primary transition-colors">
                  AI Support
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-foreground/60 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4 text-primary">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contact" className="text-foreground/60 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-foreground/60 hover:text-primary transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                  Privacy
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-4 text-primary">Newsletter</h3>
            <p className="text-sm text-foreground/60 mb-3">Subscribe for tech updates</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-primary/50 transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-border pt-8 flex justify-between items-center">
          <p className="text-sm text-foreground/60">© 2025 KrespoTechs. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
              <Github size={20} />
            </a>
            <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
