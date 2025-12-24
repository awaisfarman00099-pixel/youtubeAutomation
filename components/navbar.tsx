"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "Why YouTube", href: "#why" },
  { label: "What You'll Get", href: "#modules" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleEnrollClick = () => {
    window.open(
      "https://wa.me/923029112267?text=Hello%20Sher%20Zaman!%20I%20want%20to%20enroll%20in%20the%20YouTube%20Automation%20Course.",
      "_blank",
    )
  }

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight cursor-pointer hover:opacity-80 transition-opacity">
          Sher<span className="text-primary ml-2">Zaman</span>
        </Link>

        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex gap-4">
          <Button variant="ghost" className="text-foreground">
            Sign In
          </Button>
          <Button
            onClick={handleEnrollClick}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            Enroll Now
          </Button>
        </div>

        <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/40 py-4 px-4 space-y-3">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="block text-sm py-2">
              {link.label}
            </a>
          ))}
          <Button onClick={handleEnrollClick} className="w-full bg-primary">
            Enroll Now
          </Button>
        </div>
      )}
    </nav>
  )
}
