import { generateMarketplaceLegalMetadata, MarketplaceLegalPage, type MarketplaceLegalPageProps } from '@/components/marketplace-list/legal-document'

export const generateMetadata = (props: MarketplaceLegalPageProps) => generateMarketplaceLegalMetadata('terms', props)

export default function TermsOfUsePage(props: MarketplaceLegalPageProps) {
  return <MarketplaceLegalPage documentType="terms" {...props} />
}
