# 🚀 Guia de Configuração - Marketplace Fullstack

Este guia vai te ajudar a configurar todas as variáveis de ambiente necessárias para rodar o projeto.

## 📋 Variáveis de Ambiente Necessárias

### 1. NEON_DATABASE_URL (Neon PostgreSQL)
**O que é:** URL de conexão com o banco de dados PostgreSQL

**Como conseguir:**
1. Acesse [Neon.tech](https://neon.tech) e crie uma conta gratuita
2. Crie um novo projeto
3. Copie a connection string que aparece no dashboard
4. Cole no `.env` como `DATABASE_URL`

**Exemplo:**
\`\`\`
DATABASE_URL="postgresql://user:password@ep-cool-name-123456.us-east-2.aws.neon.tech/neondb?sslmode=require"
\`\`\`

---

### 2. NEXTAUTH_URL
**O que é:** URL onde sua aplicação está rodando

**Valor para desenvolvimento:**
\`\`\`
NEXTAUTH_URL="http://localhost:3000"
\`\`\`

**Valor para produção:**
\`\`\`
NEXTAUTH_URL="https://seu-dominio.vercel.app"
\`\`\`

---

### 3. NEXTAUTH_SECRET
**O que é:** Chave secreta para criptografar tokens de autenticação

**Como gerar:**
Execute no terminal:
\`\`\`bash
openssl rand -base64 32
\`\`\`

Ou use este valor gerado para você:
\`\`\`
NEXTAUTH_SECRET="J8K9mN2pQ4rS6tU8vW0xY2zA4bC6dE8fG0hI2jK4lM6n"
\`\`\`

⚠️ **IMPORTANTE:** Troque este valor em produção!

---

### 4. Stripe (Pagamentos)

**O que é:** Chaves para processar pagamentos

**Como conseguir:**
1. Acesse [Stripe Dashboard](https://dashboard.stripe.com/register)
2. Crie uma conta (pode usar modo teste)
3. Vá em **Developers > API Keys**
4. Copie as chaves:
   - **Secret key** (começa com `sk_test_...`)
   - **Publishable key** (começa com `pk_test_...`)

**Configuração:**
\`\`\`
STRIPE_SECRET_KEY="sk_test_51Abc123..."
STRIPE_PUBLISHABLE_KEY="pk_test_51Abc123..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_51Abc123..."
\`\`\`

---

### 5. STRIPE_WEBHOOK_SECRET (Opcional para desenvolvimento)

**O que é:** Chave para validar webhooks do Stripe

**Como conseguir:**
1. No Stripe Dashboard, vá em **Developers > Webhooks**
2. Clique em **Add endpoint**
3. URL: `https://seu-dominio.com/api/webhooks/stripe`
4. Eventos: Selecione `checkout.session.completed`
5. Copie o **Signing secret** (começa com `whsec_...`)

**Para desenvolvimento local:**
\`\`\`bash
# Instale o Stripe CLI
stripe listen --forward-to localhost:3000/api/webhooks/stripe
\`\`\`

---

## 🔧 Configuração Passo a Passo

### 1. Clone e instale dependências
\`\`\`bash
npm install
\`\`\`

### 2. Crie o arquivo .env
\`\`\`bash
cp .env.example .env
\`\`\`

### 3. Preencha as variáveis no .env
Edite o arquivo `.env` com os valores que você conseguiu acima.

### 4. Configure o banco de dados
\`\`\`bash
# Gera o Prisma Client
npx prisma generate

# Cria as tabelas no banco
npx prisma migrate dev --name init

# (Opcional) Popula com dados de exemplo
npx prisma db seed
\`\`\`

### 5. Rode o projeto
\`\`\`bash
npm run dev
\`\`\`

Acesse: http://localhost:3000

---

## 🎯 Checklist de Configuração

- [ ] Conta criada no Neon.tech
- [ ] DATABASE_URL configurada
- [ ] NEXTAUTH_SECRET gerada
- [ ] NEXTAUTH_URL configurada
- [ ] Conta criada no Stripe
- [ ] Chaves do Stripe configuradas
- [ ] `npm install` executado
- [ ] `npx prisma migrate dev` executado
- [ ] Projeto rodando em localhost:3000

---

## 🚀 Deploy na Vercel

1. Faça push do código para o GitHub
2. Importe o projeto na [Vercel](https://vercel.com)
3. Adicione as variáveis de ambiente no dashboard da Vercel
4. Deploy automático!

**Variáveis para adicionar na Vercel:**
- `DATABASE_URL`
- `NEXTAUTH_URL` (use a URL da Vercel)
- `NEXTAUTH_SECRET`
- `STRIPE_SECRET_KEY`
- `STRIPE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_WEBHOOK_SECRET`

---

## ❓ Problemas Comuns

### Erro: "PrismaClient is unable to connect"
- Verifique se a DATABASE_URL está correta
- Certifique-se que o banco Neon está ativo

### Erro: "Invalid session token"
- Gere um novo NEXTAUTH_SECRET
- Limpe os cookies do navegador

### Erro: "Stripe key invalid"
- Verifique se copiou as chaves corretas (test vs live)
- Certifique-se que NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY está configurada

---

## 📞 Suporte

Se tiver problemas, verifique:
1. Todas as variáveis estão no arquivo `.env`
2. Não há espaços extras nas variáveis
3. As chaves estão entre aspas
4. O arquivo `.env` está na raiz do projeto

Boa sorte com seu projeto! 🎉
