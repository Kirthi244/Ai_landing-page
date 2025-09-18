import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Linkedin, Twitter, Globe } from "lucide-react"

export function InstructorSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-primary/5 to-transparent">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Meet Your Instructor
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Learn from industry experts with years of practical AI experience.
          </p>
        </div>

        <Card className="glassmorphism-strong p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <img
                src="/placeholder-etw95.png"
                alt="AI Course Instructor"
                className="w-48 h-48 rounded-2xl border-2 border-primary/30"
              />
            </div>

            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold mb-2 text-foreground">Dr. Alex Thompson</h3>
              <p className="text-lg text-primary mb-4">Senior AI Researcher & Industry Consultant</p>

              <div className="flex flex-wrap gap-2 mb-6 justify-center md:justify-start">
                <Badge variant="secondary">PhD in Computer Science</Badge>
                <Badge variant="secondary">10+ Years Experience</Badge>
                <Badge variant="secondary">Published Researcher</Badge>
                <Badge variant="secondary">Fortune 500 Consultant</Badge>
              </div>

              <p className="text-foreground/90 leading-relaxed mb-6">
                Dr. Thompson has led AI initiatives at major tech companies and has published over 50 research papers in
                machine learning and artificial intelligence. With a passion for making AI accessible to everyone, Alex
                has trained over 10,000 professionals worldwide.
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-foreground/80">Former AI Lead at Google & Microsoft</span>
                </div>
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-foreground/80">TEDx Speaker on AI Ethics</span>
                </div>
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-foreground/80">Author of "AI for Business Leaders"</span>
                </div>
              </div>

              <div className="flex gap-4 justify-center md:justify-start">
                <a
                  href="#"
                  className="p-2 glassmorphism rounded-lg hover:glassmorphism-strong transition-all duration-300"
                >
                  <Linkedin className="w-5 h-5 text-primary" />
                </a>
                <a
                  href="#"
                  className="p-2 glassmorphism rounded-lg hover:glassmorphism-strong transition-all duration-300"
                >
                  <Twitter className="w-5 h-5 text-primary" />
                </a>
                <a
                  href="#"
                  className="p-2 glassmorphism rounded-lg hover:glassmorphism-strong transition-all duration-300"
                >
                  <Globe className="w-5 h-5 text-primary" />
                </a>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
