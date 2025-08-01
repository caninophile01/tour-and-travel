import Image from "next/image"
import { Clock, Users } from "lucide-react"
import ScrollAnimation from "./scroll-animation"

const destinations = [
  {
    id: 1,
    name: "Rajasthan",
    image: "https://res.cloudinary.com/dqjmyfsef/image/upload/v1754073005/gaurav-sharma-lj3r0SZK7rQ-unsplash_meamvk.jpg",
    description:
      "Experience the royal heritage of India with magnificent palaces, desert safaris, and vibrant culture.",
    duration: "7-14 days",
    groupSize: "2-12 people",
    highlights: ["Jaipur Pink City", "Udaipur Lakes", "Jaisalmer Desert"],
  },
  {
    id: 2,
    name: "Kerala",
    image: "https://res.cloudinary.com/dqjmyfsef/image/upload/v1754072643/gaurav-kumar-lJgUTYYrCy4-unsplash_dbga0t.jpg",
    description: "Discover God's Own Country with serene backwaters, spice plantations, and Ayurvedic wellness.",
    duration: "5-10 days",
    groupSize: "2-8 people",
    highlights: ["Backwater Cruises", "Spice Gardens", "Beach Resorts"],
  },
  {
    id: 3,
    name: "Goa",
    image: "https://res.cloudinary.com/dqjmyfsef/image/upload/v1754072742/pexels-fabianwiktor-994605_t4gonp.jpg",
    description: "Relax on pristine beaches, explore Portuguese heritage, and enjoy vibrant nightlife.",
    duration: "3-7 days",
    groupSize: "2-15 people",
    highlights: ["Golden Beaches", "Water Sports", "Colonial Architecture"],
  },
  {
    id: 4,
    name: "Himachal Pradesh",
    image: "https://res.cloudinary.com/dqjmyfsef/image/upload/v1754073401/rishabh-pandoh-m1PFxGQ-5x0-unsplash_z0lq8e.jpg",
    description: "Adventure in the Himalayas with trekking, mountain views, and hill station charm.",
    duration: "6-12 days",
    groupSize: "4-10 people",
    highlights: ["Mountain Trekking", "Shimla & Manali", "Adventure Sports"],
  },
]

const stats = [
  { number: "98%", label: "Customer satisfaction rate from our personalized travel experiences" },
  { number: "500+", label: "Unique destinations crafted with care by our local experts" },
  { number: "4.9/5", label: "Average rating from hundreds of satisfied travelers" },
]

export default function Destinations() {
  return (
    <section id="destinations" className="py-20 bg-gradient-to-b from-orange-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollAnimation animation="fadeInUp">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Popular Destinations</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We specialize in creating tailor-made journeys across India, blending must-see landmarks with hidden gems
              to give you a true sense of this beautiful country.
            </p>
          </div>
        </ScrollAnimation>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {stats.map((stat, index) => (
            <ScrollAnimation key={index} animation="scaleIn" delay={index * 200}>
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2 animate-counter">{stat.number}</div>
                <p className="text-gray-600 text-sm leading-relaxed">{stat.label}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Destinations Grid */}
        <div className="mb-16">
          <ScrollAnimation animation="fadeInUp">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Journey Through India's Best Destinations
            </h3>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {destinations.map((destination, index) => (
              <ScrollAnimation key={destination.id} animation="fadeInUp" delay={index * 150}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group hover:-translate-y-2 transform">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={destination.image || "/placeholder.svg"}
                      alt={destination.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                      {destination.name}
                    </h4>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{destination.description}</p>

                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {destination.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {destination.groupSize}
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="text-xs font-semibold text-gray-700 mb-2">HIGHLIGHTS</div>
                      <div className="flex flex-wrap gap-1">
                        {destination.highlights.map((highlight, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full hover:bg-orange-200 transition-colors"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                    {/*
                    <button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-lg transition-all duration-300 font-semibold hover:shadow-lg transform hover:scale-105">
                      Explore {destination.name}
                    </button>
                    */}
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        {/*
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollAnimation animation="fadeInLeft">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Choosing the right travel partner can make all the difference in your journey.
              </h3>

              <div className="space-y-8">
                <ScrollAnimation animation="fadeInUp" delay={200}>
                  <div className="group hover:bg-orange-50 p-4 rounded-lg transition-all duration-300 hover:shadow-md">
                    <h4 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                      Authenticity
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      Experience the real India through our local connections and authentic cultural immersions that go
                      beyond typical tourist attractions.
                    </p>
                  </div>
                </ScrollAnimation>

                <ScrollAnimation animation="fadeInUp" delay={400}>
                  <div className="group hover:bg-orange-50 p-4 rounded-lg transition-all duration-300 hover:shadow-md">
                    <h4 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                      Expert Knowledge
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      Our team of local experts and travel specialists ensure you discover hidden gems and experience
                      India like a local.
                    </p>
                  </div>
                </ScrollAnimation>

                <ScrollAnimation animation="fadeInUp" delay={600}>
                  <div className="group hover:bg-orange-50 p-4 rounded-lg transition-all duration-300 hover:shadow-md">
                    <h4 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                      Personalized Service
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      Every journey is crafted specifically for you, taking into account your interests, pace, and
                      travel style.
                    </p>
                  </div>
                </ScrollAnimation>

                <ScrollAnimation animation="fadeInUp" delay={800}>
                  <div className="group hover:bg-orange-50 p-4 rounded-lg transition-all duration-300 hover:shadow-md">
                    <h4 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                      Sustainable Tourism
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      We're committed to responsible travel that benefits local communities and preserves India's
                      natural and cultural heritage.
                    </p>
                  </div>
                </ScrollAnimation>
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="fadeInRight">
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl p-8 text-white hover:shadow-2xl transition-all duration-500 hover:scale-105 transform">
                <h4 className="text-2xl font-bold mb-4">Ready to Start Your Indian Adventure?</h4>
                <p className="mb-6 opacity-90">
                  Let our experts create a personalized itinerary that matches your dreams and interests.
                </p>
                <button className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 transform hover:shadow-lg">
                  Get Custom Quote
                </button>
              </div>
            </div>
          </ScrollAnimation>
        </div>
        */}
      </div>
    </section>
  )
}
