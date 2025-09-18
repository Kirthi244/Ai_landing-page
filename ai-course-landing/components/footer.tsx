import { Card } from "@/components/ui/card"
import { Mail, Phone, Globe, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-16 px-4 bg-gradient-to-t from-primary/10 to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              SNR Automations
            </h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Empowering professionals with cutting-edge AI knowledge and skills. Join the AI revolution and
              future-proof your career.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-primary" />
                <span className="text-foreground/90">www.snrautomations.org</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-foreground/90">snrautomations3@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-foreground/90">+91 89460 84672</span>
              </div>
            </div>
          </div>

          {/* Course Info */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-foreground">Course Details</h4>
            <div className="space-y-2 text-muted-foreground">
              <p>Date: September 16, 2025</p>
              <p>Time: 5:30 PM - 7:30 PM IST</p>
              <p>Duration: 2 Hours</p>
              <p>Language: English</p>
              <p>Format: Live Online</p>
              <p>Price: ₹99 (90% OFF)</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-foreground">Quick Links</h4>
            <div className="space-y-2">
              <a
                href="#benefits"
                className="block text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                Course Benefits
              </a>
              <a
                href="#curriculum"
                className="block text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                Curriculum
              </a>
              <a
                href="#testimonials"
                className="block text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                Testimonials
              </a>
              <a
                href="#pricing"
                className="block text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                Pricing
              </a>
              <a href="#faq" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                FAQ
              </a>
              <a
                href="#register"
                className="block text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                Register Now
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <Card className="glassmorphism p-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="text-muted-foreground">© 2025 SNR Automations. All rights reserved.</p>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>for AI enthusiasts</span>
            </div>
          </div>
        </Card>

        {/* Final CTA */}
        <div className="mt-8 text-center">
          <p className="text-lg text-foreground mb-4">Ready to transform your career with AI?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <span className="text-2xl font-bold text-primary">₹99 Only</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-accent font-semibold">90% OFF Limited Time</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-secondary">27 Seats Remaining</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
