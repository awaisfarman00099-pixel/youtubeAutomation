"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Phone, MapPin } from "lucide-react"

export function ContactSection() {
  const whatsappNumber = "03029112267"
  const whatsappNumberFormatted = "923029112267" // Pakistan country code
  const whatsappLink = `https://wa.me/${whatsappNumberFormatted}`
  const whatsappMessage = "Hi Sher Zaman! I'm interested in learning more about your YouTube Automation course."
  const enrollmentMessage =
    "Hi Sher Zaman! I want to enroll in the YouTube Automation course at the special price of RS 9,700. Please guide me through the enrollment process."

  return (
    <section
      id="contact"
      className="py-24 px-4 md:px-8 bg-gradient-to-b from-background via-primary/5 to-background relative overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Have questions about the course? Reach out to Sher Zaman via WhatsApp for instant support and personalized
            guidance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            {/* WhatsApp Contact Card */}
            <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 border-2 border-green-500/20 rounded-2xl p-8 hover:border-green-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/10">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-green-500 rounded-xl p-4 shadow-lg">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-xl mb-2">WhatsApp Support</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Get instant support from Sher Zaman. Click below to start a conversation and get your questions
                    answered right away.
                  </p>
                  <a
                    href={`${whatsappLink}?text=${encodeURIComponent(whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      size="lg"
                      className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 w-full md:w-auto"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Chat on WhatsApp
                    </Button>
                  </a>
                </div>
              </div>
            </div>

            {/* Phone Number Card */}
            <div className="bg-card border-2 border-border/40 rounded-2xl p-6 hover:border-primary/40 transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 rounded-lg p-3">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Contact Number</p>
                  <p className="text-2xl font-bold text-foreground">{whatsappNumber}</p>
                  <p className="text-xs text-green-600 font-medium mt-1">Available on WhatsApp</p>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="bg-card border-2 border-border/40 rounded-2xl p-6 hover:border-primary/40 transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 rounded-lg p-3">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Instructor</p>
                  <p className="text-xl font-bold text-foreground">Sher Zaman</p>
                  <p className="text-sm text-muted-foreground mt-1">YouTube Automation Expert</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary via-primary/95 to-accent border-2 border-primary/30 rounded-2xl p-10 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/[0.05] -z-10"></div>
            <div className="relative z-10">
              <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-bold text-white mb-6">
                ⚡ Limited Time Offer
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">Ready to Start Learning?</h3>
              <p className="text-white/90 mb-8 leading-relaxed text-lg">
                Join thousands of students already earning with YouTube Automation. Get instant access to all modules
                and exclusive bonuses.
              </p>
              <a
                href={`${whatsappLink}?text=${encodeURIComponent(enrollmentMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button
                  size="lg"
                  className="bg-white hover:bg-gray-100 text-primary font-bold w-full text-lg py-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  Enroll Now - Special Price RS 9,700
                </Button>
              </a>
              <p className="text-sm text-white/80 mt-6 font-medium">30-day money-back guarantee • No questions asked</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
