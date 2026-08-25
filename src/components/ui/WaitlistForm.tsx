"use client";

import { useId, useRef, useState, type FormEvent } from "react";

import { site } from "@/lib/site";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function WaitlistForm() {
  const inputId = useId();
  const errorId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();

    if (!value) {
      setError(site.waitlist.errorEmpty);
      inputRef.current?.focus();
      return;
    }

    if (!EMAIL_PATTERN.test(value)) {
      setError(site.waitlist.errorInvalid);
      inputRef.current?.focus();
      return;
    }

    setError(null);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="text-lg text-foreground" role="status">
        {site.waitlist.success}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor={inputId} className="text-sm font-medium text-foreground">
          {site.waitlist.label}
        </label>
        <input
          ref={inputRef}
          id={inputId}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) {
              setError(null);
            }
          }}
          className="site-input"
        />
        {error ? (
          <p id={errorId} role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        {site.waitlist.submit}
      </button>
    </form>
  );
}
