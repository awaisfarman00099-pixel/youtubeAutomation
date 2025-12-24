"use client"

import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export function HeroSection({ youtubeVideoId }: { youtubeVideoId: string }) {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-32">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-semibold text-primary">
              ⚡ Limited Time Offer - 50% OFF
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              Build YouTube Income Without <span className="text-primary">Showing Your Face</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Learn exactly how 3,000+ students are earning 6-figures from YouTube automation. From zero to 10K
              subscribers in 90 days using proven frameworks.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={scrollToContact}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base font-semibold h-auto"
            >
              Enroll Now - RS 9,700 <span className="ml-2 line-through text-xs opacity-75">RS 19,400</span>
            </Button>
            <Button
              variant="outline"
              className="border-2 border-foreground/20 px-8 py-6 text-base font-semibold h-auto bg-transparent"
            >
              <Play className="w-5 h-5 mr-2" /> Watch Preview
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-8 border-t border-border/40">
            <div>
              <div className="text-3xl font-bold">3,000+</div>
              <p className="text-sm text-muted-foreground">Students Enrolled</p>
            </div>
            <div>
              <div className="text-3xl font-bold">50+</div>
              <p className="text-sm text-muted-foreground">Hours of Content</p>
            </div>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="aspect-square rounded-2xl overflow-hidden border border-border/40 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
            <div className="w-full h-full relative group">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all flex items-center justify-center cursor-pointer z-10">
                <Play className="w-16 h-16 text-white" />
              </div>
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                title="Course Preview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
