import { CheckCircle } from "lucide-react"

export function WhySection({ youtubeVideoId }: { youtubeVideoId: string }) {
  return (
    <section id="why" className="max-w-7xl mx-auto px-4 md:px-8 py-20">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="aspect-video rounded-2xl bg-muted/40 border border-border/40 flex items-center justify-center text-6xl overflow-hidden">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${youtubeVideoId}`}
            title="Why YouTube Automation"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Why YouTube Automation is the Best Business for 2024
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            YouTube faceless channels targeting Tier-1 countries (US, UK, Canada, Australia) can earn 10x more than
            channels with local audiences.
          </p>
          <ul className="space-y-4">
            {[
              "No investment needed to start",
              "100% automated once set up",
              "Lifetime passive income potential",
              "Works from anywhere in the world",
              "No face, voice, or personality required",
            ].map((item, idx) => (
              <li key={idx} className="flex gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-lg">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
