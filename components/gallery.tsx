"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react"
import ScrollAnimation from "./scroll-animation"

const allGalleryImages = [
  // Initial 6 images (visible on page)
  {
    src: "https://res.cloudinary.com/dqjmyfsef/image/upload/v1754078563/pexels-chanwalrus-958545_id5xze.jpg",
    alt: "Colorful Indian street food and aromatic spices",
    title: "Culinary Delights",
    category: "Food & Culture",
  },
  {
    src: "https://res.cloudinary.com/dqjmyfsef/image/upload/v1754078619/saktheeswaran-govindarajan-yCIcDyKm440-unsplash_d5hpgn.jpg",
    alt: "Traditional Indian classical dance performance",
    title: "Cultural Performances",
    category: "Arts & Culture",
  },
  {
    src: "https://res.cloudinary.com/dqjmyfsef/image/upload/v1754078670/pexels-stijn-dijkstra-1306815-15828318_ig69qt.jpg",
    alt: "Beautiful ancient Indian temple architecture",
    title: "Sacred Architecture",
    category: "Heritage",
  },
  {
    src: "https://res.cloudinary.com/dqjmyfsef/image/upload/v1754078732/pexels-subbunoir-318238_dggehf.jpg",
    alt: "Vibrant Indian festival celebration with colors",
    title: "Vibrant Festivals",
    category: "Festivals",
  },
  {
    src: "https://res.cloudinary.com/dqjmyfsef/image/upload/v1754078955/trison-thomas-XJapZPU5o68-unsplash_bi5lca.jpg",
    alt: "Traditional Indian handicrafts and colorful textiles",
    title: "Artisan Crafts",
    category: "Crafts",
  },
  {
    src: "https://res.cloudinary.com/dqjmyfsef/image/upload/v1754079238/gautam-arora-dCnHbVhM2w8-unsplash_ntrzld.jpg",
    alt: "Majestic Indian wildlife including tigers and elephants",
    title: "Wildlife Encounters",
    category: "Nature",
  },
  // Additional images (shown in modal)
  {
    src: "https://res.cloudinary.com/dqjmyfsef/image/upload/v1754079301/arpan-sharma-nwXKR4isc_k-unsplash_qasiue.jpg",
    alt: "Taj Mahal at golden sunrise with reflection",
    title: "Taj Mahal Sunrise",
    category: "Heritage",
  },
  {
    src: "/images/kerala-backwaters.png",
    alt: "Serene Kerala backwaters with traditional houseboat",
    title: "Kerala Backwaters",
    category: "Nature",
  },
  {
    src: "/images/rajasthan-palace.png",
    alt: "Magnificent Rajasthan palace with intricate architecture",
    title: "Royal Palaces",
    category: "Heritage",
  },
  {
    src: "/images/himalayan-peaks.png",
    alt: "Snow-capped Himalayan mountain peaks",
    title: "Himalayan Majesty",
    category: "Nature",
  },
  {
    src: "/images/goa-beaches.png",
    alt: "Pristine Goa beaches with golden sand",
    title: "Golden Beaches",
    category: "Nature",
  },
  {
    src: "/images/indian-market.png",
    alt: "Bustling Indian market with colorful goods",
    title: "Local Markets",
    category: "Culture",
  },
  {
    src: "/images/yoga-meditation.png",
    alt: "Peaceful yoga and meditation session in India",
    title: "Spiritual Journey",
    category: "Wellness",
  },
  {
    src: "/images/indian-textiles.png",
    alt: "Beautiful Indian textiles and fabrics",
    title: "Traditional Textiles",
    category: "Crafts",
  },
  {
    src: "/images/spice-plantation.png",
    alt: "Lush spice plantation in Kerala hills",
    title: "Spice Gardens",
    category: "Nature",
  },
  {
    src: "/images/desert-safari.png",
    alt: "Camel safari in Rajasthan desert at sunset",
    title: "Desert Adventures",
    category: "Adventure",
  },
  {
    src: "/images/indian-wedding.png",
    alt: "Traditional Indian wedding ceremony",
    title: "Wedding Celebrations",
    category: "Culture",
  },
  {
    src: "/images/ayurveda-spa.png",
    alt: "Traditional Ayurvedic spa treatment",
    title: "Ayurvedic Wellness",
    category: "Wellness",
  },
]

const initialImages = allGalleryImages.slice(0, 6)

export default function Gallery() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const openModal = (index = 0) => {
    setCurrentImageIndex(index)
    setIsModalOpen(true)
    document.body.style.overflow = "hidden" // Prevent background scrolling
  }

  const closeModal = () => {
    setIsModalOpen(false)
    document.body.style.overflow = "unset" // Restore scrolling
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allGalleryImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allGalleryImages.length) % allGalleryImages.length)
  }

  const goToImage = (index: number) => {
    setCurrentImageIndex(index)
  }

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") nextImage()
    if (e.key === "ArrowLeft") prevImage()
    if (e.key === "Escape") closeModal()
  }

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation animation="fadeInUp">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Discover India's Landscapes, Culture, and Moments in Photos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From bustling markets to serene temples, from majestic palaces to pristine beaches - experience the visual
              journey through incredible India.
            </p>
          </div>
        </ScrollAnimation>

        {/* Initial Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {initialImages.map((image, index) => (
            <ScrollAnimation key={index} animation="scaleIn" delay={index * 100}>
              <div
                className="group relative overflow-hidden rounded-2xl aspect-square hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 transform cursor-pointer"
                onClick={() => openModal(index)}
              >
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

                {/* Zoom Icon */}
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <ZoomIn className="h-5 w-5 text-white" />
                </div>

                {/* Image Info */}
                <div className="absolute inset-0 flex items-end opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <div className="p-6 text-white">
                    <h3 className="text-xl font-semibold mb-1">{image.title}</h3>
                    <p className="text-orange-200 text-sm">{image.category}</p>
                  </div>
                </div>

                {/* Hover overlay effect */}
                <div className="absolute inset-0 bg-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* View Full Gallery Button */}
        <ScrollAnimation animation="fadeInUp" delay={600}>
          <div className="text-center mt-12">
            <button
              onClick={() => openModal(0)}
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105 flex items-center gap-2 mx-auto"
            >
              View Full Gallery
              <span className="bg-orange-500 text-white text-sm px-2 py-1 rounded-full">{allGalleryImages.length}</span>
            </button>
          </div>
        </ScrollAnimation>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          {/* Close Button */}
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 z-60 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full p-3 text-white transition-all duration-300 hover:scale-110"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Navigation Buttons */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-60 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full p-3 text-white transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-60 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full p-3 text-white transition-all duration-300 hover:scale-110"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Main Image */}
          <div className="relative max-w-4xl max-h-[80vh] w-full h-full flex items-center justify-center">
            <div className="relative w-full h-full">
              <Image
                src={allGalleryImages[currentImageIndex].src || "/placeholder.svg"}
                alt={allGalleryImages[currentImageIndex].alt}
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Image Info */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center text-white">
            <h3 className="text-2xl font-bold mb-2">{allGalleryImages[currentImageIndex].title}</h3>
            <p className="text-orange-200 mb-1">{allGalleryImages[currentImageIndex].category}</p>
            <p className="text-gray-300 text-sm">
              {currentImageIndex + 1} of {allGalleryImages.length}
            </p>
          </div>

          {/* Thumbnail Navigation */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 max-w-full overflow-x-auto px-4">
            {allGalleryImages.map((image, index) => (
              <button
                key={index}
                onClick={() => goToImage(index)}
                className={`relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 transition-all duration-300 ${
                  index === currentImageIndex ? "ring-2 ring-orange-400 scale-110" : "opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
              </button>
            ))}
          </div>

          {/* Click outside to close */}
          <div className="absolute inset-0 -z-10" onClick={closeModal} />
        </div>
      )}
    </section>
  )
}
