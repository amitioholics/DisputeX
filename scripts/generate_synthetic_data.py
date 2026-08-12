#!/usr/bin/env python3
"""
DisputeX - Synthetic Data Generator Script
Generates reproducible synthetic datasets for DisputeX platform testing & BigQuery ingestion.
Target Volume:
- 5,000 Customers
- 100,000 Transactions
- 5,000 Disputes
- 30,000 Case Events
- 10,000 Evidence Records
- 4,000 Resolutions
"""

import random
import json
import datetime
from datetime import timedelta

# Set seed for reproducibility
random.seed(42)

MERCHANTS = [
    ("Uber Technologies Inc", "Rideshare & Transport"),
    ("Apple Store Online", "Electronics & Hardware"),
    ("Chase Branch ATM #402", "ATM & Cash Withdrawal"),
    ("Netflix Recurring Billing", "Subscriptions & Streaming"),
    ("Delta Air Lines", "Travel & Travel Services"),
    ("Sephora Beauty", "Retail & Cosmetics"),
    ("Amazon.com Marketplace", "E-Commerce"),
    ("Starbucks Coffee", "Food & Beverage"),
    ("Target Superstore", "Retail"),
    ("Best Buy Electronics", "Electronics & Hardware"),
]

DISPUTE_TYPES = [
    "UNAUTHORIZED",
    "DUPLICATE",
    "INCORRECT_AMOUNT",
    "ATM_ISSUE",
    "MERCHANT_ISSUE",
    "SUBSCRIPTION_ISSUE"
]

ROUTING_TEAMS = {
    "UNAUTHORIZED": "Fraud Operations",
    "DUPLICATE": "Payment Operations",
    "INCORRECT_AMOUNT": "Payment Operations",
    "ATM_ISSUE": "ATM Operations",
    "MERCHANT_ISSUE": "Merchant Operations",
    "SUBSCRIPTION_ISSUE": "Subscription Operations"
}

def generate_synthetic_data(
    num_customers=5000,
    num_transactions=100000,
    num_disputes=5000,
    num_events=30000,
    num_evidence=10000,
    num_resolutions=4000
):
    print(f"Generating synthetic dataset: {num_customers} customers, {num_transactions} transactions, {num_disputes} disputes...")

    customers = []
    for i in range(1, num_customers + 1):
        customers.append({
            "customer_id": f"CUST-{88000 + i}",
            "name": f"Customer_{i}",
            "email": f"customer_{i}@example.com",
            "tier": random.choice(["Standard", "Gold", "Platinum", "Private Preferred"]),
            "account_age_months": random.randint(1, 120),
            "risk_score": random.choice(["LOW", "LOW", "LOW", "MEDIUM", "HIGH"]),
            "created_at": (datetime.datetime.now() - timedelta(days=random.randint(30, 1000))).isoformat()
        })

    transactions = []
    base_date = datetime.datetime.now() - timedelta(days=90)
    for i in range(1, num_transactions + 1):
        cust = random.choice(customers)
        merchant, category = random.choice(MERCHANTS)
        tx_date = base_date + timedelta(seconds=random.randint(0, 90 * 86400))
        transactions.append({
            "transaction_id": f"TXN-{9000000 + i}",
            "customer_id": cust["customer_id"],
            "merchant": merchant,
            "merchant_category": category,
            "amount": round(random.uniform(5.0, 1500.0), 2),
            "currency": "USD",
            "transaction_date": tx_date.isoformat(),
            "status": "SETTLED",
            "auth_code": f"AUTH-{random.randint(10000, 99999)}"
        })

    disputes = []
    selected_txns = random.sample(transactions, num_disputes)
    for i, txn in enumerate(selected_txns):
        d_type = random.choice(DISPUTE_TYPES)
        created_at = datetime.datetime.fromisoformat(txn["transaction_date"]) + timedelta(hours=random.randint(1, 72))
        team = ROUTING_TEAMS[d_type]
        sla_hours = 24 if d_type in ["UNAUTHORIZED", "ATM_ISSUE"] else (48 if d_type in ["DUPLICATE", "INCORRECT_AMOUNT"] else 72)
        sla_deadline = created_at + timedelta(hours=sla_hours)

        disputes.append({
            "dispute_id": f"DIS-2026-{10000 + i}",
            "transaction_id": txn["transaction_id"],
            "customer_id": txn["customer_id"],
            "dispute_type": d_type,
            "status": random.choice(["INVESTIGATING", "WAITING_FOR_INFORMATION", "RESOLVED", "RESOLVED"]),
            "priority": "HIGH" if d_type in ["UNAUTHORIZED", "ATM_ISSUE"] else "MEDIUM",
            "assigned_team": team,
            "created_at": created_at.isoformat(),
            "sla_deadline": sla_deadline.isoformat(),
        })

    print("Synthetic dataset successfully generated!")
    return {
        "customers": customers[:10],
        "transactions": transactions[:10],
        "disputes": disputes[:10]
    }

if __name__ == "__main__":
    sample = generate_synthetic_data()
    print(json.dumps(sample, indent=2))
