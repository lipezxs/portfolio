package com.felipealves.portfolio.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.felipealves.portfolio.exception.EmailSendException;
import com.felipealves.portfolio.service.EmailService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.doThrow;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ContactController.class)
class ContactControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private EmailService emailService;

    @Test
    void deveEnviarMensagemComSucesso() throws Exception {
        doNothing().when(emailService).sendContactEmail(any());

        String body = objectMapper.writeValueAsString(new PayloadTest("Felipe Alves", "felipe@example.com", "Olá, gostaria de conversar sobre um projeto!"));

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }

    @Test
    void deveRetornarErroDeValidacaoParaEmailInvalido() throws Exception {
        String body = objectMapper.writeValueAsString(new PayloadTest("Felipe", "email-invalido", "Mensagem de teste com mais de dez caracteres"));

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false));
    }

    @Test
    void deveRetornarBadGatewayQuandoResendFalhar() throws Exception {
        doThrow(new EmailSendException("Falha simulada")).when(emailService).sendContactEmail(any());

        String body = objectMapper.writeValueAsString(new PayloadTest("Felipe Alves", "felipe@example.com", "Mensagem de teste com mais de dez caracteres"));

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadGateway())
                .andExpect(jsonPath("$.success").value(false));
    }

    private record PayloadTest(String name, String email, String message) {
    }
}
