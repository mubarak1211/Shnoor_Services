
BEGIN;

CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE roles (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(30) UNIQUE NOT NULL
);

INSERT INTO roles (name)
VALUES
('ADMIN'),
('PROVIDER'),
('CUSTOMER')
ON CONFLICT (name) DO NOTHING;


CREATE TABLE users (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    role_id BIGINT NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(15),
    password TEXT NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_user_role
        FOREIGN KEY (role_id)
        REFERENCES roles(id)
        ON DELETE RESTRICT
);


CREATE TABLE customer_info (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT UNIQUE NOT NULL,
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(10),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_customer_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);


CREATE TABLE service_categories (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE provider_info (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT UNIQUE NOT NULL,
    category_id BIGINT NOT NULL,
    slot_duration_minutes INTEGER NOT NULL DEFAULT 60
        CHECK (slot_duration_minutes IN (30, 60)),
    business_name VARCHAR(150),
    description TEXT,
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(10),
    approval_status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
        CHECK (approval_status IN ('PENDING', 'APPROVED', 'REJECTED')),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_provider_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_provider_category
        FOREIGN KEY (category_id)
        REFERENCES service_categories(id)
        ON DELETE RESTRICT,

    CONSTRAINT unique_provider_category_pair
        UNIQUE (id, category_id)
);


CREATE TABLE services (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    category_id BIGINT NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    duration_minutes INTEGER NOT NULL
        CHECK (duration_minutes > 0),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_service_category
        FOREIGN KEY (category_id)
        REFERENCES service_categories(id)
        ON DELETE RESTRICT,

    CONSTRAINT unique_service_per_category
        UNIQUE (category_id, name),

    CONSTRAINT unique_service_category_pair
        UNIQUE (id, category_id)
);


CREATE TABLE provider_services (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    provider_id BIGINT NOT NULL,
    service_id BIGINT NOT NULL,
    category_id BIGINT NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_provider_service_provider
        FOREIGN KEY (provider_id, category_id)
        REFERENCES provider_info(id, category_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_provider_service_service
        FOREIGN KEY (service_id, category_id)
        REFERENCES services(id, category_id)
        ON DELETE RESTRICT,

    CONSTRAINT unique_provider_service
        UNIQUE (provider_id, service_id),

    CONSTRAINT unique_provider_service_pair
        UNIQUE (id, provider_id)
);


CREATE TABLE provider_availability (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    provider_id BIGINT NOT NULL,
    day_of_week SMALLINT NOT NULL
        CHECK (day_of_week BETWEEN 0 AND 6),
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    is_available BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_availability_provider
        FOREIGN KEY (provider_id)
        REFERENCES provider_info(id)
        ON DELETE CASCADE,

    CONSTRAINT valid_availability_time
        CHECK (end_time > start_time),

    CONSTRAINT unique_provider_schedule
        UNIQUE (provider_id, day_of_week, start_time)
);


CREATE TABLE provider_unavailability (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    provider_id BIGINT NOT NULL,
    start_at TIMESTAMPTZ NOT NULL,
    end_at TIMESTAMPTZ NOT NULL,
    reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_unavailability_provider
        FOREIGN KEY (provider_id)
        REFERENCES provider_info(id)
        ON DELETE CASCADE,

    CONSTRAINT valid_unavailability_time
        CHECK (end_at > start_at)
);


-- Maintains a separate daily token counter for each provider

CREATE TABLE provider_daily_tokens (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    provider_id BIGINT NOT NULL,
    appointment_date DATE NOT NULL,
    last_token_number INTEGER NOT NULL DEFAULT 0
        CHECK (last_token_number >= 0),

    CONSTRAINT fk_daily_token_provider
        FOREIGN KEY (provider_id)
        REFERENCES provider_info(id)
        ON DELETE CASCADE,

    CONSTRAINT unique_provider_daily_token
        UNIQUE (provider_id, appointment_date)
);


CREATE TABLE appointments (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    provider_id BIGINT NOT NULL,
    provider_service_id BIGINT,

    appointment_date DATE NOT NULL,
    token_number INTEGER NOT NULL
        CHECK (token_number > 0),

    appointment_start TIMESTAMPTZ NOT NULL,
    appointment_end TIMESTAMPTZ NOT NULL,

    status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
        CHECK (
            status IN (
                'PENDING',
                'CONFIRMED',
                'REJECTED',
                'CANCELLED',
                'COMPLETED'
            )
        ),

    customer_note TEXT,
    cancellation_reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_appointment_customer
        FOREIGN KEY (customer_id)
        REFERENCES customer_info(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_appointment_provider
        FOREIGN KEY (provider_id)
        REFERENCES provider_info(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_appointment_provider_service
        FOREIGN KEY (provider_service_id, provider_id)
        REFERENCES provider_services(id, provider_id)
        ON DELETE RESTRICT,

    CONSTRAINT valid_appointment_time
        CHECK (appointment_end > appointment_start),

    CONSTRAINT unique_appointment_details
        UNIQUE (id, customer_id, provider_id),

    CONSTRAINT unique_provider_appointment_token
        UNIQUE (provider_id, appointment_date, token_number)
);


ALTER TABLE appointments
ADD CONSTRAINT prevent_provider_double_booking
EXCLUDE USING gist (
    provider_id WITH =,
    tstzrange(appointment_start, appointment_end, '[)') WITH &&
)
WHERE (status IN ('PENDING', 'CONFIRMED'));

CREATE INDEX idx_appointments_provider_start
    ON appointments (provider_id, appointment_start);


CREATE TABLE notifications (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    recipient_user_id BIGINT NOT NULL,
    appointment_id BIGINT,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    notification_type VARCHAR(50) NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_notification_user
        FOREIGN KEY (recipient_user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_notification_appointment
        FOREIGN KEY (appointment_id)
        REFERENCES appointments(id)
        ON DELETE SET NULL
);


CREATE TABLE reviews (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    appointment_id BIGINT UNIQUE NOT NULL,
    customer_id BIGINT NOT NULL,
    provider_id BIGINT NOT NULL,
    rating SMALLINT NOT NULL
        CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_review_appointment_details
        FOREIGN KEY (appointment_id, customer_id, provider_id)
        REFERENCES appointments(id, customer_id, provider_id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_review_customer
        FOREIGN KEY (customer_id)
        REFERENCES customer_info(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_review_provider
        FOREIGN KEY (provider_id)
        REFERENCES provider_info(id)
        ON DELETE RESTRICT
);


CREATE TABLE activity_logs (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT,
    activity_type VARCHAR(100) NOT NULL,
    description TEXT,
    entity_type VARCHAR(50),
    entity_id BIGINT,
    metadata JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_activity_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE SET NULL
);

COMMIT;
