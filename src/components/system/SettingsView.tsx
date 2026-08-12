'use client';

import React, { useState } from 'react';
import { Settings, Shield, Zap, Database, Key, CheckCircle2, Save } from 'lucide-react';

export default function SettingsView() {
  const [syncInterval, setSyncInterval] = useState('LIVE');
  const [autoEscalateHighValue, setAutoEscalateHighValue] = useState(true);
  const [slaWarningHours, setSlaWarningHours] = useState('4');
  const [apiKeyCopied, setApiKeyCopied] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const apiKey = 'dx_live_99f84a1082bc394a10029b';

  const handleCopyApiKey = () => {
    navigator.clipboard.writeText(apiKey);
    setApiKeyCopied(true);
    setTimeout(() => setApiKeyCopied(false), 2000);
  };

  const handleSaveSettings = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">System & Platform Settings</h2>
          <p className="text-xs text-slate-500 mt-1">Manage deterministic routing rules, BigQuery ETL sync schedules, and API access keys</p>
        </div>

        <button
          onClick={handleSaveSettings}
          className="flex items-center space-x-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition-all self-start sm:self-center"
        >
          <Save className="h-4 w-4" />
          <span>Save Changes</span>
        </button>
      </div>

      {saveSuccess && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-semibold text-emerald-800 flex items-center space-x-2 animate-fade-in">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>Platform settings saved & applied to Airflow ETL & Deterministic Engine!</span>
        </div>
      )}

      {/* Settings Grid */}
      <div className="space-y-6">
        
        {/* Section 1: Deterministic Engine Rules */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-indigo-600 font-bold text-xs uppercase tracking-wider">
            <Zap className="h-4 w-4" />
            <span>Deterministic Routing Rules</span>
          </div>

          <div className="space-y-4 pt-1">
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div>
                <h4 className="text-xs font-bold text-slate-900">Auto-Escalate High Value Disputes</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Automatically flag disputes &gt; $1,000 as HIGH priority with 12h SLA</p>
              </div>
              <button
                onClick={() => setAutoEscalateHighValue(!autoEscalateHighValue)}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  autoEscalateHighValue ? 'bg-indigo-600' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform absolute top-0.5 ${
                    autoEscalateHighValue ? 'left-[26px]' : 'left-0.5'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div>
                <h4 className="text-xs font-bold text-slate-900">SLA Breach Warning Threshold</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Notify investigator leads when deadline is approaching</p>
              </div>
              <select
                value={slaWarningHours}
                onChange={(e) => setSlaWarningHours(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="2">2 Hours Before Breach</option>
                <option value="4">4 Hours Before Breach (Recommended)</option>
                <option value="8">8 Hours Before Breach</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: BigQuery & Airflow ETL Config */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-indigo-600 font-bold text-xs uppercase tracking-wider">
            <Database className="h-4 w-4" />
            <span>BigQuery Data Warehouse & Airflow ETL Sync</span>
          </div>

          <div className="space-y-4 pt-1">
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div>
                <h4 className="text-xs font-bold text-slate-900">ETL Pipeline Sync Frequency</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Sync PostgreSQL transactional data into `disputex_analytics` star schema</p>
              </div>
              <div className="flex items-center space-x-2">
                {['LIVE', '15_MIN', 'HOURLY'].map((freq) => (
                  <button
                    key={freq}
                    onClick={() => setSyncInterval(freq)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      syncInterval === freq
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {freq === 'LIVE' ? 'Real-Time Streaming' : freq.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: API & Webhooks */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-indigo-600 font-bold text-xs uppercase tracking-wider">
            <Key className="h-4 w-4" />
            <span>Developer API Keys & Webhooks</span>
          </div>

          <div className="space-y-2 pt-1">
            <label className="block text-xs font-semibold text-slate-700">Production REST API Key</label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                readOnly
                value={apiKey}
                className="flex-1 rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-mono text-slate-800 focus:outline-none"
              />
              <button
                onClick={handleCopyApiKey}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-xs transition-all"
              >
                {apiKeyCopied ? 'Copied!' : 'Copy API Key'}
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
