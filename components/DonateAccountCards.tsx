"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { organizationInfo } from "@/data/organization";

type CopyKey = "naira-account" | "dollar-account" | "dollar-swift";

interface CopyButtonProps {
  value: string;
  label: string;
  copied: boolean;
  onCopy: () => void;
}

function CopyButton({ value, label, copied, onCopy }: CopyButtonProps) {
  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`${label}: ${value}`}
      className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-cream-200/35 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-cream-50 backdrop-blur-xs transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream-50"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}

export function DonateAccountCards() {
  const { nairaAccount, dollarAccount } = organizationInfo.donate;
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async (key: CopyKey, value: string, description: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopiedKey(key);
      setAnnouncement(`${description} copied to clipboard.`);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCopiedKey(null);
      }, 2000);
    } catch {
      setAnnouncement(`Unable to copy ${description}. Please copy it manually.`);
    }
  };

  return (
    <>
      <div aria-live="polite" className="visually-hidden">
        {announcement}
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {/* Card 1: Naira Account */}
        <article className="flex flex-col justify-between rounded-[22px] border border-wine-700/70 bg-gradient-to-br from-wine-900 via-wine-900 to-wine-950 p-7 text-cream-50 shadow-xl sm:p-9">
          <div>
            <div
              aria-hidden="true"
              className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cream-50 font-serif text-3xl font-bold text-wine-950 shadow-md"
            >
              {nairaAccount.currencySymbol}
            </div>

            <h2 className="mt-6 font-serif text-2xl font-semibold text-white">
              {nairaAccount.title}
            </h2>
            <p className="mt-1 text-sm text-cream-200">
              {nairaAccount.subtitle}
            </p>
          </div>

          <dl className="mt-7 space-y-4 border-t border-wine-700/60 pt-6">
            <div>
              <dt className="text-xs font-medium tracking-wide text-cream-200/80 uppercase">
                Account Name
              </dt>
              <dd className="mt-1 text-base font-bold text-white sm:text-lg">
                {nairaAccount.accountName}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium tracking-wide text-cream-200/80 uppercase">
                Bank
              </dt>
              <dd className="mt-1 text-base font-bold text-white sm:text-lg">
                {nairaAccount.bankName}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium tracking-wide text-cream-200/80 uppercase">
                Account Number
              </dt>
              <dd className="mt-1 flex flex-wrap items-center justify-between gap-3">
                <span className="text-lg font-bold tracking-wide text-white sm:text-xl">
                  {nairaAccount.accountNumber}
                </span>
                <CopyButton
                  value={nairaAccount.accountNumber}
                  label="Copy Naira account number"
                  copied={copiedKey === "naira-account"}
                  onCopy={() =>
                    handleCopy(
                      "naira-account",
                      nairaAccount.accountNumber,
                      "Naira account number"
                    )
                  }
                />
              </dd>
            </div>
          </dl>
        </article>

        {/* Card 2: Dollar Account */}
        <article className="flex flex-col justify-between rounded-[22px] border border-wine-800/80 bg-gradient-to-br from-wine-950 via-wine-900 to-wine-800 p-7 text-cream-50 shadow-xl sm:p-9">
          <div>
            <div
              aria-hidden="true"
              className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold-500 font-serif text-3xl font-bold text-wine-950 shadow-md"
            >
              {dollarAccount.currencySymbol}
            </div>

            <h2 className="mt-6 font-serif text-2xl font-semibold text-white">
              {dollarAccount.title}
            </h2>
            <p className="mt-1 text-sm text-cream-200">
              {dollarAccount.subtitle}
            </p>
          </div>

          <dl className="mt-7 space-y-4 border-t border-wine-700/60 pt-6">
            <div>
              <dt className="text-xs font-medium tracking-wide text-cream-200/80 uppercase">
                Account Name
              </dt>
              <dd className="mt-1 text-base font-bold text-white sm:text-lg">
                {dollarAccount.accountName}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium tracking-wide text-cream-200/80 uppercase">
                Bank
              </dt>
              <dd className="mt-1 text-base font-bold text-white sm:text-lg">
                {dollarAccount.bankName}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium tracking-wide text-cream-200/80 uppercase">
                Account Number
              </dt>
              <dd className="mt-1 flex flex-wrap items-center justify-between gap-3">
                <span className="text-lg font-bold tracking-wide text-white sm:text-xl">
                  {dollarAccount.accountNumber}
                </span>
                <CopyButton
                  value={dollarAccount.accountNumber}
                  label="Copy Dollar account number"
                  copied={copiedKey === "dollar-account"}
                  onCopy={() =>
                    handleCopy(
                      "dollar-account",
                      dollarAccount.accountNumber,
                      "Dollar account number"
                    )
                  }
                />
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium tracking-wide text-cream-200/80 uppercase">
                SWIFT/BIC Code
              </dt>
              <dd className="mt-1 flex flex-wrap items-center justify-between gap-3">
                <span className="text-base font-bold tracking-wide text-white sm:text-lg">
                  {dollarAccount.swiftCode}
                </span>
                <CopyButton
                  value={dollarAccount.swiftCode}
                  label="Copy SWIFT/BIC code"
                  copied={copiedKey === "dollar-swift"}
                  onCopy={() =>
                    handleCopy(
                      "dollar-swift",
                      dollarAccount.swiftCode,
                      "SWIFT/BIC code"
                    )
                  }
                />
              </dd>
            </div>
          </dl>
        </article>
      </div>
    </>
  );
}
