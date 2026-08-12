'use client';

import React, { useState } from 'react';
import { Transaction, DisputeType, EvidenceFile } from '@/types';
import { INTAKE_QUESTIONS, getRoutingDetails } from '@/lib/routingEngine';
import {
  ShieldAlert,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  UploadCloud,
  FileText,
  Trash2,
  CreditCard,
  Clock,
  AlertTriangle,
  HelpCircle,
  ShieldCheck,
  Check,
} from 'lucide-react';

interface RaiseDisputeWizardProps {
  transaction: Transaction;
  onCancel: () => void;
  onSubmitDispute: (
    disputeData: {
      transactionId: string;
      type: DisputeType;
      answers: Record<string, string>;
      evidenceFiles: EvidenceFile[];
    }
  ) => void;
}

export default function RaiseDisputeWizard({
  transaction,
  onCancel,
  onSubmitDispute,
}: RaiseDisputeWizardProps) {
  const [step, setStep] = useState<number>(1); // Step 1: Reason, 2: Questions, 3: Evidence, 4: Review
  const [selectedType, setSelectedType] = useState<DisputeType | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [evidenceFiles, setEvidenceFiles] = useState<EvidenceFile[]>([]);
  const [acknowledgedLegal, setAcknowledgedLegal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const disputeCategories: {
    type: DisputeType;
    title: string;
    description: string;
    icon: string;
  }[] = [
    {
      type: 'UNAUTHORIZED',
      title: 'Unauthorized Transaction',
      description: 'I did not make, authorize, or recognize this charge.',
      icon: '🚨',
    },
    {
      type: 'DUPLICATE',
      title: 'Duplicate Transaction',
      description: 'I was charged multiple times for the same purchase.',
      icon: '🔄',
    },
    {
      type: 'INCORRECT_AMOUNT',
      title: 'Incorrect Amount',
      description: 'The charged amount differs from my receipt or agreement.',
      icon: '💲',
    },
    {
      type: 'ATM_ISSUE',
      title: 'ATM / Cash Issue',
      description: 'ATM did not dispense cash or dispensed incorrect amount.',
      icon: '🏧',
    },
    {
      type: 'MERCHANT_ISSUE',
      title: 'Merchant / Product Issue',
      description: 'Goods or services were not received or were defective.',
      icon: '📦',
    },
    {
      type: 'SUBSCRIPTION_ISSUE',
      title: 'Subscription / Billing Issue',
      description: 'Charged after cancellation or recurring error.',
      icon: '📅',
    },
  ];

  const handleSelectAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSimulatedFileUpload = () => {
    const newFile: EvidenceFile = {
      id: `EVI-${Date.now().toString().slice(-4)}`,
      disputeId: 'TEMP',
      fileName: `receipt_${transaction.merchant.toLowerCase().replace(/\s+/g, '_')}_evidence.pdf`,
      fileType: 'application/pdf',
      fileSize: '1.4 MB',
      fileUrl: '/docs/simulated_evidence.pdf',
      documentType: 'RECEIPT',
      uploadedAt: new Date().toISOString(),
    };
    setEvidenceFiles((prev) => [...prev, newFile]);
  };

  const handleRemoveFile = (fileId: string) => {
    setEvidenceFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const currentQuestions = selectedType ? INTAKE_QUESTIONS[selectedType] || [] : [];
  const isQuestionsComplete = currentQuestions.every((q) => !!answers[q.id]);
  const routing = selectedType ? getRoutingDetails(selectedType, transaction.amount) : null;

  const handleSubmit = () => {
    if (!selectedType || !acknowledgedLegal) return;
    setIsSubmitting(true);
    setTimeout(() => {
      onSubmitDispute({
        transactionId: transaction.id,
        type: selectedType,
        answers,
        evidenceFiles,
      });
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      
      {/* Header & Step Wizard Bar */}
      <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <button
            onClick={onCancel}
            className="flex items-center space-x-2 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Cancel & Return</span>
          </button>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Step {step} of 4
          </span>
        </div>

        {/* Transaction Context Callout Banner */}
        <div className="mt-4 rounded-xl bg-indigo-50/80 border border-indigo-100 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="rounded-lg bg-indigo-600 p-2.5 text-white shadow-xs">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Disputing Transaction</p>
              <h4 className="font-bold text-slate-900 text-sm">{transaction.merchant}</h4>
              <p className="text-xs text-slate-500">{new Date(transaction.date).toLocaleDateString()} • Auth: {transaction.authCode}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg font-extrabold text-slate-900 tracking-tight">-${transaction.amount.toFixed(2)}</p>
            <span className="text-[10px] uppercase font-bold text-indigo-700">Zero-Liability Protection</span>
          </div>
        </div>

        {/* Step Indicator Pills */}
        <div className="mt-5 grid grid-cols-4 gap-2">
          {['1. Select Reason', '2. Intake Questions', '3. Upload Evidence', '4. Review & Submit'].map((label, idx) => (
            <div
              key={label}
              className={`h-2 rounded-full transition-all ${
                step > idx + 1
                  ? 'bg-emerald-500'
                  : step === idx + 1
                  ? 'bg-indigo-600'
                  : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* STEP 1: Select Reason */}
      {step === 1 && (
        <div className="space-y-6">
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">Select Dispute Category</h3>
            <p className="text-xs text-slate-500 mt-1">
              Choose the reason that best describes your issue. This automatically routes your case to the appropriate specialist team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {disputeCategories.map((cat) => {
              const isSelected = selectedType === cat.type;
              return (
                <div
                  key={cat.type}
                  onClick={() => setSelectedType(cat.type)}
                  className={`group relative rounded-2xl p-5 border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-50/80 border-indigo-600 ring-2 ring-indigo-600/20 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60 shadow-xs'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <span className="text-3xl">{cat.icon}</span>
                    <div className="space-y-1 pr-6">
                      <h4 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {cat.title}
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="absolute top-4 right-4 rounded-full bg-indigo-600 p-1 text-white shadow-xs">
                      <Check className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {routing && (
            <div className="rounded-xl bg-white border border-[var(--border)] p-4 flex items-center justify-between text-xs shadow-xs">
              <div className="flex items-center space-x-2 text-slate-600">
                <Clock className="h-4 w-4 text-indigo-600" />
                <span>Deterministic Routing Target: <strong className="text-slate-900">{routing.targetTeam}</strong></span>
              </div>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-bold text-indigo-700 border border-indigo-100">
                {routing.priority} Priority ({routing.slaHours}h SLA)
              </span>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              disabled={!selectedType}
              onClick={() => setStep(2)}
              className="flex items-center space-x-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <span>Continue to Questions</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Guided Intake Questions */}
      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">Guided Intake Questionnaire</h3>
            <p className="text-xs text-slate-500 mt-1">
              Please answer the following questions to help our investigation team process your dispute quickly.
            </p>
          </div>

          <div className="space-y-4">
            {currentQuestions.map((q, idx) => (
              <div key={q.id} className="rounded-2xl border border-[var(--border)] bg-white p-5 space-y-3 shadow-sm">
                <label className="block text-sm font-semibold text-slate-900">
                  {idx + 1}. {q.question}
                </label>
                <div className="space-y-2">
                  {q.options.map((opt) => {
                    const isChecked = answers[q.id] === opt.value;
                    return (
                      <div
                        key={opt.value}
                        onClick={() => handleSelectAnswer(q.id, opt.value)}
                        className={`flex items-center space-x-3 rounded-xl p-3.5 border transition-all cursor-pointer ${
                          isChecked
                            ? 'bg-indigo-50/80 border-indigo-600 text-indigo-900 font-semibold'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${isChecked ? 'border-indigo-600 bg-indigo-600' : 'border-slate-400'}`}>
                          {isChecked && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                        </div>
                        <span className="text-xs">{opt.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setStep(1)}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Back
            </button>
            <button
              disabled={!isQuestionsComplete}
              onClick={() => setStep(3)}
              className="flex items-center space-x-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <span>Continue to Evidence</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Evidence Upload */}
      {step === 3 && (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">Upload Supporting Evidence</h3>
            <p className="text-xs text-slate-500 mt-1">
              Attach receipts, screenshots, merchant chat logs, or invoices to strengthen your dispute. (Optional but recommended)
            </p>
          </div>

          {/* Drag & Drop Zone Simulator */}
          <div
            onClick={handleSimulatedFileUpload}
            className="group rounded-2xl border-2 border-dashed border-slate-300 bg-white p-8 text-center hover:border-indigo-500 hover:bg-indigo-50/40 transition-all cursor-pointer shadow-xs"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 group-hover:scale-110 transition-transform">
              <UploadCloud className="h-7 w-7" />
            </div>
            <h4 className="mt-4 font-bold text-slate-900 text-sm">Click to simulate uploading evidence file</h4>
            <p className="text-xs text-slate-500 mt-1">Supports PDF, PNG, JPG up to 10MB</p>
          </div>

          {/* Uploaded File List */}
          {evidenceFiles.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Attached Evidence Documents</h4>
              {evidenceFiles.map((file) => (
                <div key={file.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center space-x-3">
                    <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-slate-900 text-xs">{file.fileName}</h5>
                      <p className="text-[10px] text-slate-500">{file.fileSize} • {file.documentType}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveFile(file.id)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setStep(2)}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Back
            </button>
            <button
              onClick={() => setStep(4)}
              className="flex items-center space-x-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-all"
            >
              <span>Review Dispute Summary</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Review & Submit */}
      {step === 4 && (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">Review & Confirm Submission</h3>
            <p className="text-xs text-slate-500 mt-1">
              Please double check all information before submitting your dispute.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-white p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <p className="text-xs text-slate-500">Transaction</p>
                <h4 className="font-bold text-slate-900 text-base">{transaction.merchant}</h4>
              </div>
              <p className="text-lg font-extrabold text-slate-900 tracking-tight">-${transaction.amount.toFixed(2)}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-500">Dispute Reason:</span>
                <p className="font-semibold text-indigo-600 mt-0.5">{selectedType}</p>
              </div>
              <div>
                <span className="text-slate-500">Target Operations Team:</span>
                <p className="font-semibold text-slate-900 mt-0.5">{routing?.targetTeam}</p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <span className="text-xs text-slate-500">Questionnaire Answers:</span>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                {Object.entries(answers).map(([key, val]) => (
                  <li key={key} className="flex justify-between bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <span className="text-slate-500">{key}:</span>
                    <span className="font-semibold text-slate-900">{val}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <span className="text-xs text-slate-500">Evidence Files Attached:</span>
              <p className="font-semibold text-slate-900 text-xs mt-1">
                {evidenceFiles.length > 0 ? `${evidenceFiles.length} file(s) attached` : 'None uploaded'}
              </p>
            </div>
          </div>

          {/* Legal Certification Checkbox */}
          <div
            onClick={() => setAcknowledgedLegal(!acknowledgedLegal)}
            className={`flex items-start space-x-3 rounded-2xl p-4 border transition-all cursor-pointer ${
              acknowledgedLegal ? 'bg-indigo-50/80 border-indigo-300' : 'bg-white border-slate-200'
            }`}
          >
            <div className={`mt-0.5 h-4 w-4 rounded border flex items-center justify-center ${acknowledgedLegal ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
              {acknowledgedLegal && <Check className="h-3 w-3 text-white" />}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              I certify under penalty of perjury that the information provided is accurate and true to the best of my knowledge. I understand false dispute reporting may result in account restriction.
            </p>
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setStep(3)}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Back
            </button>
            <button
              disabled={!acknowledgedLegal || isSubmitting}
              onClick={handleSubmit}
              className="flex items-center space-x-2 rounded-xl bg-indigo-600 px-8 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isSubmitting ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Submitting Dispute...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-5 w-5" />
                  <span>Submit Dispute Now</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
