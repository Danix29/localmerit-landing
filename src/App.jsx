import HeroSection from './components/HeroSection.jsx'
import DeviceShowcase from './components/DeviceShowcase.jsx'
import FooterCTA from './components/FooterCTA.jsx'

/**
 * Raíz de la landing de LocalMérit: hero → showcase de dispositivos → CTA
 * final de captura de email (landmark footer).
 */
export default function App() {
  return (
    <>
      <main>
        <HeroSection />
        <DeviceShowcase />
      </main>
      <FooterCTA />
    </>
  )
}
