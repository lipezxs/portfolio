package com.felipealves.portfolio.repository;

import com.felipealves.portfolio.domain.ContactMessage;
import com.felipealves.portfolio.domain.ContactStatus;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.data.domain.PageRequest;
import org.springframework.test.context.ActiveProfiles;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Usa o datasource H2 já configurado em application-test.yml (em vez do
 * embutido automático do @DataJpaTest), para reaproveitar o perfil "test"
 * com Flyway desativado e ddl-auto=create-drop.
 */
@DataJpaTest
@ActiveProfiles("test")
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
class ContactMessageRepositoryTest {

    @Autowired
    private ContactMessageRepository repository;

    @Test
    void deveSalvarERecuperarMensagemComStatusInicialReceived() {
        ContactMessage message = ContactMessage.receive("Felipe", "felipe@example.com", "Mensagem de teste");

        ContactMessage saved = repository.save(message);

        assertThat(saved.getId()).isNotNull();
        assertThat(saved.getStatus()).isEqualTo(ContactStatus.RECEIVED);
        assertThat(saved.getCreatedAt()).isNotNull();
    }

    @Test
    void deveListarMensagensDaMaisRecenteParaMaisAntiga() {
        repository.save(ContactMessage.receive("Ana", "ana@example.com", "Primeira mensagem"));
        repository.save(ContactMessage.receive("Bruno", "bruno@example.com", "Segunda mensagem"));

        var page = repository.findAllByOrderByCreatedAtDesc(PageRequest.of(0, 10));

        assertThat(page.getContent()).hasSize(2);
        assertThat(page.getContent().get(0).getEmail()).isEqualTo("bruno@example.com");
    }

    @Test
    void deveAtualizarStatusParaSentComIdDoResend() {
        ContactMessage message = repository.save(ContactMessage.receive("Carla", "carla@example.com", "Mensagem"));

        message.markAsSent("resend_abc123");
        repository.save(message);

        ContactMessage reloaded = repository.findById(message.getId()).orElseThrow();
        assertThat(reloaded.getStatus()).isEqualTo(ContactStatus.SENT);
        assertThat(reloaded.getResendEmailId()).isEqualTo("resend_abc123");
    }
}
