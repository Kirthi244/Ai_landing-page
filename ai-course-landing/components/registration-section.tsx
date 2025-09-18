"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Phone, Mail, Globe } from "lucide-react"
import { useState } from "react"

export function RegistrationSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent to-primary/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
            Secure Your Spot Today
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Join the AI revolution. Register now and transform your career with cutting-edge AI knowledge.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Registration Form */}
          <Card className="glassmorphism-strong p-8">
            <h3 className="text-2xl font-bold mb-6 text-center text-foreground">Register for AI FOR EVERYONE</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-foreground">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-2 glassmorphism border-border/50 focus:border-primary"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-foreground">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-2 glassmorphism border-border/50 focus:border-primary"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-foreground">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="mt-2 glassmorphism border-border/50 focus:border-primary"
                  required
                />
              </div>

              <div>
                <Label htmlFor="company" className="text-foreground">
                  Company/Organization
                </Label>
                <Input
                  id="company"
                  type="text"
                  placeholder="Enter your company name (optional)"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="mt-2 glassmorphism border-border/50 focus:border-primary"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white py-4 text-lg font-bold rounded-xl animate-pulse-glow"
              >
                Register Now - ₹99 Only
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                By registering, you agree to our terms and conditions. You'll receive course details and access
                information via email.
              </p>
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="glassmorphism p-6">
              <h3 className="text-xl font-bold mb-4 text-foreground">Course Details</h3>
              <div className="space-y-3 text-foreground/90">
                <p>
                  <strong>Date:</strong> September 16, 2025
                </p>
                <p>
                  <strong>Time:</strong> 5:30 PM - 7:30 PM IST
                </p>
                <p>
                  <strong>Duration:</strong> 2 Hours
                </p>
                <p>
                  <strong>Language:</strong> English
                </p>
                <p>
                  <strong>Format:</strong> Live Online Session
                </p>
                <p>
                  <strong>Certificate:</strong> Yes, upon completion
                </p>
              </div>
            </Card>

            <Card className="glassmorphism p-6">
              <h3 className="text-xl font-bold mb-4 text-foreground">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-foreground/90">Email</p>
                    <p className="text-secondary">snrautomations3@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-foreground/90">Phone</p>
                    <p className="text-secondary">+91 89460 84672</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-foreground/90">Website</p>
                    <p className="text-secondary">www.snrautomations.org</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="glassmorphism p-6">
              <h3 className="text-xl font-bold mb-4 text-foreground">Why Register Now?</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-foreground/90">Limited to 50 participants</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-foreground/90">90% discount expires soon</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-foreground/90">Instant access to materials</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-foreground/90">30-day money-back guarantee</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
