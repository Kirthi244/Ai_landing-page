"use client"

import { Card } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import { useState, useEffect } from "react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Marketing Manager",
    company: "TechCorp",
    rating: 5,
    text: "This course completely transformed my understanding of AI. I can now confidently discuss AI strategies with my team and implement AI tools in our marketing campaigns.",
    avatar: "/professional-woman-diverse.png",
  },
  {
    name: "Michael Chen",
    role: "Software Developer",
    company: "StartupXYZ",
    rating: 5,
    text: "Incredible value for money! The practical examples and hands-on approach made complex AI concepts easy to understand. Already using what I learned in my projects.",
    avatar: "/professional-man.png",
  },
  {
    name: "Emily Rodriguez",
    role: "Business Analyst",
    company: "Fortune 500",
    rating: 5,
    text: "The instructor explained everything so clearly. I went from knowing nothing about AI to being able to identify AI opportunities in our business processes.",
    avatar: "/professional-business-woman.png",
  },
  {
    name: "David Kim",
    role: "Product Manager",
    company: "InnovateLab",
    rating: 5,
    text: "Best investment I made for my career this year. The course content is up-to-date and the practical applications are immediately useful.",
    avatar: "/professional-asian-man.png",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            What Our Students Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Join thousands of professionals who have transformed their careers with our AI course.
          </p>
        </div>

        {/* Featured testimonial */}
        <div className="mb-12">
          <Card className="glassmorphism-strong p-8 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <img
                  src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                  alt={testimonials[currentIndex].name}
                  className="w-20 h-20 rounded-full border-2 border-primary"
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <Quote className="w-8 h-8 text-primary mb-4 mx-auto md:mx-0" />
                <p className="text-lg text-foreground/90 mb-6 leading-relaxed italic">
                  "{testimonials[currentIndex].text}"
                </p>
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <div>
                  <p className="font-bold text-foreground">{testimonials[currentIndex].name}</p>
                  <p className="text-muted-foreground">
                    {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Testimonial indicators */}
        <div className="flex justify-center gap-2 mb-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-primary" : "bg-muted"
              }`}
            />
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">1000+</div>
            <div className="text-muted-foreground">Students Enrolled</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">4.9/5</div>
            <div className="text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">95%</div>
            <div className="text-muted-foreground">Completion Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</div>
            <div className="text-muted-foreground">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  )
}
