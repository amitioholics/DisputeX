'use client';

import React from 'react';
import { Dispute, CaseEvent, Transaction } from '@/types';
import {
  CheckCircle2,
  Clock,
  ArrowLeft,
  MessageSquare,
  Send,
  AlertCircle,
} from 'lucide-react';

interface CaseTrackingTimelineProps {
  dispute: Dispute;
  transaction?: Transaction;
  events: CaseEvent[];
  onBack: () => void;
  onProvideInformation?: (disputeId: string, infoText: string) => void;
}

export default function CaseTrackingTimeline({
  dispute,
  transaction,
  events,
  onBack,
  onProvideInformation,
}: CaseTrackingTimelineProps) {
  const [responseInput, setResponseInput] = React.useState('');
  const [submittedResponse, setSubmittedResponse] = React.useState(false);

  const steps = [
    { status: 'SUBMITTED', label: 'Dispute Submitted', desc: 'Case received & logged in system' },
    { status: 'VALIDATING', label: 'Information Verified', desc: 'Transaction & account check completed' },
    { status: 'ASSIGNED', label: 'Case Assigned', desc: `Routed to ${dispute.assignedTeam}` },
    { status: 'INVESTIGATING', label: 'Investigation in Progress', desc: 'Investigator reviewing evidence & merchant logs' },
    { status: 'DECISION_PENDING', label: 'Resolution Pending', desc: 'Final review by team lead' },
    { status: 'RESOLVED', label: 'Case Resolved & Closed', desc: 'Decision finalized & credit processed' },
  ];

  const getStepState = (stepStatus: string) => {
    const statusOrder = ['SUBMITTED', 'VALIDATING', 'ASSIGNED', 'INVESTIGATING', 'WAITING_FOR_INFORMATION', 'DECISION_PENDING', 'RESOLUTION_PROCESSING', 'RESOLVED', 'CLOSED'];
    const currentIndex = statusOrder.indexOf(dispute.status);
    const stepIndex = statusOrder.indexOf(stepStatus);

    if (dispute.status === 'WAITING_FOR_INFORMATION' && stepStatus === 'INVESTIGATING') {
      return 'ACTIVE_WAITING';
    }
    if (currentIndex > stepIndex || dispute.status === 'RESOLVED' || dispute.status === 'CLOSED') {
      return 'COMPLETED';
    }
    if (currentIndex === stepIndex) {
      return 'ACTIVE';
    }
    return 'UPCOMING';
  };

  const handleSendResponse = () => {
    if (!responseInput.trim() || !onProvideInformation) return;
    onProvideInformation(dispute.id, responseInput);
    setSubmittedResponse(true);
    setResponseInput('');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex items-center space-x-2">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-100">
            Case ID: {dispute.id}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {dispute.type}
          </span>
        </div>
      </div>

      {/* Hero Tracking Context Banner */}
      <div className="rounded-2xl border border-[var(--border)] bg-white p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Dispute Tracking Workspace</span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1 tracking-tight">
              {transaction ? transaction.merchant : 'Disputed Transaction'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Assigned Team: <span className="text-slate-800 font-semibold">{dispute.assignedTeam}</span> ({dispute.assignedAgent || 'Unassigned'})
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-right">
            <p className="text-xs text-slate-500">Expected SLA Deadline</p>
            <p className="text-sm font-bold text-emerald-600 mt-0.5 flex items-center justify-end space-x-1.5">
              <Clock className="h-4 w-4" />
              <span>{new Date(dispute.slaDeadline).toLocaleDateString()}</span>
            </p>
          </div>
        </div>

        {/* Action Alert Banner if Waiting for Information */}
        {dispute.status === 'WAITING_FOR_INFORMATION' && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs space-y-3">
            <div className="flex items-center space-x-2 text-amber-800 font-bold">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              <span>Action Required: Additional Information Requested</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              The investigator assigned to your case requested additional details regarding your dispute. Please submit your response below to resume investigation.
            </p>

            {submittedResponse ? (
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-emerald-800 font-semibold flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Response submitted! Investigator notified.</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="text"
                  placeholder="Type your response here..."
                  value={responseInput}
                  onChange={(e) => setResponseInput(e.target.value)}
                  className="flex-1 rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
                <button
                  onClick={handleSendResponse}
                  className="flex items-center space-x-1 rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700 transition-colors shadow-xs"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Vertical Interactive Progress Stepper */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 rounded-2xl border border-[var(--border)] bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <h3 className="text-base font-bold text-slate-900">Case Resolution Stage</h3>

          <div className="relative pl-6 space-y-8 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
            {steps.map((step, idx) => {
              const state = getStepState(step.status);

              return (
                <div key={step.status} className="relative flex items-start space-x-4">
                  {/* Step Dot Icon */}
                  <div
                    className={`absolute -left-6 flex h-6 w-6 items-center justify-center rounded-full border text-xs font-bold transition-all ${
                      state === 'COMPLETED'
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                        : state === 'ACTIVE' || state === 'ACTIVE_WAITING'
                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                        : 'border-slate-300 bg-slate-100 text-slate-400'
                    }`}
                  >
                    {state === 'COMPLETED' ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      idx + 1
                    )}
                  </div>

                  <div className="pl-3">
                    <h4 className={`text-sm font-bold ${state === 'COMPLETED' || state === 'ACTIVE' ? 'text-slate-900' : 'text-slate-400'}`}>
                      {step.label}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Audit Log Widget */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-indigo-600 font-bold text-sm">
            <MessageSquare className="h-4 w-4" />
            <span>Case Activity Feed</span>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto pr-1 divide-y divide-slate-100">
            {events.map((evt) => (
              <div key={evt.id} className="pt-3 first:pt-0 space-y-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-indigo-700">{evt.actorName}</span>
                  <span className="text-slate-400 font-mono">{new Date(evt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p className="text-xs text-slate-700 leading-snug">{evt.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

