"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Zap } from "lucide-react"
import { useState, useEffect } from "react"

export function HeroSection() {
  const [text, setText] = useState("")
  const fullText = "AI FOR EVERYONE"

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      setText(fullText.slice(0, index))
      index++
      if (index > fullText.length) {
        clearInterval(timer)
      }
    }, 150)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 animate-gradient" />

      {/* Neural network background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="neural" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="1" fill="currentColor" opacity="0.3" />
              <line x1="10" y1="10" x2="30" y2="10" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
              <line x1="10" y1="10" x2="10" y2="30" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#neural)" />
        </svg>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Floating icons */}
        <div className="absolute -top-20 -left-20 animate-float">
          <Sparkles className="w-8 h-8 text-secondary opacity-60" />
        </div>
        <div className="absolute -top-16 -right-16 animate-float" style={{ animationDelay: "2s" }}>
          <Zap className="w-6 h-6 text-accent opacity-50" />
        </div>

        {/* Main heading with typewriter effect */}
        <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent leading-tight">
          {text}
          <span className="animate-pulse">|</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-4 font-medium">
          Step into the Future of Artificial Intelligence
        </p>

        <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
          Master AI skills that will future-proof your career. Join thousands of professionals who have transformed
          their lives with AI knowledge.
        </p>

        {/* Course details */}
        <div className="glassmorphism rounded-2xl p-6 mb-8 max-w-2xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm md:text-base">
            <div>
              <p className="text-muted-foreground">Date</p>
              <p className="font-semibold text-secondary">Sep 16, 2025</p>
            </div>
            <div>
              <p className="text-muted-foreground">Time</p>
              <p className="font-semibold text-secondary">5:30-7:30 PM</p>
            </div>
            <div>
              <p className="text-muted-foreground">Duration</p>
              <p className="font-semibold text-secondary">2 Hours</p>
            </div>
            <div>
              <p className="text-muted-foreground">Language</p>
              <p className="font-semibold text-secondary">English</p>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white px-8 py-4 text-lg font-semibold rounded-xl animate-pulse-glow group"
          >
            Secure Your Spot - ₹99 Only
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">Originally ₹999</p>
            <p className="text-accent font-bold">90% OFF - Limited Time!</p>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>1000+ Students Enrolled</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>4.9/5 Rating</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Certificate Included</span>
          </div>
        </div>
      </div>
    </section>
  )
}
