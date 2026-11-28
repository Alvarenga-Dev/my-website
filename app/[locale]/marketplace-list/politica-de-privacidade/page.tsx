import { generateMarketplaceLegalMetadata, MarketplaceLegalPage, type MarketplaceLegalPageProps } from '@/components/marketplace-list/legal-document'

export const generateMetadata = (props: MarketplaceLegalPageProps) => generateMarketplaceLegalMetadata('privacy', props)

export default function PrivacyPolicyPage(props: MarketplaceLegalPageProps) {
  return <MarketplaceLegalPage documentType="privacy" {...props} />
}
