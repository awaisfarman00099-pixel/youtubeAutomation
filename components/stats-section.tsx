export function StatsSection() {
  const stats = [
    { label: "Hours of Content", value: "50+" },
    { label: "Video Lessons", value: "130+" },
    { label: "Proven Frameworks", value: "6" },
    { label: "Active Students", value: "3,000+" },
  ]

  return (
    <section className="bg-muted/40 border-y border-border/40 py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
