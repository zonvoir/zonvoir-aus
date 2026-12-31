"use client";

import { type FormEvent, useState } from "react";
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
        <div className="pitch max-[1060px]:min-[700px]:max-w-[600px] max-[1060px]:min-[700px]:text-center max-[620px]:contents">
          <div className="max-[620px]:order-1">
            <CommonBadge className="max-[1060px]:min-[700px]:mb-[16px]">
              Web Development Australia
            </CommonBadge>
            <h1 className="max-[1060px]:min-[700px]:mb-[14px] max-[1060px]:min-[700px]:text-[clamp(34px,4.8vw,44px)] max-[1060px]:min-[700px]:leading-[1.12] max-[620px]:mb-0">
              Custom web
              <br />
              development for
              <br />
              <em>Australian businesses</em>
            </h1>
          </div>
          <div className="max-[620px]:order-3">
            <p className="max-w-[31em] text-[18px] text-[#dde0ea] max-[1060px]:min-[700px]:mx-auto max-[1060px]:min-[700px]:text-[16px] max-[620px]:text-[17px]">
              Build a website that brings in enquiries, a portal that keeps
              customers informed or a mobile app your field team can use on the
              job.
            </p>

            <ul className="my-[28px] mb-[34px] grid list-none grid-cols-[repeat(2,max-content)] gap-x-[32px] gap-y-[14px] p-0 text-[15px] font-semibold max-[1060px]:min-[700px]:mx-auto max-[1060px]:min-[700px]:my-[22px] max-[1060px]:min-[700px]:mb-[28px] max-[1060px]:min-[700px]:w-fit max-[1060px]:min-[700px]:gap-x-[28px] max-[1060px]:min-[700px]:gap-y-[10px] max-[1060px]:min-[700px]:text-[14.5px] max-[620px]:grid-cols-1">
              {HERO_FEATURES.map((feature) => (
                <li key={feature} className="flex items-center gap-[11px]">
                  <CommonIcon
                    icon={LuCheck}
                    variant="check"
                    iconClassName="size-[13px]"
                    strokeWidth={2.8}
                  />
                  {feature}
                </li>
              ))}
            </ul>

            <CommonLink
              href="#consult"
              variant="btn"
              className="mr-[12px] hidden align-top max-[1060px]:inline-flex max-[620px]:mb-[12px] max-[620px]:mr-0 max-[620px]:flex max-[620px]:justify-center"
            >
              Book a free consultation
            </CommonLink>
            <CommonLink
              href="#work"
              variant="worklink"
              className="max-[620px]:mb-[12px] max-[620px]:mr-0 max-[620px]:flex max-[620px]:justify-center"
            >
              <CommonIcon icon={LuLayoutGrid} iconClassName="size-[20px]" strokeWidth={1.7} />
              See our Australian projects
            </CommonLink>
          </div>
        </div>

        {submitted ? (
          <div
            id="consult"
            role="status"
            aria-live="polite"
            className="flex min-h-[540px] flex-col rounded-[22px] border border-(--edge) bg-[#1c1f2cf7] p-[30px] shadow-[0_30px_80px_#000a] max-[1060px]:min-[700px]:mx-auto max-[1060px]:min-[700px]:min-h-[420px] max-[1060px]:min-[700px]:w-full max-[1060px]:min-[700px]:max-w-[560px] max-[1060px]:min-[700px]:p-[24px] max-[620px]:order-2 max-[620px]:min-h-[460px] max-[620px]:px-[20px] max-[620px]:py-[26px]"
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
            className="rounded-[22px] border border-(--edge) bg-[#1c1f2cf7] p-[30px] shadow-[0_30px_80px_#000a] max-[1060px]:min-[700px]:mx-auto max-[1060px]:min-[700px]:w-full max-[1060px]:min-[700px]:max-w-[560px] max-[1060px]:min-[700px]:p-[24px] max-[620px]:order-2 max-[620px]:px-[20px] max-[620px]:py-[26px]"
          >
            <h2 className="mb-[6px] text-[26px] tracking-[-0.025em] max-[1060px]:min-[700px]:text-center max-[1060px]:min-[700px]:text-[22px]">
              Book a free consultation
            </h2>
            <p className="max-[1060px]:min-[700px]:text-center max-[1060px]:min-[700px]:text-[14px]">
              Tell us what you need. We’ll reply within one business day.
            </p>

            <div className="my-[20px] grid grid-cols-[1fr_1.22fr] items-end gap-[15px] max-[1060px]:min-[700px]:my-[16px] max-[1060px]:min-[700px]:gap-[12px] max-[620px]:grid-cols-1 max-[620px]:items-stretch">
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
