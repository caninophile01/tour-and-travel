import Image from "next/image"
import { Award, Users, Globe, Heart, Shield, Star } from "lucide-react"
import ScrollAnimation from "./scroll-animation"

const values = [
  {
    icon: Heart,
    title: "Passion for India",
    description:
      "We are deeply passionate about showcasing the incredible beauty, culture, and heritage of India to travelers from around the world.",
  },
  {
    icon: Users,
    title: "Local Expertise",
    description:
      "Our team consists of local experts who know India inside out, ensuring authentic experiences and hidden gems in every journey.",
  },
  {
    icon: Shield,
    title: "Trust & Safety",
    description:
      "Your safety and comfort are our top priorities. We maintain the highest standards of service and safety protocols.",
  },
  {
    icon: Globe,
    title: "Sustainable Tourism",
    description:
      "We believe in responsible travel that benefits local communities and preserves India's natural and cultural heritage.",
  },
]

const achievements = [
  {
    icon: Award,
    number: "15+",
    title: "Years of Excellence",
    description: "Serving travelers with dedication",
  },
  {
    icon: Users,
    number: "10,000+",
    title: "Happy Travelers",
    description: "From over 50 countries worldwide",
  },
  {
    icon: Star,
    number: "4.9/5",
    title: "Customer Rating",
    description: "Based on verified reviews",
  },
  {
    icon: Globe,
    number: "500+",
    title: "Destinations",
    description: "Across incredible India",
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollAnimation animation="fadeInUp">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About Desi Tour & Travels</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your trusted partner in discovering the incredible diversity and beauty of India through authentic,
              personalized travel experiences.
            </p>
          </div>
        </ScrollAnimation>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <ScrollAnimation animation="fadeInLeft">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h3>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2008 with a simple yet powerful vision: to share the magic of India with travelers from
                  around the world. What started as a small family business has grown into one of India's most trusted
                  travel companies, but our core values remain unchanged.
                </p>
                <p>
                  We believe that travel is more than just visiting places – it's about creating connections,
                  understanding cultures, and making memories that last a lifetime. Every journey we craft is designed
                  to give you an authentic taste of India's rich heritage, diverse landscapes, and warm hospitality.
                </p>
                <p>
                  Our team of passionate travel experts, local guides, and cultural ambassadors work tirelessly to
                  ensure that your Indian adventure exceeds your expectations and touches your heart.
                </p>
              </div>

              <div className="mt-8">
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Our Mission</h4>
                <p className="text-gray-600 leading-relaxed">
                  To create transformative travel experiences that showcase the authentic beauty of India while
                  supporting local communities and preserving our cultural heritage for future generations.
                </p>
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="fadeInRight">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/about-team.png"
                  alt="Bharat Tours team with traditional Indian architecture background"
                  width={600}
                  height={400}
                  className="object-cover w-full h-96 hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Floating Achievement Card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 transform">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-100 p-3 rounded-full">
                    <Award className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">15+</div>
                    <div className="text-sm text-gray-600">Years of Excellence</div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>

        {/* Values Section */}
        <ScrollAnimation animation="fadeInUp">
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <ScrollAnimation key={index} animation="scaleIn" delay={index * 150}>
                  <div className="text-center group hover:bg-orange-50 p-6 rounded-xl transition-all duration-300 hover:shadow-lg">
                    <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-200 transition-colors">
                      <value.icon className="h-8 w-8 text-orange-600" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                      {value.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed text-sm">{value.description}</p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </ScrollAnimation>

        {/* Achievements */}
        <ScrollAnimation animation="fadeInUp">
          <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl p-8 md:p-12 text-white">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4">Our Achievements</h3>
              <p className="text-orange-100 text-lg">
                Numbers that reflect our commitment to excellence and customer satisfaction
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {achievements.map((achievement, index) => (
                <ScrollAnimation key={index} animation="fadeInUp" delay={index * 100}>
                  <div className="text-center group">
                    <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors">
                      <achievement.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold mb-2 animate-counter">{achievement.number}</div>
                    <div className="text-lg font-semibold mb-1">{achievement.title}</div>
                    <div className="text-orange-100 text-sm">{achievement.description}</div>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
