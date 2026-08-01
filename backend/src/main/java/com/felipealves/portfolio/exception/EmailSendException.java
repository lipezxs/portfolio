package com.felipealves.portfolio.exception;

/**
 * Lançada quando a API do Resend não confirma o envio do email
 * (erro de rede, credenciais inválidas, domínio não verificado, etc).
 */
public class EmailSendException extends RuntimeException {

    public EmailSendException(String message) {
        super(message);
    }

    public EmailSendException(String message, Throwable cause) {
        super(message, cause);
    }
}
