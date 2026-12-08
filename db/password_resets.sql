CREATE TABLE password_resets (
    token_hash CHAR(64) PRIMARY KEY,
    user_id    INT      NOT NULL,
    expires_at BIGINT   NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);