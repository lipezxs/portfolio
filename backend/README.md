# Portfolio Backend — Java + MySQL + Resend

API em **Java 21 + Spring Boot 3.4** responsável por:
1. Receber os dados do formulário de contato do portfólio
2. **Persistir cada mensagem em um banco MySQL** (via Spring Data JPA + Flyway)
3. Enviar a mensagem por email usando o [Resend](https://resend.com)

A estrutura está **pronta para uso** — só falta subir o banco e preencher as
credenciais do Resend. Nenhum código precisa ser alterado.

## Estrutura do projeto

```
backend/
├── pom.xml
├── docker-compose.yml                     # MySQL + Adminer para dev local
├── .env.example
└── src/
    ├── main/java/com/felipealves/portfolio/
    │   ├── PortfolioBackendApplication.java
    │   ├── config/
    │   │   ├── ResendProperties.java      # lê RESEND_* do ambiente
    │   │   ├── ResendConfig.java          # cria o RestClient autenticado
    │   │   ├── AdminProperties.java       # lê ADMIN_API_KEY
    │   │   ├── AdminApiKeyInterceptor.java# protege rotas administrativas
    │   │   └── WebConfig.java             # CORS + registro do interceptor
    │   ├── controller/
    │   │   └── ContactController.java     # POST /api/contact, GET /api/contact/messages
    │   ├── domain/
    │   │   ├── ContactMessage.java        # entidade JPA
    │   │   └── ContactStatus.java         # RECEIVED / SENT / FAILED
    │   ├── repository/
    │   │   └── ContactMessageRepository.java
    │   ├── dto/
    │   │   ├── ContactRequest.java        # payload recebido do frontend (validado)
    │   │   ├── ContactMessageResponse.java# payload de saída da listagem
    │   │   ├── ApiResponse.java           # resposta padronizada (success/message)
    │   │   ├── ResendEmailRequest.java    # payload enviado ao Resend
    │   │   └── ResendEmailResponse.java   # resposta do Resend
    │   ├── service/
    │   │   ├── EmailService.java          # interface
    │   │   ├── ResendEmailService.java    # implementação (chama a API do Resend)
    │   │   └── ContactService.java        # orquestra: salva no banco + envia email
    │   ├── exception/
    │   │   ├── EmailSendException.java
    │   │   └── GlobalExceptionHandler.java# padroniza erros de validação/envio
    │   └── resources/
    │       ├── application.yml            # config via variáveis de ambiente
    │       └── db/migration/
    │           └── V1__create_contact_messages_table.sql   # migração Flyway
    └── test/                              # testes com H2 (perfil "test")
```

## Como funciona o fluxo de contato

1. O frontend faz `POST /api/contact` com `{ name, email, message }`.
2. A mensagem é **salva no MySQL imediatamente** com status `RECEIVED` — nada
   se perde, mesmo que o envio do email falhe.
3. O backend tenta enviar o email via Resend.
   - Sucesso → status vira `SENT` (guardando o id do Resend) e a API responde `200`.
   - Falha → status vira `FAILED`, a API responde `502`, mas **a mensagem
     continua no banco** para você consultar ou reenviar manualmente depois.
4. `GET /api/contact/messages` (protegido) lista as mensagens salvas, paginadas
   e ordenadas da mais recente para a mais antiga.

## 1. Pré-requisitos

- Java 21+
- Maven 3.9+
- Docker (para subir o MySQL local rapidamente) — ou um MySQL 8+ já disponível
- Uma conta no [Resend](https://resend.com) (tem plano gratuito)

## 2. Configurando o ambiente

Copie `.env.example` para `.env` na pasta `backend/` e preencha:

```bash
cp .env.example .env
```

```env
# Banco de dados
DB_HOST=localhost
DB_PORT=3306
DB_NAME=portfolio
DB_USERNAME=portfolio_user
DB_PASSWORD=portfolio_pass
DB_ROOT_PASSWORD=root_pass

# Resend
RESEND_API_KEY=re_xxx...
RESEND_FROM_EMAIL=onboarding@resend.dev   # ou seu domínio verificado
RESEND_TO_EMAIL=felipealvescode@gmail.com

# API / segurança
ALLOWED_ORIGINS=http://localhost:3000
ADMIN_API_KEY=troque-por-uma-chave-secreta-forte
PORT=8080
```

O `.env` é lido automaticamente (via `spring-dotenv`) e nunca deve ser
commitado — já está no `.gitignore`.

### Sobre o Resend

1. Crie uma conta em [resend.com](https://resend.com) e gere uma **API Key**
   em `resend.com/api-keys`.
2. (Recomendado) Verifique um domínio seu em `resend.com/domains` para poder
   enviar como `contato@seudominio.com`. Enquanto isso, teste com o remetente
   de sandbox `onboarding@resend.dev` (só envia para o email da sua própria
   conta Resend).

## 3. Subindo o banco de dados (local)

```bash
docker compose up -d
```

Isso sobe:
- **MySQL 8.4** em `localhost:3306` (dados persistidos em volume Docker)
- **Adminer** em `http://localhost:8081` — interface web para inspecionar as
  tabelas (sistema: MySQL, servidor: `mysql`, usuário/senha do `.env`)

Não é preciso criar tabelas manualmente: o **Flyway roda automaticamente** ao
iniciar a aplicação e cria o schema a partir de
`src/main/resources/db/migration/V1__create_contact_messages_table.sql`.

Se você já tem um MySQL rodando (local ou gerenciado — RDS, PlanetScale,
Railway, etc), só ajuste `DB_HOST`/`DB_PORT`/`DB_NAME`/`DB_USERNAME`/`DB_PASSWORD`
no `.env` e pule esta etapa.

## 4. Rodando a aplicação

```bash
mvn spring-boot:run
```

A API sobe em `http://localhost:8080` e já aplica as migrações do banco
automaticamente.

### Testando o endpoint de contato

```bash
curl -X POST http://localhost:8080/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Felipe","email":"teste@example.com","message":"Mensagem de teste com mais de dez caracteres"}'
```

Resposta esperada:
```json
{ "success": true, "message": "Mensagem enviada com sucesso! Em breve entro em contato." }
```

### Testando a listagem (endpoint protegido)

```bash
curl http://localhost:8080/api/contact/messages \
  -H "X-Admin-Key: <o mesmo valor de ADMIN_API_KEY no seu .env>"
```

Sem o header correto, a API responde `401 Unauthorized`.

Health check: `GET http://localhost:8080/actuator/health`

## 5. Conectando o frontend

No frontend (`portfolio/`), configure `NEXT_PUBLIC_API_URL` apontando para
esta API (veja `.env.local.example` na raiz do projeto):

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

Em produção, aponte para a URL onde este backend estiver hospedado e adicione
a URL do seu portfólio publicado em `ALLOWED_ORIGINS`.

## 6. Empacotando para deploy

```bash
mvn clean package
java -jar target/portfolio-backend.jar
```

Configure as variáveis de ambiente na plataforma de deploy escolhida (Railway,
Render, Fly.io, EC2 etc.) — não é necessário um arquivo `.env` em produção:

`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USERNAME`, `DB_PASSWORD`, `RESEND_API_KEY`,
`RESEND_FROM_EMAIL`, `RESEND_TO_EMAIL`, `ALLOWED_ORIGINS`, `ADMIN_API_KEY`, `PORT`

Ao iniciar em produção, o Flyway aplica as migrações pendentes automaticamente
contra o banco configurado — não é preciso rodar SQL manualmente.

## Endpoints

| Método | Rota                    | Acesso    | Descrição                                    |
|--------|-------------------------|-----------|-----------------------------------------------|
| POST   | `/api/contact`          | público   | Recebe `{ name, email, message }`, salva no banco e envia o email via Resend |
| GET    | `/api/contact/messages` | protegido | Lista mensagens salvas, paginado (`?page=0&size=20`). Requer header `X-Admin-Key` |

**Validações** (`ContactRequest`):
- `name`: 2–100 caracteres
- `email`: formato de email válido
- `message`: 10–2000 caracteres

Em caso de erro de validação, a API responde `400` com `{ success: false, message }`.
Se o Resend falhar, responde `502` (mensagem já fica salva no banco com status `FAILED`).

⚠️ **Sobre o endpoint de listagem**: a proteção por header `X-Admin-Key` é
propositalmente simples — suficiente para um portfólio pessoal. Se este
backend crescer, troque por autenticação de verdade (Spring Security +
JWT/OAuth2).

## Testes

```bash
mvn test
```

Os testes usam **H2 em memória** (perfil `test`, ver
`src/test/resources/application-test.yml`) e não dependem do MySQL rodando.
Cobrem:
- Persistência da entidade (`ContactMessageRepositoryTest`)
- Fluxo completo do endpoint de contato: sucesso, erro de validação e falha
  do Resend (`ContactControllerTest`, com `EmailService` mockado)
- Proteção do endpoint de listagem por `X-Admin-Key`

## Próximos passos sugeridos

- Adicionar autenticação real (Spring Security) se o painel administrativo crescer
- Adicionar rate limiting no `POST /api/contact` para evitar spam/abuso
- Configurar um domínio verificado no Resend para remetente próprio
