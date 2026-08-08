package com.felipealves.portfolio.domain;

public enum ContactStatus {
    /** Mensagem recebida e persistida, aguardando/tentando envio do email. */
    RECEIVED,
    /** Email enviado com sucesso via Resend. */
    SENT,
    /** A mensagem foi salva, mas o envio do email falhou (ver logs). */
    FAILED
}
