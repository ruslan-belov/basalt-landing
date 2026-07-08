"use client";

import { useActionState, useRef } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import { submitDemoRequest, type DemoRequestState } from "@/app/actions";

const initialState: DemoRequestState = { status: "idle", message: "" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 w-full items-center justify-center rounded-full bg-accent px-7 text-sm font-medium text-accent-foreground transition-transform active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
    >
      {pending ? "Sending..." : "Book a demo"}
    </button>
  );
}

export function DemoForm() {
  const [state, formAction] = useActionState(submitDemoRequest, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="mx-auto flex max-w-md flex-col items-center gap-3 text-center"
      >
        <CheckCircle weight="fill" className="h-9 w-9 text-accent" />
        <p className="text-base text-foreground">{state.message}</p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      className="mx-auto flex max-w-md flex-col gap-4 text-left"
    >
      {/* Honeypot: hidden from real users, catches simple bots. */}
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-medium text-foreground">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="h-11 rounded-lg border border-border bg-surface px-4 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
          placeholder="Priya Ramesh"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="email"
          className="text-sm font-medium text-foreground"
        >
          Work email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="h-11 rounded-lg border border-border bg-surface px-4 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
          placeholder="priya@norwoodretail.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="company"
          className="text-sm font-medium text-foreground"
        >
          Company
        </label>
        <input
          id="company"
          name="company"
          type="text"
          required
          autoComplete="organization"
          className="h-11 rounded-lg border border-border bg-surface px-4 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
          placeholder="Norwood Retail Group"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="message"
          className="text-sm font-medium text-foreground"
        >
          What are you hoping to automate?
          <span className="ml-1 font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          className="rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
          placeholder="Ticket backlog, refund requests, order status..."
        />
      </div>

      {state.status === "error" && (
        <p
          role="alert"
          className="flex items-start gap-2 text-sm text-foreground"
        >
          <WarningCircle
            weight="fill"
            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
          />
          {state.message}
        </p>
      )}

      <div className="mt-2 flex justify-center sm:justify-start">
        <SubmitButton />
      </div>
    </form>
  );
}
