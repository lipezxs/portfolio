CREATE TABLE contact_messages (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(100)  NOT NULL,
    email           VARCHAR(255)  NOT NULL,
    message         TEXT          NOT NULL,
    status          VARCHAR(20)   NOT NULL DEFAULT 'RECEIVED',
    resend_email_id VARCHAR(100),
    created_at      DATETIME(6)   NOT NULL,
    updated_at      DATETIME(6)   NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

CREATE INDEX idx_contact_messages_created_at ON contact_messages (created_at);
CREATE INDEX idx_contact_messages_email ON contact_messages (email);
CREATE INDEX idx_contact_messages_status ON contact_messages (status);
