"use client"

import { useState } from "react"
import { submitContactForm } from "@/app/actions"
import { Send, CheckCircle, AlertCircle } from "lucide-react"
import ScrollAnimation from "./scroll-animation"

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const result = await submitContactForm(formData)

      if (result.success) {
        setSubmitStatus("success")
        setMessage("Thank you! Your message has been sent successfully. We'll get back to you soon.")
        // Reset form
        const form = document.getElementById("contact-form") as HTMLFormElement
        form?.reset()
      } else {
        setSubmitStatus("error")
        setMessage(result.error || "Something went wrong. Please try again.")
      }
    } catch (error) {
      setSubmitStatus("error")
      setMessage("Failed to send message. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation animation="fadeInUp">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Plan Your Dream Trip to India</h2>
            <p className="text-xl text-gray-600">
              Get in touch with our travel experts to create your perfect Indian adventure
            </p>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animation="scaleIn" delay={300}>
          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-500">
            <form id="contact-form" action={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ScrollAnimation animation="fadeInLeft" delay={400}>
                  <div className="group">
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-semibold text-gray-700 mb-2 group-focus-within:text-orange-600 transition-colors"
                    >
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 hover:border-orange-300"
                      placeholder="Enter your first name"
                    />
                  </div>
                </ScrollAnimation>

                <ScrollAnimation animation="fadeInRight" delay={400}>
                  <div className="group">
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-semibold text-gray-700 mb-2 group-focus-within:text-orange-600 transition-colors"
                    >
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 hover:border-orange-300"
                      placeholder="Enter your last name"
                    />
                  </div>
                </ScrollAnimation>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ScrollAnimation animation="fadeInLeft" delay={500}>
                  <div className="group">
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700 mb-2 group-focus-within:text-orange-600 transition-colors"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 hover:border-orange-300"
                      placeholder="Enter your email"
                    />
                  </div>
                </ScrollAnimation>

                <ScrollAnimation animation="fadeInRight" delay={500}>
                  <div className="group">
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-gray-700 mb-2 group-focus-within:text-orange-600 transition-colors"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 hover:border-orange-300"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </ScrollAnimation>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ScrollAnimation animation="fadeInLeft" delay={600}>
                  <div className="group">
                    <label
                      htmlFor="destination"
                      className="block text-sm font-semibold text-gray-700 mb-2 group-focus-within:text-orange-600 transition-colors"
                    >
                      Preferred Destination
                    </label>
                    <select
                      id="destination"
                      name="destination"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 hover:border-orange-300"
                    >
                      <option value="">Select a destination</option>
                      <option value="rajasthan">Rajasthan</option>
                      <option value="kerala">Kerala</option>
                      <option value="goa">Goa</option>
                      <option value="himachal">Himachal Pradesh</option>
                      <option value="golden-triangle">Golden Triangle</option>
                      <option value="south-india">South India</option>
                      <option value="north-india">North India</option>
                      <option value="custom">Custom Itinerary</option>
                    </select>
                  </div>
                </ScrollAnimation>

                <ScrollAnimation animation="fadeInRight" delay={600}>
                  <div className="group">
                    <label
                      htmlFor="travelDate"
                      className="block text-sm font-semibold text-gray-700 mb-2 group-focus-within:text-orange-600 transition-colors"
                    >
                      Preferred Travel Date
                    </label>
                    <input
                      type="date"
                      id="travelDate"
                      name="travelDate"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 hover:border-orange-300"
                    />
                  </div>
                </ScrollAnimation>
              </div>

              <ScrollAnimation animation="fadeInUp" delay={700}>
                <div className="group">
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-gray-700 mb-2 group-focus-within:text-orange-600 transition-colors"
                  >
                    Tell us about your dream trip *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 resize-none hover:border-orange-300"
                    placeholder="Describe your ideal Indian adventure, interests, group size, budget range, or any special requirements..."
                  />
                </div>
              </ScrollAnimation>

              {/* Status Messages */}
              {submitStatus === "success" && (
                <ScrollAnimation animation="fadeIn">
                  <div className="flex items-center gap-2 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 animate-pulse">
                    <CheckCircle className="h-5 w-5" />
                    <span>{message}</span>
                  </div>
                </ScrollAnimation>
              )}

              {submitStatus === "error" && (
                <ScrollAnimation animation="fadeIn">
                  <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 animate-pulse">
                    <AlertCircle className="h-5 w-5" />
                    <span>{message}</span>
                  </div>
                </ScrollAnimation>
              )}

              <ScrollAnimation animation="fadeInUp" delay={800}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg transform hover:scale-105 disabled:scale-100"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-5 w-5" />
                    </>
                  )}
                </button>
              </ScrollAnimation>
            </form>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
