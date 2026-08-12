'use client';

import React, { useState } from 'react';
import { Dispute, Transaction, Customer, OperationalMetrics } from '@/types';

interface CaseQueueProps {
  disputes: Dispute[];
  transactions: Transaction[];
  customers: Customer[];
  metrics: OperationalMetrics;
  searchQuery?: string;
  onOpenWorkspace: (disputeId: string) => void;
}

export default function CaseQueue({
  disputes,
  transactions,
  customers,
  metrics,
  searchQuery: externalSearchQuery = '',
  onOpenWorkspace,
}: CaseQueueProps) {
  const [selectedTeam, setSelectedTeam] = useState<string>('ALL');
  const [localSearchQuery, setLocalSearchQuery] = useState<string>('');

  const teams = ['ALL', 'Fraud Operations', 'Payment Operations', 'ATM Operations', 'Merchant Operations', 'Subscription Operations'];

  const activeSearch = (externalSearchQuery || localSearchQuery).trim().toLowerCase();

  const filteredDisputes = disputes.filter((d) => {
    const matchesTeam = selectedTeam === 'ALL' || d.assignedTeam === selectedTeam;
    const matchesSearch =
      !activeSearch ||
      d.id.toLowerCase().includes(activeSearch) ||
      d.transactionId.toLowerCase().includes(activeSearch) ||
      d.customerId.toLowerCase().includes(activeSearch) ||
      d.type.toLowerCase().includes(activeSearch) ||
      d.assignedTeam.toLowerCase().includes(activeSearch);
    return matchesTeam && matchesSearch;
  });

  const getSlaBadge = (deadlineStr: string, status: string) => {
    if (status === 'RESOLVED' || status === 'CLOSED') {
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium bg-[#F8F9FC] border border-[#E4E7EC] text-[#475467]">
          Completed
        </span>
      );
    }
    const now = new Date().getTime();
    const deadline = new Date(deadlineStr).getTime();
    const diffHours = (deadline - now) / (1000 * 60 * 60);

    if (diffHours < 0) {
      return (
        <span className="badge-escalated inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F04438] mr-1.5 animate-pulse" />
          Breached ({Math.abs(diffHours).toFixed(1)}h)
        </span>
      );
    }
    if (diffHours <= 4) {
      return (
        <span className="badge-pending inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F79009] mr-1.5" />
          Near ({diffHours.toFixed(1)}h)
        </span>
      );
    }
    return (
      <span className="badge-resolved inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-[#12B76A] mr-1.5" />
        On Track ({diffHours.toFixed(0)}h)
      </span>
    );
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'HIGH':
        return <span className="badge-escalated inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider">HIGH</span>;
      case 'MEDIUM':
        return <span className="badge-pending inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider">MED</span>;
      default:
        return <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-[#F8F9FC] border border-[#E4E7EC] text-[#475467] uppercase tracking-wider">LOW</span>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'INVESTIGATING':
        return (
          <span className="badge-investigating inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#444CE7] mr-1.5" />
            Investigating
          </span>
        );
      case 'RESOLVED':
        return (
          <span className="badge-resolved inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#12B76A] mr-1.5" />
            Resolved
          </span>
        );
      case 'WAITING_FOR_INFORMATION':
        return (
          <span className="badge-pending inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F79009] mr-1.5" />
            Waiting Info
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium bg-[#F8F9FC] border border-[#E4E7EC] text-[#475467]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#98A2B3] mr-1.5" />
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-[24px] font-semibold text-[#0C111D] tracking-[-0.01em]">
            Operations Console
          </h2>
          <p className="text-[14px] text-[#475467] mt-1">
            Real-time case triage, SLA monitoring, and investigation workspace.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ECFDF3] border border-[#6CE9A6] text-[#027A48] text-[13px] font-medium">
            <span className="w-2 h-2 rounded-full bg-[#12B76A] animate-pulse" />
            Engine Active
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Open Cases */}
        <div className="card metric-accent-indigo p-5">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-[#475467]">Total Open Cases</p>
            <span className="material-symbols-outlined text-[20px] text-[#98A2B3]" style={{ fontVariationSettings: "'FILL' 0" }}>folder_open</span>
          </div>
          <p className="text-[28px] font-semibold text-[#0C111D] mt-2 tracking-[-0.02em]">
            {metrics.openCases}
          </p>
          <p className="text-[12px] text-[#475467] mt-1.5 font-medium">Active in queue</p>
        </div>

        {/* Near Breach */}
        <div className="card metric-accent-amber p-5">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-[#475467]">Near SLA Breach</p>
            <span className="material-symbols-outlined text-[20px] text-[#F79009]" style={{ fontVariationSettings: "'FILL' 0" }}>warning</span>
          </div>
          <p className="text-[28px] font-semibold text-[#0C111D] mt-2 tracking-[-0.02em]">
            {metrics.nearSlaBreachCount}
          </p>
          <p className="text-[12px] text-[#F79009] mt-1.5 font-medium">&lt; 4 hours remaining</p>
        </div>

        {/* SLA Breached */}
        <div className="card metric-accent-rose p-5">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-[#475467]">SLA Breached</p>
            <span className="material-symbols-outlined text-[20px] text-[#F04438]" style={{ fontVariationSettings: "'FILL' 1" }}>error</span>
          </div>
          <p className="text-[28px] font-semibold text-[#0C111D] mt-2 tracking-[-0.02em]">
            {metrics.slaBreachedCount}
          </p>
          <p className="text-[12px] text-[#F04438] mt-1.5 font-medium">Immediate escalation</p>
        </div>

        {/* Avg Resolution */}
        <div className="card metric-accent-emerald p-5">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-[#475467]">Avg Resolution</p>
            <span className="material-symbols-outlined text-[20px] text-[#98A2B3]" style={{ fontVariationSettings: "'FILL' 0" }}>avg_time</span>
          </div>
          <p className="text-[28px] font-semibold text-[#0C111D] mt-2 tracking-[-0.02em]">
            {metrics.avgResolutionTimeHours}<span className="text-[18px] text-[#98A2B3] ml-0.5">hrs</span>
          </p>
          <p className="text-[12px] text-[#12B76A] mt-1.5 font-medium flex items-center gap-0.5">
            <span className="material-symbols-outlined text-[14px]">check_circle</span>
            {metrics.slaCompliancePercentage}% SLA compliance
          </p>
        </div>
      </div>

      {/* Team Filters */}
      <div className="flex items-center gap-2 overflow-x-auto">
        {teams.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedTeam(t)}
            className={`rounded-lg px-3.5 py-[7px] text-[13px] font-medium whitespace-nowrap transition-all ${
              selectedTeam === t
                ? 'bg-[#0C111D] text-white shadow-sm'
                : 'bg-white text-[#475467] border border-[#E4E7EC] hover:border-[#D0D5DD] hover:text-[#344054]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Case Table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-[#EAECF0] flex items-center justify-between">
          <div>
            <h3 className="text-[16px] font-semibold text-[#0C111D]">Active Cases</h3>
            <p className="text-[13px] text-[#475467] mt-0.5">{filteredDisputes.length} cases</p>
          </div>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#98A2B3] text-[18px]" style={{ fontVariationSettings: "'FILL' 0" }}>search</span>
            <input
              className="bg-white border border-[#E4E7EC] rounded-lg pl-9 pr-3 py-[7px] text-[13px] text-[#0C111D] w-60 focus:outline-none focus:border-[#8098F9] focus:ring-2 focus:ring-[#EEF4FF] transition-all placeholder:text-[#98A2B3]"
              placeholder="Search cases..."
              type="text"
              value={localSearchQuery || externalSearchQuery}
              onChange={(e) => setLocalSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#EAECF0] bg-[#F8F9FC]">
                <th className="py-3 px-6 text-[12px] font-medium text-[#475467] uppercase tracking-wider">Case ID</th>
                <th className="py-3 px-6 text-[12px] font-medium text-[#475467] uppercase tracking-wider">Dispute Type</th>
                <th className="py-3 px-6 text-[12px] font-medium text-[#475467] uppercase tracking-wider">Priority</th>
                <th className="py-3 px-6 text-[12px] font-medium text-[#475467] uppercase tracking-wider">Status</th>
                <th className="py-3 px-6 text-[12px] font-medium text-[#475467] uppercase tracking-wider">Team</th>
                <th className="py-3 px-6 text-[12px] font-medium text-[#475467] uppercase tracking-wider">SLA</th>
                <th className="py-3 px-6 text-[12px] font-medium text-[#475467] uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredDisputes.map((dispute) => {
                const txn = transactions.find((t) => t.id === dispute.transactionId);

                return (
                  <tr
                    key={dispute.id}
                    onClick={() => onOpenWorkspace(dispute.id)}
                    className="border-b border-[#EAECF0] last:border-b-0 hover:bg-[#F8F9FC] transition-colors cursor-pointer group"
                  >
                    <td className="py-3.5 px-6">
                      <p className="text-[14px] font-semibold text-[#444CE7]">{dispute.id}</p>
                    </td>
                    <td className="py-3.5 px-6">
                      <div>
                        <p className="text-[14px] font-medium text-[#0C111D]">{dispute.type}</p>
                        <p className="text-[12px] text-[#98A2B3] mt-0.5">{txn?.merchant} · ${txn?.amount.toFixed(2)}</p>
                      </div>
                    </td>
                    <td className="py-3.5 px-6">{getPriorityBadge(dispute.priority)}</td>
                    <td className="py-3.5 px-6">{getStatusBadge(dispute.status)}</td>
                    <td className="py-3.5 px-6 text-[13px] font-medium text-[#344054]">{dispute.assignedTeam}</td>
                    <td className="py-3.5 px-6">{getSlaBadge(dispute.slaDeadline, dispute.status)}</td>
                    <td className="py-3.5 px-6 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenWorkspace(dispute.id);
                        }}
                        className="btn-cta inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[12px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        Open
                        <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredDisputes.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    <span className="material-symbols-outlined text-[40px] text-[#D0D5DD] mb-2 block">inbox</span>
                    <p className="text-[14px] text-[#475467]">No cases match your filters.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-3.5 border-t border-[#EAECF0] flex items-center justify-between bg-white">
          <p className="text-[13px] text-[#475467]">
            Showing <span className="font-medium text-[#344054]">{filteredDisputes.length}</span> of <span className="font-medium text-[#344054]">{disputes.length}</span> cases
          </p>
          <button className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#444CE7] text-white text-[13px] font-medium shadow-sm">
            1
          </button>
        </div>
      </div>
    </div>
  );
}
