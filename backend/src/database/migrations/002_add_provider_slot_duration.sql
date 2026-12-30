ALTER TABLE provider_info
    ADD COLUMN IF NOT EXISTS slot_duration_minutes INTEGER NOT NULL DEFAULT 60
        CHECK (slot_duration_minutes IN (30, 60));
