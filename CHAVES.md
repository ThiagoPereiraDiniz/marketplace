# 🔑 Lista de Chaves - Configuração Rápida

## Variáveis de Ambiente Obrigatórias

Copie este template e preencha com seus valores:

\`\`\`env
# ==============================================
# 1. BANCO DE DADOS (Neon PostgreSQL)
# ==============================================
NEON_NEON_DATABASE_URL="postgresql://user:password@host.neon.tech/neondb?sslmode=require"

# Como conseguir:
# 1. Acesse: https://neon.tech
# 2. Crie conta gratuita
# 3. Crie novo projeto
# 4. Copie a connection string


# ==============================================
# 2. AUTENTICAÇÃO (NextAuth)
# ==============================================
NEXTAUTH_URL="http://localhost:3000"

# Para produção, use sua URL da Vercel:
# NEXTAUTH_URL="https://seu-app.vercel.app"


NEXTAUTH_SECRET="J8K9mN2pQ4rS6tU8vW0xY2zA4bC6dE8fG0hI2jK4lM6n"

# Como gerar sua própria chave:
# Execute no terminal: openssl rand -base64 32
# ⚠️ TROQUE em produção!


# ==============================================
# 3. PAGAMENTOS (Stripe)
# ==============================================
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."

# Como conseguir:
# 1. Acesse: https://dashboard.stripe.com/register
# 2. Crie conta (modo teste é gratuito)
# 3. Vá em: Developers > API Keys
# 4. Copie:
#    - Secret key (sk_test_...)
#    - Publishable key (pk_test_...)


STRIPE_WEBHOOK_SECRET="whsec_..."

# Como conseguir (OPCIONAL para dev):
# 1. No Stripe: Developers > Webhooks
# 2. Add endpoint: https://seu-dominio.com/api/webhooks/stripe
# 3. Eventos: checkout.session.completed
# 4. Copie o Signing secret
\`\`\`

---

## ✅ Checklist de Configuração

### Passo 1: Neon (Banco de Dados)
- [ ] Criar conta em https://neon.tech
- [ ] Criar novo projeto
- [ ] Copiar connection string
- [ ] Colar em `NEON_DATABASE_URL`

### Passo 2: NextAuth (Autenticação)
- [ ] Definir `NEXTAUTH_URL` (localhost:3000 para dev)
- [ ] Gerar `NEXTAUTH_SECRET` com: `openssl rand -base64 32`
- [ ] Ou usar a chave fornecida acima

### Passo 3: Stripe (Pagamentos)
- [ ] Criar conta em https://stripe.com
- [ ] Ativar modo teste
- [ ] Copiar Secret Key (sk_test_...)
- [ ] Copiar Publishable Key (pk_test_...)
- [ ] Colar ambas no .env

### Passo 4: Instalar e Rodar
\`\`\`bash
# 1. Instalar dependências
npm install

# 2. Gerar Prisma Client
npx prisma generate

# 3. Criar tabelas no banco
npx prisma migrate dev --name init

# 4. Rodar o projeto
npm run dev
\`\`\`

---

## 🎯 Resumo das Chaves

| Chave | Onde Conseguir | Obrigatória? |
|-------|----------------|--------------|
| `NEON_DATABASE_URL` | neon.tech | ✅ Sim |
| `NEXTAUTH_URL` | localhost:3000 | ✅ Sim |
| `NEXTAUTH_SECRET` | openssl rand -base64 32 | ✅ Sim |
| `STRIPE_SECRET_KEY` | dashboard.stripe.com | ✅ Sim |
| `STRIPE_PUBLISHABLE_KEY` | dashboard.stripe.com | ✅ Sim |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | dashboard.stripe.com | ✅ Sim |
| `STRIPE_WEBHOOK_SECRET` | dashboard.stripe.com/webhooks | ⚠️ Prod |

---

## 🚀 Deploy Rápido na Vercel

1. Push para GitHub
2. Importar na Vercel
3. Adicionar TODAS as variáveis acima
4. Trocar `NEXTAUTH_URL` para URL da Vercel
5. Deploy!

---

## ❓ Dúvidas Frequentes

**Q: Preciso pagar pelo Neon ou Stripe?**
A: Não! Ambos têm planos gratuitos perfeitos para desenvolvimento e portfólio.

**Q: Posso usar outro banco de dados?**
A: Sim! Qualquer PostgreSQL funciona (Supabase, Railway, etc). Só mude a `DATABASE_URL`.

**Q: E se eu não configurar o Stripe?**
A: O app vai rodar, mas a funcionalidade de pagamento não vai funcionar.

**Q: Preciso do STRIPE_WEBHOOK_SECRET?**
A: Para desenvolvimento local, não é obrigatório. Para produção, sim.

---

## 📞 Problemas?

Se algo não funcionar:
1. Verifique se TODAS as variáveis estão no `.env`
2. Certifique-se que não há espaços extras
3. Reinicie o servidor (`npm run dev`)
4. Limpe o cache do navegador

Boa sorte! 🎉
