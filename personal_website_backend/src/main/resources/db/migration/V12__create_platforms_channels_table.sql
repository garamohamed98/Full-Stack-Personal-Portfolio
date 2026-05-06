ALTER TABLE service_orders
    ALTER COLUMN platforms_channels TYPE text[]
    USING ARRAY[platforms_channels::text];

DROP TYPE platforms_channels;