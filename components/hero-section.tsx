import { Button } from "@/components/ui/button"
import { ArrowRight, Star } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/elegant-wedding-ceremony-setup-with-beautiful-deco.jpg" alt="Elegant event setup" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-1 mb-4">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-base sm:text-lg">New to Rishra, Ready to Serve</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Creating Unforgettable Moments in <span className="text-white">Rishra, Hooghly</span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-gray-200 text-pretty">
            From intimate gatherings to grand celebrations, we bring your vision to life with professional event
            management services tailored for every occasion.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto">
              Plan Your Event
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black bg-transparent w-full sm:w-auto"
            >
              View Our Work
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white">Fresh</div>
              <div className="text-base sm:text-lg text-gray-200">New Perspective</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white">Local</div>
              <div className="text-base sm:text-lg text-gray-200">Rishra Based</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white">Passionate</div>
              <div className="text-base sm:text-lg text-gray-200">About Events</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
