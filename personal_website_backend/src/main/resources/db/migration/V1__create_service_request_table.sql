CREATE TYPE platforms_channels AS ENUM ('FACEBOOK','INSTAGRAM','LINKEDIN', 'TICKTOCK','YOUTUBE','SITE_WEB','AUTRE');
CREATE TYPE project_duration AS ENUM ('PONCTUEL','MENSUEL','CONTINUE');

CREATE TABLE service_request (
    id BIGSERIAL PRIMARY KEY,

    company_name VARCHAR(255) NOT NULL,
    business_sector VARCHAR(255),
    company_address TEXT,
    company_website VARCHAR(255),

    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    position_title VARCHAR(255),
    email_address VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20),

    project_objectives TEXT,
    target_audience TEXT,

    platforms_channels platforms_channels,

    desired_start_date DATE,

    project_duration project_duration,

    additional_requirements TEXT,

    is_read BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);