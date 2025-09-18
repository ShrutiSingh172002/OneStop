"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleNavClick = (sectionId: string) => {
    setIsMenuOpen(false) // Close mobile menu when clicking a link
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div>
              <h1 className="text-2xl font-bold text-primary">OneStop Events</h1>
              <p className="text-xs text-white hidden sm:block">everything under one roof</p>
            </div>
            <span className="text-sm text-white hidden lg:block">Rishra, Hooghly</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => handleNavClick('home')} className="text-foreground hover:text-primary transition-colors">
              Home
            </button>
            <button onClick={() => handleNavClick('services')} className="text-foreground hover:text-primary transition-colors">
              Services
            </button>
            <button onClick={() => handleNavClick('about')} className="text-foreground hover:text-primary transition-colors">
              About
            </button>
            <button onClick={() => handleNavClick('testimonials')} className="text-foreground hover:text-primary transition-colors">
              Testimonials
            </button>
            <button onClick={() => handleNavClick('contact')} className="text-foreground hover:text-primary transition-colors">
              Contact
            </button>
          </nav>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="tel:+918296006672" className="flex items-center space-x-2 text-sm hover:text-primary transition-colors">
              <Phone className="h-4 w-4 text-primary" />
              <span>+91 82960 06672</span>
            </a>
            <Button>Get Quote</Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              <button onClick={() => handleNavClick('home')} className="text-foreground hover:text-primary transition-colors text-left">
                Home
              </button>
              <button onClick={() => handleNavClick('services')} className="text-foreground hover:text-primary transition-colors text-left">
                Services
              </button>
              <button onClick={() => handleNavClick('about')} className="text-foreground hover:text-primary transition-colors text-left">
                About
              </button>
              <button onClick={() => handleNavClick('testimonials')} className="text-foreground hover:text-primary transition-colors text-left">
                Testimonials
              </button>
              <button onClick={() => handleNavClick('contact')} className="text-foreground hover:text-primary transition-colors text-left">
                Contact
              </button>
              <a href="tel:+918296006672" className="flex items-center space-x-2 text-sm pt-2 hover:text-primary transition-colors">
                <Phone className="h-4 w-4 text-primary" />
                <span>+91 82960 06672</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
