# Digital Store - Projeto Final de Front-end

Aplicação web de e-commerce desenvolvida em React com Vite, seguindo a documentação oficial do projeto Digital Store e o design do Figma.

## Integrantes

- `Vicente Jose Dias MOrais`

## Páginas implementadas

- **Página Inicial (`/`)**: galeria de slides em destaque, coleções em destaque e vitrine com 8 produtos em alta.
- **Listagem de Produtos (`/produtos` e `/products`)**: busca por termo via query string (`?filter=`), ordenação por menor e maior preço e filtros funcionais por marca, categoria, gênero e estado.
- **Visualização do Produto (`/product/:id`)**: galeria interativa com miniaturas, `BuyBox` com avaliações, preços, descrição, seleção de tamanho e cor (`ProductOptions`) e lista de produtos recomendados.

## Tecnologias utilizadas

- React 18 + Vite
- React Router DOM v6
- CSS com variáveis de design (paleta e tipografia Inter do Figma)
- DOMPurify (sanitização de entradas contra XSS)
- ESLint + `eslint-plugin-security`

## Como executar localmente

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse `http://localhost:5173` no navegador.

## Scripts disponíveis

- `npm run dev`: inicia o servidor local.
- `npm run build`: gera o build de produção em `dist/`.
- `npm run preview`: pré-visualiza o build de produção localmente.
- `npm run lint`: executa a verificação de código e regras de segurança com ESLint.
- `npm run security:audit`: verifica vulnerabilidades conhecidas nas dependências.

## Estrutura de pastas

```text
src/
├── assets/          # SVGs da logo, ícones de navegação, redes sociais e galeria
├── components/      # Header, Footer, FooterInfo, Logo, Section, Gallery,
│                    # ProductCard, ProductListing, FilterGroup, ProductOptions,
│                    # BuyBox e ErrorBoundary
├── data/            # Catálogo de produtos, slides e configuração de filtros
├── pages/           # Layout, HomePage, ProductListingPage e ProductViewPage
├── styles/          # tokens.css com paleta oficial e reset base
└── utils/           # security.js e safeStorage.js
```

## Imagens oficiais do repositório base

O projeto já inclui imagens locais na pasta `public/` para funcionar sem quebras logo após clonar. Caso queira usar exatamente as fotos do repositório base do curso, basta substituir os arquivos correspondentes dentro de `public/` mantendo os mesmos nomes (`home-slide-1.jpeg`, `collection-1.png`, `product-thumb-1.png`, `product-image-1.png`, etc.).

## Segurança no Front-end

As proteções implementadas contra XSS, clickjacking, open redirect, prototype pollution e vazamento de dados estão detalhadas no arquivo [SECURITY.md](./SECURITY.md).

## Deploy

O projeto já possui configurações prontas para publicação na **Vercel** (`vercel.json`) e no **Netlify** (`netlify.toml`), incluindo rewrite de rotas SPA e cabeçalhos HTTP de segurança.
