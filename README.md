# Template base — Landing page para negócios locais (Astro)

Template reutilizável da agência para os pacotes **Web Start** e **Web Growth**:
landing page de uma página, mobile-first, sem JavaScript no navegador, com SEO
on-page, SEO local (JSON-LD `LocalBusiness`), cabeçalhos de segurança e aviso de
privacidade.

> **Status:** versão 0.1 (primeira versão). Todo texto marcado com `[PENDENTE]`
> é demonstração e deve ser trocado por dados confirmados pelo cliente.

## Tecnologias

| Item | Versão | Por quê |
|---|---|---|
| Node.js | ≥ 22.23.4 | Exigência do Astro 7 |
| Astro | 7.x | Gera HTML estático, rápido e barato de hospedar |
| @astrojs/sitemap | 3.x | Sitemap XML automático (só em produção) |
| TypeScript + @astrojs/check | dev | Acusa campo faltando no arquivo do cliente |

Sem framework de UI, sem CSS externo, sem fontes externas, sem analytics.

## Como usar em um novo cliente

1. Copie esta pasta para `clientes/<nome-do-cliente>/` (ou crie um repositório a partir dela).
2. `npm install`
3. `cp .env.example .env` e ajuste os valores.
4. Edite **`src/data/site.ts`** com os dados do briefing. É o único arquivo de conteúdo.
5. Edite **`src/styles/tokens.css`** com as cores da marca (confira o contraste).
6. Troque as imagens:
   - `src/assets/hero.jpg` — foto real e autorizada (mín. 1600 px de largura). O Astro gera AVIF/WebP e tamanhos.
   - `public/og-image.png` — imagem de compartilhamento 1200×630.
   - `public/favicon.svg` — ícone da marca.
7. `npm run dev` e abra http://localhost:4321
8. Antes de publicar: `npm run validar` (veja abaixo).

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor local com recarga automática |
| `npm run build` | Gera o site estático em `dist/` |
| `npm run preview` | Serve o `dist/` localmente, como em produção |
| `npm run check` | Verificação de tipos (erros no `site.ts`, componentes) |
| `npm run check:conteudo` | Procura `[PENDENTE]`, dados de exemplo, H1 duplicado, JSON-LD inválido, script/style inline |
| `npm run validar` | `check` + `build` + `check:conteudo` |

`check:conteudo` só **avisa** em homologação. Com `PUBLIC_INDEXAVEL=true` ele **falha**
se houver pendência, para impedir publicar conteúdo de demonstração.

## Variáveis de ambiente

| Nome | Exemplo | Uso |
|---|---|---|
| `PUBLIC_SITE_URL` | `https://www.cliente.com.br` | Canonical, Open Graph, sitemap, JSON-LD |
| `PUBLIC_INDEXAVEL` | `true` / `false` | Só `true` em produção. Fora disso: `noindex` + `robots.txt` com `Disallow: /` e sem sitemap |

Variáveis `PUBLIC_*` vão para o HTML público: **nunca** coloque segredos nelas.
Este template não usa nenhum segredo.

## Estrutura

```text
├── public/
│   ├── _headers           # Cabeçalhos de segurança (Netlify / Cloudflare Pages)
│   ├── favicon.svg
│   └── og-image.png
├── scripts/check-conteudo.mjs
├── src/
│   ├── assets/hero.jpg    # Imagem principal (otimizada no build)
│   ├── components/        # Blocos reutilizáveis (ver tabela abaixo)
│   ├── data/
│   │   ├── site.ts        # ← CONTEÚDO DO CLIENTE
│   │   └── tipos.ts       # Formato esperado do site.ts
│   ├── layouts/Base.astro # <head>: SEO, OG, robots, canonical, JSON-LD
│   ├── lib/               # Links de contato, horários, schema
│   ├── pages/             # index, privacidade, 404, robots.txt
│   └── styles/            # tokens.css (marca) + global.css
├── astro.config.mjs
├── vercel.json            # Cabeçalhos de segurança + cache (Vercel)
└── .env.example
```

### Componentes

| Componente | Função |
|---|---|
| `Header` | Marca, navegação por âncoras, CTA. Sem JS; no celular a navegação vira linha rolável |
| `Hero` | H1, subtítulo, CTA principal, imagem LCP com prioridade |
| `Secao` | Wrapper de seção (id, H2, intro, fundo alternado) |
| `ListaCartoes` | Grade de cartões (serviços, diferenciais) |
| `Processo` | Passos numerados |
| `Depoimentos` | Só aparece se houver depoimentos reais e autorizados |
| `Faq` | `<details>` acessível, sem JS |
| `Contato` | NAP, horários, área atendida, rota no mapa (link, sem embed) |
| `BotaoContato` | WhatsApp se configurado; senão, telefone |
| `WhatsappFlutuante` | Atalho fixo para o WhatsApp |
| `Footer` | Razão social, CNPJ, link do aviso de privacidade |

Para remover uma seção, apague a linha correspondente em `src/pages/index.astro`.
Os links de contato têm `data-evento="clique_whatsapp|clique_telefone|clique_rota"`
para facilitar a medição futura, **somente** quando houver ferramenta e consentimento adequados.

## SEO, SEO local e GEO

- `<title>`, meta description, canonical, Open Graph e `lang="pt-BR"` em todas as páginas.
- Um único H1 por página e hierarquia H2/H3.
- JSON-LD `LocalBusiness` (ou subtipo em `negocio.tipoSchema`, ex.: `AutoRepair`,
  `HairSalon`, `Dentist`, `Restaurant`, `BeautySalon`) com nome, endereço, telefone,
  horários, área atendida e perfis oficiais.
  **Não** gera `aggregateRating`/`review` nem preço sem confirmação.
- Valide após publicar: [Rich Results Test](https://search.google.com/test/rich-results)
  e [Schema Markup Validator](https://validator.schema.org/).
- Mantenha nome, endereço e telefone **idênticos** ao Perfil da Empresa no Google.
- Conteúdo inteiro no HTML (sem depender de JS), o que ajuda buscadores e IAs a entender a página.
  Não há garantia de posição, indexação ou citação em IA.

## Segurança e privacidade

- Cabeçalhos em `vercel.json` **e** `public/_headers` (mantenha iguais):
  CSP restrita (`default-src 'self'`, sem `unsafe-inline`), HSTS, `nosniff`,
  `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, COOP.
- CSS sempre em arquivo externo (`inlineStylesheets: 'never'`) para a CSP funcionar.
  O JSON-LD não é afetado pela CSP (não é script executável).
- **Ao adicionar** analytics, pixel, Google Fonts, mapa incorporado, formulário ou
  widget de terceiros: atualize a CSP nos dois arquivos, revise o
  `src/pages/privacidade.astro` e avalie consentimento (doc 04, itens 8–9).
- O aviso de privacidade é um modelo para site **sem formulário e sem analytics**.
  Não é parecer jurídico.
- HSTS com `includeSubDomains`: confirme que todos os subdomínios do cliente têm HTTPS antes de publicar.

## Publicação (Vercel)

1. Suba o projeto para um repositório Git (conta do cliente ou da agência, com titularidade documentada).
2. Na Vercel: *Add New Project* → importe o repositório. O preset Astro é detectado.
3. Em *Environment Variables*:
   - Production: `PUBLIC_SITE_URL=https://dominio-final`, `PUBLIC_INDEXAVEL=true`
   - Preview: `PUBLIC_SITE_URL=<url de prévia>`, `PUBLIC_INDEXAVEL=false`
4. Configure o domínio e o DNS; confirme HTTPS e o redirecionamento www/sem www.
5. Rode o checklist do `05_PADRAO_DE_ENTREGA.md` no domínio final.
6. Cadastre o site no Google Search Console e envie `/sitemap-index.xml`.

Verifique os termos do plano da hospedagem para uso comercial antes de escolher o plano.
Netlify e Cloudflare Pages também funcionam: comando `npm run build`, pasta `dist`.

## Manutenção

- Conteúdo: editar `src/data/site.ts` → `npm run validar` → publicar.
- Dependências: `npm outdated` e `npm audit` mensalmente; atualize, rode `npm run validar` e teste antes de publicar.
- Mudou endereço, telefone ou horário? Atualize também o Perfil da Empresa no Google.

## Testes feitos nesta versão do template

| Teste | Resultado |
|---|---|
| `npm run check` (tipos) | Passou |
| `npm run build` homologação e produção | Passou |
| `robots.txt`/`noindex`/sitemap conforme `PUBLIC_INDEXAVEL` | Passou |
| JSON-LD com JSON válido | Passou |
| Sem script/style inline (compatível com a CSP) | Passou |
| Captura de tela 375 px e 1440 px (Chrome headless) | Passou (inspeção visual) |
| Validação do JSON-LD no Rich Results Test | Não testado (precisa de URL pública) |
| Cabeçalhos HTTP em hospedagem real | Não testado (precisa de publicação) |
| Safari, Firefox, Edge, dispositivos reais | Não testado |
| Lighthouse / PageSpeed | Não testado |
| Leitor de tela | Não testado |
