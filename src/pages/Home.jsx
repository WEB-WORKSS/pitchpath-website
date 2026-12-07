import {
  AiSection, AwsSection, BuiltFor, ClosingCta, ComparisonTable, FaqSection, FeaturesSection, Hero, Highlights, HowItWorksSection,
  PricingSection, ProblemSolution, Roadmap, SafeguardsSummary, SegmentCards, TeamSection,
} from '../components/sections/Sections.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <BuiltFor />
      <Highlights />
      <ProblemSolution />
      <FeaturesSection />
      <HowItWorksSection />
      <SegmentCards />
      <ComparisonTable />
      <AiSection />
      <SafeguardsSummary />
      <AwsSection />
      <Roadmap />
      <PricingSection />
      <FaqSection />
      <TeamSection />
      <ClosingCta />
    </>
  )
}
