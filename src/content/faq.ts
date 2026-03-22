import type { FAQItem } from "@/types/content";

export const faqsByPage: Record<string, FAQItem[]> = {
  general: [
    {
      question: "What makes a physician mortgage different from a regular mortgage?",
      answer:
        "Physician mortgage programs are specifically designed for medical professionals. They account for unique factors like projected future income, high student debt loads, and non-traditional employment situations. This means you can qualify for significantly more than a conventional mortgage would allow, often with $0 down and no CMHC insurance premiums.",
    },
    {
      question: "Do I need a down payment to buy a home as a doctor?",
      answer:
        "Not necessarily. Several Canadian lender programs offer $0 down payment options for physicians, including residents and fellows. For example, BMO's Housecall program provides 100% financing on properties up to $1,000,000. Eligibility and terms vary by lender and career stage, so it is important to explore your options.",
    },
    {
      question: "Will my student debt prevent me from getting a mortgage?",
      answer:
        "In most cases, no. Physician mortgage programs understand that medical professionals carry significant student debt as an investment in a high-earning career. Many lender programs exclude student line of credit payments from debt-service ratio calculations, or treat them more favorably than conventional lenders would.",
    },
    {
      question: "Which Canadian banks offer physician mortgage programs?",
      answer:
        "The major physician mortgage programs in Canada are offered by Scotiabank (Healthcare+), BMO (Housecall), TD (Medical Professional Mortgage), and CIBC (Professional Edge). Each has different eligibility criteria, financing limits, and features. A mortgage broker who specializes in physician lending can help you compare across all programs.",
    },
    {
      question: "Why should I use a mortgage broker instead of going directly to my bank?",
      answer:
        "A mortgage broker who specializes in physician lending has access to all major bank programs and can match you with the best option for your specific situation. They understand the nuances of projected income, corporate structures, and medical career timelines. Going directly to one bank limits you to that single institution's offerings.",
    },
  ],

  residents: [
    {
      question: "Can I buy a home while still in residency?",
      answer:
        "Yes. Multiple Canadian lender programs are specifically designed for medical residents. They use your projected attending income rather than your current resident salary to determine how much you qualify for. You can often purchase a home with $0 down even on a resident's income.",
    },
    {
      question: "How do lenders calculate my projected income as a resident?",
      answer:
        "Lenders use a combination of your specialty, year of residency, and expected completion date to project your future attending income. They reference established income data for your specialty and may require a letter from your program director confirming your training status and expected completion.",
    },
    {
      question: "I am relocating for my CaRMS match. Can I get pre-approved before I move?",
      answer:
        "Absolutely. Many physicians start the mortgage process before relocating for residency. With your CaRMS match letter and residency contract, you can get pre-approved and even close on a property before your start date. Some programs allow employment to begin up to 90 days after the closing date.",
    },
    {
      question: "Do I have to pay CMHC mortgage default insurance with less than 20% down?",
      answer:
        "Not always. Physician mortgage programs from major lenders often waive CMHC mortgage default insurance even when the down payment is less than 20%. This can save you tens of thousands of dollars compared to a conventional mortgage. Eligibility for the waiver depends on the specific lender program and your qualifications.",
    },
    {
      question: "What documents do I need as a resident applying for a mortgage?",
      answer:
        "Typically you will need your CaRMS match letter or residency contract, a letter from your program confirming your training status, government-issued ID, and a summary of your debts and assets. Since projected income is used, T4s and Notices of Assessment are usually not required. Your broker will provide a complete checklist.",
    },
    {
      question: "Should I wait until I finish residency to buy?",
      answer:
        "There is no single right answer, but many residents benefit from buying during training. Real estate in major Canadian cities has historically appreciated, meaning waiting could cost more in the long run. Buying during residency also lets you build equity while paying rent-equivalent mortgage payments, and you lock in today's property prices.",
    },
  ],

  "new-to-practice": [
    {
      question: "I just started my staff position but have no income history. Can I still qualify?",
      answer:
        "Yes. Physician mortgage programs are designed for exactly this situation. Most programs accept a signed employment contract or offer letter as proof of income, even if you have not yet received your first paycheck. Some programs allow your employment to start up to 90 days after closing.",
    },
    {
      question: "How soon after finishing residency can I buy a home?",
      answer:
        "You can start the mortgage process as soon as you have a signed employment offer or contract. Many new-to-practice physicians get pre-approved and purchase a home within weeks of completing residency. There is no mandatory waiting period with physician-specific mortgage programs.",
    },
    {
      question: "I am starting a locum or contract position. Does that affect my eligibility?",
      answer:
        "Locum and contract physicians can still qualify for physician mortgage programs, though the documentation requirements may differ. Lenders may look at your contract terms, hourly or daily rates, and expected working days. A broker experienced with physician lending can advise on the best approach for your specific employment arrangement.",
    },
    {
      question: "What if I plan to incorporate my practice soon after starting?",
      answer:
        "If you are currently employed on a salary or fee-for-service basis, you can qualify using that income now. Once you incorporate, future mortgage applications or renewals may require different documentation such as corporate financial statements. It is often easier to secure your first mortgage before incorporating.",
    },
    {
      question: "Can I qualify for more than one property if I want an investment property too?",
      answer:
        "Yes, physician mortgage programs can often accommodate the purchase of a primary residence and an investment property, though the terms and down payment requirements may differ for investment properties. Your broker can structure a plan that accounts for both goals.",
    },
  ],

  established: [
    {
      question: "I am incorporated. How do lenders assess my income?",
      answer:
        "Incorporated physicians often show a lower personal income on their tax returns due to tax planning strategies. Lenders experienced with physician mortgages understand corporate add-backs and gross-up calculations. They can look at corporate retained earnings, dividends, and salary in combination to determine your true qualifying income.",
    },
    {
      question: "What are corporate add-backs and how do they help my application?",
      answer:
        "Corporate add-backs allow the lender to add certain business expenses back to your declared income for qualification purposes. For physicians, this might include corporate retained earnings, non-cash depreciation, discretionary expenses, and one-time charges. This gives a more accurate picture of your actual earning power and can significantly increase your approved amount.",
    },
    {
      question: "I want to refinance my home or access equity. What are my options?",
      answer:
        "As an established physician, you have strong refinancing options. Programs like Scotiabank's STEP (Scotia Total Equity Plan) allow you to access home equity as your property appreciates. You can use equity for practice investment, renovations, investment properties, or debt consolidation. Physician-specific programs often offer preferred rates and terms.",
    },
    {
      question: "Can I use my home equity to invest in or purchase a medical practice?",
      answer:
        "Yes. Many established physicians leverage home equity to fund practice acquisitions, buy into partnerships, or invest in equipment and renovations. Lenders with dedicated physician programs understand this need and can structure financing to accommodate both your mortgage and practice investment goals.",
    },
    {
      question: "I have been in practice for over 10 years. Do I still qualify for physician programs?",
      answer:
        "Some physician mortgage programs have eligibility windows. For example, TD's program is designed for physicians within 10 years of completing residency. However, established physicians with strong income and credit profiles often qualify for excellent conventional rates as well. A broker can compare physician-specific and conventional options to find you the best terms.",
    },
  ],

  calculator: [
    {
      question: "How accurate is this mortgage calculator?",
      answer:
        "This calculator provides an estimate based on projected income data and general physician mortgage program criteria. Actual approval amounts depend on your complete financial profile, current interest rates, and specific lender guidelines. Treat the result as a starting point for a conversation with a qualified mortgage broker.",
    },
    {
      question: "Why does the calculator ask for my specialty?",
      answer:
        "Your medical specialty determines your projected attending income, which is a key factor in how physician mortgage programs calculate your borrowing power. Different specialties have different average incomes, and lenders use this data when assessing applications from residents and new-to-practice physicians.",
    },
    {
      question: "Why is my estimated approval so much higher than what my bank quoted?",
      answer:
        "Conventional mortgage assessments typically use your current declared income and standard debt-service ratios. Physician mortgage programs use projected future income and may exclude student debt from calculations. This usually results in a significantly higher approved amount than what a standard mortgage application would produce.",
    },
    {
      question: "Does using this calculator affect my credit score?",
      answer:
        "No. This calculator does not perform a credit check or access any credit bureau data. It uses the information you enter to produce an estimate. A formal credit inquiry only occurs when you submit an actual mortgage application through a lender.",
    },
    {
      question: "What should I do after getting my estimate?",
      answer:
        "Your estimate gives you a ballpark of what physician mortgage programs may offer. The next step is to connect with a mortgage broker who specializes in physician lending. They can review your full financial picture, run formal pre-approval numbers, and match you with the best lender program for your situation.",
    },
  ],
};
