package com.felipealves.portfolio.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

/**
 * Mapeia "app.admin.*". A api-key protege o endpoint de listagem de
 * mensagens (GET /api/contact/messages) — ver AdminApiKeyInterceptor.
 */
@ConfigurationProperties(prefix = "app.admin")
public record AdminProperties(String apiKey) {
}
