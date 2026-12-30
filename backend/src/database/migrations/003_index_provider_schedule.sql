CREATE INDEX IF NOT EXISTS idx_appointments_provider_start
    ON appointments (provider_id, appointment_start);
