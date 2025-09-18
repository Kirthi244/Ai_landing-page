"use client"

import { Card } from "@/components/ui/card"
import { Clock, CheckCircle } from "lucide-react"
import { useState } from "react"

const modules = [
  {
    title: "AI Fundamentals & Overview",
    duration: "20 minutes",
    topics: [
      "What is Artificial Intelligence?",
      "Types of AI: Narrow vs General AI",
      "Current AI landscape and trends",
      "AI vs Machine Learning vs Deep Learning",
    ],
  },
  {
    title: "Machine Learning Basics",
    duration: "25 minutes",
    topics: [
      "Supervised vs Unsupervised Learning",
      "Common ML algorithms explained",
      "Training data and model evaluation",
      "Real-world ML applications",
    ],
  },
  {
    title: "AI Tools & Platforms",
    duration: "30 minutes",
    topics: [
      "ChatGPT and language models",
      "Image generation tools (DALL-E, Midjourney)",
      "Code assistance tools (GitHub Copilot)",
      "Business automation with AI",
    ],
  },
  {
    title: "Practical AI Implementation",
    duration: "35 minutes",
    topics: [
      "Integrating AI into your workflow",
      "Prompt engineering techniques",
      "AI ethics and best practices",
      "Building your first AI project",
    ],
  },
  {
    title: "Future of AI & Career Opportunities",
    duration: "10 minutes",
    topics: [
      "Emerging AI trends and technologies",
      "AI career paths and opportunities",
      "Continuous learning resources",
      "Next steps in your AI journey",
    ],
  },
]

export function CurriculumSection() {
  const [expandedModule, setExpandedModule] = useState<number | null>(0)

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent to-primary/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
            Course Curriculum
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A comprehensive 2-hour journey through the world of AI, designed for maximum impact and practical
            application.
          </p>
        </div>

        <div className="space-y-4">
          {modules.map((module, index) => (
            <Card
              key={index}
              className="glassmorphism hover:glassmorphism-strong transition-all duration-300 overflow-hidden"
            >
              <div
                className="p-6 cursor-pointer"
                onClick={() => setExpandedModule(expandedModule === index ? null : index)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{module.title}</h3>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{module.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div
                    className={`transform transition-transform duration-300 ${expandedModule === index ? "rotate-180" : ""}`}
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
              </div>

              {expandedModule === index && (
                <div className="px-6 pb-6 border-t border-border/50">
                  <div className="pt-4 space-y-3">
                    {module.topics.map((topic, topicIndex) => (
                      <div key={topicIndex} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-foreground/90">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="glassmorphism rounded-2xl p-6 max-w-md mx-auto">
            <h3 className="text-xl font-bold mb-2 text-primary">Total Duration</h3>
            <p className="text-3xl font-bold text-foreground">2 Hours</p>
            <p className="text-muted-foreground mt-2">Intensive, focused learning</p>
          </div>
        </div>
      </div>
    </section>
  )
}
