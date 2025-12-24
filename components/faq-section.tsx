"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ChevronDown } from "lucide-react"

export function FAQSection() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const faqs = [
    {
      q: "How much time do I need to dedicate daily?",
      a: "Start with 1-2 hours to set up. After that, just 30 minutes daily for uploads and community engagement. YouTube automation is designed to be time-efficient.",
    },
    {
      q: "Do I need expensive software or tools?",
      a: "No. We teach free tools first. Premium tools are completely optional and taught only for scaling. You can succeed with zero investment.",
    },
    {
      q: "Is this really lifetime access?",
      a: "Yes, absolutely. You get permanent access to all course materials, videos, and future updates at no extra cost. It's yours forever.",
    },
    {
      q: "What if I don't like the course?",
      a: "100% money-back guarantee within 48 hours. No awkward questions, no hassle. Just contact our team at 03029112267.",
    },
    {
      q: "Is this pre-recorded or live training?",
      a: "It's a pre-recorded course with 130+ videos covering 50+ hours. Plus, you get live Q&A sessions for direct support.",
    },
    {
      q: "Will you teach how to use AI for content?",
      a: "Yes! We cover AI tools for voiceovers, scripting, and automation workflows. Everything is simplified for beginners.",
    },
  ]

  return (
    <section id="faq" className="max-w-4xl mx-auto px-4 md:px-8 py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
        <p className="text-lg text-muted-foreground">Everything you need to know</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <Card
            key={idx}
            className="p-6 border-border/40 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold pr-4">{faq.q}</h3>
              <ChevronDown
                className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                  expandedFaq === idx ? "rotate-180" : ""
                }`}
              />
            </div>
            {expandedFaq === idx && <p className="text-muted-foreground mt-4 leading-relaxed">{faq.a}</p>}
          </Card>
        ))}
      </div>
    </section>
  )
}
