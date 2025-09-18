import { Card, CardContent } from "@/components/ui/card"
import { Award, Clock, MapPin, Users } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              Your New Event Partners in Rishra, Hooghly
            </h2>
            <p className="text-lg text-muted-foreground mb-6 text-pretty">
              OneStop Events is a fresh, passionate event management company based right here in Rishra, Hooghly. 
              We understand the rich cultural heritage of Bengal and are excited to bring modern event planning 
              techniques to our local community - everything under one roof.
            </p>
            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              Our dedicated team is committed to making your special occasions truly unforgettable. 
              From intimate family gatherings to grand celebrations, we handle every detail with passion and care.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center space-x-3">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Quality Focus</div>
                  <div className="text-sm text-muted-foreground">Excellence in Every Event</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Fresh Approach</div>
                  <div className="text-sm text-muted-foreground">Modern Event Planning</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Local Knowledge</div>
                  <div className="text-sm text-muted-foreground">Rishra & Hooghly</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Personal Touch</div>
                  <div className="text-sm text-muted-foreground">Dedicated Service</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img src="/professional-event-management-team-working-on-wedd.jpg" alt="Our team at work" className="rounded-lg shadow-lg w-full" />
            <Card className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground">
              <CardContent className="p-6">
                <div className="text-2xl font-bold">New</div>
                <div className="text-sm opacity-90">Fresh Perspective</div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-20 bg-muted/30 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-center mb-8">Why Choose OneStop Events?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Local Knowledge</h4>
              <p className="text-sm text-muted-foreground text-pretty">
                Deep understanding of local customs, venues, and vendors in Rishra and Hooghly district.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Personalized Service</h4>
              <p className="text-sm text-muted-foreground text-pretty">
                Every event is unique. We tailor our services to match your vision and budget perfectly.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Quality Assurance</h4>
              <p className="text-sm text-muted-foreground text-pretty">
                Rigorous quality checks and attention to detail ensure flawless event execution.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
