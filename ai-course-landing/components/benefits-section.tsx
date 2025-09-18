import { Card } from "@/components/ui/card"
import { Brain, TrendingUp, Shield, Users, Zap, Award } from "lucide-react"

const benefits = [
  {
    icon: Brain,
    title: "Master AI Fundamentals",
    description: "Learn core AI concepts, machine learning basics, and practical applications in just 2 hours.",
  },
  {
    icon: TrendingUp,
    title: "Boost Your Career",
    description: "Stay ahead of 99% of professionals with cutting-edge AI knowledge and skills.",
  },
  {
    icon: Shield,
    title: "Future-Proof Skills",
    description: "Acquire skills that will remain relevant and valuable in the AI-driven future.",
  },
  {
    icon: Users,
    title: "Expert Community",
    description: "Join a network of AI enthusiasts and professionals for ongoing support and collaboration.",
  },
  {
    icon: Zap,
    title: "Practical Applications",
    description: "Learn real-world AI tools and techniques you can implement immediately.",
  },
  {
    icon: Award,
    title: "Certification",
    description: "Receive a professional certificate to showcase your AI knowledge to employers.",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Why Choose Our AI Course?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Transform your career with comprehensive AI knowledge designed for professionals at every level.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="glassmorphism p-8 hover:glassmorphism-strong transition-all duration-300 hover:scale-105 group cursor-pointer"
            >
              <div className="mb-6">
                <benefit.icon className="w-12 h-12 text-primary group-hover:text-secondary transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
