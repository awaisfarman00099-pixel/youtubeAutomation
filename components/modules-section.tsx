import { Card } from "@/components/ui/card"

export function ModulesSection() {
  const modules = [
    {
      num: "01",
      title: "YouTube Search Automation",
      desc: "Build channels that rank on YouTube search and attract organic traffic",
    },
    {
      num: "02",
      title: "Traditional Channel Automation",
      desc: "Create evergreen content with strategic uploads and monetization",
    },
    {
      num: "03",
      title: "YouTube Shorts Automation",
      desc: "Leverage short-form content for rapid growth and engagement",
    },
    {
      num: "04",
      title: "Advanced Business Framework",
      desc: "Master the complete business model behind successful channels",
    },
    { num: "05", title: "AI Content Creation", desc: "Use cutting-edge AI tools to automate your entire workflow" },
    { num: "06", title: "Monetization Mastery", desc: "Maximize earnings through multiple revenue streams" },
  ]

  return (
    <section id="modules" className="bg-muted/40 border-y border-border/40 py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What You'll Learn</h2>
          <p className="text-lg text-muted-foreground">Master 6 proven frameworks in 130+ video lessons</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, idx) => (
            <Card key={idx} className="p-8 border-border/40 hover:shadow-lg transition-all hover:border-primary/20">
              <div className="text-4xl font-light text-primary mb-4">{module.num}</div>
              <h3 className="text-xl font-bold mb-3">{module.title}</h3>
              <p className="text-muted-foreground text-sm">{module.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
