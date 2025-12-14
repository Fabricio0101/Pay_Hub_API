# PayHub Server - GraphQL API

API GraphQL para gerenciamento de organizações, administradores, colaboradores e clientes.

## 🚀 Tecnologias

- **NestJS** - Framework Node.js
- **GraphQL** - API GraphQL com Apollo Server
- **Prisma** - ORM para PostgreSQL
- **JWT** - Autenticação com tokens
- **TypeScript** - Linguagem tipada

## 📋 Pré-requisitos

- Node.js 18+
- PostgreSQL
- pnpm

## ⚙️ Configuração

### 1. Instalar dependências

```bash
pnpm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/payhub?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
PORT=3000
```

### 3. Configurar banco de dados

```bash
# Gerar Prisma Client
npx prisma generate

# Executar migrations
npx prisma migrate dev

# (Opcional) Abrir Prisma Studio
npx prisma studio
```

## 🏃 Executar o projeto

```bash
# Modo desenvolvimento
pnpm run start:dev

# Modo produção
pnpm run build
pnpm run start:prod
```

O servidor estará rodando em `http://localhost:3000`

## 🎮 GraphQL Playground

Acesse o playground em: `http://localhost:3000/graphql`

## 📚 Estrutura do Projeto

```
src/
├── auth/                    # Autenticação JWT
│   ├── dto/                 # DTOs de autenticação
│   ├── guards/              # Guards de autorização
│   ├── decorators/          # Decorators customizados
│   └── auth.service.ts
├── organization/            # Módulo de organizações
│   ├── dto/                 # ObjectTypes e Inputs
│   ├── organization.service.ts
│   ├── organization.resolver.ts
│   └── organization.module.ts
├── organization-admin/      # Módulo de administradores
├── collaborator/            # Módulo de colaboradores
├── client/                  # Módulo de clientes
├── common/                  # Recursos compartilhados
│   ├── enums/               # Enums GraphQL
│   └── scalars/             # Scalars customizados
└── prisma/                  # Configuração Prisma
```

## 🔐 Autenticação

### Login

```graphql
mutation Login {
  login(loginInput: {
    email: "admin@example.com"
    password: "senha123"
    organizationId: "uuid-da-organizacao"
  }) {
    accessToken
    userId
    email
    fullName
    role
    organizationId
  }
}
```

### Usar token nas requisições

Adicione o header de autorização:

```
Authorization: Bearer seu-token-jwt
```

## 📖 Exemplos de Queries e Mutations

### Organizations

```graphql
# Criar organização
mutation CreateOrganization {
  createOrganization(createOrganizationInput: {
    name: "Minha Empresa"
    address: "Rua Principal, 123"
    city: "São Paulo"
    state: "SP"
  }) {
    id
    name
  }
}

# Listar organizações
query GetOrganizations {
  organizations {
    id
    name
    createdAt
  }
}

# Buscar organização por ID
query GetOrganization {
  organization(id: "uuid") {
    id
    name
    address
  }
}

# Atualizar organização
mutation UpdateOrganization {
  updateOrganization(
    id: "uuid"
    updateOrganizationInput: {
      name: "Novo Nome"
    }
  ) {
    id
    name
  }
}

# Remover organização
mutation RemoveOrganization {
  removeOrganization(id: "uuid") {
    id
  }
}
```

### Organization Admins

```graphql
# Criar administrador
mutation CreateAdmin {
  createOrganizationAdmin(createOrganizationAdminInput: {
    organizationId: "uuid"
    fullName: "João Silva"
    email: "joao@example.com"
    password: "senha123"
    role: ADMIN
    phone: "11999999999"
  }) {
    id
    fullName
    email
  }
}

# Listar administradores
query GetAdmins {
  organizationAdmins(organizationId: "uuid") {
    id
    fullName
    email
    role
  }
}
```

### Collaborators

```graphql
# Criar colaborador
mutation CreateCollaborator {
  createCollaborator(createCollaboratorInput: {
    organizationId: "uuid"
    fullName: "Maria Santos"
    email: "maria@example.com"
    specialty: "Especialista em Vendas"
    phone: "11988888888"
  }) {
    id
    fullName
    email
  }
}

# Listar colaboradores
query GetCollaborators {
  collaborators(organizationId: "uuid") {
    id
    fullName
    email
    specialty
  }
}
```

### Clients

```graphql
# Criar cliente
mutation CreateClient {
  createClient(createClientInput: {
    organizationId: "uuid"
    collaboratorId: "uuid"
    fullName: "Pedro Costa"
    email: "pedro@example.com"
    phone: "11977777777"
    notes: "Cliente VIP"
  }) {
    id
    fullName
    email
  }
}

# Listar clientes
query GetClients {
  clients(organizationId: "uuid") {
    id
    fullName
    email
    collaborator {
      fullName
    }
  }
}

# Filtrar clientes por colaborador
query GetClientsByCollaborator {
  clients(collaboratorId: "uuid") {
    id
    fullName
  }
}
```

## 🛡️ Usando Guards

Para proteger rotas com autenticação, use o decorator `@UseGuards`:

```typescript
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Query(() => [Organization])
@UseGuards(GqlAuthGuard)
async myProtectedQuery(@CurrentUser() user: any) {
  // user contém os dados do usuário autenticado
}
```

## 🔑 Enum UserRole

```typescript
enum UserRole {
  ADMIN        // Administrador da organização
  COLLABORATOR // Colaborador da organização
}
```

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento
pnpm run start:dev

# Build
pnpm run build

# Produção
pnpm run start:prod

# Lint
pnpm run lint

# Prisma
npx prisma generate
npx prisma migrate dev
npx prisma studio
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.
