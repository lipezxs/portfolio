# Portfolio Backend — Integração com Resend

API em **Java 21 + Spring Boot 3.4** responsável por receber os dados do formulário de
contato do portfólio e enviá-los por email usando o [Resend](https://resend.com).

A estrutura já está **pronta para uso** — só falta preencher as credenciais do Resend.
Nenhum código precisa ser alterado para a integração funcionar.

## Estrutura do projeto

```
backend/
├── pom.xml
├── .env.example
└── src/main/java/com/felipealves/portfolio/
    ├── PortfolioBackendApplication.java   # classe main
    ├── config/
    │   ├── ResendProperties.java          # lê RESEND_* do ambiente
    │   ├── ResendConfig.java              # cria o RestClient autenticado
    │   └── CorsConfig.java                # libera o frontend a chamar a API
    ├── controller/
    │   └── ContactController.java         # POST /api/contact
    ├── dto/
    │   ├── ContactRequest.java            # payload recebido do frontend (validado)
    │   ├── ApiResponse.java               # resposta padronizada (success/message)
    │   ├── ResendEmailRequest.java        # payload enviado ao Resend
    │   └── ResendEmailResponse.java       # resposta do Resend
    ├── service/
    │   ├── EmailService.java              # interface
    │   └── ResendEmailService.java        # implementação (chama a API do Resend)
    └── exception/
        ├── EmailSendException.java
        └── GlobalExceptionHandler.java    # padroniza erros de validação/envio
```

## 1. Pré-requisitos

- Java 21+
- Maven 3.9+ (ou use `./mvnw` se adicionar o wrapper)
- Uma conta no [Resend](https://resend.com) (tem plano gratuito)

## 2. Configurando o Resend

1. Crie uma conta em [resend.com](https://resend.com) e gere uma **API Key** em
   `resend.com/api-keys`.
2. (Recomendado) Verifique um domínio seu em `resend.com/domains` para poder enviar
   como `contato@seudominio.com`. Enquanto isso, você pode testar com o remetente
   de sandbox `onboarding@resend.dev` (funciona, mas só envia para o email da sua
   própria conta Resend).
3. Copie `.env.example` para `.env` na pasta `backend/` e preencha:

```bash
cp .env.example .env
```

```env
RESEND_API_KEY=re_xxx...
RESEND_FROM_EMAIL=onboarding@resend.dev   # ou seu domínio verificado
RESEND_TO_EMAIL=felipealvescode@gmail.com # para onde as mensagens chegam
ALLOWED_ORIGINS=http://localhost:3000
PORT=8080
```

O `.env` é lido automaticamente (via `spring-dotenv`) e nunca deve ser commitado —
já está no `.gitignore`.

## 3. Rodando localmente

```bash
cd backend
mvn spring-boot:run
```

A API sobe em `http://localhost:8080`. Teste com:

```bash
curl -X POST http://localhost:8080/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Felipe","email":"teste@example.com","message":"Mensagem de teste com mais de dez caracteres"}'
```

Resposta esperada:
```json
{ "success": true, "message": "Mensagem enviada com sucesso! Em breve entro em contato." }
```

Health check: `GET http://localhost:8080/actuator/health`

## 4. Conectando o frontend

No frontend (`portfolio/`), configure a variável de ambiente `NEXT_PUBLIC_API_URL`
apontando para esta API (veja `.env.local.example` na raiz do projeto):

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

Em produção, aponte para a URL onde este backend estiver hospedado (Railway,
Render, Fly.io, EC2, etc.) e adicione a URL do seu portfólio publicado em
`ALLOWED_ORIGINS`.

## 5. Empacotando para deploy

```bash
mvn clean package
java -jar target/portfolio-backend.jar
```

Configure as variáveis de ambiente (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`,
`RESEND_TO_EMAIL`, `ALLOWED_ORIGINS`, `PORT`) na plataforma de deploy escolhida —
não é necessário um arquivo `.env` em produção.

## Endpoint

| Método | Rota            | Descrição                                    |
|--------|-----------------|-----------------------------------------------|
| POST   | `/api/contact`  | Recebe `{ name, email, message }` e envia o email via Resend |

**Validações** (`ContactRequest`):
- `name`: 2–100 caracteres
- `email`: formato de email válido
- `message`: 10–2000 caracteres

Em caso de erro de validação, a API responde `400` com `{ success: false, message }`.
Se o Resend falhar, responde `502` com uma mensagem amigável.

## Testes

```bash
mvn test
```

Inclui testes do `ContactController` cobrindo envio com sucesso, erro de validação
e falha na integração com o Resend (com `EmailService` mockado).
