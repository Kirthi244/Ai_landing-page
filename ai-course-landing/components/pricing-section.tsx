import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Clock, Users } from "lucide-react"

const features = [
  "2-hour comprehensive AI course",
  "Live interactive session",
  "Professional certificate",
  "Course materials & resources",
  "Lifetime access to recordings",
  "30-day money-back guarantee",
  "Community access",
  "Email support",
]

export function PricingSection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
            Special Launch Offer
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Get lifetime access to our comprehensive AI course at an unbeatable price.
          </p>
        </div>

        <div className="relative">
          {/* Popular badge */}
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
            <Badge className="bg-gradient-to-r from-accent to-secondary text-white px-4 py-2 text-sm font-bold">
              🔥 LIMITED TIME OFFER
            </Badge>
          </div>

          <Card className="glassmorphism-strong p-8 md:p-12 relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 rounded-lg" />

            <div className="relative z-10">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <span className="text-2xl text-muted-foreground line-through">₹999</span>
                  <span className="text-5xl md:text-6xl font-bold text-primary">₹99</span>
                </div>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Badge variant="destructive" className="animate-pulse">
                    90% OFF
                  </Badge>
                  <Badge variant="outline">Save ₹900</Badge>
                </div>
                <p className="text-muted-foreground">One-time payment • Lifetime access</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-bold mb-4 text-foreground">What's Included:</h3>
                  <div className="space-y-3">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-foreground/90">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="glassmorphism p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Clock className="w-5 h-5 text-secondary" />
                      <span className="font-semibold">Course Duration</span>
                    </div>
                    <p className="text-muted-foreground">2 intensive hours of focused learning</p>
                  </div>

                  <div className="glassmorphism p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Users className="w-5 h-5 text-secondary" />
                      <span className="font-semibold">Class Size</span>
                    </div>
                    <p className="text-muted-foreground">Limited to 50 students for personalized attention</p>
                  </div>

                  <div className="glassmorphism p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Star className="w-5 h-5 text-secondary" />
                      <span className="font-semibold">Guarantee</span>
                    </div>
                    <p className="text-muted-foreground">30-day money-back guarantee</p>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white px-12 py-4 text-xl font-bold rounded-xl animate-pulse-glow mb-4"
                >
                  Enroll Now - ₹99 Only
                </Button>
                <p className="text-sm text-muted-foreground">⚡ Only 27 seats remaining • Offer expires in 48 hours</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 text-center">
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span>Instant Access</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span>Money-Back Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
