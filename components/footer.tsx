import { Heart, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">OneStop Events</h3>
            <p className="mb-4 text-primary-foreground/80 text-pretty">
              Creating unforgettable moments in Rishra, Hooghly - everything under one roof. We specialize in weddings, corporate
              events, and all types of celebrations with fresh perspective and local expertise.
            </p>
            <div className="flex items-center space-x-4 text-sm">
              <a href="tel:+918296006672" className="flex items-center space-x-2 hover:text-primary-foreground/80 transition-colors">
                <Phone className="h-4 w-4" />
                <span>+91 82960 06672</span>
              </a>
              <a href="mailto:shrutisin175@gmail.com" className="flex items-center space-x-2 hover:text-primary-foreground/80 transition-colors">
                <Mail className="h-4 w-4" />
                <span>shrutisin175@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>Wedding Planning</li>
              <li>Corporate Events</li>
              <li>Birthday Parties</li>
              <li>Anniversary Celebrations</li>
              <li>Community Events</li>
              <li>Photography & Videography</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm text-primary-foreground/80">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>22/C, Gandhi Road, Rishra, Hooghly, West Bengal 712248</span>
              </div>
              <a href="tel:+918296006672" className="flex items-center space-x-2 hover:text-primary-foreground/80 transition-colors">
                <Phone className="h-4 w-4" />
                <span>+91 82960 06672</span>
              </a>
              <a href="mailto:shrutisin175@gmail.com" className="flex items-center space-x-2 hover:text-primary-foreground/80 transition-colors">
                <Mail className="h-4 w-4" />
                <span>shrutisin175@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-primary-foreground/80">© 2024 OneStop Events Rishra. All rights reserved.</p>
            <div className="flex items-center space-x-1 text-sm">
              <span>Made with</span>
              <Heart className="h-4 w-4 fill-current" />
              <span>for the people of Hooghly</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
