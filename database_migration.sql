-- ============================================
-- GUINAR MARKET - DATABASE MIGRATION SCRIPT
-- ============================================
-- Execute this in Supabase SQL Editor
-- This will add missing columns to existing tables

-- Add missing columns to orders table
ALTER TABLE orders ADD COLUMN IF NOT EXISTS quantity INTEGER DEFAULT 1;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_fee INTEGER DEFAULT 0;

-- Add missing columns to announcements table  
ALTER TABLE announcements ADD COLUMN IF NOT EXISTS breeder_phone TEXT;
ALTER TABLE announcements ADD COLUMN IF NOT EXISTS description TEXT;

-- Ensure status columns exist with proper defaults
DO $$ 
BEGIN
  -- Check and add status column to orders
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='orders' AND column_name='status'
  ) THEN
    ALTER TABLE orders ADD COLUMN status TEXT DEFAULT 'Pending' NOT NULL;
  END IF;
  
  -- Check and add status column to announcements
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='announcements' AND column_name='status'
  ) THEN
    ALTER TABLE announcements ADD COLUMN status TEXT DEFAULT 'Pending' NOT NULL;
  END IF;
END $$;

-- Verify the changes
SELECT column_name, data_type, column_default 
FROM information_schema.columns 
WHERE table_name = 'orders'
ORDER BY ordinal_position;

SELECT column_name, data_type, column_default 
FROM information_schema.columns 
WHERE table_name = 'announcements'
ORDER BY ordinal_position;
