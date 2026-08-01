package com.felipealves.portfolio.controller;

import com.felipealves.portfolio.dto.ApiResponse;
import com.felipealves.portfolio.dto.ContactRequest;
import com.felipealves.portfolio.service.EmailService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Endpoint consumido pelo formulário de contato do portfólio
 * (frontend: lib/api.ts -> sendContactMessage).
 */
@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final EmailService emailService;

    public ContactController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse> sendContactMessage(@Valid @RequestBody ContactRequest request) {
        emailService.sendContactEmail(request);
        return ResponseEntity.ok(ApiResponse.ok("Mensagem enviada com sucesso! Em breve entro em contato."));
    }
}
