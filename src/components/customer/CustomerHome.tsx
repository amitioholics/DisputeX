'use client';

import React, { useState } from 'react';
import { Transaction, Dispute } from '@/types';

interface CustomerHomeProps {
  transactions: Transaction[];
  disputes: Dispute[];
  searchQuery?: string;
  onSelectTransaction: (txn: Transaction) => void;
  onTrackDispute: (disputeId: string) => void;
}

export default function CustomerHome({
  transactions,
  disputes,
  searchQuery: externalSearchQuery = '',
  onSelectTransaction,
  onTrackDispute,
}: CustomerHomeProps) {
  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'Rideshare & Transport', 'Electronics & Hardware', 'ATM & Cash Withdrawal', 'Subscriptions & Streaming', 'Travel & Travel Services'];

  const activeSearch = (externalSearchQuery || localSearchQuery).trim().toLowerCase();

  const filteredTransactions = transactions.filter((txn) => {
    const matchesSearch =
      !activeSearch ||
      txn.merchant.toLowerCase().includes(activeSearch) ||
      txn.id.toLowerCase().includes(activeSearch) ||
      txn.amount.toString().includes(activeSearch) ||
      txn.merchantCategory.toLowerCase().includes(activeSearch);
    const matchesCategory = selectedCategory === 'ALL' || txn.merchantCategory === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const activeDisputes = disputes.filter(
    (d) => d.status !== 'RESOLVED' && d.status !== 'CLOSED'
  );

  // Merchant icon mapping
  const getMerchantIcon = (category: string) => {
    switch (category) {
      case 'Rideshare & Transport': return 'directions_car';
      case 'Electronics & Hardware': return 'devices';
      case 'ATM & Cash Withdrawal': return 'local_atm';
      case 'Subscriptions & Streaming': return 'subscriptions';
      case 'Travel & Travel Services': return 'flight';
      default: return 'store';
    }
  };

  const getMerchantColor = (category: string) => {
    switch (category) {
      case 'Rideshare & Transport': return { bg: '#FEF3F2', icon: '#F04438' };
      case 'Electronics & Hardware': return { bg: '#EEF4FF', icon: '#444CE7' };
      case 'ATM & Cash Withdrawal': return { bg: '#ECFDF3', icon: '#12B76A' };
      case 'Subscriptions & Streaming': return { bg: '#F9F5FF', icon: '#7A5AF8' };
      case 'Travel & Travel Services': return { bg: '#FFFAEB', icon: '#F79009' };
      default: return { bg: '#F8F9FC', icon: '#475467' };
    }
  };

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-[24px] font-semibold text-[#0C111D] tracking-[-0.01em]">
            Transactions
          </h2>
          <p className="text-[14px] text-[#475467] mt-1">
            Review your transaction history and raise disputes.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary px-3.5 py-2 rounded-lg text-[14px] font-medium flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 0" }}>calendar_today</span>
            Last 30 Days
          </button>
          <button
            onClick={() => {
              const eligibleTxn = transactions.find((t) => !disputes.some((d) => d.transactionId === t.id));
              if (eligibleTxn) {
                onSelectTransaction(eligibleTxn);
              }
            }}
            className="rounded-lg bg-[#444CE7] text-white px-4 py-2 text-[14px] font-semibold flex items-center gap-2 hover:bg-[#3538CD] transition-all shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>add_shield</span>
            Raise New Dispute
          </button>
        </div>
      </div>

      {/* Active Dispute Banner */}
      {activeDisputes.length > 0 && (
        <div className="bg-[#EEF4FF] border border-[#C7D7FE] rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#444CE7] flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>pending_actions</span>
            </div>
            <div>
              <p className="text-[14px] font-semibold text-[#0C111D]">
                Active Dispute — <span className="text-[#444CE7]">{activeDisputes[0].id}</span>
              </p>
              <p className="text-[13px] text-[#475467] mt-0.5">
                Assigned to <strong className="text-[#344054]">{activeDisputes[0].assignedTeam}</strong> · Priority: <span className="font-semibold text-[#027A48]">{activeDisputes[0].priority}</span>
              </p>
            </div>
          </div>
          <button
            onClick={() => onTrackDispute(activeDisputes[0].id)}
            className="btn-cta rounded-lg px-4 py-2 text-[13px] font-semibold flex items-center gap-1.5"
          >
            Track Progress
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>
      )}

      {/* Metric Cards — Clean Stripe-style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Balance */}
        <div className="card metric-accent-indigo p-5">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-[#475467]">Account Balance</p>
            <span className="material-symbols-outlined text-[20px] text-[#98A2B3]" style={{ fontVariationSettings: "'FILL' 0" }}>account_balance_wallet</span>
          </div>
          <p className="text-[28px] font-semibold text-[#0C111D] mt-2 tracking-[-0.02em]">
            $24,850<span className="text-[20px] text-[#98A2B3]">.40</span>
          </p>
          <p className="text-[12px] text-[#12B76A] mt-1.5 font-medium flex items-center gap-0.5">
            <span className="material-symbols-outlined text-[14px]">trending_up</span>
            +3.2% from last month
          </p>
        </div>

        {/* Active Disputes */}
        <div className="card metric-accent-amber p-5">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-[#475467]">Active Disputes</p>
            <span className="material-symbols-outlined text-[20px] text-[#98A2B3]" style={{ fontVariationSettings: "'FILL' 0" }}>gavel</span>
          </div>
          <p className="text-[28px] font-semibold text-[#0C111D] mt-2 tracking-[-0.02em]">
            {activeDisputes.length}
          </p>
          <p className="text-[12px] text-[#F79009] mt-1.5 font-medium">
            Under investigation
          </p>
        </div>

        {/* Protection */}
        <div className="card metric-accent-emerald p-5">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-[#475467]">Zero-Liability Limit</p>
            <span className="material-symbols-outlined text-[20px] text-[#98A2B3]" style={{ fontVariationSettings: "'FILL' 0" }}>verified_user</span>
          </div>
          <p className="text-[28px] font-semibold text-[#0C111D] mt-2 tracking-[-0.02em]">
            $50,000
          </p>
          <p className="text-[12px] text-[#12B76A] mt-1.5 font-medium flex items-center gap-0.5">
            <span className="material-symbols-outlined text-[14px]">check_circle</span>
            Fraud protection active
          </p>
        </div>

        {/* Filing Window */}
        <div className="card metric-accent-rose p-5">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-[#475467]">Filing Window</p>
            <span className="material-symbols-outlined text-[20px] text-[#98A2B3]" style={{ fontVariationSettings: "'FILL' 0" }}>schedule</span>
          </div>
          <p className="text-[28px] font-semibold text-[#0C111D] mt-2 tracking-[-0.02em]">
            60 <span className="text-[20px] text-[#98A2B3]">days</span>
          </p>
          <p className="text-[12px] text-[#475467] mt-1.5 font-medium">
            Post-settlement period
          </p>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex items-center gap-2 overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-lg px-3.5 py-[7px] text-[13px] font-medium whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-[#0C111D] text-white shadow-sm'
                : 'bg-white text-[#475467] border border-[#E4E7EC] hover:border-[#D0D5DD] hover:text-[#344054]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Transaction Table */}
      <div className="card overflow-hidden">
        {/* Table Header */}
        <div className="px-6 py-4 border-b border-[#EAECF0] flex items-center justify-between">
          <div>
            <h3 className="text-[16px] font-semibold text-[#0C111D]">Recent Transactions</h3>
            <p className="text-[13px] text-[#475467] mt-0.5">{filteredTransactions.length} transactions</p>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#98A2B3] text-[18px]" style={{ fontVariationSettings: "'FILL' 0" }}>search</span>
              <input
                className="bg-white border border-[#E4E7EC] rounded-lg pl-9 pr-3 py-[7px] text-[13px] text-[#0C111D] w-60 focus:outline-none focus:border-[#8098F9] focus:ring-2 focus:ring-[#EEF4FF] transition-all placeholder:text-[#98A2B3]"
                placeholder="Search transactions..."
                type="text"
                value={localSearchQuery || externalSearchQuery}
                onChange={(e) => setLocalSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#EAECF0] bg-[#F8F9FC]">
                <th className="py-3 px-6 text-[12px] font-medium text-[#475467] uppercase tracking-wider">Transaction</th>
                <th className="py-3 px-6 text-[12px] font-medium text-[#475467] uppercase tracking-wider">Amount</th>
                <th className="py-3 px-6 text-[12px] font-medium text-[#475467] uppercase tracking-wider">Status</th>
                <th className="py-3 px-6 text-[12px] font-medium text-[#475467] uppercase tracking-wider">Date</th>
                <th className="py-3 px-6 text-[12px] font-medium text-[#475467] uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((txn) => {
                const existingDispute = disputes.find((d) => d.transactionId === txn.id);
                const colors = getMerchantColor(txn.merchantCategory);

                return (
                  <tr
                    key={txn.id}
                    onClick={() => onSelectTransaction(txn)}
                    className="border-b border-[#EAECF0] last:border-b-0 hover:bg-[#F8F9FC] transition-colors cursor-pointer group"
                  >
                    <td className="py-3.5 px-6">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: colors.bg }}
                        >
                          <span
                            className="material-symbols-outlined text-[18px]"
                            style={{ fontVariationSettings: "'FILL' 1", color: colors.icon }}
                          >
                            {getMerchantIcon(txn.merchantCategory)}
                          </span>
                        </div>
                        <div>
                          <p className="text-[14px] font-medium text-[#0C111D]">{txn.merchant}</p>
                          <p className="text-[12px] text-[#98A2B3] mt-0.5">{txn.merchantCategory}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-6">
                      <p className="text-[14px] font-semibold text-[#0C111D] tabular-nums">
                        -${txn.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </p>
                    </td>
                    <td className="py-3.5 px-6">
                      {existingDispute ? (
                        <span className="badge-pending inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F79009] mr-1.5" />
                          Disputed
                        </span>
                      ) : txn.status === 'SETTLED' ? (
                        <span className="badge-resolved inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#12B76A] mr-1.5" />
                          Settled
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium bg-[#F8F9FC] border border-[#E4E7EC] text-[#475467]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#98A2B3] mr-1.5" />
                          {txn.status}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-6 text-[13px] text-[#475467] tabular-nums">
                      {new Date(txn.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      {existingDispute ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onTrackDispute(existingDispute.id);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold hover:bg-indigo-100 transition-all flex items-center gap-1 ml-auto shadow-xs"
                        >
                          <span>Track</span>
                          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                        </button>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectTransaction(txn);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#444CE7] text-white text-xs font-semibold hover:bg-[#3538CD] transition-all flex items-center gap-1 ml-auto shadow-xs"
                        >
                          <span>Dispute</span>
                          <span className="material-symbols-outlined text-[16px]">add_alert</span>
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}

              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center">
                    <span className="material-symbols-outlined text-[40px] text-[#D0D5DD] mb-2 block">search_off</span>
                    <p className="text-[14px] text-[#475467]">No transactions found matching &quot;{activeSearch}&quot;</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-3.5 border-t border-[#EAECF0] flex items-center justify-between bg-white">
          <p className="text-[13px] text-[#475467]">
            Showing <span className="font-medium text-[#344054]">1</span> to <span className="font-medium text-[#344054]">{filteredTransactions.length}</span> of <span className="font-medium text-[#344054]">{transactions.length}</span> transactions
          </p>
          <div className="flex gap-1">
            <button className="w-8 h-8 rounded-lg flex items-center justify-center border border-[#E4E7EC] text-[#98A2B3] hover:bg-[#F8F9FC] disabled:opacity-40" disabled>
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#444CE7] text-white text-[13px] font-medium shadow-sm">
              1
            </button>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center border border-[#E4E7EC] text-[#475467] hover:bg-[#F8F9FC] text-[13px] font-medium">
              2
            </button>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center border border-[#E4E7EC] text-[#98A2B3] hover:bg-[#F8F9FC]">
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
