package com.felipealves.portfolio.repository;

import com.felipealves.portfolio.domain.ContactMessage;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {

    /** Lista as mensagens da mais recente para a mais antiga (usado no painel de leitura). */
    Page<ContactMessage> findAllByOrderByCreatedAtDesc(Pageable pageable);
}
