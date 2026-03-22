export interface CalculatorInput {
  specialty: string;
  careerStage: "resident" | "new-to-practice" | "established";
  residencyYear?: number;
  currentIncome: number;
  studentDebt: number;
  otherDebts: number;
  downPaymentSavings: number;
  propertyPrice: number;
}

export interface CalculatorResult {
  estimatedApproval: number;
  monthlyPayment: number;
  projectedIncome: number;
  qualificationNotes: string[];
  recommendedPrograms: string[];
}
