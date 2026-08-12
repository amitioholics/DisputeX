import { DisputeType, PriorityLevel } from '@/types';

export interface RoutingRule {
  targetTeam: string;
  priority: PriorityLevel;
  slaHours: number;
}

export const ROUTING_RULES: Record<DisputeType, RoutingRule> = {
  UNAUTHORIZED: {
    targetTeam: 'Fraud Operations',
    priority: 'HIGH',
    slaHours: 24,
  },
  DUPLICATE: {
    targetTeam: 'Payment Operations',
    priority: 'MEDIUM',
    slaHours: 48,
  },
  INCORRECT_AMOUNT: {
    targetTeam: 'Payment Operations',
    priority: 'MEDIUM',
    slaHours: 48,
  },
  ATM_ISSUE: {
    targetTeam: 'ATM Operations',
    priority: 'HIGH',
    slaHours: 24,
  },
  MERCHANT_ISSUE: {
    targetTeam: 'Merchant Operations',
    priority: 'MEDIUM',
    slaHours: 72,
  },
  SUBSCRIPTION_ISSUE: {
    targetTeam: 'Subscription Operations',
    priority: 'LOW',
    slaHours: 72,
  },
};

export function getRoutingDetails(type: DisputeType, amount?: number): RoutingRule {
  const baseRule = ROUTING_RULES[type] || {
    targetTeam: 'Payment Operations',
    priority: 'MEDIUM',
    slaHours: 48,
  };

  if (amount && amount > 1000 && type === 'UNAUTHORIZED') {
    return {
      ...baseRule,
      priority: 'HIGH',
      slaHours: 12,
    };
  }

  return baseRule;
}



export function calculateSlaDeadline(createdAt: Date, slaHours: number): string {
  const deadline = new Date(createdAt.getTime() + slaHours * 60 * 60 * 1000);
  return deadline.toISOString();
}

export interface IntakeQuestion {
  id: string;
  question: string;
  options: { label: string; value: string }[];
}

export const INTAKE_QUESTIONS: Record<DisputeType, IntakeQuestion[]> = {
  UNAUTHORIZED: [
    {
      id: 'recognize_merchant',
      question: 'Do you recognize the merchant name or location on this statement?',
      options: [
        { label: 'No, I do not recognize this merchant at all', value: 'no' },
        { label: 'Yes, but I did not make this specific purchase', value: 'yes_not_mine' },
      ],
    },
    {
      id: 'card_possession',
      question: 'Were you in physical possession of your card at the time of the transaction?',
      options: [
        { label: 'Yes, I had my card with me', value: 'yes' },
        { label: 'No, my card was lost or stolen', value: 'lost_stolen' },
      ],
    },
    {
      id: 'shared_access',
      question: 'Did anyone else (family, friend, colleague) have authorized access to your card or account?',
      options: [
        { label: 'No, no one else has access', value: 'no' },
        { label: 'Yes, someone may have used it', value: 'yes' },
      ],
    },
    {
      id: 'contacted_merchant',
      question: 'Have you attempted to contact the merchant regarding this charge?',
      options: [
        { label: 'Yes, merchant refused to assist/refund', value: 'yes_refused' },
        { label: 'Yes, waiting for merchant response', value: 'yes_waiting' },
        { label: 'No, I have not contacted the merchant', value: 'no' },
      ],
    },
  ],
  DUPLICATE: [
    {
      id: 'charge_count',
      question: 'How many times were you charged for this single transaction?',
      options: [
        { label: 'Charged twice (2x)', value: '2x' },
        { label: 'Charged three or more times (3x+)', value: '3x_plus' },
      ],
    },
    {
      id: 'original_charge_date',
      question: 'Do you see the original successful charge in your history?',
      options: [
        { label: 'Yes, original charge is posted on the same day', value: 'same_day' },
        { label: 'Yes, original charge posted on a different date', value: 'different_day' },
        { label: 'No original charge visible', value: 'no_original' },
      ],
    },
    {
      id: 'contacted_merchant',
      question: 'Did the merchant acknowledge the duplicate charge?',
      options: [
        { label: 'Merchant promised refund but hasn\'t issued it', value: 'promised_refund' },
        { label: 'Merchant refused to acknowledge duplicate', value: 'refused' },
        { label: 'Have not contacted merchant', value: 'no_contact' },
      ],
    },
  ],
  INCORRECT_AMOUNT: [
    {
      id: 'charged_vs_expected',
      question: 'What was the expected charge amount vs what was billed?',
      options: [
        { label: 'Charged higher than sales receipt / agreement', value: 'overcharged' },
        { label: 'Charged incorrect tip or service fee', value: 'tip_fee_error' },
        { label: 'Currency conversion rate error', value: 'currency_error' },
      ],
    },
    {
      id: 'has_receipt',
      question: 'Do you have a receipt or invoice showing the agreed amount?',
      options: [
        { label: 'Yes, I have uploaded/will upload receipt evidence', value: 'yes' },
        { label: 'No written receipt available', value: 'no' },
      ],
    },
  ],
  ATM_ISSUE: [
    {
      id: 'dispense_outcome',
      question: 'What occurred at the ATM terminal?',
      options: [
        { label: 'No cash dispensed at all, but account was debited', value: 'no_cash' },
        { label: 'Partial cash dispensed (less than requested)', value: 'partial_cash' },
        { label: 'ATM error screen displayed / terminal crashed', value: 'atm_error' },
      ],
    },
    {
      id: 'atm_location',
      question: 'Was this an in-network bank ATM or an independent 3rd party ATM?',
      options: [
        { label: 'Bank Branch ATM', value: 'bank_atm' },
        { label: 'Independent Store / Convenience ATM', value: 'store_atm' },
      ],
    },
  ],
  MERCHANT_ISSUE: [
    {
      id: 'product_problem',
      question: 'What is the nature of the product or service issue?',
      options: [
        { label: 'Goods or services were never delivered / received', value: 'not_received' },
        { label: 'Product delivered was damaged, defective, or counterfeit', value: 'defective' },
        { label: 'Service returned or cancelled according to merchant policy', value: 'cancelled_policy' },
      ],
    },
  ],
  SUBSCRIPTION_ISSUE: [
    {
      id: 'cancellation_date',
      question: 'When did you cancel the recurring subscription?',
      options: [
        { label: 'Cancelled prior to billing date with confirmation', value: 'before_billing' },
        { label: 'Attempted cancellation but merchant link/system was broken', value: 'system_failed' },
        { label: 'Charged after free trial ended without notice', value: 'trial_ended' },
      ],
    },
  ],
};
