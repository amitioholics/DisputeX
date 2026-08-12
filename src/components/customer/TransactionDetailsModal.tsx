'use client';

import React from 'react';
import { Transaction, Dispute } from '@/types';

interface TransactionDetailsModalProps {
  transaction: Transaction | null;
  existingDispute?: Dispute;
  onClose: () => void;
  onStartDispute: (txn: Transaction) => void;
  onTrackDispute?: (disputeId: string) => void;
}

export default function TransactionDetailsModal({
  transaction,
  existingDispute,
  onClose,
  onStartDispute,
  onTrackDispute,
}: TransactionDetailsModalProps) {
  if (!transaction) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0C111D]/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl border border-[#E4E7EC] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top accent line */}
        <div className="h-1 bg-gradient-to-r from-[#6172F3] to-[#444CE7]" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#EAECF0]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-[#444CE7]" style={{ fontVariationSettings: "'FILL' 1" }}>receipt_long</span>
            <span className="text-[13px] font-semibold text-[#475467] uppercase tracking-wider">Transaction Details</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#98A2B3] hover:bg-[#F8F9FC] hover:text-[#475467] transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Merchant & Amount */}
        <div className="px-6 py-6 text-center border-b border-[#EAECF0]">
          <h3 className="text-[20px] font-semibold text-[#0C111D]">{transaction.merchant}</h3>
          <p className="text-[13px] text-[#98A2B3] mt-1">{transaction.merchantCategory}</p>
          <div className="mt-4 inline-flex items-baseline gap-1 bg-[#F8F9FC] border border-[#E4E7EC] rounded-xl px-6 py-3">
            <span className="text-[28px] font-semibold text-[#0C111D] tracking-tight tabular-nums">-${transaction.amount.toFixed(2)}</span>
            <span className="text-[13px] font-medium text-[#98A2B3] uppercase ml-1">{transaction.currency}</span>
          </div>
        </div>

        {/* Metadata Grid */}
        <div className="px-6 py-5 grid grid-cols-2 gap-3">
          <div className="bg-[#F8F9FC] border border-[#EAECF0] rounded-xl p-3">
            <div className="flex items-center gap-1.5 text-[12px] text-[#98A2B3] mb-1">
              <span className="material-symbols-outlined text-[16px] text-[#444CE7]" style={{ fontVariationSettings: "'FILL' 0" }}>calendar_today</span>
              Date & Time
            </div>
            <p className="text-[13px] font-semibold text-[#344054]">
              {new Date(transaction.date).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>

          <div className="bg-[#F8F9FC] border border-[#EAECF0] rounded-xl p-3">
            <div className="flex items-center gap-1.5 text-[12px] text-[#98A2B3] mb-1">
              <span className="material-symbols-outlined text-[16px] text-[#444CE7]" style={{ fontVariationSettings: "'FILL' 0" }}>location_on</span>
              Location
            </div>
            <p className="text-[13px] font-semibold text-[#344054]">{transaction.location}</p>
          </div>

          <div className="bg-[#F8F9FC] border border-[#EAECF0] rounded-xl p-3">
            <div className="flex items-center gap-1.5 text-[12px] text-[#98A2B3] mb-1">
              <span className="material-symbols-outlined text-[16px] text-[#444CE7]" style={{ fontVariationSettings: "'FILL' 0" }}>credit_card</span>
              Card Used
            </div>
            <p className="text-[13px] font-semibold text-[#344054]">Visa ending in {transaction.cardLast4}</p>
          </div>

          <div className="bg-[#F8F9FC] border border-[#EAECF0] rounded-xl p-3">
            <div className="flex items-center gap-1.5 text-[12px] text-[#98A2B3] mb-1">
              <span className="material-symbols-outlined text-[16px] text-[#444CE7]" style={{ fontVariationSettings: "'FILL' 0" }}>tag</span>
              Auth Code
            </div>
            <p className="text-[13px] font-semibold text-[#344054] tabular-nums">{transaction.authCode}</p>
          </div>
        </div>

        {/* Action Area */}
        <div className="px-6 pb-6">
          {existingDispute ? (
            <div className="bg-[#FFFAEB] border border-[#FEC84B] rounded-xl p-4 text-center">
              <div className="flex items-center justify-center gap-2 text-[#B54708] font-semibold text-[14px]">
                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Dispute Already Submitted
              </div>
              <p className="text-[13px] text-[#475467] mt-1.5">
                Case ID: <span className="font-semibold text-[#0C111D]">{existingDispute.id}</span> · {existingDispute.status}
              </p>
              {onTrackDispute && (
                <button
                  onClick={() => {
                    onClose();
                    onTrackDispute(existingDispute.id);
                  }}
                  className="mt-3 w-full rounded-lg bg-[#F79009] text-white px-4 py-2.5 text-[13px] font-semibold hover:bg-[#DC6803] transition-colors"
                >
                  Track Case Progress
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <button
                onClick={() => {
                  onClose();
                  onStartDispute(transaction);
                }}
                className="btn-cta w-full flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-[14px] font-semibold"
              >
                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
                Raise a Dispute
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
              <p className="text-center text-[12px] text-[#98A2B3]">
                Zero Liability Protection applies. Filing window: 60 days post-settlement.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
