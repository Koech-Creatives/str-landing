import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-[#E8EBE6] bg-white/92 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="SortThatRent home"
            className="flex shrink-0 items-center"
          >
            <img
              src="/assets/logo-on-light-h.png"
              alt="SortThatRent"
              className="h-6 w-auto object-contain sm:h-8"
            />
          </Link>
          <Link
            href="/"
            className="ml-auto text-[15px] font-semibold text-[#0E0F0C] hover:text-[#163300]"
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <h1 className="font-display text-[clamp(32px,5vw,48px)] leading-[0.95] tracking-[-0.02em] uppercase text-[#163300]">
          Privacy Policy
        </h1>
        <p className="mt-4 text-[15px] text-[#454745] sm:text-[16px]">
          Last updated: December 30, 2026
        </p>

        <div className="mt-12 space-y-8 text-[15px] leading-[1.7] text-[#0E0F0C] sm:text-[16px]">
          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              1. Information We Collect
            </h2>
            <p className="mt-3">
              We collect information you provide directly to us, such as when you
              create an account, use our services, or communicate with us. This
              includes:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Account information (name, email address, phone number)</li>
              <li>Property and tenant information</li>
              <li>Payment and transaction data</li>
              <li>Usage data and analytics</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              2. How We Use Your Information
            </h2>
            <p className="mt-3">
              We use the information we collect to:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Provide, maintain, and improve our services</li>
              <li>Process transactions and send related information</li>
              <li>Send technical notices and support messages</li>
              <li>Respond to comments and questions</li>
              <li>Monitor and analyze trends, usage, and activities</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              3. Information Sharing
            </h2>
            <p className="mt-3">
              We do not sell your personal information. We may share your
              information in the following circumstances:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                With service providers who perform services on our behalf
              </li>
              <li>To comply with legal obligations</li>
              <li>To protect our rights and property</li>
              <li>With your consent for other purposes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              4. Data Security
            </h2>
            <p className="mt-3">
              We implement appropriate technical and organizational measures to
              protect your personal information against unauthorized access,
              alteration, disclosure, or destruction. However, no method of
              transmission over the internet is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              5. Your Rights
            </h2>
            <p className="mt-3">
              You have the right to:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Access and update your personal information</li>
              <li>Request deletion of your personal information</li>
              <li>Request deletion of your entire account</li>
              <li>
                Delete specific data (tenants, properties) without deleting your
                account
              </li>
              <li>Opt out of marketing communications</li>
              <li>Object to processing of your personal information</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              6. Account Deletion
            </h2>
            <p className="mt-3">
              You can request deletion of your account and all associated data by
              sending an email to{" "}
              <a
                href="mailto:support@sortthatrent.com"
                className="font-semibold text-[#163300] underline"
              >
                support@sortthatrent.com
              </a>{" "}
              with the subject "Account Deletion Request".
            </p>
            <p className="mt-3">
              Upon account deletion, all personal data will be permanently
              deleted within 30 days, except where required by law.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              7. Contact Us
            </h2>
            <p className="mt-3">
              If you have any questions about this Privacy Policy, please contact
              us at:
            </p>
            <p className="mt-3">
              Email:{" "}
              <a
                href="mailto:support@sortthatrent.com"
                className="font-semibold text-[#163300] underline"
              >
                support@sortthatrent.com
              </a>
              <br />
              Address: Nairobi, Kenya
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#0E0F0C]/12 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 sm:py-12 lg:px-8">
          <p className="text-[13px] text-[#454745]">
            © 2026 SortThatRent. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
