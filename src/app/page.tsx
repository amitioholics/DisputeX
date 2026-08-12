'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import CustomerHome from '@/components/customer/CustomerHome';
import TransactionDetailsModal from '@/components/customer/TransactionDetailsModal';
import RaiseDisputeWizard from '@/components/customer/RaiseDisputeWizard';
import SubmissionSuccess from '@/components/customer/SubmissionSuccess';
import CaseTrackingTimeline from '@/components/customer/CaseTrackingTimeline';
import CaseQueue from '@/components/operations/CaseQueue';
import InvestigationWorkspace from '@/components/operations/InvestigationWorkspace';
import AnalyticsDashboard from '@/components/analytics/AnalyticsDashboard';
import DocumentsView from '@/components/system/DocumentsView';
import SettingsView from '@/components/system/SettingsView';

import {
  INITIAL_CUSTOMERS,
  INITIAL_TRANSACTIONS,
  INITIAL_DISPUTES,
  INITIAL_EVENTS,
  INITIAL_EVIDENCE,
} from '@/lib/mockData';
import { getRoutingDetails, calculateSlaDeadline } from '@/lib/routingEngine';
import { Transaction, Dispute, CaseEvent, EvidenceFile, DisputeType, OperationalMetrics } from '@/types';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'customer' | 'operations' | 'analytics' | 'documents' | 'settings'>('customer');
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');

  // State Stores
  const [customers] = useState(INITIAL_CUSTOMERS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [disputes, setDisputes] = useState<Dispute[]>(INITIAL_DISPUTES);
  const [events, setEvents] = useState<CaseEvent[]>(INITIAL_EVENTS);
  const [evidenceFiles, setEvidenceFiles] = useState<EvidenceFile[]>(INITIAL_EVIDENCE);

  // Modal & Navigation States
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [isWizardActive, setIsWizardActive] = useState<boolean>(false);
  const [wizardTransaction, setWizardTransaction] = useState<Transaction | null>(null);
  const [submittedCaseId, setSubmittedCaseId] = useState<string | null>(null);
  const [trackingDisputeId, setTrackingDisputeId] = useState<string | null>(null);
  const [workspaceDisputeId, setWorkspaceDisputeId] = useState<string | null>(null);

  // Compute operational metrics
  const openCases = disputes.filter((d) => d.status !== 'RESOLVED' && d.status !== 'CLOSED').length;
  const nearSlaCount = disputes.filter((d) => {
    if (d.status === 'RESOLVED' || d.status === 'CLOSED') return false;
    const hoursLeft = (new Date(d.slaDeadline).getTime() - Date.now()) / (1000 * 60 * 60);
    return hoursLeft >= 0 && hoursLeft <= 4;
  }).length;
  const slaBreachedCount = disputes.filter((d) => {
    if (d.status === 'RESOLVED' || d.status === 'CLOSED') return false;
    return new Date(d.slaDeadline).getTime() < Date.now();
  }).length;

  const metrics: OperationalMetrics = {
    openCases,
    newCasesToday: 4,
    nearSlaBreachCount: nearSlaCount,
    slaBreachedCount: slaBreachedCount,
    slaCompliancePercentage: 96.2,
    avgResolutionTimeHours: 18.4,
  };

  // Handlers for Customer Dispute Submission
  const handleStartDisputeFromDetails = (txn: Transaction) => {
    setSelectedTransaction(null);
    setWizardTransaction(txn);
    setIsWizardActive(true);
  };

  const handleSubmitDisputeWizard = (data: {
    transactionId: string;
    type: DisputeType;
    answers: Record<string, string>;
    evidenceFiles: EvidenceFile[];
  }) => {
    const txnObj = transactions.find((t) => t.id === data.transactionId);
    const routing = getRoutingDetails(data.type, txnObj?.amount);
    const now = new Date();
    const newCaseId = `DIS-2026-${Math.floor(10000 + Math.random() * 90000)}`;

    const newDispute: Dispute = {
      id: newCaseId,
      transactionId: data.transactionId,
      customerId: 'CUST-88019',
      type: data.type,
      status: 'INVESTIGATING',
      priority: routing.priority,
      assignedTeam: routing.targetTeam,
      createdAt: now.toISOString(),
      slaDeadline: calculateSlaDeadline(now, routing.slaHours),
      answers: data.answers,
    };

    const newEvent1: CaseEvent = {
      id: `EVT-${Date.now()}-1`,
      disputeId: newCaseId,
      eventName: 'dispute_submitted',
      actorType: 'CUSTOMER',
      actorName: 'Alex Morgan',
      timestamp: now.toISOString(),
      description: `Dispute submitted via Guided Intake for ${data.type}.`,
    };

    const newEvent2: CaseEvent = {
      id: `EVT-${Date.now()}-2`,
      disputeId: newCaseId,
      eventName: 'case_created',
      actorType: 'SYSTEM',
      actorName: 'Deterministic Engine',
      timestamp: new Date(now.getTime() + 1000).toISOString(),
      description: `Case ${newCaseId} created and auto-routed to ${routing.targetTeam}. SLA: ${routing.slaHours}h.`,
    };

    setDisputes((prev) => [newDispute, ...prev]);
    setEvents((prev) => [newEvent1, newEvent2, ...prev]);

    if (data.evidenceFiles.length > 0) {
      const updatedFiles = data.evidenceFiles.map((f) => ({ ...f, disputeId: newCaseId }));
      setEvidenceFiles((prev) => [...updatedFiles, ...prev]);
    }

    setTransactions((prev) =>
      prev.map((t) => (t.id === data.transactionId ? { ...t, status: 'DISPUTED' } : t))
    );

    setIsWizardActive(false);
    setWizardTransaction(null);
    setSubmittedCaseId(newCaseId);
  };

  // Operations Action Handlers
  const handleRequestInfoOps = (disputeId: string, requestText: string) => {
    setDisputes((prev) =>
      prev.map((d) => (d.id === disputeId ? { ...d, status: 'WAITING_FOR_INFORMATION' } : d))
    );
    const newEvt: CaseEvent = {
      id: `EVT-${Date.now()}`,
      disputeId,
      eventName: 'case_status_changed',
      actorType: 'AGENT',
      actorName: 'Investigator Lead',
      timestamp: new Date().toISOString(),
      description: `Requested customer information: "${requestText}". Status updated to WAITING_FOR_INFORMATION.`,
    };
    setEvents((prev) => [newEvt, ...prev]);
  };

  const handleEscalateOps = (disputeId: string) => {
    setDisputes((prev) =>
      prev.map((d) => (d.id === disputeId ? { ...d, priority: 'HIGH' } : d))
    );
    const newEvt: CaseEvent = {
      id: `EVT-${Date.now()}`,
      disputeId,
      eventName: 'case_assigned',
      actorType: 'AGENT',
      actorName: 'Investigator Lead',
      timestamp: new Date().toISOString(),
      description: `Escalated case priority to HIGH.`,
    };
    setEvents((prev) => [newEvt, ...prev]);
  };

  const handleResolveOps = (disputeId: string, outcome: 'APPROVED' | 'REJECTED', notes: string) => {
    setDisputes((prev) =>
      prev.map((d) =>
        d.id === disputeId
          ? {
              ...d,
              status: 'RESOLVED',
              resolvedAt: new Date().toISOString(),
              resolutionOutcome: outcome,
              resolutionNotes: notes,
            }
          : d
      )
    );
    const newEvt: CaseEvent = {
      id: `EVT-${Date.now()}`,
      disputeId,
      eventName: 'case_resolved',
      actorType: 'AGENT',
      actorName: 'Investigator Lead',
      timestamp: new Date().toISOString(),
      description: `Case resolved as ${outcome}. Notes: ${notes}`,
    };
    setEvents((prev) => [newEvt, ...prev]);
  };

  const handleProvideInfoCustomer = (disputeId: string, infoText: string) => {
    setDisputes((prev) =>
      prev.map((d) => (d.id === disputeId ? { ...d, status: 'INVESTIGATING' } : d))
    );
    const newEvt: CaseEvent = {
      id: `EVT-${Date.now()}`,
      disputeId,
      eventName: 'case_status_changed',
      actorType: 'CUSTOMER',
      actorName: 'Alex Morgan',
      timestamp: new Date().toISOString(),
      description: `Customer provided requested details: "${infoText}". Resumed investigation.`,
    };
    setEvents((prev) => [newEvt, ...prev]);
  };

  const activeTrackingDispute = disputes.find((d) => d.id === trackingDisputeId);
  const activeWorkspaceDispute = disputes.find((d) => d.id === workspaceDisputeId);
  const submittedDisputeObj = disputes.find((d) => d.id === submittedCaseId);

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-[#0C111D]" style={{ fontFamily: 'Inter, -apple-system, system-ui, sans-serif' }}>
      
      {/* Sidebar + TopNav */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setTrackingDisputeId(null);
          setWorkspaceDisputeId(null);
          setIsWizardActive(false);
          setSubmittedCaseId(null);
        }}
        activeDisputeCount={disputes.filter((d) => d.status !== 'RESOLVED' && d.status !== 'CLOSED').length}
        openCasesCount={openCases}
        nearSlaCount={nearSlaCount}
        searchQuery={globalSearchQuery}
        setSearchQuery={setGlobalSearchQuery}
      />

      {/* Main Content — offset by sidebar and top-nav */}
      <main className="ml-[260px] pt-[76px] px-8 pb-12 min-h-screen">

        <div className="max-w-[1200px] mx-auto space-y-6">

          {/* CUSTOMER TAB CONTENT */}
          {activeTab === 'customer' && (
            <>
              {submittedCaseId && submittedDisputeObj ? (
                <SubmissionSuccess
                  caseId={submittedDisputeObj.id}
                  assignedTeam={submittedDisputeObj.assignedTeam}
                  priority={submittedDisputeObj.priority}
                  slaDeadline={submittedDisputeObj.slaDeadline}
                  onTrackCase={() => {
                    setTrackingDisputeId(submittedCaseId);
                    setSubmittedCaseId(null);
                  }}
                />
              ) : isWizardActive && wizardTransaction ? (
                <RaiseDisputeWizard
                  transaction={wizardTransaction}
                  onCancel={() => {
                    setIsWizardActive(false);
                    setWizardTransaction(null);
                  }}
                  onSubmitDispute={handleSubmitDisputeWizard}
                />
              ) : trackingDisputeId && activeTrackingDispute ? (
                <CaseTrackingTimeline
                  dispute={activeTrackingDispute}
                  transaction={transactions.find((t) => t.id === activeTrackingDispute.transactionId)}
                  events={events.filter((e) => e.disputeId === activeTrackingDispute.id)}
                  onBack={() => setTrackingDisputeId(null)}
                  onProvideInformation={handleProvideInfoCustomer}
                />
              ) : (
                <CustomerHome
                  transactions={transactions}
                  disputes={disputes}
                  searchQuery={globalSearchQuery}
                  onSelectTransaction={(txn) => setSelectedTransaction(txn)}
                  onTrackDispute={(dId) => setTrackingDisputeId(dId)}
                />
              )}
            </>
          )}

          {/* OPERATIONS TAB CONTENT */}
          {activeTab === 'operations' && (
            <>
              {workspaceDisputeId && activeWorkspaceDispute ? (
                <InvestigationWorkspace
                  dispute={activeWorkspaceDispute}
                  transaction={transactions.find((t) => t.id === activeWorkspaceDispute.transactionId)}
                  customer={customers.find((c) => c.id === activeWorkspaceDispute.customerId)}
                  events={events.filter((e) => e.disputeId === activeWorkspaceDispute.id)}
                  evidenceFiles={evidenceFiles.filter((f) => f.disputeId === activeWorkspaceDispute.id)}
                  onBack={() => setWorkspaceDisputeId(null)}
                  onRequestInfo={handleRequestInfoOps}
                  onEscalate={handleEscalateOps}
                  onResolve={handleResolveOps}
                />
              ) : (
                <CaseQueue
                  disputes={disputes}
                  transactions={transactions}
                  customers={customers}
                  metrics={metrics}
                  searchQuery={globalSearchQuery}
                  onOpenWorkspace={(dId) => setWorkspaceDisputeId(dId)}
                />
              )}
            </>
          )}

          {/* ANALYTICS TAB CONTENT */}
          {activeTab === 'analytics' && <AnalyticsDashboard />}

          {/* DOCUMENTS TAB CONTENT */}
          {activeTab === 'documents' && <DocumentsView />}

          {/* SETTINGS TAB CONTENT */}
          {activeTab === 'settings' && <SettingsView />}

        </div>
      </main>

      {/* Transaction Details Modal */}
      <TransactionDetailsModal
        transaction={selectedTransaction}
        existingDispute={disputes.find((d) => d.transactionId === selectedTransaction?.id)}
        onClose={() => setSelectedTransaction(null)}
        onStartDispute={handleStartDisputeFromDetails}
        onTrackDispute={(dId) => {
          setSelectedTransaction(null);
          setActiveTab('customer');
          setTrackingDisputeId(dId);
        }}
      />

      {/* Footer */}
      <footer className="ml-[260px] border-t border-[#E4E7EC] bg-white py-5 text-center text-[13px] text-[#98A2B3]">
        <div className="mx-auto max-w-[1200px] px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>DisputeX © 2026 — Intelligent Dispute & Case Management Platform</span>
          <span className="text-[#D0D5DD]">PostgreSQL · Airflow · BigQuery</span>
        </div>
      </footer>
    </div>
  );
}

