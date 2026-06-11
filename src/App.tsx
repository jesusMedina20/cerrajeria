import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Differentials from './components/Differentials'
import HowItWorks from './components/HowItWorks'
import Coverage from './components/Coverage'
import CoverageMap from './components/CoverageMap'
import B2B from './components/B2B'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'
import SectionDivider from './components/SectionDivider'
import ScrollGlow from './components/ScrollGlow'

export default function App() {
  return (
    <>
      <ScrollGlow />
      <Navbar />
      <main className="relative z-10">
        <Hero />


        <SectionDivider fill="text-navy-950" variant="double-sine" />
        <Services />


        <Differentials />


        <HowItWorks />


        <Coverage />


        <CoverageMap />

        <B2B />

        <SectionDivider fill="text-navy-950" variant="sine" />
        <Testimonials />


        <CTA />


      </main>
      <Footer />
    </>
  )
}
