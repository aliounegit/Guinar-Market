
-- Table des annonces des éleveurs
CREATE TABLE announcements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  breeder_name TEXT NOT NULL,
  location TEXT NOT NULL,
  weight TEXT NOT NULL,
  price INTEGER NOT NULL,
  available_count INTEGER NOT NULL,
  description TEXT,
  image_url TEXT,
  breeder_phone TEXT NOT NULL
);

-- Table des commandes
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  product_name TEXT NOT NULL,
  total_price INTEGER NOT NULL,
  with_delivery BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'Pending' NOT NULL -- Pending, Delivered, Cancelled
);

-- Row Level Security (RLS) - Basic Public Read for now
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public Read Announcements" ON announcements FOR SELECT USING (true);
CREATE POLICY "Public Insert Announcements" ON announcements FOR INSERT WITH CHECK (true);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public Insert Orders" ON orders FOR INSERT WITH CHECK (true);
-- Admin only read would be configured here in a real app
