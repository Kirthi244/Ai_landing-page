"use client"

import { Card } from "@/components/ui/card"
import { useState } from "react"

const faqs = [
  {
    question: "Do I need any prior experience with AI or programming?",
    answer:
      "No prior experience is required! This course is designed for complete beginners. We start with the basics and gradually build up your knowledge in an easy-to-understand way.",
  },
  {
    question: "Will I receive a certificate after completing the course?",
    answer:
      "Yes, you will receive a professional certificate of completion that you can add to your LinkedIn profile and resume to showcase your AI knowledge to employers.",
  },
  {
    question: "Is this a live session or pre-recorded?",
    answer:
      "This is a live, interactive session where you can ask questions and engage with the instructor in real-time. You will also get lifetime access to the recording.",
  },
  {
    question: "What if I cannot attend the live session?",
    answer:
      "Don't worry! All registered participants get lifetime access to the full course recording, materials, and resources, so you can learn at your own pace.",
  },
  {
    question: "Is there a money-back guarantee?",
    answer:
      "Yes, we offer a 30-day money-back guarantee. If you're not completely satisfied with the course, we'll refund your full payment, no questions asked.",
  },
  {
    question: "How will I access the course materials?",
    answer:
      "After registration, you'll receive an email with all the details including the course link, materials, and instructions. Everything is delivered digitally for instant access.",
  },
  {
    question: "Can I get support if I have questions after the course?",
    answer:
      "You'll get access to our exclusive community where you can ask questions, network with other participants, and get ongoing support from our team.",
  },
  {
    question: "Why is the course so affordable compared to other AI courses?",
    answer:
      "This is a special launch offer to make AI education accessible to everyone. We believe everyone should have the opportunity to learn about AI regardless of their budget.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Got questions? We've got answers. Here are the most common questions about our AI course.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="glassmorphism hover:glassmorphism-strong transition-all duration-300">
              <div className="p-6 cursor-pointer" onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground pr-4">{faq.question}</h3>
                  <div
                    className={`transform transition-transform duration-300 flex-shrink-0 ${openIndex === index ? "rotate-180" : ""}`}
                  >
                    <svg
                      className="w-6 h-6 text-muted-foreground"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {openIndex === index && (
                  <div className="mt-4 pt-4 border-t border-border/50">
                    <p className="text-foreground/90 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="glassmorphism p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold mb-4 text-foreground">Still have questions?</h3>
            <p className="text-muted-foreground mb-4">
              We're here to help! Contact us directly and we'll get back to you within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:snrautomations3@gmail.com"
                className="text-primary hover:text-secondary transition-colors duration-300"
              >
                snrautomations3@gmail.com
              </a>
              <a href="tel:+918946084672" className="text-primary hover:text-secondary transition-colors duration-300">
                +91 89460 84672
              </a>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
