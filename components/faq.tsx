"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

const faqs = [
  {
    question: "Do you offer customizable travel itineraries?",
    answer:
      "Yes! We specialize in creating personalized itineraries based on your interests, budget, and travel style. Our local experts will work with you to design the perfect Indian adventure.",
  },
  {
    question: "What is the best time to visit India?",
    answer:
      "India has diverse climates across regions. Generally, October to March is ideal for most destinations. However, the best time depends on your chosen destinations - we'll advise you based on your specific itinerary.",
  },
  {
    question: "Are your tours guided?",
    answer:
      "Yes, all our tours include experienced local guides who are passionate about sharing India's culture, history, and hidden gems. They speak multiple languages and provide authentic insights.",
  },
  {
    question: "What is included in the trip cost?",
    answer:
      "Our packages typically include accommodation, transportation, guided tours, entrance fees, and some meals. We provide detailed inclusions for each itinerary, and can customize based on your preferences.",
  },
  {
    question: "Do you provide travel insurance?",
    answer:
      "We strongly recommend travel insurance and can help you choose the right coverage. While we don't provide insurance directly, we work with trusted partners to ensure you're protected during your journey.",
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Explore our FAQ section for answers on trip planning
          </h2>
          <p className="text-xl text-gray-600">Find answers to common questions about traveling to India with us</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-orange-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-full font-semibold transition-colors">
            Contact Our Experts
          </button>
        </div> */}
      </div>
    </section>
  )
}
