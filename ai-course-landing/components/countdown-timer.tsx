"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const targetDate = new Date("2025-09-16T17:30:00+05:30").getTime()

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
          Course Starts In
        </h2>
        <p className="text-muted-foreground mb-8">Don't miss out on this limited-time offer!</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <Card key={unit} className="glassmorphism-strong p-6 text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {value.toString().padStart(2, "0")}
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">{unit}</div>
            </Card>
          ))}
        </div>

        <p className="mt-6 text-accent font-semibold">⚡ Only 50 seats available - 23 already taken!</p>
      </div>
    </section>
  )
}
