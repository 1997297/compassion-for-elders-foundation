"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { organizationInfo } from "@/data/organization";

const SUBJECT_OPTIONS = [
  "General Inquiry",
  "Volunteering Inquiry",
  "Partnership Inquiry",
  "Support Our Cause",
];

type FieldName = "fullName" | "email" | "subject" | "message";

export function ContactSection() {
  const { contact } = organizationInfo;
  const { details } = contact;
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [interacted, setInteracted] = useState<Partial<Record<FieldName, boolean>>>({});

  // Allow Get Involved CTAs to prefill the Subject field cleanly
  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<{ subject?: string }>;
      const nextSubject = customEvent.detail?.subject;
      if (nextSubject && SUBJECT_OPTIONS.includes(nextSubject)) {
        setSubject(nextSubject);
        setSubmitted(false);
      }
    };
    window.addEventListener("cfe:select-subject", handlePrefill);
    return () => window.removeEventListener("cfe:select-subject", handlePrefill);
  }, []);

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) {
        clearTimeout(announceTimerRef.current);
      }
    };
  }, []);

  const validateField = (field: FieldName, value: string): string => {
    const trimmed = value.trim();
    switch (field) {
      case "fullName":
        if (!trimmed) return "Please enter your full name.";
        if (trimmed.length < 2) return "Full name should be at least 2 characters.";
        return "";
      case "email":
        if (!trimmed) return "Please enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
          return "Enter an email address in the format name@example.com.";
        }
        return "";
      case "subject":
        if (!trimmed) return "Please select an inquiry subject.";
        return "";
      case "message":
        if (!trimmed) return "Please enter a brief message.";
        if (trimmed.length < 10) {
          return "Please write at least 10 characters so we understand how to assist.";
        }
        return "";
    }
  };

  const announcePolite = (text: string) => {
    if (!announcerRef.current) return;
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    announcerRef.current.textContent = "";
    announceTimerRef.current = setTimeout(() => {
      if (announcerRef.current) {
        announcerRef.current.textContent = text;
      }
    }, 500);
  };

  const handleBlur = (field: FieldName, value: string) => {
    setInteracted((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: error || undefined }));
    if (error) {
      announcePolite(error);
    }
  };

  const handleInputChange = (
    field: FieldName,
    value: string,
    setter: (v: string) => void
  ) => {
    setter(value);
    setSubmitted(false);
    // Only clear or re-evaluate existing errors on input; avoid premature errors while typing
    if (interacted[field] && errors[field]) {
      const nextError = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextError || undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(false);

    const nextErrors: Partial<Record<FieldName, string>> = {
      fullName: validateField("fullName", fullName) || undefined,
      email: validateField("email", email) || undefined,
      subject: validateField("subject", subject) || undefined,
      message: validateField("message", message) || undefined,
    };

    setInteracted({
      fullName: true,
      email: true,
      subject: true,
      message: true,
    });
    setErrors(nextErrors);

    const firstInvalidField = (
      ["fullName", "email", "subject", "message"] as FieldName[]
    ).find((key) => Boolean(nextErrors[key]));

    if (firstInvalidField && formRef.current) {
      const targetEl = formRef.current.elements.namedItem(
        firstInvalidField
      ) as HTMLElement | null;
      targetEl?.focus();
      announcePolite(nextErrors[firstInvalidField] ?? "Please check highlighted fields.");
      return;
    }

    setSubmitted(true);
    announcePolite("Inquiry ready to send via email.");
  };

  const getFieldDescribedBy = (
    field: FieldName,
    hintId: string | null,
    errorId: string
  ) => {
    const ids: string[] = [];
    if (hintId) ids.push(hintId);
    if (errors[field]) ids.push(errorId);
    return ids.length > 0 ? ids.join(" ") : undefined;
  };

  const mailtoDraftHref = `${details.emailHref}?subject=${encodeURIComponent(
    `[Website Inquiry] ${subject} — ${fullName.trim()}`
  )}&body=${encodeURIComponent(
    `Name: ${fullName.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  return (
    <section id="contact" className="bg-cream-50 py-16 sm:py-20 lg:py-24">
      <div data-reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-wine-950 sm:text-3xl lg:text-4xl">
            {contact.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal-700">
            {contact.description}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Official contact details */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-sm sm:p-7">
              <h3 className="font-serif text-xl font-semibold text-wine-950">
                Foundation Contact Details
              </h3>

              <dl className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-wine-100 text-wine-900">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wide text-charcoal-600 uppercase">
                      Phone Number
                    </dt>
                    <dd className="mt-0.5 text-sm text-charcoal-900">
                      <a
                        href={details.phoneHref}
                        className="font-medium text-wine-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900"
                      >
                        {details.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-wine-100 text-wine-900">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold tracking-wide text-charcoal-600 uppercase">
                      Email Address
                    </dt>
                    <dd className="mt-0.5 text-sm break-words text-charcoal-900">
                      <a
                        href={details.emailHref}
                        className="font-medium text-wine-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900"
                      >
                        {details.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-wine-100 text-wine-900">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wide text-charcoal-600 uppercase">
                      Office Address
                    </dt>
                    <dd className="mt-0.5 text-sm text-charcoal-900">
                      <p>{details.address}</p>
                      <a
                        href={details.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-wine-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900"
                      >
                        <span>View on Google Maps</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-wine-100 text-wine-900">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wide text-charcoal-600 uppercase">
                      Website
                    </dt>
                    <dd className="mt-0.5 text-sm text-charcoal-900">
                      <a
                        href={details.websiteHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-wine-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900"
                      >
                        {details.website}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 id="contact-form-heading" className="font-serif text-xl font-semibold text-wine-950">
                Send an Inquiry
              </h3>

              {/* Single shared polite live region for validation and status */}
              <div
                ref={announcerRef}
                aria-live="polite"
                className="visually-hidden"
              />

              <form
                ref={formRef}
                aria-labelledby="contact-form-heading"
                noValidate
                onSubmit={handleSubmit}
                className="mt-6 space-y-5"
              >
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-sm font-medium text-charcoal-900"
                  >
                    Full name <span className="text-gold-700" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    value={fullName}
                    aria-invalid={errors.fullName ? "true" : "false"}
                    aria-describedby={getFieldDescribedBy(
                      "fullName",
                      null,
                      "fullName-error"
                    )}
                    onBlur={(e) => handleBlur("fullName", e.target.value)}
                    onChange={(e) =>
                      handleInputChange("fullName", e.target.value, setFullName)
                    }
                    className={`cfe-input mt-1.5 block min-h-12 w-full rounded-xl border px-4 py-3 text-base text-charcoal-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900 ${
                      errors.fullName
                        ? "user-invalid-fallback border-error-700 bg-error-50"
                        : "border-cream-300 bg-cream-50/50 hover:border-charcoal-600"
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="fullName-error"
                      className="mt-1.5 flex items-center gap-1.5 text-sm text-error-700"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-charcoal-900"
                  >
                    Email address <span className="text-gold-700" aria-hidden="true">*</span>
                  </label>
                  <span
                    id="contact-email-hint"
                    className="mt-0.5 block text-xs text-charcoal-600"
                  >
                    Format: name@example.com
                  </span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={email}
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={getFieldDescribedBy(
                      "email",
                      "contact-email-hint",
                      "email-error"
                    )}
                    onBlur={(e) => handleBlur("email", e.target.value)}
                    onChange={(e) =>
                      handleInputChange("email", e.target.value, setEmail)
                    }
                    className={`cfe-input mt-1.5 block min-h-12 w-full rounded-xl border px-4 py-3 text-base text-charcoal-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900 ${
                      errors.email
                        ? "user-invalid-fallback border-error-700 bg-error-50"
                        : "border-cream-300 bg-cream-50/50 hover:border-charcoal-600"
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="mt-1.5 flex items-center gap-1.5 text-sm text-error-700"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-charcoal-900"
                  >
                    Subject <span className="text-gold-700" aria-hidden="true">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <select
                      id="contact-subject"
                      name="subject"
                      required
                      value={subject}
                      aria-invalid={errors.subject ? "true" : "false"}
                      aria-describedby={getFieldDescribedBy(
                        "subject",
                        null,
                        "subject-error"
                      )}
                      onBlur={(e) => handleBlur("subject", e.target.value)}
                      onChange={(e) =>
                        handleInputChange("subject", e.target.value, setSubject)
                      }
                      className={`cfe-input cfe-select min-h-12 w-full appearance-none rounded-xl border py-3 pr-10 pl-4 text-base text-charcoal-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900 ${
                        errors.subject
                          ? "user-invalid-fallback border-error-700 bg-error-50"
                          : "border-cream-300 bg-cream-50/50 hover:border-charcoal-600"
                      }`}
                    >
                      {SUBJECT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-charcoal-600"
                    />
                  </div>
                  {errors.subject && (
                    <p
                      id="subject-error"
                      className="mt-1.5 flex items-center gap-1.5 text-sm text-error-700"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-charcoal-900"
                  >
                    Message <span className="text-gold-700" aria-hidden="true">*</span>
                  </label>
                  <span
                    id="contact-message-hint"
                    className="mt-0.5 block text-xs text-charcoal-600"
                  >
                    Minimum 10 characters.
                  </span>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={message}
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={getFieldDescribedBy(
                      "message",
                      "contact-message-hint",
                      "message-error"
                    )}
                    onBlur={(e) => handleBlur("message", e.target.value)}
                    onChange={(e) =>
                      handleInputChange("message", e.target.value, setMessage)
                    }
                    className={`cfe-input mt-1.5 block w-full rounded-xl border px-4 py-3 text-base text-charcoal-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900 ${
                      errors.message
                        ? "user-invalid-fallback border-error-700 bg-error-50"
                        : "border-cream-300 bg-cream-50/50 hover:border-charcoal-600"
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-sm text-error-700"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {submitted && (
                  <div
                    role="status"
                    className="rounded-xl border border-wine-800/30 bg-wine-100/80 p-4 text-sm text-wine-950"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-wine-800"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">
                          Your inquiry for {subject} is ready to send
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-charcoal-700">
                          Send this message directly using your email app or
                          call us at{" "}
                          <a
                            href={details.phoneHref}
                            className="font-semibold text-wine-900 underline"
                          >
                            {details.phoneDisplay}
                          </a>
                          .
                        </p>
                        <a
                          href={mailtoDraftHref}
                          className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-wine-900 px-4 py-1.5 text-xs font-semibold text-cream-50 transition-colors hover:bg-wine-800"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open in Email App</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-wine-900 px-7 py-3.5 text-sm font-semibold text-cream-50 shadow-xs transition-colors hover:bg-wine-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900 sm:w-auto sm:text-base"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
