import Image from "next/image"
import { Star, Quote } from "lucide-react"
import ScrollAnimation from "./scroll-animation"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "London, UK",
    image: "/images/testimonial-sarah.png",
    rating: 5,
    trip: "Golden Triangle Tour",
    date: "March 2024",
    testimonial:
      "Our trip to India with Desi Tour & Travels was absolutely magical! From the moment we landed in Delhi to our final day in Agra, everything was perfectly organized. Our guide Raj was incredibly knowledgeable and made the history come alive. The Taj Mahal at sunrise was breathtaking - a moment I'll treasure forever.",
    highlight: "The attention to detail and authentic experiences made this trip unforgettable.",
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "San Francisco, USA",
    image: "/images/testimonial-michael.png",
    rating: 5,
    trip: "Kerala Backwaters",
    date: "January 2024",
    testimonial:
      "Kerala exceeded all our expectations! The houseboat experience in Alleppey was serene and beautiful. We loved the spice plantation tour in Munnar and the Ayurvedic treatments in Kovalam. The team arranged everything seamlessly, and we felt completely taken care of throughout our journey.",
    highlight: "God's Own Country truly lived up to its name - pure paradise!",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    location: "Barcelona, Spain",
    image: "/images/testimonial-emma.png",
    rating: 5,
    trip: "Rajasthan Heritage Tour",
    date: "February 2024",
    testimonial:
      "Rajasthan was like stepping into a fairy tale! The palaces in Udaipur, the desert safari in Jaisalmer, and the pink city of Jaipur - each destination was more beautiful than the last. Our local guides shared fascinating stories and took us to hidden gems that most tourists never see.",
    highlight: "The royal treatment and authentic cultural experiences were beyond amazing.",
  },
  {
    id: 4,
    name: "David Thompson",
    location: "Melbourne, Australia",
    image: "/images/testimonial-david.png",
    rating: 5,
    trip: "Himachal Adventure",
    date: "April 2024",
    testimonial:
      "As an adventure enthusiast, the Himachal Pradesh tour was perfect! Trekking in the Himalayas, paragliding in Bir Billing, and exploring the monasteries in Dharamshala - every day brought new excitement. The mountain views were spectacular, and the local hospitality was heartwarming.",
    highlight: "An adrenaline-filled journey with breathtaking Himalayan landscapes.",
  },
  {
    id: 5,
    name: "Lisa Anderson",
    location: "Toronto, Canada",
    image: "/images/testimonial-lisa.png",
    rating: 5,
    trip: "South India Cultural Tour",
    date: "December 2023",
    testimonial:
      "Our South India tour was a perfect blend of culture, spirituality, and natural beauty. The temples in Tamil Nadu were architecturally stunning, the backwaters of Kerala were peaceful, and the coffee plantations in Coorg were aromatic and beautiful. Every moment was carefully curated.",
    highlight: "A spiritual and cultural journey that touched our souls deeply.",
  },
  {
    id: 6,
    name: "James Wilson",
    location: "Edinburgh, Scotland",
    image: "/images/testimonial-james.png",
    rating: 5,
    trip: "Goa Beach & Heritage",
    date: "November 2023",
    testimonial:
      "Goa offered the perfect mix of relaxation and exploration. The beaches were pristine, the Portuguese architecture was fascinating, and the local cuisine was delicious. The team arranged wonderful beachside accommodations and interesting cultural excursions. It was exactly what we needed!",
    highlight: "The perfect blend of beach relaxation and cultural discovery.",
  },
]

export default function Experiences() {
  return (
    <section id="experiences" className="py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollAnimation animation="fadeInUp">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Traveler Experiences</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover what makes our journeys special through the words of travelers who have experienced the magic of
              India with us.
            </p>
          </div>
        </ScrollAnimation>

        {/* Stats */}
        <ScrollAnimation animation="fadeInUp" delay={200}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">4.9/5</div>
              <div className="text-gray-600">Average Rating</div>
              <div className="flex justify-center mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">2,500+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">98%</div>
              <div className="text-gray-600">Would Recommend</div>
            </div>
          </div>
        </ScrollAnimation>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollAnimation key={testimonial.id} animation="fadeInUp" delay={index * 100}>
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 group hover:-translate-y-2 transform">
                {/* Quote Icon */}
                <div className="flex justify-between items-start mb-4">
                  <Quote className="h-8 w-8 text-orange-200 group-hover:text-orange-300 transition-colors" />
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-600 leading-relaxed mb-6 text-sm">"{testimonial.testimonial}"</p>

                {/* Highlight */}
                <div className="bg-orange-50 border-l-4 border-orange-400 p-3 mb-6 rounded-r-lg">
                  <p className="text-orange-800 text-sm font-medium italic">{testimonial.highlight}</p>
                </div>

                {/* Customer Info */}
                <div className="flex items-center gap-4">
                {/*
                  <div className="relative">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={50}
                      height={50}
                      className="rounded-full object-cover"
                    />
                  </div>
                  */}
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-500 text-sm">{testimonial.location}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-orange-600 text-sm font-medium">{testimonial.trip}</span>
                      <span className="text-gray-400 text-xs">•</span>
                      <span className="text-gray-500 text-xs">{testimonial.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Call to Action */}
        {/*
        <ScrollAnimation animation="fadeInUp" delay={600}>
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Create Your Own Story?</h3>
              <p className="text-orange-100 mb-6 max-w-2xl mx-auto">
                Join thousands of satisfied travelers who have discovered the magic of India with us. Let us craft your
                perfect Indian adventure.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 transform">
                  Start Planning Your Trip
                </button>
                <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-orange-600 transition-all duration-300 hover:scale-105 transform">
                  View All Reviews
                </button>
              </div>
            </div>
          </div>
        </ScrollAnimation>
        */}
      </div>
    </section>
  )
}
