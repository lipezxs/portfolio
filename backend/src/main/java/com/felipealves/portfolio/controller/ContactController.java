package com.felipealves.portfolio.controller;

import com.felipealves.portfolio.dto.ApiResponse;
import com.felipealves.portfolio.dto.ContactMessageResponse;
import com.felipealves.portfolio.dto.ContactRequest;
import com.felipealves.portfolio.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Endpoints do formulário de contato do portfólio.
 *
 * - POST /api/contact           -> público, usado pelo formulário (lib/api.ts)
 * - GET  /api/contact/messages  -> protegido por header X-Admin-Key
 *   (ver AdminApiKeyInterceptor), lista as mensagens salvas no banco.
 */
@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse> sendContactMessage(@Valid @RequestBody ContactRequest request) {
        ApiResponse response = contactService.handleContactRequest(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/messages")
    public ResponseEntity<Page<ContactMessageResponse>> listMessages(
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(contactService.listMessages(pageable));
    }
}
