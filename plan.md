# Especificação Técnica e Funcional
## Site institucional — Pousada Recanto na Mata

**Versão:** 1.0  
**Domínio:** `recantonamata.com.br`  
**Idioma inicial:** Português brasileiro (pt-BR)  
**Objetivo:** presença digital, SEO local, GEO e geração de reservas diretas pelo WhatsApp.

---

# 1. Visão geral do projeto

Desenvolver um site institucional responsivo, rápido e otimizado para mecanismos de busca para a Pousada Recanto na Mata, localizada em Costa Dourada, município de Mucuri, Bahia.

O site deverá apresentar a pousada, suas acomodações, estrutura, localização e diferenciais, conduzindo o visitante à consulta de disponibilidade e tarifas diretamente pelo WhatsApp.

O projeto deve priorizar:

- Baixo custo de desenvolvimento e operação.
- Hospedagem estática.
- Domínio próprio.
- Excelente experiência mobile.
- SEO técnico, SEO local e GEO.
- Conteúdo estruturado e compreensível por mecanismos de busca e sistemas de IA.
- Facilidade de manutenção por desenvolvedor.

## 1.1. Objetivos de negócio

1. Aumentar a visibilidade da pousada nas pesquisas do Google.
2. Construir presença digital independente das redes sociais.
3. Apresentar as acomodações e comodidades com clareza.
4. Gerar contatos e pedidos de orçamento pelo WhatsApp.
5. Reduzir dúvidas recorrentes antes da reserva.
6. Consolidar informações oficiais sobre a pousada em um endereço próprio.

## 1.2. Público-alvo

Pessoas que procuram hospedagem em Costa Dourada, Mucuri e região sul da Bahia ou norte do Espírito Santo, especialmente:

- Casais.
- Famílias.
- Pessoas que procuram descanso próximo à praia.
- Pessoas interessadas em hospedagem silenciosa e próxima da natureza.
- Pessoas que procuram suítes ou um chalé com cozinha.

Não assumir características demográficas específicas sem dados que comprovem essa segmentação.

---

# 2. Identidade visual

## 2.1. Conceito

Identidade visual tropical, natural e acolhedora.

A comunicação deverá transmitir:

- Tranquilidade.
- Natureza rica.
- Proximidade com o mar.
- Conforto.
- Hospitalidade.
- Ambiente familiar e acolhedor.

Evitar aparência de resort de luxo, hotel corporativo ou template genérico de hospedagem.
Priorizar aparência de casa de roça requintada, aconchegante e integrada à natureza.

## 2.2. Paleta de cores sugerida

| Aplicação | Cor | Hexadecimal |
|---|---|---|
| Verde principal | Verde mata | `#254C3A` |
| Verde secundário | Verde folha | `#64856B` |
| Fundo | Areia clara | `#F5F0E5` |
| Superfícies | Branco quente | `#FFFEFA` |
| Destaques | Terracota | `#BD7857` |
| Texto principal | Verde quase preto | `#26332B` |

As cores devem ser centralizadas em CSS variables para permitir ajustes futuros.

## 2.3. Tipografia

Sugestão:

- Títulos: Playfair Display ou outra serifada elegante.
- Textos: Inter ou outra sans-serif legível.

Carregar apenas os pesos necessários e preferir fontes locais ou estratégias que evitem dependência excessiva de serviços externos.

## 2.4. Fotografia

As fotografias reais da pousada serão o principal elemento visual.

Priorizar:

1. Fachada e jardim.
2. Quartos das suítes.
3. Quartos do chalé.
4. Cozinha do chalé.
5. Banheiros.
6. Café da manhã.
7. Proximidade com a praia.

Não utilizar fotografias de outras pousadas como se fossem da Recanto na Mata.

Não publicar imagens ilustrativas ou geradas por IA como fotografias reais das instalações.

---

# 3. Escopo funcional

## 3.1. Estrutura da landing page

O site inicial será uma página única, com navegação por âncoras.

Ordem das seções:

1. Header e navegação.
2. Hero / apresentação principal.
3. Sobre a pousada.
4. Acomodações.
5. Comodidades.
6. Galeria.
7. Localização.
8. Perguntas frequentes.
9. Chamada final para reserva.
10. Footer.

A arquitetura deverá permitir a criação de páginas adicionais futuramente, sem reescrever os componentes existentes.

## 3.2. Header

Elementos:

- Logo ou nome da pousada.
- Menu de navegação.
- Link para acomodações.
- Link para localização.
- Botão de consulta pelo WhatsApp.

Comportamento:

- Menu responsivo.
- Menu mobile com abertura e fechamento.
- Header com boa legibilidade sobre o fundo.
- CTA de WhatsApp visível em desktop e mobile.

## 3.3. Hero

Primeira seção da página.

Deve conter:

- Fotografia real de destaque.
- Nome da pousada.
- Frase principal.
- Localização resumida.
- CTA para consultar disponibilidade pelo WhatsApp.

Texto inicial sugerido:

**Pousada Recanto na Mata**

"Seu refúgio de tranquilidade em Costa Dourada, pertinho do mar."

Subtexto:

"Conforto, natureza e momentos especiais para aproveitar o melhor do litoral de Mucuri, na Bahia."

CTA:

"Consultar disponibilidade"

O texto deverá ser revisado após confirmação das informações de localização e distância da praia.

## 3.4. Sobre a pousada

Apresentar uma descrição institucional da hospedagem.

Texto inicial:

"A Pousada Recanto na Mata é um espaço de descanso em Costa Dourada, Mucuri, Bahia. Oferecemos diferentes opções de hospedagem para quem deseja aproveitar a região com conforto e tranquilidade: suítes e um chalé equipado para proporcionar uma estadia independente."

Evitar afirmações não verificadas sobre serviços, estrutura ou localização.

## 3.5. Acomodações

Apresentar duas categorias de hospedagem.

### Suítes

Informações confirmadas:

- Quatro suítes.
- Ar-condicionado.
- Frigobar.
- TV.
- Wi-Fi.
- Café da manhã exclusivo para hóspedes das suítes.

Informações adicionais:

- Quantidade máxima de hóspedes por suíte - 3 pessoas
- Configuração das camas - 1 cama solteiro + 1 casal queen size
- Metragem - 440X350 + 120X350 (banheiros)
- Fotos individuais na pasta img/suites

### Chalé

Informações confirmadas:

- Um chalé.
- Dois quartos.
- Dois banheiros.
- Cozinha.
- Área de churrasco.
- Ar-condicionado.
- Frigobar.
- TV.
- Wi-Fi.

Informações adicionais:

- Capacidade máxima - 8 pessoas
- Configuração das camas - 3 camas casal + 1 beliche + 1 solteiro
- Equipamentos disponíveis na cozinha - Geladeira, fogão, pia, vasilhas, misteira, liquidificador
- Fotos individuais na pasta img/chale

**Regra comercial obrigatória:** o café da manhã é exclusivo das suítes. Não apresentar esse benefício como disponível para hóspedes do chalé.

### Apresentação visual

Cada acomodação deverá ter:

- Fotografias reais.
- Nome.
- Descrição.
- Lista de comodidades.
- CTA próprio para WhatsApp.

Exemplos de mensagens pré-preenchidas:

Suítes:

"Olá! Gostaria de consultar disponibilidade e valores das suítes da Pousada Recanto na Mata."

Chalé:

"Olá! Gostaria de consultar disponibilidade e valores do chalé da Pousada Recanto na Mata."

Não apresentar valores públicos nesta primeira versão.

## 3.6. Comodidades

Apresentar os serviços e instalações confirmados:

- Estacionamento.
- Wi-Fi.
- Ar-condicionado.
- Frigobar.
- TV.
- Café da manhã (exclusivo das suítes).
- Jardins
- Mata Atlântica Virgem

Também informar:

- Não aceita animais de estimação.

Não criar comodidades adicionais sem confirmação.

## 3.7. Galeria

Criar galeria responsiva de fotografias.

Requisitos:

- Layout adaptável para mobile e desktop.
- Imagens otimizadas.
- Lazy loading nas imagens fora da primeira dobra.
- Textos alternativos descritivos.
- Possibilidade de abrir fotografias em tamanho maior.
- Evitar bibliotecas pesadas.

A primeira imagem principal deverá ter prioridade de carregamento.

## 3.8. Localização

Informações:

- Costa Dourada.
- Mucuri.
- Bahia.
- Brasil.

Adicionar:

- Endereço completo: Carolina Venàncio de Sousa, n°37 - Costa Dourada, Mucuri - BA, 45930-000
- Mapa incorporado ou link para abrir no Google Maps: https://maps.app.goo.gl/HdnWyYgFtgaXMwo77
- Botão "Como chegar".

A informação de distância até a praia deverá ser incluída somente após confirmar se os 180 metros correspondem ao trajeto efetivamente percorrido a pé ou à distância em linha reta.

Não inventar coordenadas ou endereço.

## 3.9. Perguntas frequentes (FAQ)

Criar seção com perguntas e respostas.

Perguntas iniciais:

1. Onde fica a Pousada Recanto na Mata?
2. A pousada fica perto da praia?
3. A pousada oferece café da manhã?
4. O chalé possui cozinha?
5. Todas as acomodações possuem ar-condicionado?
6. Existe estacionamento?
7. A pousada aceita animais de estimação?
8. Como consultar valores e disponibilidade?
9. Como realizar uma reserva?

Respostas devem utilizar somente informações confirmadas.

Perguntas sobre horários de check-in, check-out, pagamento, cancelamento e capacidade máxima deverão permanecer pendentes até confirmação.

## 3.10. CTA final

Seção de conversão ao final da página.

Texto:

"Seu próximo descanso pode começar aqui."

"Entre em contato e consulte disponibilidade e tarifas para sua estadia."

Botão:

"Conversar pelo WhatsApp"

## 3.11. Footer

Incluir:

- Nome da pousada.
- Localização.
- Link para Instagram.
- WhatsApp.
- Navegação interna.
- Direitos autorais.
- Link para política de privacidade, caso sejam adicionados recursos que coletem dados.

Instagram oficial:

https://www.instagram.com/recantonamata.praia/

---

# 4. Integração com WhatsApp

O WhatsApp será o principal canal de conversão.

## 4.1. Configuração

Criar configuração centralizada:

```ts
export const contact = {
  whatsappNumber: "PREENCHER_NUMERO_E164",
  instagramUrl: "https://www.instagram.com/recantonamata.praia/",
};
```

O telefone deverá ser informado com código do país e DDD, apenas números.

Exemplo de formato: `55DDNUMERO`.

Não inventar ou utilizar número fictício na versão de produção.

## 4.2. Geração dos links

Criar função reutilizável para gerar links:

```ts
export function getWhatsAppUrl(message: string) {
  const number = contact.whatsappNumber;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
```

## 4.3. Mensagens

Cada CTA poderá enviar uma mensagem específica, conforme o contexto:

- Consulta geral.
- Consulta de suítes.
- Consulta do chalé.
- Consulta sobre localização.

Abrir o WhatsApp em nova aba, com `target="_blank"` e `rel="noopener noreferrer"` quando aplicável.

## 4.4. Botão flutuante

Implementar botão flutuante de WhatsApp:

- Visível em dispositivos móveis e desktop.
- Não pode cobrir conteúdo ou controles.
- Deve possuir acessibilidade por teclado.
- Deve possuir nome acessível para leitores de tela.

---

# 5. SEO e GEO

SEO será um requisito central, não uma etapa posterior.

## 5.1. SEO on-page

Configurar:

- Title exclusivo.
- Meta description.
- Canonical URL.
- Open Graph.
- Twitter Card.
- Favicon.
- Sitemap XML.
- Robots.txt.
- HTML semântico.
- Hierarquia correta de headings.

Title sugerido:

"Pousada Recanto na Mata | Hospedagem em Costa Dourada - BA"

Meta description sugerida:

"Conheça a Pousada Recanto na Mata, em Costa Dourada, Mucuri - BA. Suítes com café da manhã e chalé equipado. Consulte disponibilidade pelo WhatsApp."

## 5.2. Palavras-chave

Trabalhar naturalmente termos como:

- Pousada em Costa Dourada BA.
- Hospedagem em Costa Dourada.
- Pousada em Mucuri Bahia.
- Chalé em Costa Dourada.
- Pousada integrada à Mata Atlântica.
- Suítes perto da praia em Mucuri.

Não realizar keyword stuffing.

## 5.3. Dados estruturados

Implementar JSON-LD com informações reais da hospedagem.

Avaliar o tipo `LodgingBusiness`, de acordo com o vocabulário Schema.org.

Informações possíveis:

- Nome.
- Descrição.
- URL.
- Endereço.
- Telefone.
- Imagens.
- Coordenadas geográficas, quando confirmadas.
- Redes sociais.
- Comodidades.

Não inventar avaliações, notas, preços, horários ou informações comerciais.

Não utilizar marcação `VacationRental` presumindo elegibilidade para recursos especiais do Google. Esse recurso possui requisitos próprios e não equivale a simplesmente adicionar Schema.org ao site.

## 5.4. SEO local

Manter consistência entre:

- Site oficial.
- Perfil da Empresa no Google.
- Instagram.
- Informações de contato.
- Nome e endereço.

Adicionar link para o Perfil da Empresa no Google quando a URL oficial do estabelecimento estiver disponível.

## 5.5. GEO — Generative Engine Optimization

Preparar o conteúdo para ser facilmente interpretado por mecanismos de busca e sistemas de IA.

Diretrizes:

- Identificar claramente a empresa e sua localização.
- Utilizar informações objetivas e verificáveis.
- Explicar diferenças entre suítes e chalé.
- Descrever serviços e limitações.
- Utilizar headings claros.
- Não esconder informações importantes em imagens.
- Manter consistência de informações em todos os canais.
- Publicar conteúdos úteis sobre hospedagem e a região em futuras etapas.

Não prometer inclusão em respostas de IA ou resultados especiais de pesquisa.

---

# 6. Arquitetura técnica

## 6.1. Stack

- Astro.
- TypeScript.
- HTML semântico.
- CSS moderno.
- JavaScript somente quando necessário.
- Git.
- Cloudflare para hospedagem e distribuição.

Não utilizar React ou outro framework de componentes client-side sem justificativa concreta.

Não adicionar backend.

Não utilizar banco de dados.

Não adicionar dependências desnecessárias.

## 6.2. Renderização

Utilizar geração estática (SSG).

O site deve produzir HTML durante o build.

Não configurar SSR.

Não instalar adaptador Cloudflare SSR.

A saída deverá ser um conjunto de arquivos estáticos publicáveis em uma hospedagem compatível.

## 6.3. Estrutura inicial

```text
recanto-na-mata/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── images/
│   └── fonts/
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── AccommodationCard.astro
│   │   ├── Accommodations.astro
│   │   ├── Amenities.astro
│   │   ├── Gallery.astro
│   │   ├── Location.astro
│   │   ├── FAQ.astro
│   │   ├── WhatsAppButton.astro
│   │   └── Footer.astro
│   ├── config/
│   │   └── site.ts
│   ├── data/
│   │   ├── accommodations.ts
│   │   └── faq.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── styles/
│   │   ├── global.css
│   │   └── variables.css
│   └── pages/
│       ├── index.astro
│       └── 404.astro
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── README.md
└── .gitignore
```

## 6.4. Configuração centralizada

Todas as informações variáveis deverão ficar em arquivos de configuração.

Exemplo:

```ts
export const site = {
  name: "Pousada Recanto na Mata",
  domain: "https://recantonamata.com.br",
  locale: "pt-BR",
  location: {
    city: "Mucuri",
    state: "Bahia",
    region: "Costa Dourada",
    country: "Brasil",
  },
  contact: {
    whatsappNumber: "+55 31 999763333",
    instagram:
      "https://www.instagram.com/recantonamata.praia/",
  },
};
```

Os dados das acomodações também deverão ser centralizados.

Não duplicar informações entre componentes.

## 6.5. Imagens

Priorizar imagens WebP ou AVIF.

Diretrizes:

- Gerar diferentes resoluções.
- Utilizar `srcset` quando apropriado.
- Definir dimensões para evitar layout shift.
- Utilizar lazy loading abaixo da primeira dobra.
- Priorizar a imagem principal.
- Utilizar nomes de arquivos descritivos.
- Criar alt text útil e verdadeiro.

Exemplos:

```text
pousada-recanto-na-mata-piscina.webp
suite-pousada-recanto-na-mata.webp
chale-recanto-na-mata-quarto.webp
chale-recanto-na-mata-cozinha.webp
```

---

# 7. Hospedagem e infraestrutura

## 7.1. Domínio

Domínio escolhido:

`recantonamata.com.br`

Registrar no Registro.br, após verificar disponibilidade.

## 7.2. Hospedagem

Priorizar Cloudflare Workers Static Assets ou Cloudflare Pages, conforme a opção mais simples e suportada no momento da implantação.

Requisitos:

- Plano gratuito.
- Deploy automático por Git.
- HTTPS.
- Domínio próprio.
- CDN.
- Possibilidade de rollback.
- Sem necessidade de backend.

A aplicação deverá continuar sendo estática e independente da plataforma de hospedagem.

## 7.3. Pipeline

Fluxo esperado:

```text
Desenvolvimento local
       |
       v
Git commit
       |
       v
Git push
       |
       v
Build automático
       |
       v
Deploy
       |
       v
Site publicado
```

Configurar preview para branches de desenvolvimento, quando suportado pela plataforma escolhida.

## 7.4. Domínio e DNS

Configurar:

- `recantonamata.com.br` como domínio principal.
- `www.recantonamata.com.br` com redirecionamento permanente para o domínio principal.
- HTTPS.
- Canonical apontando para o domínio principal.

---

# 8. Performance, acessibilidade e segurança

## 8.1. Performance

Metas desejadas:

- Lighthouse Performance: 90 ou mais.
- Lighthouse SEO: 95 ou mais.
- Lighthouse Accessibility: 90 ou mais.
- Lighthouse Best Practices: 95 ou mais.

Metas são critérios de qualidade, não garantias.

Prioridades:

- Pouco JavaScript.
- Imagens otimizadas.
- CSS enxuto.
- Fontes eficientes.
- Layout sem mudanças inesperadas.
- Evitar scripts de terceiros desnecessários.

## 8.2. Acessibilidade

- HTML semântico.
- Navegação por teclado.
- Contraste adequado.
- Foco visível.
- Labels e nomes acessíveis.
- Alt text.
- Respeitar `prefers-reduced-motion`.
- Botões com áreas de toque adequadas.

## 8.3. Segurança

- HTTPS obrigatório.
- Nenhuma credencial no frontend.
- Não armazenar dados pessoais.
- Não adicionar formulários sem necessidade.
- Links externos com atributos de segurança adequados.
- Evitar dependências desnecessárias.

---

# 9. Analytics e monitoramento

Na primeira versão, priorizar simplicidade e privacidade.

Avaliar Cloudflare Web Analytics, sem instalar ferramentas pesadas.

Eventos úteis para acompanhamento futuro:

- Clique no WhatsApp do Hero.
- Clique na consulta de suíte.
- Clique na consulta do chalé.
- Clique no botão de localização.
- Clique no Instagram.

Não implementar coleta de dados pessoais.

Não adicionar cookies de rastreamento ou publicidade na primeira versão.

---

# 10. Critérios de aceite

A primeira versão será considerada pronta quando:

- [ ] O site abrir corretamente no domínio próprio.
- [ ] O site funcionar em desktop, tablet e celular.
- [ ] Todas as seções estiverem implementadas.
- [ ] As informações das suítes estiverem corretas.
- [ ] As informações do chalé estiverem corretas.
- [ ] O café da manhã estiver identificado como exclusivo das suítes.
- [ ] A política de não aceitar animais estiver visível.
- [ ] Todos os botões de WhatsApp funcionarem.
- [ ] As mensagens de WhatsApp forem específicas para cada acomodação.
- [ ] As imagens estiverem otimizadas.
- [ ] Os metadados estiverem configurados.
- [ ] O sitemap estiver acessível.
- [ ] O robots.txt estiver configurado.
- [ ] O JSON-LD estiver validado.
- [ ] Não existirem links quebrados.
- [ ] Não existirem informações inventadas.
- [ ] Não existirem erros no console.
- [ ] O build de produção for executado sem erros.
- [ ] O Lighthouse atingir as metas definidas, ou apresentar justificativa para eventuais limitações.

---

# 11. Etapas de implementação

## Fase 1 — Fundação

- Criar projeto Astro.
- Configurar TypeScript.
- Criar estrutura de pastas.
- Criar design tokens.
- Criar layout base.
- Configurar Git.
- Validar build estático.

## Fase 2 — Interface

- Header.
- Hero.
- Sobre.
- Acomodações.
- Comodidades.
- Galeria.
- Localização.
- FAQ.
- CTA final.
- Footer.

## Fase 3 — Integrações

- Configurar WhatsApp.
- Configurar Instagram.
- Configurar links de localização.
- Configurar metadados.
- Configurar JSON-LD.
- Configurar sitemap e robots.txt.

## Fase 4 — Otimização

- Otimizar imagens.
- Validar responsividade.
- Validar acessibilidade.
- Executar Lighthouse.
- Testar links e navegação.
- Revisar conteúdo.

## Fase 5 — Publicação

- Registrar domínio.
- Configurar Cloudflare.
- Configurar DNS.
- Configurar HTTPS.
- Publicar.
- Validar domínio e redirecionamentos.

## Fase 6 — SEO e acompanhamento

- Cadastrar domínio no Google Search Console.
- Enviar sitemap.
- Verificar indexação.
- Conferir Perfil da Empresa no Google.
- Acompanhar tráfego e cliques no WhatsApp.

---

# 12. Evoluções futuras — fora do escopo inicial

Não implementar nesta primeira versão:

- Sistema de reservas.
- Calendário de disponibilidade.
- Pagamentos online.
- Backend.
- Banco de dados.
- Área administrativa.
- Integração com Booking.com.
- Integração com Airbnb.
- Blog completo.
- Multilíngue.

A arquitetura deve permitir acrescentar essas funcionalidades posteriormente.

---

# 13. Instruções para o Claude Code

Antes de implementar:

1. Leia esta especificação integralmente.
2. Identifique informações pendentes.
3. Não invente dados comerciais ou geográficos.
4. Não substitua fotografias reais por imagens genéricas.
5. Proponha a estrutura do projeto.
6. Apresente um plano de implementação por fases.
7. Não implemente funcionalidades fora do escopo.

Durante a implementação:

- Utilize componentes pequenos e reutilizáveis.
- Mantenha dados comerciais centralizados.
- Prefira soluções nativas do Astro.
- Evite dependências sem necessidade.
- Garanta HTML semântico.
- Mantenha o projeto estático.
- Documente configurações e comandos no README.
- Execute build e testes após cada fase.

Ao finalizar cada fase, apresente:

- Arquivos criados ou modificados.
- Decisões técnicas.
- Testes executados.
- Resultado dos testes.
- Pendências.
- Próxima etapa sugerida.

**Regra fundamental:** não publicar o site enquanto existirem placeholders em informações obrigatórias, números fictícios, imagens de demonstração ou afirmações comerciais não verificadas.

---

# 14. Resultado esperado

Um site institucional profissional, tropical, leve e responsivo para a Pousada Recanto na Mata, hospedado em infraestrutura gratuita, com domínio próprio e foco em SEO local.

O site deve funcionar como o principal ponto de referência digital da pousada e conduzir visitantes interessados diretamente ao WhatsApp para consultar disponibilidade e tarifas.

**Prioridade absoluta: simplicidade, velocidade, confiabilidade e conversão.**
