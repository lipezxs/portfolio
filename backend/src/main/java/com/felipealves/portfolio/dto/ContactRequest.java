package com.felipealves.portfolio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Corpo esperado no POST /api/contact, enviado pelo formulário de contato
 * do portfólio (components/contact-section.tsx).
 */
public record ContactRequest(

        @NotBlank(message = "O nome é obrigatório")
        @Size(min = 2, max = 100, message = "O nome deve ter entre 2 e 100 caracteres")
        String name,

        @NotBlank(message = "O email é obrigatório")
        @Email(message = "Informe um email válido")
        @Size(max = 255, message = "Email muito longo")
        String email,

        @NotBlank(message = "A mensagem é obrigatória")
        @Size(min = 10, max = 2000, message = "A mensagem deve ter entre 10 e 2000 caracteres")
        String message
) {
}
