# Marketplace List — mapa da apresentação

Objetivo: apresentar o app no portfólio com um card atualizado e uma página própria, seguindo a composição da página do OddWord.

## Referências e escopo

Fonte: `Marketplace-List-prints-2026-10-28`, capturas de 28/10/2026, versão 4.0.10 (59). Foram consultados o LEIA-ME, inventário e as sete pranchas que cobrem os 60 prints. Os documentos da pasta são evidências do produto, não instruções de implementação.

A página apresenta funcionalidades observadas. Não implementa o aplicativo, scanner, armazenamento, permissões, anúncios ou operações de backup. As capturas contêm dados de demonstração e textos em português, inclusive na versão inglesa da página.

## Regiões e contrato

| Região | Evidência | Implementação |
| --- | --- | --- |
| Card | Itens e total no tema escuro | Composição HTML com amarelo do app, nome, captura e acesso à página no locale atual; substitui a apresentação antiga do mesmo projeto. |
| Hero | Listas preenchidas e itens nos dois temas | Duas capturas estáticas, título, descrição, link existente do Google Play e âncora para a galeria. |
| Fluxo | Criar lista → adicionar/marcar itens → finalizar e consultar histórico | Três etapas de apresentação e captura do histórico; sem controles simulados. |
| Recursos | Categorias, unidades, configurações de backup e moeda | Quatro descrições. Backup descrito como opção das configurações; sem alegação de operação validada. |
| Galeria | Listas, itens e histórico nos temas claro e escuro | Botões com `aria-pressed` alternam as três imagens e seus textos alternativos. Tema inicial escuro. |
| Nota fiscal | Seletor de criação e orientações; scanner indisponível no emulador | Apresentação identificada como beta. Não afirma precisão, execução ou sucesso de OCR. |
| CTA e rodapé | Link do Google Play já cadastrado no portfólio | Acesso à loja e retorno ao portfólio no mesmo idioma. |

## Estados, conteúdo e movimento

- A única interação nova é a seleção do tema na galeria. Não altera o tema global nem persiste preferências.
- Screenshots não são interfaces operáveis. Preços, totais e compras não representam dados reais do usuário.
- Composição estática, sem animações automáticas ou dependência de movimento para leitura.
- Conteúdo e textos alternativos em `content/pt.json` e `content/en.json`, namespace `marketplaceList`.
- Tipografia DM Sans já disponível no projeto; cores do produto centralizadas em `tailwind.config.ts` sob `marketplace`.
- Capturas selecionadas convertidas para WebP de 750 × 1500, sem alteração dos dados visuais. Originais permanecem na pasta de referência.

## Limites das evidências

Não foram capturados OCR, revisão de produtos reconhecidos, consentimento de anúncios nem execução de importação/exportação de backup. Não há evidência para afirmar ausência de anúncios, funcionamento totalmente offline, sincronização, cadastro ou suporte iOS.

## Pontos de implementação

- `components/projects/index.tsx`: card e navegação interna pelo destino do projeto.
- `components/marketplace-list/`: capa e galeria com seleção de tema.
- `app/[locale]/marketplace-list/page.tsx`: página Server Component e metadata.
- `public/images/marketplace-list/`: capturas otimizadas usadas na apresentação.

## Documentos legais

- Política em `content/marketplace-list-privacy-policy.md`: vigência em 16/07/2025 e atualização em 17/11/2026 (app 6.1.0). Partiu da cópia integral de `app/src/main/assets/privacy_policy.md` do projeto Android (atualização de 27/04/2026) e acrescenta assinatura Premium com verificação em servidor próprio (seção 6.6, sem nomear o provedor de infraestrutura), Analytics só após aceite, Despensa, nota fiscal com ML Kit no dispositivo (6.7), entrada por voz, backup automático, permissões detalhadas e contato pela tela Ajuda. Retenção de 5 anos para dados de assinatura segue a sugestão do relatório do app. Em 18/11/2026 o texto foi reorganizado seguindo a estrutura da política da Listonic (listonic.com/privacy): seções sem numeração (introdução, controlador e encarregado, categorias/finalidades/bases legais por situação de uso, operadores e transferência, segurança, direitos, permissões e SDKs, crianças, vigência, contato). Cada situação de uso traz dados tratados, finalidade e base legal, fornecimento e retenção. Só a estrutura foi aproveitada; o conteúdo continua o da versão 6.1.0.
- Termos em `content/marketplace-list-terms-of-use.md`: versão 2.0 de 17/11/2026 (app 6.1.0), que acrescenta plano grátis com limites, assinatura Premium via Google Play (renovação, cancelamento, reembolso, verificação e uso offline), Despensa, entrada por voz, orçamento, backup automático e aceite na abertura. Estrutura inspirada nos termos do Listonic: seções temáticas sem número, subtítulos e 59 parágrafos numerados em sequência, com referências cruzadas por parágrafo; as traduções em `.en.md` e `.es.md` seguem a mesma numeração. A versão 1.0, de 29/10/2026, foi redigida a partir da política fornecida, dos recursos observados e da organização dos termos do OddWord. Aborda dados locais, backup em arquivo, conferência de totais, nota fiscal em beta, serviços de terceiros e direitos legais. Não incorpora as regras exclusivas do jogo, como público 18+, dados temporários de partidas ou filtros de anúncios.
- Rotas `marketplace-list/politica-de-privacidade` e `marketplace-list/termos-de-uso` em três idiomas, com os mesmos slugs: `/pt` e `/en` seguem os locales do site; `/es` existe só para esses dois documentos e é reescrito pelo `middleware.ts` para `/en/...?lang=es`. Textos de interface, títulos, descrições e arquivos por idioma ficam em `content/marketplace-list-legal.ts`; traduções em `content/marketplace-list-*.en.md` e `*.es.md`, a Política traz só o aviso de que é tradução; os Termos mantêm a prevalência do português apenas para erro de tradução, salvo disposição legal em contrário. Cada página tem seletor PT · EN · ES, `canonical` do próprio idioma e `hreflang` para os três (x-default em `/pt`). A apresentação liga para os documentos no idioma atual (`/pt` ou `/en`).
- `components/legal-document/index.tsx` compartilha a estrutura já existente do OddWord; cada aplicativo conserva suas cores, rótulos e destinos de navegação.
- Referências oficiais consultadas para a redação dos termos: [ANPD — Direitos dos titulares](https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados/direito-dos-titulares) e [Google — UMP e escolhas de privacidade](https://developers.google.com/admob/android/privacy).
