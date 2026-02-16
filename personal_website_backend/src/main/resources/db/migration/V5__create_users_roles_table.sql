CREATE TABLE roles (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE users_roles (
    user_id BIGINT REFERENCES app_user(id) ON DELETE CASCADE,
    role_id BIGINT REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY(user_id, role_id)
);

INSERT INTO roles (name) VALUES ('ADMIN'), ('USER');

INSERT INTO users_roles (user_id, role_id)
SELECT
    au.id as user_id,
    r.id as role_id
FROM app_user au
CROSS JOIN LATERAL unnest(au.role) as role_name
JOIN roles r ON r.name = role_name::text;

ALTER TABLE app_user DROP COLUMN role;

DROP TYPE role_type;