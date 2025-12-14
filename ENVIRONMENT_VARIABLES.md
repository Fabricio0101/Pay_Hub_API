# Variáveis de Ambiente

Este documento descreve todas as variáveis de ambiente necessárias para o projeto.

## Configuração

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
# ==============================================
# DATABASE
# ==============================================
DATABASE_URL="postgresql://user:password@localhost:5432/payhub?schema=public"

# Exemplo local:
# DATABASE_URL="postgresql://postgres:postgres@localhost:5432/payhub?schema=public"

# Exemplo produção (exemplo Railway/Heroku):
# DATABASE_URL="postgresql://user:pass@host.railway.app:5432/railway"


# ==============================================
# JWT AUTHENTICATION
# ==============================================
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"

# Dica: Gere um secret seguro com:
# node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"


# ==============================================
# SERVER
# ==============================================
PORT=3000

# Ambiente
NODE_ENV=development
# Opções: development | production | test
```

## Detalhamento das Variáveis

### DATABASE_URL
**Obrigatório**: Sim  
**Descrição**: String de conexão com o PostgreSQL  
**Formato**: `postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=SCHEMA`

Componentes:
- `USER`: Usuário do banco de dados
- `PASSWORD`: Senha do usuário
- `HOST`: Endereço do servidor (localhost para desenvolvimento)
- `PORT`: Porta do PostgreSQL (padrão: 5432)
- `DATABASE`: Nome do banco de dados
- `schema`: Schema do Prisma (padrão: public)

### JWT_SECRET
**Obrigatório**: Sim  
**Descrição**: Chave secreta para assinar tokens JWT  
**Recomendação**: Use uma string aleatória longa (mínimo 32 caracteres)

**⚠️ IMPORTANTE**: 
- NUNCA commite o .env no git
- Use secrets diferentes para desenvolvimento e produção
- Rotacione o secret periodicamente em produção

### PORT
**Obrigatório**: Não (padrão: 3000)  
**Descrição**: Porta onde o servidor irá rodar  
**Valores comuns**: 3000, 8080, 4000

### NODE_ENV
**Obrigatório**: Não (padrão: development)  
**Descrição**: Ambiente de execução  
**Valores válidos**:
- `development`: Ambiente de desenvolvimento
- `production`: Ambiente de produção
- `test`: Ambiente de testes

## Desenvolvimento Local

Para desenvolvimento local, você pode usar:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/payhub?schema=public"
JWT_SECRET="dev-secret-key-not-for-production"
PORT=3000
NODE_ENV=development
```

## Produção

Para produção, certifique-se de:

1. ✅ Usar uma DATABASE_URL segura
2. ✅ Gerar um JWT_SECRET forte e único
3. ✅ Definir NODE_ENV=production
4. ✅ Usar variáveis de ambiente do provedor (Railway, Heroku, AWS, etc)
5. ✅ NUNCA expor o arquivo .env

## Exemplo de Configuração em Provedores Cloud

### Railway
```bash
# Railway detecta automaticamente DATABASE_URL
# Adicione manualmente:
JWT_SECRET=your-production-secret
PORT=3000
```

### Heroku
```bash
heroku config:set JWT_SECRET="your-production-secret"
heroku config:set NODE_ENV="production"
```

### Vercel (Environment Variables)
```
DATABASE_URL=postgresql://...
JWT_SECRET=your-production-secret
```

## Verificação

Para verificar se as variáveis estão carregadas corretamente:

```typescript
// Adicione temporariamente no main.ts
console.log('DATABASE_URL:', process.env.DATABASE_URL ? '✅ Configurado' : '❌ Não encontrado');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '✅ Configurado' : '❌ Não encontrado');
```

## Segurança

- ✅ Adicione `.env` no `.gitignore`
- ✅ Use `.env.example` para documentar variáveis necessárias
- ✅ Use ferramentas como `dotenv-vault` para produção
- ❌ NUNCA commite arquivos `.env`
- ❌ NUNCA exponha secrets em logs
- ❌ NUNCA use secrets fracos em produção


