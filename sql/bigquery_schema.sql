-- ============================================================================
-- DISPUTEX — GOOGLE BIGQUERY DATA WAREHOUSE SCHEMA
-- Dataset: disputex_analytics
-- ============================================================================

-- 1. FACT TABLES
CREATE TABLE IF NOT EXISTS `disputex_analytics.fact_transactions` (
  transaction_id STRING NOT NULL,
  customer_id STRING NOT NULL,
  merchant STRING NOT NULL,
  merchant_category STRING,
  amount NUMERIC NOT NULL,
  currency STRING NOT NULL,
  transaction_date TIMESTAMP NOT NULL,
  status STRING NOT NULL,
  card_last4 STRING,
  auth_code STRING
);

CREATE TABLE IF NOT EXISTS `disputex_analytics.fact_disputes` (
  dispute_id STRING NOT NULL,
  transaction_id STRING NOT NULL,
  customer_id STRING NOT NULL,
  dispute_type STRING NOT NULL,
  status STRING NOT NULL,
  priority STRING NOT NULL,
  assigned_team STRING NOT NULL,
  assigned_agent STRING,
  created_at TIMESTAMP NOT NULL,
  sla_deadline TIMESTAMP NOT NULL,
  resolved_at TIMESTAMP,
  resolution_outcome STRING,
  refund_amount NUMERIC
);

CREATE TABLE IF NOT EXISTS `disputex_analytics.fact_case_events` (
  event_id STRING NOT NULL,
  dispute_id STRING NOT NULL,
  event_name STRING NOT NULL,
  actor_type STRING NOT NULL,
  actor_name STRING,
  timestamp TIMESTAMP NOT NULL,
  description STRING
);

-- 2. DIMENSION TABLES
CREATE TABLE IF NOT EXISTS `disputex_analytics.dim_customer` (
  customer_id STRING NOT NULL,
  name STRING,
  email STRING,
  tier STRING,
  risk_score STRING,
  created_at TIMESTAMP
);

CREATE TABLE IF NOT EXISTS `disputex_analytics.dim_team` (
  team_id STRING NOT NULL,
  team_name STRING NOT NULL,
  lead_name STRING,
  default_sla_hours INT64
);

-- 3. ANALYTICAL KPI QUERIES

-- KPI 1: Average Dispute Resolution Time (Hours)
SELECT
  AVG(TIMESTAMP_DIFF(resolved_at, created_at, HOUR)) AS avg_resolution_hours
FROM `disputex_analytics.fact_disputes`
WHERE status = 'RESOLVED';

-- KPI 2: Disputes by Category Volume
SELECT
  dispute_type,
  COUNT(*) AS total_disputes,
  SUM(refund_amount) AS total_refunded_usd
FROM `disputex_analytics.fact_disputes`
GROUP BY dispute_type
ORDER BY total_disputes DESC;

-- KPI 3: SLA Compliance Percentage
SELECT
  SAFE_DIVIDE(
    COUNTIF(resolved_at <= sla_deadline),
    COUNT(*)
  ) * 100 AS sla_compliance_percentage
FROM `disputex_analytics.fact_disputes`
WHERE status = 'RESOLVED';

-- KPI 4: Customer Dispute Intake Funnel Drop-off Analysis
SELECT
  event_name,
  COUNT(DISTINCT dispute_id) AS unique_disputes,
  COUNT(*) AS total_event_occurrences
FROM `disputex_analytics.fact_case_events`
GROUP BY event_name
ORDER BY total_event_occurrences DESC;
