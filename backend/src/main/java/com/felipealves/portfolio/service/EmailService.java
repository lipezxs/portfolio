package com.felipealves.portfolio.service;

import com.felipealves.portfolio.dto.ContactRequest;

public interface EmailService {

    /**
     * Envia a mensagem do formulário de contato para o email de destino
     * configurado (resend.to-email).
     *
     * @return o id do email retornado pelo Resend, para rastreio.
     * @throws com.felipealves.portfolio.exception.EmailSendException se o envio falhar
     */
    String sendContactEmail(ContactRequest request);
}
