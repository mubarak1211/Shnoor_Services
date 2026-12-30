-- Provider-only booking requests do not have a selected service.
-- Existing appointments keep their provider_service_id.
ALTER TABLE appointments
    ALTER COLUMN provider_service_id DROP NOT NULL;
