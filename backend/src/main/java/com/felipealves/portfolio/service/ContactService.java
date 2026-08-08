package com.felipealves.portfolio.service;

import com.felipealves.portfolio.domain.ContactMessage;
import com.felipealves.portfolio.dto.ApiResponse;
import com.felipealves.portfolio.dto.ContactMessageResponse;
import com.felipealves.portfolio.dto.ContactRequest;
import com.felipealves.portfolio.exception.EmailSendException;
import com.felipealves.portfolio.repository.ContactMessageRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

/**
 * Orquestra o fluxo do formulário de contato:
 *
 * 1. Salva a mensagem no banco (status RECEIVED) — isso acontece SEMPRE,
 *    então nenhum contato é perdido mesmo que o envio do email falhe.
 * 2. Tenta enviar o email via Resend.
 * 3. Atualiza o status da mensagem para SENT (com o id do Resend) ou FAILED.
 *
 * Se o envio falhar, a exceção é propagada para o controller (que responde
 * 502 ao frontend), mas o registro já está seguro no banco e pode ser
 * consultado/reenviado depois pelo endpoint administrativo.
 */
@Service
public class ContactService {

    private static final Logger log = LoggerFactory.getLogger(ContactService.class);

    private final ContactMessageRepository repository;
    private final EmailService emailService;

    public ContactService(ContactMessageRepository repository, EmailService emailService) {
        this.repository = repository;
        this.emailService = emailService;
    }

    public ApiResponse handleContactRequest(ContactRequest request) {
        ContactMessage entity = ContactMessage.receive(request.name(), request.email(), request.message());
        entity = repository.save(entity);
        log.info("Mensagem de contato #{} recebida de {}", entity.getId(), entity.getEmail());

        try {
            String resendEmailId = emailService.sendContactEmail(request);
            entity.markAsSent(resendEmailId);
            repository.save(entity);
            return ApiResponse.ok("Mensagem enviada com sucesso! Em breve entro em contato.");
        } catch (EmailSendException ex) {
            entity.markAsFailed();
            repository.save(entity);
            // Propaga para o GlobalExceptionHandler responder 502 ao frontend.
            // O registro fica salvo com status FAILED para consulta/reenvio manual.
            throw ex;
        }
    }

    public Page<ContactMessageResponse> listMessages(Pageable pageable) {
        return repository.findAllByOrderByCreatedAtDesc(pageable)
                .map(ContactMessageResponse::from);
    }
}
