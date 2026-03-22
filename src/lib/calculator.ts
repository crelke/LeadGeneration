import type { CalculatorInput, CalculatorResult } from "@/types/calculator";
import { medicalSpecialties } from "@/content/specialties";
import { formatCurrency } from "@/lib/utils";

/**
 * Look up the projected income for a given specialty slug.
 * Falls back to $300,000 if the specialty is not found.
 */
export function getSpecialtyIncome(specialty: string): number {
  const match = medicalSpecialties.find((s) => s.value === specialty);
  return match?.projectedIncome ?? 300_000;
}

/**
 * Pure function that computes estimated borrowing power for a Canadian
 * physician mortgage based on specialty, career stage, income, and debts.
 */
export function calculateBorrowingPower(
  input: CalculatorInput,
): CalculatorResult {
  const {
    specialty,
    careerStage,
    currentIncome,
    studentDebt,
    otherDebts,
    downPaymentSavings,
  } = input;

  // --- 1. Determine projected income based on career stage ----------------
  const baseProjected = getSpecialtyIncome(specialty);
  let projectedIncome: number;

  switch (careerStage) {
    case "resident":
      projectedIncome = baseProjected * 0.75;
      break;
    case "new-to-practice":
      projectedIncome = baseProjected * 0.9;
      break;
    case "established":
      projectedIncome = Math.max(baseProjected, currentIncome);
      break;
    default:
      projectedIncome = baseProjected;
  }

  // --- 2. Qualifying income (higher of projected vs current) --------------
  const qualifyingIncome = Math.max(projectedIncome, currentIncome);

  // --- 3. Monthly debt obligations ----------------------------------------
  // Physician programs typically reduce student-debt inclusion (50 % proxy).
  const studentDebtMonthlyProxy = studentDebt * 0.005 * 0.5;
  const otherDebtMonthly = otherDebts * 0.005;
  const totalMonthlyDebt = studentDebtMonthlyProxy + otherDebtMonthly;

  // --- 4. GDS / TDS targets -----------------------------------------------
  const gdsRatio = 0.35; // physician programs allow up to 35 %
  const tdsRatio = 0.42;

  const maxMonthlyHousingGDS = (qualifyingIncome / 12) * gdsRatio;
  const maxMonthlyHousingTDS =
    (qualifyingIncome / 12) * tdsRatio - totalMonthlyDebt;

  // The effective max monthly payment is the lower of GDS and TDS limits.
  const maxMonthlyPayment = Math.max(
    0,
    Math.min(maxMonthlyHousingGDS, maxMonthlyHousingTDS),
  );

  // --- 5. Mortgage math ---------------------------------------------------
  // P = M * [(1 - (1+r)^-n) / r]
  // where r = annual rate / 12, n = 300 (25 yr amortization)
  const annualRate = 0.055;
  const monthlyRate = annualRate / 12;
  const n = 300; // 25 years * 12

  const presentValueFactor =
    (1 - Math.pow(1 + monthlyRate, -n)) / monthlyRate;

  const maxMortgage = maxMonthlyPayment * presentValueFactor;
  const estimatedApproval = Math.round(maxMortgage + downPaymentSavings);
  const monthlyPayment = Math.round(maxMonthlyPayment);

  // --- 6. Qualification notes ---------------------------------------------
  const qualificationNotes: string[] = [];

  const specialtyObj = medicalSpecialties.find((s) => s.value === specialty);
  const specialtyLabel = specialtyObj?.label ?? specialty;

  qualificationNotes.push(
    `Based on projected income for ${specialtyLabel}: ${formatCurrency(projectedIncome)}/year`,
  );

  if (studentDebt > 0) {
    qualificationNotes.push(
      `Your student debt of ${formatCurrency(studentDebt)} qualifies for reduced inclusion under physician programs (50% proxy payment used)`,
    );
  }

  if (careerStage === "resident" || careerStage === "new-to-practice") {
    qualificationNotes.push(
      "Programs available with $0 down payment up to $1,000,000",
    );
  }

  if (qualifyingIncome > currentIncome) {
    qualificationNotes.push(
      "Your projected future income was used for qualification, which is higher than your current earnings",
    );
  }

  qualificationNotes.push(
    `GDS ratio target of ${(gdsRatio * 100).toFixed(0)}% applied (physician programs allow higher ratios)`,
  );

  // --- 7. Recommended programs -------------------------------------------
  const recommendedPrograms: string[] = [];

  if (careerStage === "resident") {
    recommendedPrograms.push(
      "BMO Housecall Mortgage - 100% financing up to $1M, no income history required",
    );
    recommendedPrograms.push(
      "Scotiabank Healthcare+ Physician Mortgage - $0 down for residents with projected income qualification",
    );
  } else if (careerStage === "new-to-practice") {
    recommendedPrograms.push(
      "BMO Housecall Mortgage - 100% financing up to $1M, employment can start within 90 days of closing",
    );
    recommendedPrograms.push(
      "TD Medical Professional Mortgage - No-money-down options for physicians within 10 years of residency",
    );
  } else {
    recommendedPrograms.push(
      "CIBC Professional Edge Mortgage - Preferred pricing with integrated wealth management",
    );
    recommendedPrograms.push(
      "TD Medical Professional Mortgage - Competitive rates for established physicians",
    );
  }

  return {
    estimatedApproval,
    monthlyPayment,
    projectedIncome,
    qualificationNotes,
    recommendedPrograms,
  };
}
