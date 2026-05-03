-- Supabase SQL Schema for InBar Inventory System
-- Copy and paste this into your Supabase SQL Editor

-- Create products table
CREATE TABLE products (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    sku VARCHAR(100) NOT NULL UNIQUE,
    category VARCHAR(100) NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    min_stock INTEGER NOT NULL DEFAULT 5,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create stock_logs table
CREATE TABLE stock_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    change_amount INTEGER NOT NULL,
    type VARCHAR(10) NOT NULL CHECK (type IN ('in', 'out')),
    user_id VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_products_sku ON products(sku);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_stock_logs_product_id ON stock_logs(product_id);
CREATE INDEX idx_stock_logs_created_at ON stock_logs(created_at);

-- Create updated_at trigger for products table
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_products_updated_at 
    BEFORE UPDATE ON products 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock_logs ENABLE ROW LEVEL SECURITY;

-- Create policies for products table
CREATE POLICY "Allow all operations on products" ON products
    FOR ALL USING (true);

-- Create policies for stock_logs table
CREATE POLICY "Allow all operations on stock_logs" ON stock_logs
    FOR ALL USING (true);

-- Insert sample data (optional - can be removed for production)
INSERT INTO products (name, sku, category, stock, min_stock, price) VALUES
('Laptop Dell XPS 13', 'LAPTOP-001', 'Electronics', 15, 5, 1299.99),
('Wireless Mouse Logitech', 'MOUSE-001', 'Accessories', 50, 10, 29.99),
('USB-C Cable 2m', 'CABLE-001', 'Accessories', 100, 20, 12.99),
('Monitor 27" 4K', 'MONITOR-001', 'Electronics', 8, 3, 499.99),
('Keyboard Mechanical', 'KEYBOARD-001', 'Accessories', 25, 8, 89.99);
