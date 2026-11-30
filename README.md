# Sky Energy — Website Angular

Website desenvolvido em Angular para remodelação do website [skyenergy.pt](https://skyenergy.pt/).

## Estado e limites

- A comunicação baseia-se na informação indexada publicamente do website: análise de faturas, consumos, preços e condições, para particulares e empresas; eletricidade e gás.
- Não se presumem instalações fotovoltaicas, marcas parceiras, descontos, poupanças garantidas nem dados de contacto não verificados.
- **O símbolo desenhado em CSS/SVG e a assinatura verbal não são um ficheiro oficial de marca**: substituir após receber o logótipo original.
- O original devolveu erros de rede durante a análise; é indispensável uma revisão de conteúdo com o responsável antes de substituir o website atual.
- **SEO:** a publicação de produção permite indexação e utiliza `PUBLIC_SITE_URL` (ou `URL` da Netlify). Os deploy previews e branch deploys são bloqueados.
- Os textos de privacidade são uma nota informativa provisória, não uma política de privacidade completa. Confirmar responsável pelo tratamento, conservação, contactos e bases legais antes de publicar.
- O formulário está preparado para Netlify Forms, com registo estático em `public/netlify-forms.html`; a submissão efetiva depende da publicação na Netlify, deteção do formulário e testes reais na plataforma. Não são carregados anexos/faturas no formulário nesta versão.

## Fase 1 — Pré-renderização (SSG)

A homepage passa a ser gerada em HTML pelo Angular no build de produção, com `outputMode: static` e hidratação no browser. O alojamento continua estático em `dist/skyenergy-site/browser`; não é necessário um servidor Node em produção. O código de apresentação, estilos e formulário são preservados. Os caminhos antigos continuam a redirecionar via Netlify e os caminhos desconhecidos devolvem a página 404.

**Primeira instalação desta atualização:** o `package.json` declara `@angular/platform-server@22.2.3` e `@angular/ssr@22.2.4`, mas o lockfile original foi mantido porque o ambiente de edição não conseguiu aceder ao registo npm. Com Node compatível e acesso ao npm, executar uma vez `npm install` para gerar o lockfile atualizado. Não publicar nem executar `npm ci` antes disso. Rever e guardar o `package-lock.json` atualizado juntamente com o código. Depois executar `npm run check` e `npm run build`.

O script `scripts/verify-prerender.mjs` faz o build falhar se a homepage não tiver conteúdo real, a marca de hidratação e todas as secções, FAQ, serviços e formulário. Remove também a shell CSR alternativa, caso seja gerada, dado que não existe fallback SPA neste website. O script de SEO anterior mantém a canonical, sitemap e proteção dos deploy previews.

Validação manual após o build: servir a pasta `dist/skyenergy-site/browser` via HTTP, abrir a página sem JavaScript e confirmar o conteúdo; reativar JavaScript e testar menu mobile, FAQ, serviços, âncoras e formulário. O envio real de contactos deve ser validado na Netlify. Antes de publicar, confirmar a política de privacidade, o logótipo oficial e o domínio. Não assumir que os testes unitários equivalem a um build SSG ou teste de hidratação reais.

## Desenvolvimento

Requer Node.js `22.22.3+`, `24.15.0+` ou `26+`.

```bash
npm ci
npm start
npm run check
npm test
npm run build
```

## Organização

- `src/app/data/content.ts` — serviços e FAQs editáveis
- `src/app/app.component.html` — página e estrutura
- `src/app/app.component.ts` — navegação, serviços, FAQ e formulário
- `src/app/services/contact.ts` — serialização e envio do pedido
- `src/styles.css` — identidade visual responsiva
- `public/netlify-forms.html` — deteção estática do formulário
- `netlify.toml` — configuração de alojamento

## Pontos de validação com o cliente

1. Logótipo, cores oficiais e manual de marca.
2. Serviços exatos, abrangência geográfica e linguagem comercial.
3. Email, telefone e dados institucionais para rodapé.
4. Política de privacidade e responsável pelos pedidos enviados.
5. Destino de emails/notificações Netlify e eventual ligação a CRM.
6. Testes reais do formulário, política de privacidade aprovada e confirmação do domínio antes da divulgação.

## Conteúdo original consultado

- Página inicial: `https://skyenergy.pt/`
- Particulares: `https://skyenergy.pt/particulares/`
- Empresas: `https://skyenergy.pt/empresas/`
- Pedido de análise: `https://skyenergy.pt/pedir-analise/`

Esta versão tem navegação em página única. Os três URLs históricos listados acima têm regras 301 para as secções correspondentes; confirmar os restantes URLs do website antigo antes da migração. A página `public/404.html` permite à Netlify responder com um erro 404 real em caminhos desconhecidos.

## Publicação e domínio definitivo

1. Confirmar o domínio público e o endereço real do projeto Netlify.
2. Exportar a zona DNS atual e testar o webmail e o cPanel através dos seus subdomínios próprios. Verificar MX, SPF, DKIM, DMARC, SRV e dependências do domínio principal; não alterar nameservers nem serviços de correio.
3. Associar o domínio na Netlify com DNS externo. Alterar apenas os registos de website indicados pela plataforma, depois de confirmar as dependências.
4. Configurar `PUBLIC_SITE_URL` em Production com a origem HTTPS do domínio principal escolhido. Exemplo, se confirmado: `https://skyenergy.pt`. Publicar novamente.
5. Confirmar o certificado HTTPS, redirecionamentos antigos, erro HTTP 404, ficheiros de SEO, formulário e receção real da notificação.
6. Verificar a propriedade no Google Search Console via TXT e submeter `/sitemap.xml`. Inspecionar a homepage e pedir indexação.

O favicon PNG/ICO, Apple Touch Icon, símbolo para dados estruturados e imagem social foram derivados do símbolo provisório existente; substituir quando for recebido o logótipo oficial. Não são adicionados contactos, parceiros ou perfis sociais não confirmados.
