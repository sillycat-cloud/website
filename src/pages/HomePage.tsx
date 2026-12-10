import Hero from '../components/Hero'
import PipesDiagram from '../components/PipesDiagram'
import DiscordCTA from '../components/DiscordCTA'
import FAQ from '../components/FAQ'
import { PfpCredit } from '../components/FooterBits'
import { usePageTitle } from '../hooks/usePageTitle'

export default function HomePage() {
  usePageTitle()
  return (
    <>
      <Hero />
      <div id="what">
        <PipesDiagram />
      </div>
      <DiscordCTA />
      <FAQ />
      <PfpCredit />
    </>
  )
}
