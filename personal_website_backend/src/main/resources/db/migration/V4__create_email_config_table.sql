ALTER TABLE app_user DROP COLUMN app_password;

CREATE TABLE email_config (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    app_password VARCHAR(255) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO email_config (email, app_password)
VALUES (
    'garamohamed9@gmail.com',
    'JcYiRb3UyxW7NbqElF5MS0vKc3lLa7nTHC8u6neqa39sfgNmWFrx25qXn6g='
);