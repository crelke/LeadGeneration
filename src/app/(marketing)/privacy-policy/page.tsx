import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.siteName}`,
  description: `Privacy Policy for ${siteConfig.siteName}. Learn how we collect, use, and protect your personal information in compliance with PIPEDA and Canadian privacy legislation.`,
  alternates: {
    canonical: `${siteConfig.siteUrl}/privacy-policy`,
  },
};

const LAST_UPDATED = "March 22, 2026";

export default function PrivacyPolicyPage() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container size="narrow">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Privacy Policy" },
          ]}
        />

        <h1 className="mt-8 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Privacy Policy
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Last Updated: {LAST_UPDATED}
        </p>

        <div className="prose prose-slate mt-10 max-w-none prose-headings:scroll-mt-20 prose-h2:text-2xl prose-h2:font-semibold prose-h3:text-xl prose-h3:font-medium prose-p:leading-7 prose-li:leading-7">
          {/* ---- Introduction ---- */}
          <h2>Introduction</h2>
          <p>
            {siteConfig.siteName} is operated by {siteConfig.brokerageName},{" "}
            a licensed mortgage brokerage in Canada. Our website provides
            mortgage-related information and services tailored to medical
            professionals, including physicians, dentists, veterinarians, and
            other healthcare practitioners across Canada.
          </p>
          <p>
            This Privacy Policy explains how we collect, use, disclose, and
            safeguard your personal information when you visit our website,
            submit inquiries through our forms, or otherwise engage with our
            services. This policy is designed to comply with the{" "}
            <em>
              Personal Information Protection and Electronic Documents Act
            </em>{" "}
            (PIPEDA) and applicable provincial privacy legislation.
          </p>
          <p>
            By using our website, you acknowledge that you have read and
            understood this Privacy Policy. If you do not agree with the
            practices described here, please do not use our website or submit
            any personal information.
          </p>

          {/* ---- Information We Collect ---- */}
          <h2>Information We Collect</h2>

          <h3>Personal Information</h3>
          <p>
            When you fill out a contact form, request a consultation, or
            otherwise reach out to us, we may collect the following personal
            information:
          </p>
          <ul>
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Province of residence</li>
            <li>Preferred method of contact</li>
          </ul>

          <h3>Financial and Professional Information</h3>
          <p>
            To assess your mortgage needs and match you with appropriate lending
            programs, we may collect:
          </p>
          <ul>
            <li>Approximate income range or expected earnings</li>
            <li>Current debt levels or approximate debt-to-income ratio</li>
            <li>Property goals (e.g., purchase price range, property type)</li>
            <li>Down payment amount or savings range</li>
            <li>
              Career stage (e.g., medical resident, fellow, attending physician,
              specialist)
            </li>
            <li>
              Medical specialty or healthcare profession (e.g., physician,
              dentist, veterinarian)
            </li>
            <li>Employment status and type of practice</li>
          </ul>

          <h3>Technical Information</h3>
          <p>
            When you visit our website, we may automatically collect certain
            technical information, including:
          </p>
          <ul>
            <li>IP address</li>
            <li>Browser type and version</li>
            <li>Operating system</li>
            <li>Referring URL and pages visited</li>
            <li>Date and time of your visit</li>
            <li>Device type and screen resolution</li>
            <li>
              Cookie identifiers and similar tracking technologies (see the
              Cookies section below)
            </li>
          </ul>

          {/* ---- How We Collect ---- */}
          <h2>How We Collect Information</h2>

          <h3>Directly From You</h3>
          <p>
            We collect personal and financial information directly from you when
            you:
          </p>
          <ul>
            <li>Complete a contact or consultation request form on our website</li>
            <li>Use our mortgage calculator or pre-qualification tools</li>
            <li>Send us an email, call us, or communicate with us in any way</li>
            <li>Subscribe to our newsletter or updates</li>
          </ul>

          <h3>Automatically via Cookies and Analytics</h3>
          <p>
            We use cookies, web beacons, and similar technologies to
            automatically collect technical information about your browsing
            behaviour. This helps us understand how visitors use our website and
            improve the user experience. See the Cookies section below for more
            detail.
          </p>

          {/* ---- Purpose of Collection ---- */}
          <h2>Purpose of Collection</h2>
          <p>
            We collect and use your personal information for the following
            purposes:
          </p>
          <ul>
            <li>
              To provide mortgage consultation services and respond to your
              inquiries
            </li>
            <li>
              To match you with appropriate mortgage lending programs based on
              your financial profile and career stage
            </li>
            <li>
              To follow up on your inquiry and provide relevant mortgage
              information
            </li>
            <li>
              To communicate with you about our services, updates, and
              educational content related to mortgage financing for medical
              professionals
            </li>
            <li>
              To improve our website, services, and the overall user experience
            </li>
            <li>
              To comply with legal and regulatory requirements applicable to
              mortgage brokerages in Canada
            </li>
            <li>
              To detect, prevent, and address technical issues or fraudulent
              activity
            </li>
          </ul>

          {/* ---- Consent ---- */}
          <h2>Consent</h2>
          <p>
            We obtain your express consent before collecting, using, or
            disclosing your personal information. When you submit a form on our
            website, you are providing your informed consent for us to use the
            information you provide for the purposes described in this policy.
          </p>
          <p>
            Where required, we comply with{" "}
            <em>Canada&apos;s Anti-Spam Legislation</em> (CASL). We will only
            send you commercial electronic messages (such as newsletters or
            marketing emails) if you have provided your express consent or if
            implied consent exists under CASL. Every commercial electronic
            message we send will include a clear and simple unsubscribe
            mechanism, and we will process unsubscribe requests promptly and no
            later than 10 business days.
          </p>
          <p>
            You may withdraw your consent at any time by contacting us using the
            information provided at the bottom of this page. Please note that
            withdrawing consent may limit our ability to provide certain services
            to you.
          </p>

          {/* ---- Disclosure to Third Parties ---- */}
          <h2>Disclosure to Third Parties</h2>
          <p>
            We may share your personal information with the following categories
            of third parties, solely for the purposes described in this policy:
          </p>
          <ul>
            <li>
              <strong>Lending Partners:</strong> Banks, credit unions, monoline
              lenders, and other financial institutions to facilitate your
              mortgage application and obtain competitive rates on your behalf.
            </li>
            <li>
              <strong>Co-Brokers and Referral Partners:</strong> Licensed
              mortgage professionals with whom we may collaborate to serve your
              needs, particularly in provinces where we may partner with local
              brokers.
            </li>
            <li>
              <strong>Service Providers:</strong> Third-party vendors that
              assist us in operating our website, managing our customer
              relationship tools, sending communications, or analyzing website
              usage (e.g., hosting providers, email platforms, analytics
              services). These providers are contractually obligated to protect
              your information.
            </li>
            <li>
              <strong>Legal and Regulatory Authorities:</strong> Where required
              by law, regulation, legal process, or governmental request.
            </li>
          </ul>
          <p>
            <strong>
              We do not sell, rent, or trade your personal information to any
              third party for marketing purposes.
            </strong>
          </p>

          {/* ---- Data Security ---- */}
          <h2>Data Security</h2>
          <p>
            We take the security of your personal information seriously and
            implement industry-standard safeguards to protect it from
            unauthorized access, disclosure, alteration, or destruction. These
            measures include:
          </p>
          <ul>
            <li>
              Encryption of data in transit using SSL/TLS (Secure Socket Layer /
              Transport Layer Security) protocols
            </li>
            <li>Secure storage on protected servers with restricted access</li>
            <li>
              Regular review and updating of our security practices and
              technologies
            </li>
            <li>
              Limiting access to personal information to authorized personnel
              who require it to perform their duties
            </li>
          </ul>
          <p>
            While we strive to protect your personal information, no method of
            electronic transmission or storage is completely secure. We cannot
            guarantee absolute security, but we are committed to taking all
            reasonable steps to safeguard your data.
          </p>

          {/* ---- Data Retention ---- */}
          <h2>Data Retention</h2>
          <p>
            We retain your personal information only for as long as necessary to
            fulfill the purposes for which it was collected, or as required by
            applicable laws and regulations. Specifically:
          </p>
          <ul>
            <li>
              Inquiry and consultation data is retained for as long as needed to
              provide our services and maintain our client relationship with you.
            </li>
            <li>
              If a mortgage transaction is completed, related records may be
              retained for a minimum period as required by provincial mortgage
              brokerage regulations and tax laws.
            </li>
            <li>
              Technical and analytics data may be retained in aggregate,
              anonymized form for website improvement purposes.
            </li>
          </ul>
          <p>
            When personal information is no longer required, we will securely
            destroy, erase, or anonymize it.
          </p>

          {/* ---- Your Rights ---- */}
          <h2>Your Rights</h2>
          <p>
            Under PIPEDA and applicable provincial privacy legislation, you have
            the following rights with respect to your personal information:
          </p>
          <ul>
            <li>
              <strong>Right of Access:</strong> You may request access to the
              personal information we hold about you. We will respond to your
              request within 30 days, as required by law.
            </li>
            <li>
              <strong>Right of Correction:</strong> If you believe any personal
              information we hold about you is inaccurate or incomplete, you may
              request that we correct or update it.
            </li>
            <li>
              <strong>Right to Withdraw Consent:</strong> You may withdraw your
              consent to the collection, use, or disclosure of your personal
              information at any time, subject to legal or contractual
              restrictions and reasonable notice. Please be aware that
              withdrawing consent may affect our ability to provide mortgage
              brokerage services to you and may impact any pending applications.
            </li>
            <li>
              <strong>Right to Complain:</strong> If you have a concern about
              our privacy practices, you may file a complaint with our Privacy
              Officer (see Contact Information below). If your concern is not
              resolved to your satisfaction, you have the right to file a
              complaint with the Office of the Privacy Commissioner of Canada.
            </li>
          </ul>
          <p>
            To exercise any of these rights, please contact us using the
            information provided below. We may require you to verify your
            identity before processing your request.
          </p>

          {/* ---- Cookies ---- */}
          <h2>Cookies</h2>
          <p>
            Our website uses cookies and similar tracking technologies to
            enhance your browsing experience and gather information about how
            our site is used.
          </p>

          <h3>Types of Cookies We Use</h3>
          <ul>
            <li>
              <strong>Essential Cookies:</strong> Required for the basic
              functionality of our website, such as page navigation and access to
              secure areas. These cookies do not collect personal information.
            </li>
            <li>
              <strong>Analytics Cookies:</strong> Help us understand how visitors
              interact with our website by collecting and reporting information
              anonymously (e.g., Google Analytics). This data is used to improve
              our website performance and content.
            </li>
            <li>
              <strong>Functional Cookies:</strong> Allow our website to remember
              choices you have made (such as your preferred language or region)
              to provide a more personalized experience.
            </li>
            <li>
              <strong>Marketing Cookies:</strong> May be used to track visitors
              across websites to display relevant advertisements. We only use
              marketing cookies with your consent.
            </li>
          </ul>

          <h3>Managing Cookies</h3>
          <p>
            You can control and manage cookies through your browser settings.
            Most browsers allow you to refuse cookies or delete existing cookies.
            Please note that disabling cookies may affect the functionality of
            certain parts of our website. For more information on how to manage
            cookies, refer to your browser&apos;s help documentation.
          </p>

          {/* ---- Changes to This Policy ---- */}
          <h2>Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect
            changes in our practices, technologies, legal requirements, or other
            factors. When we make material changes, we will update the
            &quot;Last Updated&quot; date at the top of this page. We encourage you to
            review this policy periodically to stay informed about how we are
            protecting your information.
          </p>
          <p>
            Your continued use of our website after any changes to this Privacy
            Policy constitutes your acceptance of the updated policy.
          </p>

          {/* ---- Contact Information ---- */}
          <h2>Contact Information</h2>
          <p>
            If you have any questions, concerns, or requests regarding this
            Privacy Policy or our handling of your personal information, please
            contact our Privacy Officer:
          </p>
          <ul>
            <li>
              <strong>Privacy Officer:</strong> {siteConfig.brokerName}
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
          <p>
            You may also file a complaint with the{" "}
            <strong>Office of the Privacy Commissioner of Canada</strong> if
            you believe your privacy rights have been violated:
          </p>
          <ul>
            <li>
              Website:{" "}
              <a
                href="https://www.priv.gc.ca"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.priv.gc.ca
              </a>
            </li>
            <li>Toll-free: 1-800-282-1376</li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
