import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { Metadata } from 'next'
import { LegalDocument as ProductLegalDocument } from '@/components/legal-document'
import {
  getMarketplaceLegalHref,
  marketplaceLegalCopy,
  marketplaceLegalLanguages,
  resolveMarketplaceLegalLanguage,
  type MarketplaceLegalDocumentType
} from '@/content/marketplace-list-legal'

export type MarketplaceLegalPageProps = {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ lang?: string | string[] }>
}

const resolveLanguage = async ({ params, searchParams }: MarketplaceLegalPageProps) => {
  const [{ locale }, { lang }] = await Promise.all([params, searchParams])
  return resolveMarketplaceLegalLanguage(locale, lang)
}

export const generateMarketplaceLegalMetadata = async (documentType: MarketplaceLegalDocumentType, props: MarketplaceLegalPageProps): Promise<Metadata> => {
  const language = await resolveLanguage(props)
  const documentCopy = marketplaceLegalCopy[language].documents[documentType]
  return {
    metadataBase: new URL('https://www.alvarenga.dev'),
    title: documentCopy.title,
    description: documentCopy.description,
    alternates: {
      canonical: getMarketplaceLegalHref(language, documentType),
      languages: {
        ...Object.fromEntries(marketplaceLegalLanguages.map((code) => [marketplaceLegalCopy[code].htmlLang, getMarketplaceLegalHref(code, documentType)])),
        'x-default': getMarketplaceLegalHref('pt', documentType)
      }
    },
    robots: { index: true, follow: true }
  }
}

export const MarketplaceLegalPage = async ({ documentType, ...props }: MarketplaceLegalPageProps & { documentType: MarketplaceLegalDocumentType }) => {
  const language = await resolveLanguage(props)
  const languageCopy = marketplaceLegalCopy[language]
  const documentCopy = languageCopy.documents[documentType]
  const markdown = await readFile(join(process.cwd(), documentCopy.file), 'utf8')
  const languageLinks = marketplaceLegalLanguages.map((code) => ({
    href: getMarketplaceLegalHref(code, documentType),
    label: marketplaceLegalCopy[code].shortLabel,
    name: marketplaceLegalCopy[code].languageName,
    lang: marketplaceLegalCopy[code].htmlLang,
    current: code === language
  }))

  return (
    <ProductLegalDocument
      markdown={markdown}
      updatedAt={documentCopy.updatedAt}
      productName="Marketplace List"
      backHref="/marketplace-list"
      backLocale={language === 'pt' ? 'pt' : 'en'}
      backLabel={languageCopy.backLabel}
      contentsLabel={languageCopy.contentsLabel}
      lang={languageCopy.htmlLang}
      languageName={languageCopy.languageName}
      languageNavLabel={languageCopy.languageNavLabel}
      languageLinks={languageLinks}
      theme="marketplace"
    />
  )
}
