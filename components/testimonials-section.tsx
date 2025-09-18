import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Priya & Rajesh Sharma",
    event: "Wedding Planning Consultation",
    location: "Rishra",
    rating: 5,
    text: "We had a great consultation with OneStop Events for our upcoming wedding. Their fresh perspective and local knowledge really impressed us. Looking forward to working with them!",
    image: "/happy-bengali-couple-at-their-wedding.jpg",
  },
  {
    name: "Amit Banerjee",
    event: "Corporate Event Planning",
    location: "Hooghly",
    rating: 5,
    text: "OneStop Events provided excellent consultation for our company event. Their modern approach and attention to detail shows great promise. Excited to see them grow!",
    image: "/professional-businessman-in-suit-smiling.jpg",
  },
  {
    name: "Sunita Devi",
    event: "Birthday Party Consultation",
    location: "Rishra",
    rating: 5,
    text: "The team at OneStop Events showed great enthusiasm and creativity during our consultation. Their passion for event planning is evident. Can't wait to work with them!",
    image: "/middle-aged-bengali-woman-smiling-happily.jpg",
  },
  {
    name: "Dr. Subhash Roy",
    event: "Anniversary Planning",
    location: "Hooghly",
    rating: 5,
    text: "OneStop Events brought fresh ideas to our anniversary planning consultation. Their local understanding and modern approach make them a promising choice for our celebration.",
    image: "/elderly-bengali-gentleman-with-glasses-smiling.jpg",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">What People Are Saying</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Here's what families and businesses in Rishra and Hooghly have to say about our consultation and planning services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="absolute top-4 right-4 text-primary/20">
                  <Quote className="h-8 w-8" />
                </div>

                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-muted-foreground mb-6 text-pretty italic">"{testimonial.text}"</p>

                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.event} • {testimonial.location}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-primary/10 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to Plan Your Event?</h3>
            <p className="text-muted-foreground mb-6 text-pretty">
              Let's discuss your vision and create something truly special together. Contact us for a free consultation.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Star className="h-4 w-4 text-yellow-400" />
                <span>5/5 Consultation Rating</span>
              </div>
              <div>Fresh Perspective</div>
              <div>Local Expertise</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
