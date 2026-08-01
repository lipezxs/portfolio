package com.felipealves.portfolio.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

/**
 * Payload no formato esperado pelo endpoint POST https://api.resend.com/emails.
 * Ver documentação: https://resend.com/docs/api-reference/emails/send-email
 */
public record ResendEmailRequest(
        String from,
        List<String> to,
        String subject,
        String html,

        @JsonProperty("reply_to")
        String replyTo
) {
}
