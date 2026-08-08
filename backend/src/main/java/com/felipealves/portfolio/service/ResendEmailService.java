package com.felipealves.portfolio.service;

import com.felipealves.portfolio.config.ResendProperties;
import com.felipealves.portfolio.dto.ContactRequest;
import com.felipealves.portfolio.dto.ResendEmailRequest;
import com.felipealves.portfolio.dto.ResendEmailResponse;
import com.felipealves.portfolio.exception.EmailSendException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import java.util.List;

/**
 * Implementação real da integração com o Resend (https://resend.com).
 *
 * Como funciona:
 * 1. Monta o payload com os dados do formulário de contato.
 * 2. Faz um POST autenticado para /emails na API do Resend (o RestClient já
 *    vem com o header Authorization configurado em ResendConfig).
 * 3. Usa "reply_to" com o email de quem preencheu o formulário, para que
 *    basta clicar em "Responder" no seu email para falar diretamente com a pessoa.
 *
 * Pré-requisitos para funcionar (ver README.md do backend):
 * - Conta no Resend com domínio verificado (ou usar o domínio de testes onboarding@resend.dev)
 * - Variáveis de ambiente RESEND_API_KEY, RESEND_FROM_EMAIL, RESEND_TO_EMAIL preenchidas
 */
@Service
public class ResendEmailService implements EmailService {

    private static final Logger log = LoggerFactory.getLogger(ResendEmailService.class);
    private static final String EMAILS_ENDPOINT = "/emails";

    private final RestClient resendRestClient;
    private final ResendProperties properties;

    public ResendEmailService(RestClient resendRestClient, ResendProperties properties) {
        this.resendRestClient = resendRestClient;
        this.properties = properties;
    }

    @Override
    public String sendContactEmail(ContactRequest request) {
        ResendEmailRequest payload = new ResendEmailRequest(
                properties.fromEmail(),
                List.of(properties.toEmail()),
                "Novo contato pelo portfólio: " + request.name(),
                buildHtmlBody(request),
                request.email()
        );

        try {
            ResendEmailResponse response = resendRestClient.post()
                    .uri(EMAILS_ENDPOINT)
                    .body(payload)
                    .retrieve()
                    .body(ResendEmailResponse.class);

            if (response == null || response.id() == null) {
                throw new EmailSendException("O Resend não retornou uma confirmação de envio.");
            }

            log.info("Email de contato enviado com sucesso. Resend id={}", response.id());
            return response.id();
        } catch (RestClientException ex) {
            throw new EmailSendException("Falha ao chamar a API do Resend: " + ex.getMessage(), ex);
        }
    }

    private String buildHtmlBody(ContactRequest request) {
        return """
                <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto;">
                  <h2 style="color: #355ee3;">Nova mensagem pelo portfólio</h2>
                  <p><strong>Nome:</strong> %s</p>
                  <p><strong>Email:</strong> %s</p>
                  <p><strong>Mensagem:</strong></p>
                  <p style="white-space: pre-line; background: #f5f6fa; padding: 16px; border-radius: 8px;">%s</p>
                </div>
                """.formatted(escapeHtml(request.name()), escapeHtml(request.email()), escapeHtml(request.message()));
    }

    /** Escapa caracteres HTML básicos para evitar injeção no corpo do email. */
    private String escapeHtml(String input) {
        return input
                .replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;")
                .replace("\"", "&quot;")
                .replace("'", "&#39;");
    }
}
