package com.felipealves.portfolio.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.felipealves.portfolio.domain.ContactStatus;
import com.felipealves.portfolio.dto.ContactRequest;
import com.felipealves.portfolio.exception.EmailSendException;
import com.felipealves.portfolio.repository.ContactMessageRepository;
import com.felipealves.portfolio.service.EmailService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Testes de ponta a ponta (HTTP -> service -> banco H2) do fluxo de contato.
 * Apenas o EmailService (chamada externa ao Resend) é mockado.
 */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ContactControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private ContactMessageRepository repository;

    @MockBean
    private EmailService emailService;

    private ContactRequest validRequest() {
        return new ContactRequest("Felipe Alves", "felipe@example.com", "Olá, gostaria de conversar sobre um projeto!");
    }

    @Test
    void devePersistirEEnviarComSucesso() throws Exception {
        when(emailService.sendContactEmail(any())).thenReturn("resend_id_123");

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest())))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));

        assertThat(repository.findAll())
                .anySatisfy(saved -> {
                    assertThat(saved.getEmail()).isEqualTo("felipe@example.com");
                    assertThat(saved.getStatus()).isEqualTo(ContactStatus.SENT);
                    assertThat(saved.getResendEmailId()).isEqualTo("resend_id_123");
                });
    }

    @Test
    void deveRetornarErroDeValidacaoParaEmailInvalido() throws Exception {
        String body = objectMapper.writeValueAsString(
                new ContactRequest("Felipe", "email-invalido", "Mensagem de teste com mais de dez caracteres"));

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false));
    }

    @Test
    void devePersistirComoFailedQuandoResendFalhar() throws Exception {
        doThrow(new EmailSendException("Falha simulada")).when(emailService).sendContactEmail(any());

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest())))
                .andExpect(status().isBadGateway())
                .andExpect(jsonPath("$.success").value(false));

        assertThat(repository.findAll())
                .anySatisfy(saved -> assertThat(saved.getStatus()).isEqualTo(ContactStatus.FAILED));
    }

    @Test
    void deveExigirChaveDeAdminParaListarMensagens() throws Exception {
        mockMvc.perform(get("/api/contact/messages"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void deveListarMensagensComChaveDeAdminCorreta() throws Exception {
        when(emailService.sendContactEmail(any())).thenReturn("id-1");
        mockMvc.perform(post("/api/contact")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(validRequest())));

        mockMvc.perform(get("/api/contact/messages").header("X-Admin-Key", "test-admin-key"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content").isArray());
    }
}
