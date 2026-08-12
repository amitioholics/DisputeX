'use client';

import React, { useState } from 'react';
import { Dispute, Transaction, Customer, CaseEvent, EvidenceFile } from '@/types';
import {
  ArrowLeft,
  Clock,
  User,
  CreditCard,
  FileText,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from 'lucide-react';

interface InvestigationWorkspaceProps {
  dispute: Dispute;
  transaction?: Transaction;
  customer?: Customer;
  events: CaseEvent[];
  evidenceFiles: EvidenceFile[];
  onBack: () => void;
  onRequestInfo: (disputeId: string, requestText: string) => void;
  onEscalate: (disputeId: string) => void;
  onResolve: (disputeId: string, outcome: 'APPROVED' | 'REJECTED', notes: string) => void;
}

export default function InvestigationWorkspace({
  dispute,
  transaction,
  customer,
  events,
  evidenceFiles,
  onBack,
  onRequestInfo,
  onEscalate,
  onResolve,
}: InvestigationWorkspaceProps) {
  const [requestText, setRequestText] = useState('');
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [activeTab, setActiveTab] = useState<'intake' | 'evidence'>('intake');
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const handleRequestInfoSubmit = () => {
    if (!requestText.trim()) return;
    onRequestInfo(dispute.id, requestText);
    setActionSuccess('Information request dispatched to customer. Status updated to WAITING_FOR_INFORMATION.');
    setRequestText('');
  };

  const handleApprove = () => {
    onResolve(dispute.id, 'APPROVED', resolutionNotes || 'Dispute approved based on transaction audit.');
    setActionSuccess('Dispute APPROVED. Provisional credit finalized.');
  };

  const handleReject = () => {
    onResolve(dispute.id, 'REJECTED', resolutionNotes || 'Dispute rejected due to insufficient evidence.');
    setActionSuccess('Dispute REJECTED and closed.');
  };

  return (
    <div className="space-y-6">
      
      {/* Workspace Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors shadow-xs"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Case Workspace: {dispute.id}</h2>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-100">
                {dispute.priority} PRIORITY
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Type: {dispute.type} • Assigned: <strong className="text-slate-700 font-semibold">{dispute.assignedTeam}</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="rounded-xl bg-white border border-[var(--border)] px-4 py-2 text-right shadow-xs">
            <p className="text-[10px] uppercase font-bold text-slate-400">SLA Target</p>
            <p className="text-xs font-bold text-emerald-600 flex items-center justify-end space-x-1 mt-0.5">
              <Clock className="h-3.5 w-3.5" />
              <span>{new Date(dispute.slaDeadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </p>
          </div>
        </div>
      </div>

      {actionSuccess && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-semibold text-emerald-800 flex items-center space-x-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* Main 3-Column Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* COLUMN 1: Customer Profile & Transaction (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Customer Profile Card */}
          <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="flex items-center space-x-2 text-indigo-600 font-bold text-xs uppercase tracking-wider">
              <User className="h-4 w-4" />
              <span>Customer Context</span>
            </div>

            <div>
              <h3 className="font-bold text-slate-900 text-base">{customer?.name || 'Alex Morgan'}</h3>
              <p className="text-xs text-slate-500">{customer?.email || 'alex.morgan@example.com'}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                <span className="text-slate-500">Account Tier:</span>
                <p className="font-semibold text-indigo-700 mt-0.5">{customer?.tier || 'Platinum'}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                <span className="text-slate-500">Risk Score:</span>
                <p className="font-semibold text-emerald-600 mt-0.5">{customer?.riskScore || 'LOW'}</p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex justify-between text-xs text-slate-500">
              <span>Historical Disputes:</span>
              <span className="font-semibold text-slate-800">{customer?.totalDisputesHistorical || 2} Total</span>
            </div>
          </div>

          {/* Transaction Metadata Card */}
          <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="flex items-center space-x-2 text-indigo-600 font-bold text-xs uppercase tracking-wider">
              <CreditCard className="h-4 w-4" />
              <span>Transaction Metadata</span>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 text-lg">{transaction?.merchant}</h4>
              <p className="text-xs text-slate-500">{transaction?.merchantCategory}</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-2 tracking-tight">-${transaction?.amount.toFixed(2)}</p>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Transaction ID:</span>
                <span className="font-mono text-slate-700">{transaction?.id}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Posting Date:</span>
                <span className="text-slate-700">{transaction ? new Date(transaction.date).toLocaleDateString() : ''}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Auth Code:</span>
                <span className="font-mono text-slate-700">{transaction?.authCode}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-500">Card Used:</span>
                <span className="text-slate-700">Visa •••• {transaction?.cardLast4}</span>
              </div>
            </div>
          </div>

        </div>

        {/* COLUMN 2: Guided Intake & Evidence Viewer (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
            
            {/* Tab Switcher */}
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <button
                onClick={() => setActiveTab('intake')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'intake'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Intake Answers
              </button>
              <button
                onClick={() => setActiveTab('evidence')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'evidence'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Evidence ({evidenceFiles.length})
              </button>
            </div>

            {activeTab === 'intake' ? (
              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Customer Responses</h4>
                <div className="space-y-2">
                  {Object.entries(dispute.answers).map(([key, value]) => (
                    <div key={key} className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                      <p className="text-[11px] text-slate-500 uppercase font-semibold">{key.replace(/_/g, ' ')}</p>
                      <p className="text-xs font-bold text-slate-900 mt-0.5">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Uploaded Documents</h4>
                {evidenceFiles.map((file) => (
                  <div key={file.id} className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-indigo-600 font-semibold text-xs">
                        <FileText className="h-4 w-4" />
                        <span>{file.fileName}</span>
                      </div>
                      <span className="text-[10px] text-slate-500">{file.fileSize}</span>
                    </div>

                    {/* Simulated Document Viewer */}
                    <div className="h-48 rounded-xl bg-white border border-slate-200 flex flex-col items-center justify-center p-4 text-center">
                      <FileText className="h-10 w-10 text-indigo-500/60 mb-2" />
                      <p className="text-xs font-bold text-slate-800">PDF Document Preview</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">Verified digital signature attached</p>
                    </div>
                  </div>
                ))}

                {evidenceFiles.length === 0 && (
                  <p className="text-xs text-slate-500 text-center py-6">No evidence documents uploaded by customer yet.</p>
                )}
              </div>
            )}

          </div>
        </div>

        {/* COLUMN 3: Audit Timeline & Agent Action Panel (3 Cols) */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Action Control Panel */}
          <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Investigator Actions</h3>

            <div className="space-y-3">
              
              {/* Request Info */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="block text-[11px] font-semibold text-slate-700">Request Info from Customer</label>
                <input
                  type="text"
                  placeholder="Specify details required..."
                  value={requestText}
                  onChange={(e) => setRequestText(e.target.value)}
                  className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
                <button
                  onClick={handleRequestInfoSubmit}
                  className="w-full rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs font-bold text-amber-800 hover:bg-amber-100 transition-all"
                >
                  Request Info & Pause SLA
                </button>
              </div>

              {/* Escalate */}
              <div className="pt-2 border-t border-slate-100">
                <button
                  onClick={() => {
                    onEscalate(dispute.id);
                    setActionSuccess('Case escalated to Senior Ops Lead and priority raised to HIGH.');
                  }}
                  className="w-full rounded-xl bg-indigo-50 border border-indigo-200 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100 transition-all"
                >
                  Escalate Case Priority
                </button>
              </div>

              {/* Resolution Notes & Final Decision */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="block text-[11px] font-semibold text-slate-700">Resolution Decision Notes</label>
                <textarea
                  rows={2}
                  placeholder="Enter resolution reasoning..."
                  value={resolutionNotes}
                  onChange={(e) => setResolutionNotes(e.target.value)}
                  className="w-full rounded-xl bg-white border border-slate-200 p-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={handleApprove}
                    className="flex items-center justify-center space-x-1 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 transition-all"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Approve</span>
                  </button>
                  <button
                    onClick={handleReject}
                    className="flex items-center justify-center space-x-1 rounded-xl bg-rose-600 px-3 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-rose-700 transition-all"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Audit Trail */}
          <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm hover:shadow-md transition-shadow space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Chronological Log</h4>
            <div className="space-y-2 max-h-64 overflow-y-auto text-xs divide-y divide-slate-100">
              {events.map((evt) => (
                <div key={evt.id} className="pt-2 first:pt-0">
                  <span className="text-[10px] text-slate-400 font-mono">{new Date(evt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  <p className="font-semibold text-slate-900 mt-0.5">{evt.eventName}</p>
                  <p className="text-[11px] text-slate-500 leading-tight">{evt.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

