-- Last Mile Delivery System Database Schema

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    role VARCHAR(50) NOT NULL CHECK (role IN ('customer', 'agent', 'admin')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Zones Table
CREATE TABLE IF NOT EXISTS zones (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    min_latitude DECIMAL(10, 8),
    max_latitude DECIMAL(10, 8),
    min_longitude DECIMAL(11, 8),
    max_longitude DECIMAL(11, 8),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Agents Table
CREATE TABLE IF NOT EXISTS agents (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    zone_id UUID REFERENCES zones(id),
    status VARCHAR(50) NOT NULL DEFAULT 'Available' CHECK (status IN ('Available', 'Assigned', 'On Break', 'Offline')),
    current_load INTEGER DEFAULT 0,
    last_latitude DECIMAL(10, 8),
    last_longitude DECIMAL(11, 8),
    last_updated TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Rate Cards Table
CREATE TABLE IF NOT EXISTS rate_cards (
    id UUID PRIMARY KEY,
    from_zone_id UUID NOT NULL REFERENCES zones(id),
    to_zone_id UUID NOT NULL REFERENCES zones(id),
    order_type VARCHAR(50) NOT NULL CHECK (order_type IN ('B2B', 'B2C')),
    rate_per_kg DECIMAL(10, 2) NOT NULL,
    min_charge DECIMAL(10, 2),
    max_charge DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders Table
CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY,
    customer_id UUID NOT NULL REFERENCES users(id),
    agent_id UUID REFERENCES users(id),
    pickup_address TEXT NOT NULL,
    drop_address TEXT NOT NULL,
    pickup_zone_id UUID REFERENCES zones(id),
    drop_zone_id UUID REFERENCES zones(id),
    order_type VARCHAR(50) NOT NULL CHECK (order_type IN ('B2B', 'B2C')),
    payment_type VARCHAR(50) NOT NULL CHECK (payment_type IN ('Prepaid', 'COD')),
    actual_weight DECIMAL(10, 2),
    volumetric_weight DECIMAL(10, 2),
    billable_weight DECIMAL(10, 2),
    base_charge DECIMAL(10, 2),
    cod_surcharge DECIMAL(10, 2) DEFAULT 0,
    total_charge DECIMAL(10, 2),
    status VARCHAR(50) NOT NULL DEFAULT 'Created' CHECK (
        status IN ('Created', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered', 'Failed', 'Rescheduled')
    ),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order History Table (Audit Trail)
CREATE TABLE IF NOT EXISTS order_history (
    id UUID PRIMARY KEY,
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    old_status VARCHAR(50),
    new_status VARCHAR(50),
    changed_by UUID REFERENCES users(id),
    reason TEXT,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- COD Surcharges Table
CREATE TABLE IF NOT EXISTS cod_surcharges (
    id UUID PRIMARY KEY,
    order_type VARCHAR(50) NOT NULL CHECK (order_type IN ('B2B', 'B2C')),
    surcharge_amount DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for Performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_agents_user_id ON agents(user_id);
CREATE INDEX idx_agents_zone_id ON agents(zone_id);
CREATE INDEX idx_agents_status ON agents(status);
CREATE INDEX idx_orders_customer_id ON orders(customer_id);
CREATE INDEX idx_orders_agent_id ON orders(agent_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at);
CREATE INDEX idx_order_history_order_id ON order_history(order_id);
CREATE INDEX idx_rate_cards_zones ON rate_cards(from_zone_id, to_zone_id);
