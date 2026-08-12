'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { BarChart3, TrendingUp, ShieldCheck, Clock, Layers } from 'lucide-react';

export default function AnalyticsDashboard() {
  // Synthetic Analytical Data Models (representing Airflow + BigQuery aggregate output)
  const disputesByCategory = [
    { category: 'Unauthorized', count: 1840, color: '#f43f5e' },
    { category: 'Duplicate', count: 1250, color: '#6366f1' },
    { category: 'ATM / Cash', count: 980, color: '#f59e0b' },
    { category: 'Merchant Issue', count: 620, color: '#10b981' },
    { category: 'Subscription', count: 310, color: '#8b5cf6' },
  ];

  const resolutionTrend = [
    { day: 'Mon', avgHours: 24.2, slaBreaches: 4, compliancePct: 92.5 },
    { day: 'Tue', avgHours: 21.8, slaBreaches: 2, compliancePct: 94.8 },
    { day: 'Wed', avgHours: 19.5, slaBreaches: 1, compliancePct: 96.2 },
    { day: 'Thu', avgHours: 18.4, slaBreaches: 2, compliancePct: 95.9 },
    { day: 'Fri', avgHours: 17.1, slaBreaches: 0, compliancePct: 98.1 },
    { day: 'Sat', avgHours: 16.5, slaBreaches: 1, compliancePct: 97.4 },
    { day: 'Sun', avgHours: 15.8, slaBreaches: 0, compliancePct: 98.6 },
  ];

  const resolutionOutcomes = [
    { name: 'Approved & Refunded', value: 2840, color: '#10b981' },
    { name: 'Rejected (Invalid)', value: 1120, color: '#f43f5e' },
    { name: 'Partially Approved', value: 480, color: '#f59e0b' },
  ];

  const customerFunnel = [
    { step: 'Transaction Viewed', count: 10000, pct: 100 },
    { step: 'Raise Dispute Clicked', count: 4500, pct: 45 },
    { step: 'Reason Selected', count: 3800, pct: 38 },
    { step: 'Questions Completed', count: 3200, pct: 32 },
    { step: 'Evidence Uploaded', count: 2800, pct: 28 },
    { step: 'Dispute Submitted', count: 2600, pct: 26 },
  ];

  return (
    <div className="space-y-6">
      
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Operations & Product Analytics Console</h2>
          <p className="text-xs text-slate-500 mt-1">Powered by Airflow ETL Pipeline & Google BigQuery Data Warehouse (<code className="font-mono text-indigo-600 bg-indigo-50 px-1 py-0.5 rounded">disputex_analytics</code> Star Schema)</p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs text-emerald-700 font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            BigQuery ETL Sync: Live
          </span>
        </div>
      </div>

      {/* Top Operational KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm hover:shadow-md transition-shadow space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Disputes (30D)</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
              <BarChart3 className="h-4 w-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 tracking-tight">5,000</p>
          <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
            ↑ 12.4% vs previous period
          </span>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm hover:shadow-md transition-shadow space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">SLA Compliance Rate</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
              <ShieldCheck className="h-4 w-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-emerald-600 tracking-tight">96.2%</p>
          <span className="text-xs text-emerald-600 font-semibold">Target: &gt;95.0% (Exceeded)</span>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm hover:shadow-md transition-shadow space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">Avg Resolution Time</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 tracking-tight">18.4 hrs</p>
          <span className="text-xs text-emerald-600 font-semibold">↓ 4.2 hrs faster post-guided intake</span>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm hover:shadow-md transition-shadow space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">Dispute Funnel Conv.</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-indigo-600 tracking-tight">26.0%</p>
          <span className="text-xs text-slate-500">Completed submission rate</span>
        </div>

      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* CHART 1: Disputes by Category (Bar Chart) */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Disputes by Category</h3>
              <p className="text-xs text-slate-500 mt-0.5">Volume breakdown by dispute reason</p>
            </div>
            <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">BigQuery `fact_disputes`</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={disputesByCategory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="category" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', color: '#0F172A', fontSize: '12px', fontWeight: 600 }}
                  cursor={{ fill: '#F8FAFC' }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {disputesByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 2: Daily Resolution Time & SLA Trend (Line Chart) */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Resolution Time & SLA Compliance Trend</h3>
              <p className="text-xs text-slate-500 mt-0.5">Average resolution duration (hours) vs SLA Compliance %</p>
            </div>
            <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">`daily_sla_metrics`</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={resolutionTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="day" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', color: '#0F172A', fontSize: '12px', fontWeight: 600 }}
                />
                <Line type="monotone" dataKey="avgHours" stroke="#444CE7" strokeWidth={3} dot={{ r: 4, fill: '#444CE7' }} activeDot={{ r: 6 }} name="Avg Resolution Hrs" />
                <Line type="monotone" dataKey="compliancePct" stroke="#10b981" strokeWidth={2} dot={{ r: 3, fill: '#10b981' }} name="SLA Compliance %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 3: Resolution Outcomes (Donut Chart) */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Resolution Outcomes</h3>
              <p className="text-xs text-slate-500 mt-0.5">Distribution of investigator decisions</p>
            </div>
            <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">`resolutions`</span>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={resolutionOutcomes}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={88}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {resolutionOutcomes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', color: '#0F172A', fontSize: '12px', fontWeight: 600 }}
                />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px', color: '#64748B', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 4: Customer Intake Funnel Drop-off (PM Analytics) */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm hover:shadow-md transition-shadow space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Customer Dispute Intake Funnel</h3>
              <p className="text-xs text-slate-500 mt-0.5">Conversion step drop-off rates</p>
            </div>
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-full">PM Analytics</span>
          </div>

          <div className="space-y-3 pt-1">
            {customerFunnel.map((step) => (
              <div key={step.step} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-700">{step.step}</span>
                  <span className="text-indigo-600 font-bold">{step.count.toLocaleString()} ({step.pct}%)</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                    style={{ width: `${step.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* PM Insight Callout Box */}
          <div className="rounded-xl bg-indigo-50/80 border border-indigo-100 p-4 text-xs space-y-1">
            <h4 className="font-bold text-indigo-900 flex items-center space-x-1.5">
              <Layers className="h-4 w-4 text-indigo-600" />
              <span>Product Insight: Guided Intake Retains Users</span>
            </h4>
            <p className="text-slate-600 leading-relaxed">
              Drop-off between <em>Reason Selected (38%)</em> and <em>Dispute Submitted (26%)</em> is only 12%, proving structured questionnaire intake retains users far better than open-ended support forms.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}

