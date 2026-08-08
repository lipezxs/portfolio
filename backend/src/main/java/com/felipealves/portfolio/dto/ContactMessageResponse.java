package com.felipealves.portfolio.dto;

import com.felipealves.portfolio.domain.ContactMessage;
import com.felipealves.portfolio.domain.ContactStatus;

import java.time.Instant;

/**
 * Representação de uma mensagem para o painel administrativo
 * (GET /api/contact/messages). Nunca expõe a entidade JPA diretamente.
 */
public record ContactMessageResponse(
        Long id,
        String name,
        String email,
        String message,
        ContactStatus status,
        Instant createdAt
) {
    public static ContactMessageResponse from(ContactMessage entity) {
        return new ContactMessageResponse(
                entity.getId(),
                entity.getName(),
                entity.getEmail(),
                entity.getMessage(),
                entity.getStatus(),
                entity.getCreatedAt()
        );
    }
}
