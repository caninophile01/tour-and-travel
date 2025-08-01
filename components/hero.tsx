import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import ScrollAnimation from "./scroll-animation"

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://res.cloudinary.com/dqjmyfsef/image/upload/v1754073690/jannes-jacobs-KRIGA7iUN08-unsplash_ywf35g.jpg"
          alt="Beautiful Taj Mahal at sunset with Indian landscape"
          fill
          className="object-cover animate-ken-burns"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/50" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-orange-400 rounded-full animate-float opacity-60"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-yellow-400 rounded-full animate-float-delayed opacity-40"></div>
        <div className="absolute bottom-32 left-20 w-1 h-1 bg-red-400 rounded-full animate-float opacity-50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <ScrollAnimation animation="fadeInUp" delay={300}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-text-shimmer bg-gradient-to-r from-white via-orange-200 to-white bg-clip-text text-transparent bg-[length:200%_100%]">
            Discover India
          </h1>
        </ScrollAnimation>

        <ScrollAnimation animation="fadeInUp" delay={600}>
          <p className="text-xl md:text-2xl mb-8 font-light max-w-3xl mx-auto leading-relaxed">
            A Journey of Tradition, Spirituality, and Natural Beauty
          </p>
        </ScrollAnimation>

        <ScrollAnimation animation="fadeInUp" delay={900}>
          <p className="text-lg mb-12 opacity-90 max-w-2xl mx-auto">
            Experience the incredible diversity of India through our carefully curated tours that blend ancient heritage
            with modern comfort.
          </p>
        </ScrollAnimation>

        <ScrollAnimation animation="fadeInUp" delay={1200}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 flex items-center gap-2 group hover:scale-105 hover:shadow-2xl transform">
              
              <Link href="#destinations">
                View Destinations
              </Link>
              
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            {/*
            <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 transform">
              View Destinations
            </button>
            */}
          </div>
        </ScrollAnimation>
      </div>

      {/* Scroll Indicator */}
      {/*
      <ScrollAnimation animation="fadeIn" delay={1500}>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </ScrollAnimation>
      */}
    </section>
  )
}
