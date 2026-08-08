package com.felipealves.portfolio.config;

import jakarta.validation.constraints.NotBlank;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

/**
 * Mapeia as propriedades "resend.*" do application.yml (que por sua vez
 * lêem das variáveis de ambiente / .env). Basta preencher o .env com os
 * valores reais para a integração de email funcionar — nenhum código
 * adicional é necessário.
 */
@Validated
@ConfigurationProperties(prefix = "resend")
public record ResendProperties(

        /** Chave de API do Resend (começa com "re_"). Gerada em resend.com/api-keys */
        @NotBlank(message = "Defina a variável de ambiente RESEND_API_KEY")
        String apiKey,

        /** Email remetente. Precisa ser de um domínio verificado no Resend. */
        @NotBlank(message = "Defina a variável de ambiente RESEND_FROM_EMAIL")
        String fromEmail,

        /** Email de destino, onde você quer receber as mensagens do formulário. */
        @NotBlank(message = "Defina a variável de ambiente RESEND_TO_EMAIL")
        String toEmail,

        /** URL base da API do Resend. Normalmente não precisa mudar. */
        String baseUrl
) {
    public ResendProperties {
        if (baseUrl == null || baseUrl.isBlank()) {
            baseUrl = "https://api.resend.com";
        }
    }
}
