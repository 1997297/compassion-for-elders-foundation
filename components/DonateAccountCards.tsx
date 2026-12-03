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
          <Check className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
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

interface AccountCardProps {
  currencySymbol: string;
  title: string;
  subtitle: string;
  accountName: string;
  bankName: string;
  accountNumber: string;
  accountNumberCopyKey: CopyKey;
  accountNumberCopyLabel: string;
  swiftCode?: string;
  copiedKey: CopyKey | null;
  onCopy: (key: CopyKey, value: string, description: string) => void;
  variant: "naira" | "dollar";
}

function AccountCard({
  currencySymbol,
  title,
  subtitle,
  accountName,
  bankName,
  accountNumber,
  accountNumberCopyKey,
  accountNumberCopyLabel,
  swiftCode,
  copiedKey,
  onCopy,
  variant,
}: AccountCardProps) {
  const isDollar = variant === "dollar";

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border p-7 text-cream-50 shadow-xl motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 sm:p-9 ${
        isDollar
          ? "border-wine-800/80 bg-gradient-to-br from-wine-950 via-wine-900 to-wine-800"
          : "border-wine-700/70 bg-gradient-to-br from-wine-900 via-wine-900 to-wine-950"
      }`}
    >
      <div>
        <div
          aria-hidden="true"
          className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-serif text-3xl font-bold text-wine-950 shadow-md ${
            isDollar ? "bg-gold-500" : "bg-cream-50"
          }`}
        >
          {currencySymbol}
        </div>

        <h2 className="mt-6 font-serif text-2xl font-semibold text-white">
          {title}
        </h2>
        <p className="mt-1 text-sm text-cream-200">{subtitle}</p>
      </div>

      <dl className="mt-7 space-y-4 border-t border-wine-700/60 pt-6">
        <div>
          <dt className="text-xs font-medium tracking-wide text-cream-200/85 uppercase">
            Account Name
          </dt>
          <dd className="mt-1 text-base font-bold break-words text-white sm:text-lg">
            {accountName}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium tracking-wide text-cream-200/85 uppercase">
            Bank
          </dt>
          <dd className="mt-1 text-base font-bold break-words text-white sm:text-lg">
            {bankName}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium tracking-wide text-cream-200/85 uppercase">
            Account Number
          </dt>
          <dd className="mt-1 flex flex-wrap items-center justify-between gap-3">
            <span className="min-w-0 text-base font-bold tracking-wide break-words text-white sm:text-lg">
              {accountNumber}
            </span>
            <CopyButton
              value={accountNumber}
              label={`Copy ${accountNumberCopyLabel}`}
              copied={copiedKey === accountNumberCopyKey}
              onCopy={() =>
                onCopy(accountNumberCopyKey, accountNumber, accountNumberCopyLabel)
              }
            />
          </dd>
        </div>

        {swiftCode && (
          <div>
            <dt className="text-xs font-medium tracking-wide text-cream-200/85 uppercase">
              SWIFT/BIC Code
            </dt>
            <dd className="mt-1 flex flex-wrap items-center justify-between gap-3">
              <span className="min-w-0 text-base font-bold tracking-wide break-words text-white sm:text-lg">
                {swiftCode}
              </span>
              <CopyButton
                value={swiftCode}
                label="Copy SWIFT/BIC code"
                copied={copiedKey === "dollar-swift"}
                onCopy={() =>
                  onCopy("dollar-swift", swiftCode, "SWIFT/BIC code")
                }
              />
            </dd>
          </div>
        )}
      </dl>
    </article>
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

      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        <AccountCard
          currencySymbol={nairaAccount.currencySymbol}
          title={nairaAccount.title}
          subtitle={nairaAccount.subtitle}
          accountName={nairaAccount.accountName}
          bankName={nairaAccount.bankName}
          accountNumber={nairaAccount.accountNumber}
          accountNumberCopyKey="naira-account"
          accountNumberCopyLabel="Naira account number"
          copiedKey={copiedKey}
          onCopy={handleCopy}
          variant="naira"
        />

        <AccountCard
          currencySymbol={dollarAccount.currencySymbol}
          title={dollarAccount.title}
          subtitle={dollarAccount.subtitle}
          accountName={dollarAccount.accountName}
          bankName={dollarAccount.bankName}
          accountNumber={dollarAccount.accountNumber}
          accountNumberCopyKey="dollar-account"
          accountNumberCopyLabel="Dollar account number"
          swiftCode={dollarAccount.swiftCode}
          copiedKey={copiedKey}
          onCopy={handleCopy}
          variant="dollar"
        />
      </div>
    </>
  );
}
