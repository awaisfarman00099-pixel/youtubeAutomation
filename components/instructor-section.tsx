export function InstructorSection() {
  return (
    <section className="bg-muted/40 border-y border-border/40 py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-border/40 flex items-center justify-center text-7xl">
            👨‍💼
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl font-bold">Meet Your Instructor: Saad Rashid</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Full-time YouTube entrepreneur with 5+ years of hands-on experience. I've guided over 5 million people on
              YouTube and built 6 successful 6-figure channels from scratch.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Featured on platforms like Azad Chaiwala, HBA Services, and Kashif Majeed where over 10 million people
              have learned from my free content.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border/40">
              <div>
                <div className="text-2xl font-bold text-primary">5+</div>
                <p className="text-sm text-muted-foreground mt-1">Years Experience</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">5M+</div>
                <p className="text-sm text-muted-foreground mt-1">Lives Impacted</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">600K+</div>
                <p className="text-sm text-muted-foreground mt-1">Followers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
