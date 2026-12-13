"use client";

import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  pageUrl,
  type AccountPage,
  type Locale,
  type Mode,
} from "@/lib/locale";

import { SignupCode } from "./signup-code";

const copy = {
  ka: {
    google: "Google-ით გაგრძელება",
    divider: "ან",
    email: "ელფოსტა",
    password: "პაროლი",
    show: "პაროლის ჩვენება",
    hide: "პაროლის დამალვა",
    forgot: "დაგავიწყდა პაროლი?",
    login: "შესვლა",
    signup: "გაგრძელება",
    "forgot-password": "ბმულის გამოგზავნა",
    invalidEmail: "მიუთითე სწორი ელფოსტის მისამართი.",
    missingPassword: "შეიყვანე პაროლი.",
    preview: "ეს ფუნქცია ჯერ არ არის ხელმისაწვდომი. მონაცემები არ გაგზავნილა.",
  },
  en: {
    google: "Continue with Google",
    divider: "or",
    email: "Email",
    password: "Password",
    show: "Show password",
    hide: "Hide password",
    forgot: "Forgot password?",
    login: "Log in",
    signup: "Send code",
    "forgot-password": "Send reset link",
    invalidEmail: "Enter a valid email address.",
    missingPassword: "Enter your password.",
    preview: "This feature isn’t available yet. No information was sent.",
  },
};

function GoogleMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.09-1.92 3.27-4.75 3.27-8.09Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.11a6.61 6.61 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.36c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.56 10.56 0 0 0 12 1a11 11 0 0 0-9.82 6.05l3.66 2.84C6.71 7.29 9.14 5.36 12 5.36Z"
      />
    </svg>
  );
}

export function AccountForm({
  locale,
  page,
  mode,
  children,
}: {
  locale: Locale;
  page: AccountPage;
  mode: Mode;
  children: ReactNode;
}) {
  const t = copy[locale];
  const id = useId();
  const email = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);
  const [signupEmail, setSignupEmail] = useState("");
  const [checkingCode, setCheckingCode] = useState(false);
  const [visible, setVisible] = useState(false);
  const [feedback, setFeedback] = useState<
    "email" | "password" | "preview" | null
  >(null);

  // Next can keep a visited page hidden in the DOM. Don't retain form data there.
  useLayoutEffect(() => {
    const form = email.current?.form;
    return () => {
      form?.reset();
      setSignupEmail("");
      setCheckingCode(false);
      setVisible(false);
      setFeedback(null);
    };
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email.current && !email.current.validity.valid) {
      setFeedback("email");
      email.current.focus();
    } else if (password.current && !password.current.validity.valid) {
      setFeedback("password");
      password.current.focus();
    } else if (page === "signup" && email.current) {
      setSignupEmail(email.current.value);
      setCheckingCode(true);
      setFeedback(null);
    } else {
      setFeedback("preview");
    }
  }

  if (checkingCode)
    return (
      <SignupCode
        locale={locale}
        mode={mode}
        address={signupEmail}
        onEdit={() => setCheckingCode(false)}
      />
    );

  // This is UI only. No named fields or network submission, even before hydration.
  return (
    <>
      {children}
      <form
        noValidate
        method="dialog"
        onSubmit={handleSubmit}
        onInput={() => setFeedback(null)}
        className="mt-8"
      >
        {page !== "forgot-password" && (
          <>
            <button
              className="google-button"
              type="button"
              onClick={() => setFeedback("preview")}
            >
              <GoogleMark />
              {t.google}
            </button>
            <div className="my-6 flex items-center gap-4 text-sm text-muted">
              <span className="h-px flex-1 bg-line" />
              {t.divider}
              <span className="h-px flex-1 bg-line" />
            </div>
          </>
        )}
        <label htmlFor={`${id}-email`}>{t.email}</label>
        <input
          id={`${id}-email`}
          className="mt-2 block"
          ref={email}
          key={signupEmail}
          defaultValue={signupEmail}
          autoFocus={!!signupEmail}
          type="email"
          autoComplete="email"
          required
          placeholder="name@example.com"
          aria-invalid={feedback === "email"}
          aria-describedby={
            feedback === "email" ? `${id}-email-error` : undefined
          }
        />
        {feedback === "email" && (
          <p role="alert" id={`${id}-email-error`}>
            {t.invalidEmail}
          </p>
        )}
        {page === "login" && (
          <>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <label htmlFor={`${id}-password`}>{t.password}</label>
              <Link
                className="text-link text-sm"
                href={pageUrl(locale, "forgot-password", mode)}
              >
                {t.forgot}
              </Link>
            </div>
            <div className="relative mt-2">
              <input
                id={`${id}-password`}
                className="password-input"
                ref={password}
                type={visible ? "text" : "password"}
                autoComplete="current-password"
                required
                aria-invalid={feedback === "password"}
                aria-describedby={
                  feedback === "password" ? `${id}-password-error` : undefined
                }
              />
              <button
                type="button"
                className="absolute inset-y-0 right-1 flex w-11 items-center justify-center rounded-lg text-muted hover:text-ink"
                aria-label={visible ? t.hide : t.show}
                onClick={() => setVisible(!visible)}
              >
                {visible ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {feedback === "password" && (
              <p role="alert" id={`${id}-password-error`}>
                {t.missingPassword}
              </p>
            )}
          </>
        )}
        <button className="primary-button mt-7 flex w-full" type="submit">
          {t[page]}
        </button>
        {feedback === "preview" && (
          <p
            className="mt-4 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-950"
            role="status"
          >
            {t.preview}
          </p>
        )}
      </form>
    </>
  );
}
