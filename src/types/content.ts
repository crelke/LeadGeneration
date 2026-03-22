export interface Testimonial {
  name: string;
  specialty: string;
  province: string;
  quote: string;
}

export interface BankProgram {
  bankName: string;
  programName: string;
  maxFinancing: string;
  downPayment: string;
  incomeVerification: string;
  residentsEligible: boolean;
  targetDemographic: string;
  specialNotes: string[];
}

export interface MedicalSpecialty {
  value: string;
  label: string;
  projectedIncome: number;
  residencyLength: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
}

export interface GuideInfo {
  slug: string;
  title: string;
  description: string;
  bulletPoints: string[];
  pdfPath: string;
}
