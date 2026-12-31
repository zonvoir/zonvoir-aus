"use client";

import { type FormEvent, useState } from "react";
import { FaStar } from "react-icons/fa6";
import {
  LuArrowLeft,
  LuArrowRight,
  LuCheck,
  LuClock,
  LuLayoutGrid,
  LuLoaderCircle,
  LuMail,
} from "react-icons/lu";
import {
  CommonBadge,
  CommonButton,
  CommonIcon,
  CommonInput,
  CommonLink,
  CommonSelect,
  CommonTextarea,
} from "@/components/ui";
import {
  BUDGET_OPTIONS,
  HERO_FEATURES,
  SERVICE_OPTIONS,
  SITE_URLS,
} from "@/data/site-data";

interface HeroSectionProps {
  selectedService: string;
  onServiceChange: (value: string) => void;
  submitted: boolean;
  onResetNotice: () => void;
  onSubmitSuccess: () => void;
}

export function HeroSection({
  selectedService,
  onServiceChange,
  submitted,
  onResetNotice,
  onSubmitSuccess,
}: HeroSectionProps) {
  const [submittedName, setSubmittedName] = useState("");
  const [submittedService, setSubmittedService] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const fullName = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const companyName = String(formData.get("company") ?? "").trim();
    const interestedField = String(
      formData.get("service") ?? selectedService
    ).trim();
    const budget = String(formData.get("budget") ?? "").trim();
    const message = String(formData.get("details") ?? "").trim();

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          companyName,
          interestedField,
          budget,
          message,
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        setErrorMessage(
          result?.error ||
            "Could not submit your enquiry. Please try again shortly."
        );
        return;
      }

      setSubmittedName(fullName.split(" ")[0] || "");
      setSubmittedService(interestedField);
      form.reset();
      onServiceChange("");
      onSubmitSuccess();
    } catch {
      setErrorMessage(
        "Network error while sending your enquiry. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="zv-hero relative isolate overflow-hidden border-b border-(--rule) pb-[68px] max-[1060px]:pb-[116px] max-[620px]:pb-[178px]">
      <div className="grid grid-cols-[minmax(0,1fr)_560px] items-center gap-[48px] px-(--gutter) pb-[44px] pt-[calc(82px+clamp(30px,3.2vw,48px))] max-[1199px]:min-[1061px]:grid-cols-[minmax(0,1fr)_520px] max-[1199px]:min-[1061px]:gap-[32px] max-[1060px]:grid-cols-[minmax(0,1fr)] max-[1060px]:justify-items-center max-[1060px]:gap-[36px] max-[620px]:justify-items-stretch max-[620px]:gap-[28px]">
        <div className="pitch max-[1060px]:min-[621px]:max-w-[620px] max-[1060px]:min-[621px]:text-center max-[620px]:contents">
          <div className="max-[620px]:order-1">
            <CommonBadge className="max-[1060px]:min-[621px]:mb-[16px]">
              Web Development Australia
            </CommonBadge>
            <h1 className="max-[1060px]:min-[621px]:mb-[14px] max-[1060px]:min-[621px]:text-[clamp(32px,4.8vw,44px)] max-[1060px]:min-[621px]:leading-[1.12] max-[620px]:mb-0">
              Custom web
              <br />
              development for
              <br />
              <em>Australian businesses</em>
            </h1>
          </div>
          <div className="max-[620px]:order-3">
            <p className="max-w-[31em] text-[18px] text-[#dde0ea] max-[1199px]:min-[1061px]:text-[16.5px] max-[1060px]:min-[621px]:mx-auto max-[1060px]:min-[621px]:text-[16px] max-[620px]:text-[16.5px]">
              From high-performing business websites to custom web applications
              and mobile apps, we help Australian businesses attract customers,
              simplify operations and reduce manual work.
            </p>

            <ul className="my-[28px] mb-[34px] grid max-w-[38em] list-none grid-cols-2 gap-x-[24px] gap-y-[14px] p-0 text-[14.5px] font-semibold leading-[1.35] max-[1199px]:min-[1061px]:gap-x-[16px] max-[1199px]:min-[1061px]:text-[13.5px] max-[1060px]:min-[621px]:mx-auto max-[1060px]:min-[621px]:my-[22px] max-[1060px]:min-[621px]:mb-[28px] max-[1060px]:min-[621px]:max-w-[580px] max-[1060px]:min-[621px]:gap-x-[24px] max-[1060px]:min-[621px]:gap-y-[12px] max-[1060px]:min-[621px]:text-left max-[620px]:my-[22px] max-[620px]:mb-[26px] max-[620px]:grid-cols-1 max-[620px]:gap-y-[12px]">
              {HERO_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-[10px]">
                  <CommonIcon
                    icon={LuCheck}
                    variant="check"
                    className="mt-[1px]"
                    iconClassName="size-[13px]"
                    strokeWidth={2.8}
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-[12px] max-[1060px]:min-[621px]:justify-center max-[620px]:flex-col max-[620px]:items-stretch">
              <CommonLink
                href="#consult"
                variant="btn"
                className="hidden max-[1060px]:inline-flex max-[620px]:w-full max-[620px]:justify-center"
              >
                Book a free consultation
              </CommonLink>
              <CommonLink
                href="#work"
                variant="worklink"
                className="max-[620px]:w-full max-[620px]:justify-center"
              >
                <CommonIcon icon={LuLayoutGrid} iconClassName="size-[20px]" strokeWidth={1.7} />
                See our Australian projects
              </CommonLink>
            </div>

            <div className="mt-[22px] flex flex-wrap items-center gap-x-[16px] gap-y-[10px] max-[1060px]:min-[621px]:justify-center max-[620px]:mt-[18px] max-[620px]:justify-center max-[480px]:gap-x-[12px]">
              <CommonLink
                href={SITE_URLS.trustpilot}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-[7px] whitespace-nowrap transition-opacity duration-150 hover:opacity-85"
              >
                <span className="inline-flex items-center gap-[5px] text-[17.5px] font-bold leading-none tracking-[-0.02em] text-white max-[620px]:text-[15.5px]">
                  <CommonIcon
                    icon={FaStar}
                    iconClassName="size-[20px] shrink-0 text-[#00b67a] max-[620px]:size-[17px]"
                  />
                  Trustpilot
                </span>
                <span className="text-[14px] font-semibold text-[#e2e5ee] max-[620px]:text-[13px]">
                  4.6 <span className="font-normal text-(--muted)">(23 Reviews)</span>
                </span>
              </CommonLink>

              <span
                aria-hidden="true"
                className="h-[18px] w-px bg-white/25 max-[480px]:hidden"
              />

              <CommonLink
                href={SITE_URLS.clutch}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-[7px] whitespace-nowrap transition-opacity duration-150 hover:opacity-85"
              >
                <span className="inline-flex items-center text-[19px] font-bold leading-none tracking-[-0.03em] text-white max-[620px]:text-[16.5px]">
                  <span className="relative inline-block">
                    C
                    <span
                      aria-hidden="true"
                      className="absolute left-[54%] top-[53%] size-[4.5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--coral) max-[620px]:size-[4px]"
                    />
                  </span>
                  lutch
                </span>
                <span className="text-[14px] font-semibold text-[#e2e5ee] max-[620px]:text-[13px]">
                  5.0 <span className="font-normal text-(--muted)">(14 Reviews)</span>
                </span>
              </CommonLink>
            </div>
          </div>
        </div>

        {submitted ? (
          <div
            id="consult"
            role="status"
            aria-live="polite"
            className="flex min-h-[540px] flex-col rounded-[22px] border border-(--edge) bg-[#1c1f2cf7] p-[30px] shadow-[0_30px_80px_#000a] max-[1199px]:min-[1061px]:p-[24px] max-[1060px]:min-[621px]:mx-auto max-[1060px]:min-[621px]:min-h-[420px] max-[1060px]:min-[621px]:w-full max-[1060px]:min-[621px]:max-w-[560px] max-[1060px]:min-[621px]:p-[24px] max-[620px]:order-2 max-[620px]:min-h-[460px] max-[620px]:px-[20px] max-[620px]:py-[24px]"
          >
            <button
              type="button"
              onClick={() => {
                setErrorMessage(null);
                onResetNotice();
              }}
              className="group inline-flex w-fit items-center gap-[7px] text-[13.5px] font-semibold text-(--coral) underline-offset-[4px] transition-colors hover:text-[#ff8a66] hover:underline"
            >
              <CommonIcon
                icon={LuArrowLeft}
                iconClassName="size-[16px] transition-transform duration-150 group-hover:-translate-x-0.5"
                strokeWidth={2.2}
              />
              Back to form
            </button>

            <div className="my-auto flex flex-col items-center py-[28px] text-center">
              <div className="mb-[22px] grid size-[76px] place-items-center rounded-full border border-[#7fe0b2]/40 bg-[#7fe0b2]/12 shadow-[0_0_0_10px_rgba(127,224,178,0.08)]">
                <CommonIcon
                  icon={LuCheck}
                  iconClassName="size-[36px] text-[#7fe0b2]"
                  strokeWidth={2.6}
                />
              </div>

              <span className="mb-[10px] inline-block rounded-full border border-[#7fe0b2]/35 bg-[#7fe0b2]/10 px-[12px] py-[4px] text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#7fe0b2]">
                Enquiry received
              </span>

              <h2 className="mb-[10px] text-[28px] leading-[1.2] tracking-[-0.03em]">
                <em>Thank you</em>
                {submittedName ? `, ${submittedName}!` : "!"}
              </h2>

              <p className="max-w-[26em] text-[15px] leading-[1.6] text-[#dfe2ec]">
                {submittedService
                  ? `We’ve received your request for ${submittedService}. Our team will review your project details and get back to you shortly.`
                  : "We’ve received your project details. Our team will review them and get back to you shortly."}
              </p>

              <div className="mt-[26px] grid w-full gap-[10px] rounded-[14px] border border-(--line) bg-(--bg)/70 p-[16px] text-left text-[13.5px]">
                <div className="flex items-center gap-[10px] text-(--text)">
                  <CommonIcon
                    icon={LuClock}
                    iconClassName="size-[16px] shrink-0 text-(--coral)"
                    strokeWidth={2}
                  />
                  <span>
                    <strong className="font-semibold">Reply time:</strong>{" "}
                    <span className="text-(--muted)">
                      Within one business day
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-[10px] text-(--text)">
                  <CommonIcon
                    icon={LuMail}
                    iconClassName="size-[16px] shrink-0 text-(--coral)"
                    strokeWidth={2}
                  />
                  <span>
                    <strong className="font-semibold">Direct email:</strong>{" "}
                    <CommonLink
                      href={SITE_URLS.email}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="coral"
                    >
                      {SITE_URLS.emailLabel}
                    </CommonLink>
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form
            id="consult"
            onInput={() => {
              if (errorMessage) setErrorMessage(null);
              onResetNotice();
            }}
            onSubmit={handleSubmit}
            className="rounded-[22px] border border-(--edge) bg-[#1c1f2cf7] p-[30px] shadow-[0_30px_80px_#000a] max-[1199px]:min-[1061px]:p-[24px] max-[1060px]:min-[621px]:mx-auto max-[1060px]:min-[621px]:w-full max-[1060px]:min-[621px]:max-w-[560px] max-[1060px]:min-[621px]:p-[24px] max-[620px]:order-2 max-[620px]:px-[20px] max-[620px]:py-[24px]"
          >
            <h2 className="mb-[6px] text-[26px] tracking-[-0.025em] max-[1060px]:min-[621px]:text-center max-[1060px]:min-[621px]:text-[22px] max-[620px]:text-[22px]">
              Book a free consultation
            </h2>
            <p className="max-[1060px]:min-[621px]:text-center max-[1060px]:min-[621px]:text-[14px] max-[620px]:text-[14.5px]">
              Tell us what you need. We’ll reply within one business day.
            </p>

            <div className="my-[20px] grid grid-cols-[1fr_1.22fr] items-end gap-[15px] max-[1199px]:min-[1061px]:grid-cols-[1fr_1.28fr] max-[1199px]:min-[1061px]:gap-[12px] max-[1060px]:min-[621px]:my-[16px] max-[1060px]:min-[621px]:gap-[12px] max-[620px]:my-[16px] max-[620px]:grid-cols-1 max-[620px]:items-stretch max-[620px]:gap-[12px]">
              <CommonInput
                label="Full name"
                name="fullName"
                autoComplete="name"
                required
                placeholder="Alex Smith"
                maxLength={100}
              />
              <CommonInput
                label="Business email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="alex@company.com.au"
              />
              <CommonInput
                label="Company"
                name="company"
                optional
                autoComplete="organization"
                placeholder="Company name"
              />
              <CommonInput
                label="Phone"
                name="phone"
                required
                type="tel"
                autoComplete="tel"
                placeholder="+61 412 345 678"
              />
              <CommonSelect
                label="What do you need?"
                id="service"
                name="service"
                optional
                placeholder="Select a service"
                options={SERVICE_OPTIONS}
                value={selectedService}
                onChange={(e) => {
                  onServiceChange(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                  onResetNotice();
                }}
              />
              <CommonSelect
                label="Estimated Project Budget"
                id="budget"
                name="budget"
                optional
                placeholder="Select budget"
                options={BUDGET_OPTIONS}
                defaultValue=""
                onChange={() => {
                  if (errorMessage) setErrorMessage(null);
                  onResetNotice();
                }}
              />
              <CommonTextarea
                label="Project details"
                name="details"
                optional
                placeholder="What would you like to build or improve?"
                maxLength={2500}
                wrapperClassName="col-span-full"
              />
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="mb-[14px] rounded-[10px] border border-(--coral)/50 bg-(--coral)/12 px-[14px] py-[10px] text-[13.5px] font-medium text-[#ffb4a2]"
              >
                {errorMessage}
              </div>
            )}

            <CommonButton
              type="submit"
              disabled={isSubmitting}
              className="w-full disabled:cursor-not-allowed disabled:opacity-75"
            >
              {isSubmitting ? (
                <>
                  <CommonIcon
                    icon={LuLoaderCircle}
                    iconClassName="size-[18px] animate-spin"
                    strokeWidth={2.2}
                  />
                  Sending...
                </>
              ) : (
                <>
                  Book my free consultation
                  <CommonIcon
                    icon={LuArrowRight}
                    iconClassName="size-[18px]"
                    strokeWidth={2.2}
                  />
                </>
              )}
            </CommonButton>
          </form>
        )}
      </div>
    </div>
  );
}
