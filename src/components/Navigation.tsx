'use client';

import React, { useState } from 'react';
import { Bell, HelpCircle, Search, X, CheckCircle2, AlertCircle, Shield, FileText } from 'lucide-react';

interface NavigationProps {
  activeTab: 'customer' | 'operations' | 'analytics' | 'documents' | 'settings';
  setActiveTab: (tab: 'customer' | 'operations' | 'analytics' | 'documents' | 'settings') => void;
  activeDisputeCount: number;
  openCasesCount: number;
  nearSlaCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const navItems = [
  { id: 'customer', label: 'Transactions', icon: 'payments' },
  { id: 'operations', label: 'Cases', icon: 'gavel' },
  { id: 'analytics', label: 'Analytics', icon: 'analytics' },
];

const secondaryItems = [
  { id: 'documents', label: 'Documents', icon: 'description' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

export default function Navigation({
  activeTab,
  setActiveTab,
  activeDisputeCount,
  openCasesCount,
  nearSlaCount,
  searchQuery,
  setSearchQuery,
}: NavigationProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  const mockNotifications = [
    { id: 1, text: 'SLA Warning: Case DIS-2026-10493 is within 4 hours of SLA deadline.', time: '10m ago', type: 'warning' },
    { id: 2, text: 'New Dispute Raised: Alex Morgan submitted dispute for Uber Eats ($48.50).', time: '35m ago', type: 'info' },
    { id: 3, text: 'BigQuery Sync Success: 5,000 facts updated in star schema.', time: '1h ago', type: 'success' },
  ];

  return (
    <>
      {/* ═══════════════════════════════════════ */}
      {/* Sidebar — Dark (like Stripe's sidebar) */}
      {/* ═══════════════════════════════════════ */}
      <aside className="h-screen w-[260px] fixed left-0 top-0 sidebar-dark border-r border-white/[0.08] flex flex-col z-50">

        {/* Brand */}
        <div className="px-6 pt-7 pb-6 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#444CE7] flex items-center justify-center shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_1px_2px_rgba(0,0,0,0.3)]">
            <span className="material-symbols-outlined text-white text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
          </div>
          <div>
            <h1 className="text-[17px] font-semibold text-white tracking-[-0.01em] leading-none" style={{ fontFamily: 'Inter' }}>
              DisputeX
            </h1>
            <p className="text-[11px] text-[#94969C] mt-1 font-medium tracking-wide">
              FinTech Platform
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="mx-4 h-px bg-white/[0.08]" />

        {/* Main Nav */}
        <nav className="flex-1 px-3 pt-4 space-y-0.5 overflow-y-auto">
          <p className="px-3 pt-1 pb-2 text-[11px] font-semibold text-[#94969C] uppercase tracking-[0.05em]">
            Main
          </p>

          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-3 py-[9px] rounded-lg transition-all duration-150 text-[14px] font-medium ${
                  isActive
                    ? 'bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]'
                    : 'text-[#CECFD2] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${isActive ? 'text-[#8098F9]' : ''}`}
                  style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {item.icon}
                </span>
                <span className="flex-1 text-left">{item.label}</span>

                {/* Badge */}
                {item.id === 'customer' && activeDisputeCount > 0 && (
                  <span className="min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-semibold bg-[#444CE7] text-white flex items-center justify-center">
                    {activeDisputeCount}
                  </span>
                )}
                {item.id === 'operations' && (nearSlaCount > 0 || openCasesCount > 0) && (
                  <span className={`min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-semibold flex items-center justify-center ${
                    nearSlaCount > 0
                      ? 'bg-[#F04438] text-white'
                      : 'bg-white/[0.08] text-[#CECFD2]'
                  }`}>
                    {nearSlaCount > 0 ? nearSlaCount : openCasesCount}
                  </span>
                )}
              </button>
            );
          })}

          {/* Secondary section */}
          <p className="px-3 pt-5 pb-2 text-[11px] font-semibold text-[#94969C] uppercase tracking-[0.05em]">
            System
          </p>

          {secondaryItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-3 py-[9px] rounded-lg transition-all duration-150 text-[14px] font-medium ${
                  isActive
                    ? 'bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]'
                    : 'text-[#94969C] hover:text-[#CECFD2] hover:bg-white/[0.04]'
                }`}
              >
                <span className={`material-symbols-outlined text-[20px] ${isActive ? 'text-[#8098F9]' : ''}`} style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}>
                  {item.icon}
                </span>
                <span className="flex-1 text-left">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom user section — Role switch triggers */}
        <div className="px-3 pb-5 pt-4 border-t border-white/[0.08] mt-auto space-y-1">
          <p className="px-3 text-[10px] uppercase font-semibold text-[#94969C]">Switch Product Role</p>
          <button
            onClick={() => setActiveTab('customer')}
            className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'customer' ? 'bg-white/[0.1] text-white' : 'text-[#94969C] hover:text-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Customer View (Alex Morgan)</span>
          </button>
          <button
            onClick={() => setActiveTab('operations')}
            className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'operations' ? 'bg-white/[0.1] text-white' : 'text-[#94969C] hover:text-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-indigo-400" />
            <span>Ops Case Queue (Lead)</span>
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'analytics' ? 'bg-white/[0.1] text-white' : 'text-[#94969C] hover:text-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>BigQuery Analytics (PM)</span>
          </button>
        </div>
      </aside>

      {/* ═══════════════════════════════════════ */}
      {/* Top Bar — Light, clean                 */}
      {/* ═══════════════════════════════════════ */}
      <header className="fixed top-0 left-[260px] right-0 h-[60px] bg-white/80 backdrop-blur-xl border-b border-[#E4E7EC] flex items-center justify-between px-8 z-40">

        {/* Search Input */}
        <div className="relative w-80">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#98A2B3] text-[20px]" style={{ fontVariationSettings: "'FILL' 0" }}>search</span>
          <input
            className="w-full bg-[#F8F9FC] border border-[#E4E7EC] rounded-lg pl-10 pr-4 py-[7px] text-[#0C111D] text-[14px] focus:outline-none focus:border-[#8098F9] focus:ring-2 focus:ring-[#EEF4FF] transition-all placeholder:text-[#98A2B3]"
            placeholder="Search cases, merchants, tx IDs..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-3 relative">
          
          {/* Notifications Dropdown Button */}
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#475467] hover:bg-[#F1F3F9] hover:text-[#0C111D] transition-colors relative border border-transparent hover:border-[#E4E7EC]"
          >
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 0" }}>notifications</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#F04438] rounded-full ring-2 ring-white" />
          </button>

          {/* Notifications Popover */}
          {showNotifications && (
            <div className="absolute right-12 top-12 w-80 bg-white border border-[#E4E7EC] rounded-2xl shadow-xl p-4 z-50 animate-fade-in space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">System Alerts & Notifications</h4>
                <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-2 text-xs divide-y divide-slate-100">
                {mockNotifications.map((n) => (
                  <div key={n.id} className="pt-2 first:pt-0 space-y-1">
                    <p className="font-medium text-slate-800 leading-snug">{n.text}</p>
                    <span className="text-[10px] text-slate-400 font-mono">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Help / Product Guide Modal Button */}
          <button
            onClick={() => setShowHelpModal(true)}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#475467] hover:bg-[#F1F3F9] hover:text-[#0C111D] transition-colors border border-transparent hover:border-[#E4E7EC]"
          >
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 0" }}>help</span>
          </button>

        </div>
      </header>

      {/* Product PRD & User Help Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white border border-[var(--border)] rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2 text-indigo-600 font-bold text-sm">
                <Shield className="h-5 w-5" />
                <span>DisputeX Platform Guide & Architecture</span>
              </div>
              <button onClick={() => setShowHelpModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600 leading-relaxed max-h-[60vh] overflow-y-auto pr-1">
              <h5 className="font-bold text-slate-900 text-sm">1. Customer Product Flow</h5>
              <p>Customers view transactions, raise disputes via a 4-step Guided Intake wizard, upload evidence, and track SLA timelines live.</p>

              <h5 className="font-bold text-slate-900 text-sm mt-3">2. Operations Investigation Workspace</h5>
              <p>Investigators manage prioritized queues, audit transaction metadata, request customer info, escalate SLA priorities, and issue refund/approval decisions.</p>

              <h5 className="font-bold text-slate-900 text-sm mt-3">3. Data & Analytics Layer</h5>
              <p>PostgreSQL operational data streams into Apache Airflow ETL and Google BigQuery (<code className="font-mono text-indigo-600">disputex_analytics</code> star schema) for executive reporting.</p>
            </div>

            <div className="pt-2 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowHelpModal(false)}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-indigo-700 transition-all"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

