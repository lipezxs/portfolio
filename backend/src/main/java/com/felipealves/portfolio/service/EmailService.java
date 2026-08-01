package com.felipealves.portfolio.service;

import com.felipealves.portfolio.dto.ContactRequest;

public interface EmailService {

    /**
     * Envia a mensagem do formulário de contato para o email de destino
     * configurado (resend.to-email).
     *
     * @throws com.felipealves.portfolio.exception.EmailSendException se o envio falhar
     */
    void sendContactEmail(ContactRequest request);
}
