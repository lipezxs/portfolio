package com.felipealves.portfolio.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * - CORS: libera o acesso à API a partir das origens configuradas em
 *   ALLOWED_ORIGINS (application.yml -> app.cors.allowed-origins), separadas
 *   por vírgula. Por padrão já libera localhost:3000 (Next.js em dev).
 * - Interceptor: protege as rotas administrativas com uma chave simples.
 */
@Configuration
@EnableConfigurationProperties(AdminProperties.class)
public class WebConfig implements WebMvcConfigurer {

    @Value("${app.cors.allowed-origins}")
    private String[] allowedOrigins;

    private final AdminApiKeyInterceptor adminApiKeyInterceptor;

    public WebConfig(AdminApiKeyInterceptor adminApiKeyInterceptor) {
        this.adminApiKeyInterceptor = adminApiKeyInterceptor;
    }

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(allowedOrigins)
                .allowedMethods("GET", "POST", "OPTIONS")
                .allowedHeaders("*")
                .maxAge(3600);
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(adminApiKeyInterceptor)
                .addPathPatterns("/api/contact/messages/**", "/api/contact/messages");
    }
}
