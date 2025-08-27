# 🚀 API REST com Node.js - Projeto de Estudo

Este é um projeto de estudo focado no desenvolvimento de APIs REST utilizando **Node.js** e frameworks modernos. O projeto demonstra boas práticas de desenvolvimento, arquitetura limpa e utilização de tecnologias atuais do ecossistema Node.js.

## 🎯 Objetivos do Projeto

- Aprender e praticar desenvolvimento de APIs REST com Node.js
- Implementar arquitetura MVC (Model-View-Controller)
- Utilizar TypeScript para desenvolvimento mais robusto
- Aplicar validação de dados com Zod
- Implementar tratamento de erros personalizado
- Trabalhar com middlewares do Express.js
- Estruturar rotas de forma organizada

## 🛠️ Tecnologias Utilizadas

### Core
- **Node.js** - Runtime JavaScript
- **TypeScript** - Superset JavaScript com tipagem estática
- **Express.js** - Framework web para Node.js

### Validação e Tratamento de Erros
- **Zod** - Biblioteca de validação de esquemas TypeScript-first
- **AppError** - Classe personalizada para tratamento de erros

### Desenvolvimento
- **TSX** - Executor TypeScript para desenvolvimento
- **@types/express** - Tipos TypeScript para Express
- **@types/node** - Tipos TypeScript para Node.js

## 📁 Estrutura do Projeto

```
src/
├── controllers/          # Controladores da aplicação
│   └── products-controller.ts
├── middlewares/          # Middlewares personalizados
│   └── my-middleware.ts
├── routes/               # Definição de rotas
│   ├── index.ts
│   └── products-routes.ts
├── types/                # Definições de tipos TypeScript
│   └── request.d.ts
├── utils/                # Utilitários e classes auxiliares
│   └── app-error.ts
└── server.ts             # Arquivo principal do servidor
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn

### Instalação
```bash
# Clone o repositório
git clone <url-do-repositorio>
cd api-rest

# Instale as dependências
npm install
```

### Executando o Projeto
```bash
# Modo desenvolvimento (com hot-reload)
npm run dev

# O servidor estará rodando em http://localhost:3333
```

## 📚 Funcionalidades Implementadas

### 1. **Sistema de Rotas**
- Estrutura modular de rotas
- Separação clara entre diferentes recursos (products)

### 2. **Controladores**
- Implementação do padrão MVC
- Métodos CRUD básicos (index, show, create, update, remove)
- Validação de dados de entrada

### 3. **Validação com Zod**
- Validação de esquemas TypeScript-first
- Validação de campos obrigatórios e opcionais
- Mensagens de erro personalizadas

### 4. **Tratamento de Erros**
- Classe `AppError` personalizada
- Tratamento específico para erros de validação Zod
- Middleware global de tratamento de erros

### 5. **Middlewares**
- Middleware personalizado para autenticação simulada
- Injeção de dados no objeto request

## 🔧 Endpoints da API

### Produtos (`/products`)

#### GET `/products`
- **Descrição**: Lista produtos com paginação
- **Query Params**: `page`, `limit`
- **Resposta**: String formatada com informações de paginação

#### POST `/products`
- **Descrição**: Cria um novo produto
- **Body**: 
  ```json
  {
    "name": "string (mín. 6 caracteres)",
    "price": "number (positivo)"
  }
  ```
- **Validações**: 
  - Nome obrigatório com mínimo de 6 caracteres
  - Preço obrigatório e positivo
- **Resposta**: Produto criado com status 201

## 🎓 Conceitos Aprendidos

### TypeScript
- Configuração de projeto TypeScript
- Tipagem estática para APIs
- Interfaces e tipos personalizados
- Configuração de compilador

### Express.js
- Criação de servidor HTTP
- Sistema de rotas modular
- Middlewares personalizados
- Tratamento de requisições e respostas

### Validação de Dados
- Uso do Zod para validação
- Esquemas de validação TypeScript-first
- Tratamento de erros de validação

### Arquitetura de Software
- Padrão MVC
- Separação de responsabilidades
- Estrutura de pastas organizada
- Tratamento centralizado de erros

## 🔮 Próximos Passos

- [ ] Implementar banco de dados (SQLite/PostgreSQL)
- [ ] Adicionar autenticação JWT
- [ ] Implementar testes unitários
- [ ] Adicionar documentação com Swagger
- [ ] Implementar cache com Redis
- [ ] Adicionar logs estruturados
- [ ] Implementar rate limiting
- [ ] Adicionar validação de entrada mais robusta

## 📝 Licença

Este projeto é de uso educacional e está sob a licença ISC.

---

**Desenvolvido por**: Wendel Campos Aguiar  
**Versão**: 1.0.0  
**Última atualização**: 2024
