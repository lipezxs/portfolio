package com.felipealves.portfolio.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

/**
 * Proteção mínima para os endpoints administrativos (ex: listar mensagens
 * recebidas). Exige o header "X-Admin-Key" com o valor configurado em
 * ADMIN_API_KEY.
 *
 * Isso é propositalmente simples — o suficiente para um portfólio pessoal.
 * Se este backend crescer (mais rotas admin, múltiplos usuários, etc),
 * troque por Spring Security com autenticação de verdade (JWT/OAuth2).
 */
@Component
public class AdminApiKeyInterceptor implements HandlerInterceptor {

    private static final String HEADER_NAME = "X-Admin-Key";

    private final AdminProperties adminProperties;

    public AdminApiKeyInterceptor(AdminProperties adminProperties) {
        this.adminProperties = adminProperties;
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws java.io.IOException {
        String configuredKey = adminProperties.apiKey();

        if (configuredKey == null || configuredKey.isBlank()) {
            response.sendError(HttpServletResponse.SC_SERVICE_UNAVAILABLE,
                    "ADMIN_API_KEY não configurada no servidor.");
            return false;
        }

        String providedKey = request.getHeader(HEADER_NAME);
        if (!configuredKey.equals(providedKey)) {
            response.sendError(HttpServletResponse.SC_UNAUTHORIZED,
                    "Header X-Admin-Key ausente ou inválido.");
            return false;
        }

        return true;
    }
}
