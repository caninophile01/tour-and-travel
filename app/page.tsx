import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import About from "@/components/about"
import Destinations from "@/components/destinations"
import Experiences from "@/components/experiences"
import Gallery from "@/components/gallery"
import FAQ from "@/components/faq"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Destinations />
      <Experiences />
      <Gallery />
      <FAQ />
      <ContactForm />
      <Footer />
    </main>
  )
}
