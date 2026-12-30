import { APP_LOGIN_URL } from "@/data/landingData";

export function Footer() {
  return (
    <footer className="border-t border-[#0E0F0C]/12 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:gap-10">
          <div className="max-w-xs">
            <a
              href="#top"
              aria-label="SortThatRent home"
              className="inline-flex items-center"
            >
              <img
                src="/assets/logo-on-light-h.png"
                alt="SortThatRent"
                className="h-7 w-auto object-contain sm:h-8"
              />
            </a>
            <p className="mt-3 text-[15px] leading-[1.55] text-[#454745]">
              Rent collection, sorted. Built for landlords and tenants in Kenya.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:gap-16">
            <div className="min-w-0">
              <div className="text-[13px] font-bold text-[#454745]">Product</div>
              <ul className="mt-2 flex flex-col">
                <li>
                  <a
                    href="#how"
                    className="flex min-h-[44px] items-center text-[15px] font-semibold text-[#0E0F0C] hover:text-[#163300]"
                  >
                    How it works
                  </a>
                </li>
                <li>
                  <a
                    href="#features"
                    className="flex min-h-[44px] items-center text-[15px] font-semibold text-[#0E0F0C] hover:text-[#163300]"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#tenants"
                    className="flex min-h-[44px] items-center text-[15px] font-semibold text-[#0E0F0C] hover:text-[#163300]"
                  >
                    For tenants
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="flex min-h-[44px] items-center text-[15px] font-semibold text-[#0E0F0C] hover:text-[#163300]"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="min-w-0">
              <div className="text-[13px] font-bold text-[#454745]">Legal</div>
              <ul className="mt-2 flex flex-col">
                <li>
                  <a
                    href="/privacy"
                    className="flex min-h-[44px] items-center text-[15px] font-semibold text-[#0E0F0C] hover:text-[#163300]"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    className="flex min-h-[44px] items-center text-[15px] font-semibold text-[#0E0F0C] hover:text-[#163300]"
                  >
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>

            <div className="min-w-0">
              <div className="text-[13px] font-bold text-[#454745]">Support</div>
              <ul className="mt-2 flex flex-col">
                <li>
                  <a
                    href={APP_LOGIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center text-[15px] font-semibold text-[#0E0F0C] hover:text-[#163300]"
                  >
                    Landlord web app
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:support@sortthatrent.com"
                    className="flex min-h-[44px] items-center break-all text-[13.5px] font-semibold text-[#0E0F0C] hover:text-[#163300] sm:break-normal sm:text-[15px]"
                  >
                    support@sortthatrent.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#0E0F0C]/8 pt-6 text-[13px] text-[#454745]">
          © 2026 SortThatRent. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
