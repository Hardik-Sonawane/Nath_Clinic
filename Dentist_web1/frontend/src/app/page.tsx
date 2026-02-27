import About from '@/components/About'
import BookAppointment from '@/components/BookAppointment'
import Contact from '@/components/Contact'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import Gallery from '@/components/Gallery'
import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import Promotions from '@/components/Promotions'
import Results from '@/components/Results'
import Services from '@/components/Services'
import Testimonials from '@/components/Testimonials'
import WhyUs from '@/components/WhyUs'

export default function Home() {
    return (
        <main>
            <Navbar />
            <Hero />
            <About />
            <Services />
            <BookAppointment />
            <Gallery />
            <Results />
            <Testimonials />
            <WhyUs />
            <FAQ />
            <Promotions />
            <Contact />
            <Footer />
        </main>
    )
}
