import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: `Terms of Use | ${siteConfig.siteName}`,
  description: `Terms of Use for ${siteConfig.siteName}. Review the terms and conditions governing your use of our website and mortgage brokerage services for medical professionals in Canada.`,
  alternates: {
    canonical: `${siteConfig.siteUrl}/terms`,
  },
};

const LAST_UPDATED = "March 22, 2026";

export default function TermsOfUsePage() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container size="narrow">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Terms of Use" },
          ]}
        />

        <h1 className="mt-8 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Terms of Use
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Last Updated: {LAST_UPDATED}
        </p>

        <div className="prose prose-slate mt-10 max-w-none prose-headings:scroll-mt-20 prose-h2:text-2xl prose-h2:font-semibold prose-h3:text-xl prose-h3:font-medium prose-p:leading-7 prose-li:leading-7">
          {/* ---- Acceptance of Terms ---- */}
          <h2>Acceptance of Terms</h2>
          <p>
            Welcome to {siteConfig.siteName}. By accessing or using this website
            (the &quot;Site&quot;), you agree to be bound by these Terms of Use
            (the &quot;Terms&quot;). If you do not agree to these Terms, you must
            not access or use the Site.
          </p>
          <p>
            These Terms constitute a legally binding agreement between you (the
            &quot;User&quot;) and {siteConfig.brokerageName} (the
            &quot;Brokerage&quot;, &quot;we&quot;, &quot;us&quot;, or
            &quot;our&quot;), operated by {siteConfig.brokerName}. We reserve
            the right to modify these Terms at any time, and your continued use
            of the Site following any changes constitutes acceptance of the
            revised Terms.
          </p>

          {/* ---- Description of Service ---- */}
          <h2>Description of Service</h2>
          <p>
            {siteConfig.siteName} is an informational website that provides
            content, tools, and resources related to mortgage financing for
            medical professionals in Canada, including physicians, dentists,
            veterinarians, and other healthcare practitioners. The Site is
            designed to educate and inform visitors about mortgage options and
            to facilitate connections with licensed mortgage professionals.
          </p>
          <p>
            <strong>
              The information provided on this Site is for general informational
              and educational purposes only. It does not constitute financial
              advice, investment advice, tax advice, legal advice, or any other
              form of professional advice.
            </strong>{" "}
            You should consult with a qualified professional before making any
            financial decisions.
          </p>

          {/* ---- Not a Lender ---- */}
          <h2>Not a Lender</h2>
          <p>
            {siteConfig.brokerageName} is a licensed mortgage brokerage. We are
            not a bank, credit union, or direct lender. We act as intermediaries
            between you and various lending institutions to help you find
            mortgage products that suit your needs.
          </p>
          <p>
            All mortgage products and rates are provided by third-party lenders.
            The final decision on any mortgage application, including approval,
            terms, conditions, and interest rates, rests solely with the
            applicable lending institution. We do not make lending decisions and
            do not guarantee the terms offered by any lender.
          </p>

          {/* ---- No Guaranteed Approval ---- */}
          <h2>No Guaranteed Approval</h2>
          <p>
            Use of this website, submission of a contact form, pre-qualification
            inquiry, or any interaction with our services does not constitute a
            mortgage application and does not guarantee mortgage approval. All
            mortgage applications are subject to the lending criteria,
            underwriting standards, and policies of the applicable financial
            institution.
          </p>
          <p>
            Any pre-qualification or indicative information provided through
            this Site is preliminary in nature and should not be relied upon as a
            commitment or guarantee to lend. Actual mortgage approval depends on
            a thorough review of your financial circumstances, creditworthiness,
            and the property being financed, as determined by the lender.
          </p>

          {/* ---- Calculator Disclaimer ---- */}
          <h2>Calculator Disclaimer</h2>
          <p>
            The mortgage calculators, affordability tools, and other interactive
            features available on this Site are provided for illustrative and
            educational purposes only. The results generated by these tools are
            estimates based on the information you input and certain assumptions.
          </p>
          <p>
            Calculator results do not represent an offer to lend, a
            pre-approval, or a commitment of any kind. Actual mortgage payments,
            qualification amounts, and terms may differ significantly from
            calculator estimates based on your complete financial profile, the
            lender&apos;s assessment, current interest rates at the time of
            application, and other relevant factors.
          </p>
          <p>
            You should not make any financial decisions based solely on
            calculator results. Always consult with a licensed mortgage
            professional for personalized advice.
          </p>

          {/* ---- User Responsibilities ---- */}
          <h2>User Responsibilities</h2>
          <p>By using this Site, you agree to the following:</p>
          <ul>
            <li>
              You will provide accurate, current, and complete information when
              submitting forms or communicating with us. Inaccurate information
              may result in delays or inability to provide services.
            </li>
            <li>
              You will use this Site only for lawful purposes and in accordance
              with these Terms.
            </li>
            <li>
              You will not attempt to gain unauthorized access to any part of the
              Site, its servers, or any systems connected to the Site.
            </li>
            <li>
              You will not use any automated system, including bots, scrapers, or
              similar tools, to access or interact with the Site without our
              prior written consent.
            </li>
            <li>
              You will not transmit any viruses, malware, or other harmful code
              through the Site.
            </li>
            <li>
              You will not use the Site in any manner that could damage, disable,
              overburden, or impair the Site or interfere with any other
              party&apos;s use of the Site.
            </li>
          </ul>

          {/* ---- Intellectual Property ---- */}
          <h2>Intellectual Property</h2>
          <p>
            All content on this Site, including but not limited to text,
            graphics, logos, images, photographs, illustrations, data
            compilations, software, and the overall design and layout of the
            Site, is the property of {siteConfig.brokerageName} or its content
            suppliers and is protected by Canadian and international copyright,
            trademark, and other intellectual property laws.
          </p>
          <p>
            You may not reproduce, distribute, modify, create derivative works
            of, publicly display, publicly perform, republish, download, store,
            or transmit any material from this Site without our prior written
            consent, except as follows:
          </p>
          <ul>
            <li>
              You may temporarily store copies of materials in your
              computer&apos;s RAM incidental to your accessing and viewing those
              materials.
            </li>
            <li>
              You may store files that are automatically cached by your web
              browser for display enhancement purposes.
            </li>
            <li>
              You may print or download one copy of a reasonable number of pages
              of the Site for your own personal, non-commercial use.
            </li>
          </ul>

          {/* ---- Limitation of Liability ---- */}
          <h2>Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by applicable law,{" "}
            {siteConfig.brokerageName}, its owner, officers, employees, agents,
            and affiliates shall not be liable for any direct, indirect,
            incidental, special, consequential, or punitive damages arising out
            of or relating to your access to or use of, or inability to access
            or use, this Site or any content on the Site.
          </p>
          <p>This limitation applies to, but is not limited to:</p>
          <ul>
            <li>
              Any errors, omissions, or inaccuracies in the content provided on
              the Site
            </li>
            <li>
              Any decisions made or actions taken based on the information
              available on the Site
            </li>
            <li>
              Any loss or damage resulting from reliance on mortgage calculator
              estimates or other tools
            </li>
            <li>
              Any unauthorized access to or alteration of your transmissions or
              data
            </li>
            <li>Any interruption or cessation of service</li>
          </ul>
          <p>
            The Site and its content are provided on an &quot;as is&quot; and
            &quot;as available&quot; basis without any warranties of any kind,
            either express or implied, including but not limited to warranties of
            merchantability, fitness for a particular purpose, or
            non-infringement.
          </p>

          {/* ---- Third-Party Links ---- */}
          <h2>Third-Party Links</h2>
          <p>
            This Site may contain links to third-party websites or resources
            that are not owned or controlled by us. We have no control over, and
            assume no responsibility for, the content, privacy policies, or
            practices of any third-party websites. Inclusion of any link does
            not imply endorsement, approval, or recommendation by us.
          </p>
          <p>
            You access third-party websites at your own risk and should review
            the terms and privacy policies of any third-party site you visit.
          </p>

          {/* ---- Governing Law ---- */}
          <h2>Governing Law</h2>
          <p>
            These Terms shall be governed by and construed in accordance with
            the laws of the Province of Ontario and the federal laws of Canada
            applicable therein, without regard to conflict of law principles.
            You agree to submit to the exclusive jurisdiction of the courts
            located in the Province of Ontario, Canada, for the resolution of
            any disputes arising out of or relating to these Terms or your use
            of the Site.
          </p>

          {/* ---- Severability ---- */}
          <h2>Severability</h2>
          <p>
            If any provision of these Terms is found to be unlawful, void, or
            unenforceable for any reason, that provision shall be deemed
            severable from these Terms and shall not affect the validity and
            enforceability of the remaining provisions.
          </p>

          {/* ---- Changes to Terms ---- */}
          <h2>Changes to Terms</h2>
          <p>
            We reserve the right to revise and update these Terms of Use at any
            time at our sole discretion. All changes are effective immediately
            when posted on the Site and apply to all access to and use of the
            Site thereafter. The &quot;Last Updated&quot; date at the top of this
            page indicates when these Terms were last revised.
          </p>
          <p>
            Your continued use of the Site following the posting of revised
            Terms means that you accept and agree to the changes. You are
            expected to check this page periodically so that you are aware of
            any changes.
          </p>

          {/* ---- Contact Information ---- */}
          <h2>Contact Information</h2>
          <p>
            If you have any questions about these Terms of Use, please contact
            us:
          </p>
          <ul>
            <li>
              <strong>Broker:</strong> {siteConfig.brokerName}
            </li>
            <li>
              <strong>Brokerage:</strong> {siteConfig.brokerageName}
            </li>
            <li>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>
              <strong>Phone:</strong>{" "}
              <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
            </li>
            <li>
              <strong>Address:</strong> {siteConfig.address}
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
