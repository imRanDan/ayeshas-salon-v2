import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import CallToAction from '@/components/CallToAction'
import Stylers from '@/components/Stylers'
import CouponBanner from '@/components/CouponBanner'
import Lookbook from '@/components/Lookbook'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <CallToAction />
      <Stylers />
      <CouponBanner />
      <Lookbook />
      <Footer />
    </main>
  )
}

