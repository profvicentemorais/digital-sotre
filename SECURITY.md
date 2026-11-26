# Política e Práticas de Segurança (Front-end)

Este documento descreve as medidas de segurança aplicadas no projeto **Digital Store** com base nas diretrizes da OWASP para aplicações React/SPA.

## Proteções implementadas

### 1. Prevenção contra XSS (Cross-Site Scripting)
- **Sanitização de entradas**: buscas e parâmetros de URL (`?filter=`) passam por `sanitizeSearchQuery` em `src/utils/security.js`, utilizando `DOMPurify` sem permissão de tags ou atributos HTML e removendo caracteres de controle.
- **Zero renderização de HTML bruto**: não há uso de `dangerouslySetInnerHTML`, `innerHTML`, `eval()` ou `new Function()` em nenhum componente.
- **Validação de cores CSS**: `ProductOptions` valida valores hexadecimais com regex estrita antes de aplicá-los em estilos inline.

### 2. Cabeçalhos HTTP de Segurança e CSP
Configurados em `vercel.json`, `netlify.toml`, `vite.config.js` e meta tags em `index.html`:
- `Content-Security-Policy (CSP)`: restringe origens de scripts, estilos, fontes e imagens, bloqueia `<object>` (`object-src 'none'`), limita `base-uri` e `form-action` ao próprio domínio e impede embutimento por terceiros (`frame-ancestors 'none'`).
- `X-Frame-Options: DENY`: proteção contra Clickjacking.
- `X-Content-Type-Options: nosniff`: impede MIME-type sniffing.
- `Strict-Transport-Security (HSTS)`: força conexões HTTPS em produção.
- `Referrer-Policy: strict-origin-when-cross-origin`: limita vazamento de URLs de referência.
- `Permissions-Policy`: desativa APIs sensíveis do navegador (câmera, microfone, geolocalização, pagamento, USB).
- `Cross-Origin-Opener-Policy` e `Cross-Origin-Resource-Policy`: isolamento de contexto entre origens.

### 3. Proteção contra Open Redirect e Links Externos Inseguros
- `sanitizeUrl()` em `src/utils/security.js` aceita apenas caminhos relativos internos (`/`) ou protocolos `http:` e `https:`, bloqueando payloads `javascript:`, `data:` e `vbscript:`.
- Links externos utilizam `rel="noopener noreferrer"` para prevenir Reverse Tabnabbing.

### 4. Validação de Parâmetros de Rota e Filtros
- O parâmetro `:id` em `/product/:id` é validado por `validateProductId()` (apenas inteiros positivos dentro do intervalo esperado), exibindo tela segura de produto não encontrado em caso inválido.
- Valores de ordenação são conferidos contra uma allowlist (`ALLOWED_SORT_VALUES`).

### 5. Limitação de Frequência (Rate Limiting no Cliente)
- O campo de busca aplica controle de taxa (`createRateLimiter`) para evitar disparos repetitivos em rajada caso seja conectado a uma API real.

### 6. Proteção contra Prototype Pollution e Storage Seguro
- `src/utils/safeStorage.js` e `stripPrototypeKeys()` removem chaves perigosas (`__proto__`, `constructor`, `prototype`), impõem limite de tamanho (16 KB) e tratam exceções de armazenamento.

### 7. Tratamento de Erros e Build de Produção
- `ErrorBoundary` captura exceções de renderização sem exibir stack traces ou caminhos internos ao usuário.
- `sourcemap: false` em `vite.config.js` evita exposição do código-fonte original no build de produção.

### 8. Auditoria de Dependências e Análise Estática
- `.github/dependabot.yml` configurado para alertas semanais de vulnerabilidades no GitHub.
- `eslint.config.js` com `eslint-plugin-security` e regras explícitas contra `eval` e `javascript:` URLs.
- `.gitignore` bloqueia versionamento de arquivos `.env` reais.
