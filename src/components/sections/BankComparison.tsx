import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { bankPrograms } from "@/content/bank-programs";
import { MORTGAGE_DISCLAIMER } from "@/content/disclaimers";
import { Check, X } from "lucide-react";

function EligibilityBadge({ eligible }: { eligible: boolean }) {
  return eligible ? (
    <span className="inline-flex items-center gap-1 text-emerald-600">
      <Check className="h-5 w-5" aria-hidden="true" />
      <span className="sr-only">Yes</span>
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-red-500">
      <X className="h-5 w-5" aria-hidden="true" />
      <span className="sr-only">No</span>
    </span>
  );
}

export function BankComparison() {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl md:text-4xl text-navy-800">
            Physician Mortgage Programs from Major Canadian Banks
          </h2>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-navy-100">
                <th className="py-4 px-4 text-sm font-semibold text-navy-800">
                  Bank
                </th>
                <th className="py-4 px-4 text-sm font-semibold text-navy-800">
                  Program
                </th>
                <th className="py-4 px-4 text-sm font-semibold text-navy-800">
                  Down Payment
                </th>
                <th className="py-4 px-4 text-sm font-semibold text-navy-800">
                  Income Verification
                </th>
                <th className="py-4 px-4 text-sm font-semibold text-navy-800 text-center">
                  Residents Eligible
                </th>
                <th className="py-4 px-4 text-sm font-semibold text-navy-800">
                  Key Features
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bankPrograms.map((program) => (
                <tr
                  key={program.bankName}
                  className="hover:bg-slate-50 transition-colors"
                >
                  <td className="py-4 px-4 font-semibold text-navy-800 whitespace-nowrap">
                    {program.bankName}
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-700">
                    {program.programName}
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-700 max-w-[200px]">
                    {program.downPayment}
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-700 max-w-[220px]">
                    {program.incomeVerification}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <EligibilityBadge eligible={program.residentsEligible} />
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-700">
                    <ul className="space-y-1">
                      {program.specialNotes.slice(0, 3).map((note) => (
                        <li key={note} className="flex items-start gap-1.5">
                          <span className="mt-1.5 h-1 w-1 rounded-full bg-accent-500 shrink-0" />
                          {note}
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-6">
          {bankPrograms.map((program) => (
            <div
              key={program.bankName}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-4">
                <h3 className="text-lg font-bold text-navy-800">
                  {program.bankName}
                </h3>
                <p className="text-sm text-accent-600 font-medium">
                  {program.programName}
                </p>
              </div>

              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-semibold text-navy-700">Down Payment</dt>
                  <dd className="text-slate-600 mt-0.5">
                    {program.downPayment}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy-700">
                    Income Verification
                  </dt>
                  <dd className="text-slate-600 mt-0.5">
                    {program.incomeVerification}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy-700">
                    Residents Eligible
                  </dt>
                  <dd className="mt-0.5">
                    <EligibilityBadge eligible={program.residentsEligible} />
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy-700">Key Features</dt>
                  <dd className="mt-1">
                    <ul className="space-y-1.5 text-slate-600">
                      {program.specialNotes.slice(0, 3).map((note) => (
                        <li key={note} className="flex items-start gap-1.5">
                          <span className="mt-1.5 h-1 w-1 rounded-full bg-accent-500 shrink-0" />
                          {note}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mt-10 text-xs text-slate-400 leading-relaxed text-center max-w-3xl mx-auto">
          {MORTGAGE_DISCLAIMER}
        </p>
      </Container>
    </section>
  );
}
