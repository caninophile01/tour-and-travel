import Link from "next/link"
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      

      {/* Main Footer */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <MapPin className="h-8 w-8 text-orange-500" />
                <span className="text-2xl font-bold">Desi Tour & Travels</span>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Discover the incredible diversity of India through our carefully curated tours that blend ancient
                heritage with modern comfort.
              </p>
              <div className="flex space-x-4">
                <Link href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <Facebook className="h-6 w-6" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <Instagram className="h-6 w-6" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <Twitter className="h-6 w-6" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <Youtube className="h-6 w-6" />
                </Link>
              </div>
            </div>

            {/* Destinations */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Popular Destinations</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                    Rajasthan Tours
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                    Kerala Backwaters
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                    Goa Beaches
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                    Himachal Adventures
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                    Golden Triangle
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                    South India
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Our Services</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                    Custom Itineraries
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                    Group Tours
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                    Luxury Travel
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                    Adventure Tours
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                    Cultural Experiences
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                    Spiritual Journeys
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">123 Travel Street</p>
                    <p className="text-gray-300">New Delhi, India 110001</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-orange-500 flex-shrink-0" />
                  <p className="text-gray-300">+91 98765 43210</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-orange-500 flex-shrink-0" />
                  <p className="text-gray-300">info@bharattours.com</p>
                </div>
              </div>

              <div className="mt-6">
                <h5 className="font-semibold mb-3">Office Hours</h5>
                <p className="text-gray-300 text-sm">Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p className="text-gray-300 text-sm">Saturday: 10:00 AM - 4:00 PM</p>
                <p className="text-gray-300 text-sm">Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Bharat Tours & Travels. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#" className="text-gray-400 hover:text-orange-500 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-orange-500 text-sm transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-gray-400 hover:text-orange-500 text-sm transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
