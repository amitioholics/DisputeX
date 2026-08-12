'use client';

import React from 'react';
import { CheckCircle2, ShieldCheck, ArrowRight, Copy, Clock } from 'lucide-react';

interface SubmissionSuccessProps {
  caseId: string;
  assignedTeam: string;
  priority: string;
  slaDeadline: string;
  onTrackCase: () => void;
}

export default function SubmissionSuccess({
  caseId,
  assignedTeam,
  priority,
  slaDeadline,
  onTrackCase,
}: SubmissionSuccessProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopyCaseId = () => {
    navigator.clipboard.writeText(caseId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-xl text-center space-y-6 animate-fade-in">
      {/* Hero Success Icon */}
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 shadow-sm">
        <CheckCircle2 className="h-8 w-8" />
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Dispute Submitted ✓</h2>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Your dispute has been logged and automatically routed to our specialized investigation team.
        </p>
      </div>

      {/* Case ID Reference Card */}
      <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200">
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-500 text-left">Case Reference ID</p>
            <p className="text-lg font-extrabold text-slate-900 tracking-wide font-mono">{caseId}</p>
          </div>
          <button
            onClick={handleCopyCaseId}
            className="flex items-center space-x-1.5 rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-xs"
          >
            <Copy className="h-3.5 w-3.5 text-slate-500" />
            <span>{copied ? 'Copied!' : 'Copy ID'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs text-left">
          <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
            <span className="text-slate-500">Assigned Team:</span>
            <p className="font-semibold text-indigo-700 mt-0.5">{assignedTeam}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
            <span className="text-slate-500">Priority & SLA:</span>
            <p className="font-semibold text-emerald-600 mt-0.5">{priority} Priority</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 rounded-xl bg-indigo-50/80 border border-indigo-100 p-3 text-xs text-indigo-900 text-left">
          <Clock className="h-4 w-4 text-indigo-600 shrink-0" />
          <span>Initial investigation update guaranteed by {new Date(slaDeadline).toLocaleDateString()} at {new Date(slaDeadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.</span>
        </div>
      </div>

      {/* Primary CTA */}
      <button
        onClick={onTrackCase}
        className="w-full flex items-center justify-center space-x-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 transition-all"
      >
        <ShieldCheck className="h-5 w-5" />
        <span>Track Case Progress</span>
        <ArrowRight className="h-4 w-4 ml-1" />
      </button>
    </div>
  );
}

