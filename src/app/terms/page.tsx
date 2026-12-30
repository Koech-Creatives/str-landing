import Link from "next/link";

export default function TermsPage() {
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
          Terms of Service
        </h1>
        <p className="mt-4 text-[15px] text-[#454745] sm:text-[16px]">
          Last updated: December 30, 2026
        </p>

        <div className="mt-12 space-y-8 text-[15px] leading-[1.7] text-[#0E0F0C] sm:text-[16px]">
          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-3">
              By accessing or using Sort That Rent, you agree to be bound by
              these Terms of Service. If you do not agree to these terms, please
              do not use our service.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              2. Description of Service
            </h2>
            <p className="mt-3">
              Sort That Rent is a rent payment management platform that helps
              landlords track payments, manage tenants, and collect rent through
              M-Pesa integration. We reserve the right to modify, suspend, or
              discontinue the service at any time.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              3. User Responsibilities
            </h2>
            <p className="mt-3">
              As a user of Sort That Rent, you agree to:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Provide accurate and complete information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Notify us immediately of unauthorized access</li>
              <li>Comply with all applicable laws and regulations</li>
              <li>Not use the service for illegal or unauthorized purposes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              4. Payment Terms
            </h2>
            <p className="mt-3">
              Subscription fees are charged monthly. By subscribing to our
              service, you agree to pay all applicable fees. We reserve the
              right to change our pricing at any time with notice.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Subscriptions auto-renew unless cancelled</li>
              <li>Refunds are handled on a case-by-case basis</li>
              <li>Payment processing fees may apply</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              5. Intellectual Property
            </h2>
            <p className="mt-3">
              All content, features, and functionality of Sort That Rent are owned
              by us and are protected by international copyright, trademark,
              and other intellectual property laws. You may not reproduce,
              modify, or distribute our content without permission.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              6. Limitation of Liability
            </h2>
            <p className="mt-3">
              To the fullest extent permitted by law, Sort That Rent shall not be
              liable for any indirect, incidental, special, consequential, or
              punitive damages, including without limitation, loss of profits,
              data, use, goodwill, or other intangible losses.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              7. Termination
            </h2>
            <p className="mt-3">
              We reserve the right to terminate or suspend your account at any
              time for violation of these Terms of Service or for any other
              reason at our sole discretion.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              8. Governing Law
            </h2>
            <p className="mt-3">
              These Terms of Service shall be governed by and construed in
              accordance with the laws of Kenya. Any disputes arising under
              these terms shall be resolved in the courts of Kenya.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              9. Changes to Terms
            </h2>
            <p className="mt-3">
              We may modify these Terms of Service at any time. We will notify
              users of any material changes by posting the new terms on this
              page. Your continued use of the service after such modifications
              constitutes your acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-[20px] font-bold text-[#163300]">
              10. Contact Us
            </h2>
            <p className="mt-3">
              If you have any questions about these Terms of Service, please
              contact us at:
            </p>
            <p className="mt-3">
              Email:{" "}
              <a
                href="mailto:legal@sortthatrent.com"
                className="font-semibold text-[#163300] underline"
              >
                legal@sortthatrent.com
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
