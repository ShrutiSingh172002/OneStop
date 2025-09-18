import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Building2, PartyPopper, Users, Camera, Music } from "lucide-react"

const services = [
  {
    icon: Heart,
    title: "Wedding Planning",
    description:
      "Complete wedding management from engagement to reception. Traditional Bengali ceremonies, modern celebrations, and everything in between.",
    image: "/beautiful-bengali-wedding-ceremony-with-traditiona.jpg",
    features: ["Pre-wedding ceremonies", "Venue decoration", "Catering management", "Photography coordination"],
  },
  {
    icon: Building2,
    title: "Corporate Events",
    description:
      "Professional corporate event management for conferences, seminars, product launches, and company celebrations.",
    image: "/professional-corporate-event-setup-with-modern-sta.jpg",
    features: ["Conference management", "Product launches", "Team building events", "Annual celebrations"],
  },
  {
    icon: PartyPopper,
    title: "Social Celebrations",
    description:
      "Birthday parties, anniversaries, festivals, and special occasions made memorable with our expert planning.",
    image: "/colorful-birthday-party-decoration-with-balloons-a.jpg",
    features: ["Birthday celebrations", "Anniversary parties", "Festival events", "Family gatherings"],
  },
  {
    icon: Users,
    title: "Community Events",
    description:
      "Large-scale community gatherings, cultural programs, and religious ceremonies organized with precision.",
    image: "/community-cultural-event-with-traditional-bengali-.jpg",
    features: ["Cultural programs", "Religious ceremonies", "Community festivals", "Charity events"],
  },
  {
    icon: Camera,
    title: "Photography & Videography",
    description:
      "Professional photography and videography services to capture every precious moment of your special day.",
    image: "/professional-photographer-capturing-wedding-moment.jpg",
    features: ["Event photography", "Videography", "Live streaming", "Photo albums"],
  },
  {
    icon: Music,
    title: "Entertainment & Music",
    description:
      "Complete entertainment solutions including DJ services, live music, cultural performances, and sound systems.",
    image: "/live-music-performance-at-an-elegant-event.jpg",
    features: ["DJ services", "Live music", "Cultural performances", "Sound systems"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Complete Event Management Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            We handle every aspect of your event, from initial planning to final execution, ensuring a seamless and
            memorable experience for you and your guests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute top-4 left-4 bg-primary/90 p-2 rounded-lg">
                  <service.icon className="h-6 w-6 text-primary-foreground" />
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-pretty">{service.description}</CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="space-y-2 mb-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Get Custom Quote for Your Event
          </Button>
        </div>
      </div>
    </section>
  )
}
