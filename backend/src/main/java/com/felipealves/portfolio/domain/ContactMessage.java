package com.felipealves.portfolio.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;

/**
 * Representa uma mensagem enviada pelo formulário de contato do portfólio.
 * Toda mensagem é salva no banco ANTES de tentar enviar o email — assim,
 * mesmo que o Resend falhe, nenhum contato se perde (fica com status FAILED
 * e pode ser reenviado manualmente depois).
 *
 * Mapeada para a tabela "contact_messages" (ver migração
 * db/migration/V1__create_contact_messages_table.sql).
 */
@Entity
@Table(name = "contact_messages")
public class ContactMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, length = 255)
    private String email;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ContactStatus status;

    /** Id retornado pelo Resend ao enviar o email, útil para rastreio/suporte. */
    @Column(name = "resend_email_id", length = 100)
    private String resendEmailId;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    /** Construtor exigido pelo JPA. */
    protected ContactMessage() {
    }

    private ContactMessage(String name, String email, String message) {
        this.name = name;
        this.email = email;
        this.message = message;
        this.status = ContactStatus.RECEIVED;
    }

    /** Cria uma nova mensagem com status inicial RECEIVED. */
    public static ContactMessage receive(String name, String email, String message) {
        return new ContactMessage(name, email, message);
    }

    public void markAsSent(String resendEmailId) {
        this.status = ContactStatus.SENT;
        this.resendEmailId = resendEmailId;
    }

    public void markAsFailed() {
        this.status = ContactStatus.FAILED;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getMessage() {
        return message;
    }

    public ContactStatus getStatus() {
        return status;
    }

    public String getResendEmailId() {
        return resendEmailId;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }
}
