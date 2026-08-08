package com.felipealves.portfolio.exception;

import com.felipealves.portfolio.dto.ApiResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/**
 * Centraliza o tratamento de erros da API, garantindo que o frontend
 * sempre receba um ApiResponse consistente, mesmo em caso de falha.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    /** Erros de validação do @Valid (ex: email inválido, campo vazio). */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse> handleValidation(MethodArgumentNotValidException ex) {
        String message = ex.getBindingResult().getFieldErrors().stream()
                .findFirst()
                .map(error -> error.getDefaultMessage())
                .orElse("Dados inválidos");

        return ResponseEntity.badRequest().body(ApiResponse.error(message));
    }

    /** Falha ao enviar o email (Resend indisponível, chave inválida, etc). A mensagem já foi salva no banco. */
    @ExceptionHandler(EmailSendException.class)
    public ResponseEntity<ApiResponse> handleEmailSend(EmailSendException ex) {
        log.error("Falha ao enviar email via Resend: {}", ex.getMessage(), ex);
        return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                .body(ApiResponse.error("Não foi possível enviar sua mensagem no momento. Tente novamente em instantes."));
    }

    /** Qualquer outro erro inesperado. */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse> handleGeneric(Exception ex) {
        log.error("Erro inesperado: {}", ex.getMessage(), ex);
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("Erro interno. Tente novamente mais tarde."));
    }
}
