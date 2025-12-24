"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"

export function EnrollSection() {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const whoShouldEnroll = [
    {
      title: "Complete Beginners",
      desc: "Just starting on YouTube or thinking about it? This beginner-friendly course will save months of experimentation.",
      icon: "🚀",
    },
    {
      title: "Existing Creators",
      desc: "Already have a channel? Learn advanced strategies to scale your existing audience and monetization.",
      icon: "📈",
    },
    {
      title: "Skilled Freelancers",
      desc: "Scriptwriter, editor, or designer? Sell your services in our community and earn immediately.",
      icon: "💼",
    },
    {
      title: "Extra Income Seekers",
      desc: "Working professional or student? Build YouTube as the perfect side hustle for 2024 and beyond.",
      icon: "💰",
    },
    {
      title: "Investors",
      desc: "Invest in qualified students and partner up. YouTube is the best opportunity for passive income.",
      icon: "🤝",
    },
    {
      title: "Camera Shy Creators",
      desc: "No face on camera? No problem. Learn to make faceless channels earning like famous YouTubers.",
      icon: "😊",
    },
  ]

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-20 bg-gradient-to-b from-background to-primary/5">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Who Should Enroll?</h2>
        <p className="text-lg text-muted-foreground">
          This course works for anyone - no matter your experience or background
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {whoShouldEnroll.map((item, idx) => (
          <Card key={idx} className="p-8 border-border/40 hover:shadow-lg transition-shadow hover:border-primary/40">
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
          </Card>
        ))}
      </div>

      <div className="max-w-3xl mx-auto bg-gradient-to-br from-primary to-accent rounded-2xl p-10 text-center shadow-2xl">
        <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your YouTube Journey?</h3>
        <p className="text-white/90 text-lg mb-8">
          Join Sher Zaman's proven YouTube Automation course and start building your 6-figure income today.
        </p>
        <Button
          onClick={scrollToContact}
          size="lg"
          className="bg-white hover:bg-gray-100 text-primary font-bold px-12 py-6 text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
        >
          Enroll Now - Special Price RS 9,700
        </Button>
        <div className="flex items-center justify-center gap-6 mt-8 text-white/90 text-sm">
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5" />
            <span>Lifetime Access</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5" />
            <span>30-Day Guarantee</span>
          </div>
        </div>
      </div>
    </section>
  )
}
