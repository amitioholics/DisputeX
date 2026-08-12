'use client';

import React, { useState } from 'react';
import { FileText, Download, Eye, Search, Filter, ShieldCheck, Database, FileCheck } from 'lucide-react';

interface DocumentItem {
  id: string;
  name: string;
  category: 'EVIDENCE' | 'POLICY' | 'ETL_LOG';
  size: string;
  updatedAt: string;
  format: string;
  description: string;
}

export default function DocumentsView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const documents: DocumentItem[] = [
    {
      id: 'DOC-1001',
      name: 'Visa_Zero_Liability_Chargeback_Rules_2026.pdf',
      category: 'POLICY',
      size: '2.4 MB',
      updatedAt: '2026-08-01',
      format: 'PDF',
      description: 'Official Visa zero liability dispute processing guidelines & reason code mappings.',
    },
    {
      id: 'DOC-1002',
      name: 'receipt_apple_store_soho_evidence.pdf',
      category: 'EVIDENCE',
      size: '1.4 MB',
      updatedAt: '2026-08-10',
      format: 'PDF',
      description: 'Customer uploaded proof of purchase receipt for DIS-2026-10492.',
    },
    {
      id: 'DOC-1003',
      name: 'bigquery_star_schema_fact_disputes.sql',
      category: 'ETL_LOG',
      size: '48 KB',
      updatedAt: '2026-08-12',
      format: 'SQL',
      description: 'BigQuery DDL & Airflow DAG transform script for fact_disputes and dim_customers.',
    },
    {
      id: 'DOC-1004',
      name: 'Mastercard_Dispute_Resolution_Standards.pdf',
      category: 'POLICY',
      size: '3.1 MB',
      updatedAt: '2026-07-15',
      format: 'PDF',
      description: 'Mastercard pre-arbitration & merchant response SLA requirements.',
    },
    {
      id: 'DOC-1005',
      name: 'uber_eats_chat_support_log_DIS10493.png',
      category: 'EVIDENCE',
      size: '890 KB',
      updatedAt: '2026-08-11',
      format: 'PNG',
      description: 'Merchant communication log submitted for dispute DIS-2026-10493.',
    },
  ];

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || doc.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'ALL' || doc.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleDownload = (docName: string) => {
    setDownloadToast(`Downloading ${docName}...`);
    setTimeout(() => setDownloadToast(null), 2500);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">System Document & Policy Vault</h2>
          <p className="text-xs text-slate-500 mt-1">Dispute evidence files, card network compliance policies, and BigQuery ETL DDL schemas</p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="rounded-full bg-indigo-50 border border-indigo-100 px-3 py-1 text-xs text-indigo-700 font-semibold flex items-center gap-1.5">
            <FileCheck className="h-3.5 w-3.5" />
            Vault Integrity Verified
          </span>
        </div>
      </div>

      {downloadToast && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-semibold text-emerald-800 flex items-center space-x-2 animate-fade-in">
          <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{downloadToast}</span>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="rounded-2xl border border-[var(--border)] bg-white p-4 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search documents or schemas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl bg-slate-50 border border-slate-200 pl-9 pr-4 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>

        <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto">
          {['ALL', 'POLICY', 'EVIDENCE', 'ETL_LOG'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat === 'ALL' ? 'All Documents' : cat.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Document List */}
      <div className="rounded-2xl border border-[var(--border)] bg-white shadow-sm overflow-hidden divide-y divide-slate-100">
        {filteredDocs.map((doc) => (
          <div key={doc.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors">
            <div className="flex items-start space-x-3.5">
              <div className={`p-2.5 rounded-xl text-white shadow-xs mt-0.5 ${
                doc.category === 'POLICY' ? 'bg-indigo-600' : doc.category === 'EVIDENCE' ? 'bg-emerald-600' : 'bg-amber-600'
              }`}>
                {doc.category === 'POLICY' && <ShieldCheck className="h-5 w-5" />}
                {doc.category === 'EVIDENCE' && <FileText className="h-5 w-5" />}
                {doc.category === 'ETL_LOG' && <Database className="h-5 w-5" />}
              </div>

              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="font-bold text-slate-900 text-sm">{doc.name}</h4>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-mono font-semibold text-slate-600">
                    {doc.format}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{doc.description}</p>
                <p className="text-[11px] text-slate-400 mt-1">Updated {doc.updatedAt} • {doc.size}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 self-end sm:self-center">
              <button
                onClick={() => handleDownload(doc.name)}
                className="flex items-center space-x-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-xs transition-all"
              >
                <Download className="h-3.5 w-3.5 text-slate-500" />
                <span>Download</span>
              </button>
            </div>
          </div>
        ))}

        {filteredDocs.length === 0 && (
          <div className="p-12 text-center text-xs text-slate-500">
            No matching documents found in vault.
          </div>
        )}
      </div>

    </div>
  );
}
