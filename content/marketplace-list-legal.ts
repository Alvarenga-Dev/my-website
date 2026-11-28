// Legal documents of the Marketplace List app. Portuguese and English follow the site locales;
// Spanish is served only for these documents at /es/marketplace-list/* (see middleware.ts).

export const marketplaceLegalLanguages = ['pt', 'en', 'es'] as const
export type MarketplaceLegalLanguage = (typeof marketplaceLegalLanguages)[number]
export type MarketplaceLegalDocumentType = 'privacy' | 'terms'

export const marketplaceLegalPaths: Record<MarketplaceLegalDocumentType, string> = {
  privacy: 'politica-de-privacidade',
  terms: 'termos-de-uso'
}

type MarketplaceLegalDocumentCopy = {
  file: string
  title: string
  description: string
  updatedAt: string
}

type MarketplaceLegalLanguageCopy = {
  htmlLang: string
  shortLabel: string
  languageName: string
  languageNavLabel: string
  backLabel: string
  contentsLabel: string
  documents: Record<MarketplaceLegalDocumentType, MarketplaceLegalDocumentCopy>
}

export const marketplaceLegalCopy: Record<MarketplaceLegalLanguage, MarketplaceLegalLanguageCopy> = {
  pt: {
    htmlLang: 'pt-BR',
    shortLabel: 'PT',
    languageName: 'Português (Brasil)',
    languageNavLabel: 'Idioma do documento',
    backLabel: 'Voltar ao Marketplace List',
    contentsLabel: 'Nesta página',
    documents: {
      privacy: {
        file: 'content/marketplace-list-privacy-policy.md',
        title: 'Política de Privacidade | Marketplace List',
        description: 'Política de Privacidade do aplicativo Lista de Compras (Marketplace List), atualizada em 17 de novembro de 2026.',
        updatedAt: 'Última atualização: 17 de novembro de 2026'
      },
      terms: {
        file: 'content/marketplace-list-terms-of-use.md',
        title: 'Termos de Uso | Marketplace List',
        description: 'Termos de Uso do aplicativo Lista de Compras (Marketplace List), vigentes a partir de 17 de novembro de 2026.',
        updatedAt: 'Última atualização: 17 de novembro de 2026'
      }
    }
  },
  en: {
    htmlLang: 'en',
    shortLabel: 'EN',
    languageName: 'English',
    languageNavLabel: 'Document language',
    backLabel: 'Back to Marketplace List',
    contentsLabel: 'On this page',
    documents: {
      privacy: {
        file: 'content/marketplace-list-privacy-policy.en.md',
        title: 'Privacy Policy | Marketplace List',
        description: 'Privacy Policy of the Lista de Compras (Marketplace List) app, updated on November 17, 2026.',
        updatedAt: 'Last updated: November 17, 2026'
      },
      terms: {
        file: 'content/marketplace-list-terms-of-use.en.md',
        title: 'Terms of Use | Marketplace List',
        description: 'Terms of Use of the Lista de Compras (Marketplace List) app, effective as of November 17, 2026.',
        updatedAt: 'Last updated: November 17, 2026'
      }
    }
  },
  es: {
    htmlLang: 'es',
    shortLabel: 'ES',
    languageName: 'Español',
    languageNavLabel: 'Idioma del documento',
    backLabel: 'Volver a Marketplace List',
    contentsLabel: 'En esta página',
    documents: {
      privacy: {
        file: 'content/marketplace-list-privacy-policy.es.md',
        title: 'Política de Privacidad | Marketplace List',
        description: 'Política de Privacidad de la aplicación Lista de Compras (Marketplace List), actualizada el 17 de noviembre de 2026.',
        updatedAt: 'Última actualización: 17 de noviembre de 2026'
      },
      terms: {
        file: 'content/marketplace-list-terms-of-use.es.md',
        title: 'Términos de Uso | Marketplace List',
        description: 'Términos de Uso de la aplicación Lista de Compras (Marketplace List), vigentes desde el 17 de noviembre de 2026.',
        updatedAt: 'Última actualización: 17 de noviembre de 2026'
      }
    }
  }
}

export const getMarketplaceLegalHref = (language: MarketplaceLegalLanguage, documentType: MarketplaceLegalDocumentType) =>
  `/${language}/marketplace-list/${marketplaceLegalPaths[documentType]}`

// The site locale is pt or en; /es requests are rewritten to /en with ?lang=es.
export const resolveMarketplaceLegalLanguage = (locale: string, requestedLanguage?: string | string[]): MarketplaceLegalLanguage => {
  if (requestedLanguage === 'es') return 'es'
  return locale === 'en' ? 'en' : 'pt'
}
