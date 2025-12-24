import { Card } from "@/components/ui/card"
import { Lock } from "lucide-react"

export function BonusesSection() {
  const bonuses = [
    {
      title: "52 Weekly Live QnA Sessions",
      value: "Priceless",
      desc: "Direct access to ask questions and get guidance",
    },
    { title: "Channel Audit Opportunity", value: "RS 9,999", desc: "Get your channel reviewed by experts" },
    { title: "Physical Meetups", value: "RS 15,000", desc: "Connect with fellow students offline" },
    { title: "Exclusive Facebook Community", value: "Priceless", desc: "Join 3,000+ successful creators" },
    { title: "ElevenLabs Voiceover Training", value: "RS 4,997", desc: "Learn to create AI voiceovers for free" },
    { title: "100 Niche Ideas E-book", value: "RS 1,997", desc: "Handpicked faceless channel ideas" },
  ]

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Exclusive Bonuses</h2>
        <p className="text-xl text-primary font-semibold">Worth RS 31,000+ - Included FREE Today</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {bonuses.map((bonus, idx) => (
          <Card key={idx} className="p-8 border-border/40 bg-gradient-to-br from-primary/5 to-primary/0">
            <div className="flex items-start justify-between mb-4">
              <Lock className="w-5 h-5 text-primary" />
              <span className="text-xl font-bold text-primary">{bonus.value}</span>
            </div>
            <h3 className="text-lg font-bold mb-2">{bonus.title}</h3>
            <p className="text-muted-foreground text-sm">{bonus.desc}</p>
          </Card>
        ))}
      </div>

      <div className="mt-12 p-8 md:p-12 bg-primary/10 border border-primary/20 rounded-2xl text-center">
        <p className="text-muted-foreground mb-2">Total Bonus Value</p>
        <p className="text-4xl md:text-5xl font-bold text-primary mb-4">RS 31,000+</p>
        <p className="text-muted-foreground">Get everything for just RS 9,700 (50% OFF)</p>
      </div>
    </section>
  )
}
