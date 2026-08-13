# Excellere Digital — LP do MAP

Landing page do "Motor de Aquisição Previsível", em Next.js (App Router) + Tailwind v4. Substitui o
protótipo estático original (`.dc.html`) por um site de verdade, com formulário de lead que grava
diretamente no Kommo (CRM).

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Onde mexer no conteúdo

- **Textos das seções** (logos, cases, FAQ, blocos "é/não é pra você"): [`src/lib/content.ts`](src/lib/content.ts).
- **Seções da página**: `src/components/sections/*.tsx` — uma por bloco (Hero, Agitation, Solution, etc.), montadas em [`src/app/page.tsx`](src/app/page.tsx).
- **Imagens e vídeos pendentes**: procure por `<ImageSlot label="...">` — cada um marca um espaço reservado (prints de depoimento, logos de clientes, mockup do MAP, vídeos de depoimento). Troque por `<Image>`/`<video>` do Next.js conforme os materiais forem chegando.
- **VSL do hero**: suba o vídeo no YouTube como **"não listado"** e cole o ID (a parte depois de `v=` na URL) em `heroVideoId`, em [`src/lib/content.ts`](src/lib/content.ts). Com o ID preenchido, o hero passa a mostrar automaticamente a thumbnail do vídeo com botão de play (carrega o player só no clique, sem pesar o carregamento inicial da página); vazio, mantém o placeholder.
- **Formulário de lead**: `src/components/lead-form/`. Todo botão "Quero meu diagnóstico gratuito" já abre esse modal via `<CtaButton source="...">` — o `source` identifica de qual bloco veio o clique (aparece na nota do lead no Kommo).

## Formulário → Kommo

O envio do formulário vai para `POST /api/lead` ([`src/app/api/lead/route.ts`](src/app/api/lead/route.ts)),
que valida os dados e chama `sendLeadToKommo` ([`src/lib/kommo.ts`](src/lib/kommo.ts)).

**Sem as variáveis de ambiente do Kommo configuradas, o formulário funciona normalmente e o lead
só é logado no console do servidor** (modo "stub") — assim dá pra testar/publicar o site antes de
ter a integração pronta.

### Criando a integração privada no Kommo

1. Entre na sua conta Kommo → **Configurações** (ícone de engrenagem) → **Integrações**.
2. Clique em **Criar integração** → **Integração privada**.
3. Dê um nome (ex: "Site — formulário LP") e salve.
4. Abra a integração criada → aba **Chaves e acessos** → gere o **token de longa duração**
   (long-lived token, válido por 1 ano). Copie esse token.
5. Anote também o **subdomínio** da sua conta: é o que vem antes de `.kommo.com` na URL
   (ex: `suaempresa` em `https://suaempresa.kommo.com`).

### Configurando o projeto

```bash
cp .env.local.example .env.local
```

Preencha `.env.local`:

```
KOMMO_SUBDOMAIN=suaempresa
KOMMO_ACCESS_TOKEN=eyJ0eXAiOi... (o token de longa duração)
```

`KOMMO_PIPELINE_ID`, `KOMMO_STATUS_ID` e `KOMMO_RESPONSIBLE_USER_ID` são opcionais — deixe em
branco pra usar o funil/etapa/responsável padrão da conta. Se quiser que os leads caiam num funil
específico, pegue os IDs em **Configurações → Funil de vendas** (o ID aparece na URL ao editar
o funil/etapa) ou via `GET /api/v4/leads/pipelines` com o mesmo token.

O que a integração faz a cada envio do formulário:
1. Cria um **contato** no Kommo com nome, telefone e e-mail (usando os campos padrão `PHONE`/`EMAIL`, que existem em qualquer conta Kommo — não precisa descobrir IDs de campo).
2. Cria um **lead** vinculado a esse contato.
3. Adiciona uma **nota** no lead com WhatsApp, e-mail, o texto que a pessoa escreveu sobre o negócio, de qual bloco da página veio o clique (`source`) e a URL da página.

Reinicie o `npm run dev` depois de editar `.env.local`.

### Proteção anti-spam

O formulário tem um campo honeypot oculto (`company_website`). Bots que preenchem todos os campos
automaticamente costumam preencher esse também — quando isso acontece, a API responde sucesso sem
criar nada no Kommo, silenciosamente.

## Build de produção

```bash
npm run build
npm run start   # sobe o servidor Node na porta 3000
```

Esse projeto usa Route Handlers (`/api/lead`), então precisa rodar como **servidor Node**. Não dá
pra publicar como site 100% estático (`next export`) nem em hospedagem que só serve HTML — o
formulário deixaria de funcionar.

## Deploy na Hostinger

O `next.config.ts` usa `output: "standalone"`, então o build gera um servidor auto-contido. Junto
com o script `deploy:build`, isso significa que **você builda no seu Mac e sobe só o resultado** —
sem rodar `npm install` no servidor (que na Hostinger costuma estourar memória ou demorar muito).

### Passo 1 — gerar o pacote (no seu Mac)

```bash
cd site && npm run deploy:build
```

Isso cria a pasta `deploy/` (~46 MB) com tudo pronto: servidor, dependências mínimas, assets
estáticos e a `public/`. A `node_modules` completa tem 441 MB e **não** precisa ser enviada.

> Rode esse comando de novo a cada alteração no site — e reenvie a pasta.

### Passo 2 — criar a aplicação Node na Hostinger

No hPanel: **Websites → escolher o site → Avançado → Node.js** (planos Business/Cloud; em VPS, veja
o final desta seção).

- **Versão do Node:** 20 ou superior (o Next 16 não roda em versões antigas)
- **Arquivo de inicialização:** `server.js`
- **Pasta da aplicação:** anote o caminho que o painel indicar (algo como `/home/uXXX/apps/excellere`)

### Passo 3 — enviar os arquivos

Suba **o conteúdo de dentro** da pasta `deploy/` para a pasta da aplicação — não a pasta `deploy`
em si. No destino, `server.js` precisa ficar na raiz, ao lado de `node_modules/`, `.next/` e
`public/`.

Pelo Gerenciador de Arquivos do hPanel, o caminho mais rápido é compactar antes:

```bash
cd site/deploy && zip -r ../deploy.zip .
```

Depois é só enviar o `deploy.zip` e extrair no destino.

### Passo 4 — configurar as variáveis de ambiente

Ainda na tela da aplicação Node, em **Variáveis de ambiente**, adicione:

| Variável | Valor |
| --- | --- |
| `KOMMO_SUBDOMAIN` | o subdomínio da sua conta Kommo (ex: `excellere`) |
| `KOMMO_ACCESS_TOKEN` | o token de longa duração da integração privada |
| `NODE_ENV` | `production` |

As opcionais (`KOMMO_PIPELINE_ID`, `KOMMO_STATUS_ID`, `KOMMO_RESPONSIBLE_USER_ID`) só se você quiser
direcionar os leads pra um funil específico.

**Nunca** crie um arquivo `.env` dentro da pasta enviada — as variáveis vão no painel, que é onde
ficam protegidas.

### Passo 5 — iniciar e apontar o domínio

1. Clique em **Iniciar/Restart** na aplicação.
2. Associe o domínio (ou subdomínio) à aplicação Node no painel.
3. Ative o **SSL grátis** (Let's Encrypt) em **Segurança → SSL**.

### Passo 6 — conferir se subiu certo

Abra o site e verifique:

- [ ] A página aparece **com estilo** (se vier sem CSS, a pasta `.next/static` não foi enviada)
- [ ] Os logos e a imagem do MAP carregam (se não, faltou a `public/`)
- [ ] O vídeo do hero toca sozinho, mudo
- [ ] **Envie um lead de teste pelo formulário** e confirme que ele chega no Kommo

Se o formulário responder sucesso mas nada chegar no Kommo, as variáveis de ambiente não foram
lidas — o código cai em "modo stub" e só registra no log. Confira o passo 4 e reinicie a aplicação.

### Alternativa — VPS Hostinger

Se o seu plano for VPS, dá pra buildar no próprio servidor e usar PM2:

1. Instale o Node 20+: `curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt install -y nodejs`
2. Envie o projeto (git clone ou `scp`), e dentro de `site/` rode `npm ci && npm run deploy:build`
3. Crie o `.env` na pasta `deploy/` com as credenciais do Kommo
4. Suba com PM2: `cd deploy && pm2 start server.js --name excellere-lp`, depois `pm2 save` e `pm2 startup`
5. Configure o Nginx como proxy reverso de `seudominio.com` → `http://localhost:3000` e rode `certbot --nginx` pro SSL

### Trocar de hospedagem depois

O mesmo projeto sobe sem alteração em Vercel, Railway ou Render — só configurar as mesmas variáveis
de ambiente. Nessas plataformas o `output: "standalone"` é ignorado sem prejuízo.
