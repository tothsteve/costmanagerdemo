-- Cost Manager Database Schema

-- CostCategory table
CREATE TABLE cost_category (
    id SERIAL PRIMARY KEY,
    type VARCHAR(100) NOT NULL,
    valid_from DATE NOT NULL DEFAULT CURRENT_DATE,
    valid_to DATE NULL
);

COMMENT ON TABLE cost_category IS 'Költségkategóriák táblája';
COMMENT ON COLUMN cost_category.id IS 'Auto-increment primary key';
COMMENT ON COLUMN cost_category.type IS 'Kategória neve (pl. Food, Transport)';
COMMENT ON COLUMN cost_category.valid_from IS 'Érvényesség kezdete';
COMMENT ON COLUMN cost_category.valid_to IS 'Érvényesség vége; NULL = aktív';

-- Costs table
CREATE TABLE costs (
    id SERIAL PRIMARY KEY,
    amount DECIMAL(12,2) NOT NULL CHECK (amount > 0),
    currency VARCHAR(3) NOT NULL DEFAULT 'HUF' CHECK (currency IN ('EUR', 'USD', 'HUF')),
    cost_category INTEGER NOT NULL REFERENCES cost_category(id) ON DELETE RESTRICT,
    cost_date DATE NOT NULL DEFAULT CURRENT_DATE,
    description TEXT NOT NULL DEFAULT ''
);

COMMENT ON TABLE costs IS 'Költségek táblája';
COMMENT ON COLUMN costs.id IS 'Auto-increment primary key';
COMMENT ON COLUMN costs.amount IS 'Összeg';
COMMENT ON COLUMN costs.currency IS 'Pénznem';
COMMENT ON COLUMN costs.cost_category IS 'Kategória hivatkozás';
COMMENT ON COLUMN costs.cost_date IS 'Költés dátuma';
COMMENT ON COLUMN costs.description IS 'Leírás';

-- Indexes
CREATE INDEX idx_costs_cost_date ON costs(cost_date);
CREATE INDEX idx_costs_category ON costs(cost_category);
