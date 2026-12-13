import { CircleCheck, MailOpen } from "lucide-react";
import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { pageUrl, type Locale, type Mode } from "@/lib/locale";

const demoCode = "123456";
const copy = {
  en: {
    title: "Enter your code",
    edit: "Change email",
    code: "Six-digit code",
    demo: "No email was sent. Use demo code",
    error: "Enter the six-digit demo code shown above.",
    verify: "Verify code",
    done: "Code accepted",
    preview: "This is a demo. No account was created.",
    home: "Back to home",
  },
  ka: {
    title: "შეიყვანე კოდი",
    edit: "ელფოსტის შეცვლა",
    code: "ექვსნიშნა კოდი",
    demo: "წერილი არ გაგზავნილა. გამოიყენე საცდელი კოდი",
    error: "შეიყვანე ზემოთ მითითებული ექვსნიშნა კოდი.",
    verify: "კოდის დადასტურება",
    done: "კოდი დადასტურდა",
    preview: "ეს საცდელი ვერსიაა. ანგარიში არ შექმნილა.",
    home: "მთავარ გვერდზე დაბრუნება",
  },
};

export function SignupCode({
  locale,
  mode,
  address,
  onEdit,
}: {
  locale: Locale;
  mode: Mode;
  address: string;
  onEdit: () => void;
}) {
  const t = copy[locale];
  const id = useId();
  const code = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"idle" | "invalid" | "accepted">("idle");
  const invalid = status === "invalid";

  function verify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = code.current;
    if (!input) return;
    if (input.value === demoCode) {
      setStatus("accepted");
    } else {
      setStatus("invalid");
      input.select();
    }
  }

  if (status === "accepted")
    return (
      <div className="text-center">
        <CircleCheck className="mx-auto mb-5 text-brand" size={48} />
        <h1
          tabIndex={-1}
          ref={(node) => {
            node?.focus();
          }}
        >
          {t.done}
        </h1>
        <p role="status" className="mt-4 text-muted">
          {t.preview}
        </p>
        <Link
          className="primary-button mt-7 flex"
          href={pageUrl(locale, "home", mode)}
        >
          {t.home}
        </Link>
      </div>
    );

  return (
    <div className="text-center">
      <MailOpen className="mx-auto mb-5 text-brand" size={44} />
      <h1>{t.title}</h1>
      <p className="mt-4 font-semibold wrap-anywhere">{address}</p>
      <button className="text-link py-2 text-sm" type="button" onClick={onEdit}>
        {t.edit}
      </button>
      <form className="mt-6" method="dialog" noValidate onSubmit={verify}>
        <p id={id} className="mb-4 text-muted">
          {t.demo} <strong className="text-ink">{demoCode}</strong>
        </p>
        <input
          ref={code}
          className="code-input"
          aria-label={t.code}
          aria-describedby={invalid ? id + "-error" : id}
          aria-invalid={invalid}
          autoFocus
          autoComplete="one-time-code"
          inputMode="numeric"
          maxLength={6}
          required
          pattern="[0-9]{6}"
          placeholder="000000"
          onInput={() => setStatus("idle")}
        />
        {invalid && (
          <p id={id + "-error"} role="alert">
            {t.error}
          </p>
        )}
        <button className="primary-button mt-6 flex w-full" type="submit">
          {t.verify}
        </button>
      </form>
    </div>
  );
}
