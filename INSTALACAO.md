# 🚀 Guia de Instalação - MarketHub

## Passo a Passo para Rodar o Projeto

### 1. Baixar o Projeto
- Clique nos **três pontos (⋮)** no canto superior direito
- Selecione **"Download ZIP"**
- Extraia o arquivo em uma pasta de sua escolha

### 2. Instalar Dependências
Abra o terminal na pasta do projeto e execute:
\`\`\`bash
npm install
\`\`\`

### 3. Configurar Banco de Dados
O banco de dados já está configurado automaticamente através da integração Neon.

Execute o script de setup:
\`\`\`bash
npm run setup-db
\`\`\`

Ou se preferir usar Prisma:
\`\`\`bash
npx prisma db push
\`\`\`

### 4. Rodar o Projeto
\`\`\`bash
npm run dev
\`\`\`

Acesse: http://localhost:3000

## ✅ Checklist de Verificação

- [ ] Node.js instalado (versão 18 ou superior)
- [ ] Dependências instaladas (`npm install`)
- [ ] Banco de dados configurado (`npm run setup-db`)
- [ ] Projeto rodando (`npm run dev`)

## 🎯 Próximos Passos

### Criar Conta de Vendedor
1. Acesse http://localhost:3000/auth/register
2. Preencha o formulário
3. Selecione "Seller" como tipo de conta
4. Faça login

### Adicionar Produtos
1. Acesse o Dashboard
2. Clique em "Add New Product"
3. Preencha as informações do produto
4. Publique!

## 🐛 Problemas Comuns

### Erro de Conexão com Banco de Dados
- Verifique se as variáveis de ambiente estão configuradas
- Execute `npm run setup-db` novamente

### Erro ao Instalar Dependências
- Delete a pasta `node_modules` e o arquivo `package-lock.json`
- Execute `npm install` novamente

### Porta 3000 já está em uso
- Use outra porta: `npm run dev -- -p 3001`

## 📦 Deploy na Vercel

1. Faça push do código para o GitHub
2. Conecte o repositório na Vercel
3. As variáveis de ambiente serão configuradas automaticamente
4. Deploy!

## 💡 Dicas

- Use `npm run db:studio` para visualizar o banco de dados
- Todas as chaves de API já estão configuradas
- O projeto está pronto para produção
