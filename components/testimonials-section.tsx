import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Ahmed Hassan",
      role: "Content Creator",
      text: "Went from 0 to 10K subscribers in 3 months. This course literally changed my life!",
      image: "👨",
      rating: 5,
    },
    {
      name: "Fatima Khan",
      role: "Student",
      text: "Was unemployed, now earning RS 50,000+ monthly. Cannot thank Saad enough!",
      image: "👩",
      rating: 5,
    },
    {
      name: "Muhammad Ali",
      role: "Entrepreneur",
      text: "Best investment ever. The community support and mentorship is priceless.",
      image: "👨",
      rating: 5,
    },
    {
      name: "Sara Ahmed",
      role: "Freelancer",
      text: "The frameworks are gold. Already making money offering services to students.",
      image: "👩",
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="bg-muted/40 border-y border-border/40 py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Success Stories</h2>
          <p className="text-lg text-muted-foreground">Real results from real students</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, idx) => (
            <Card key={idx} className="p-6 border-border/40">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">{testimonial.text}</p>
              <div className="flex items-center gap-3">
                <div className="text-3xl">{testimonial.image}</div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
