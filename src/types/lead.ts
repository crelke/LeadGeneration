export interface CalculatorLead {
  firstName: string;
  email: string;
  caslConsent: boolean;
  specialty: string;
  careerStage: string;
  calculatedApproval: number;
  timestamp: string;
  source: "calculator";
}

export interface QuizFunnelLead {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  province: string;
  caslConsent: boolean;
  careerStage: string;
  propertyGoal: string;
  timeline: string;
  approximateIncome: string;
  downPaymentSavings: string;
  hasExistingProperty: boolean;
  timestamp: string;
  source: "quiz-funnel";
}

export interface GuideLead {
  firstName: string;
  email: string;
  caslConsent: boolean;
  guideSlug: string;
  timestamp: string;
  source: "guide-download";
}

export interface InlineContactLead {
  firstName: string;
  email: string;
  phone?: string;
  message?: string;
  caslConsent: boolean;
  timestamp: string;
  source: "inline-contact";
}

export type Lead = CalculatorLead | QuizFunnelLead | GuideLead | InlineContactLead;
