"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import { Field, FormNotice } from "@/components/ui/Field";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact form. There is no mail server yet: when a contact email is set in
 * site.ts the form opens the visitor's email app with the message filled in;
 * otherwise it says plainly that messages can't be sent yet.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState<string | null>(null);
  const to = siteConfig.contact.email;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "");
    const message = String(data.get("message") ?? "").trim();
    const next: Errors = {};
    if (!name) next.name = "Please enter your name.";
    if (!EMAIL.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "Please write a little more (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length) return;

    if (to) {
      const body = `${message}\n\n${name}\n${email}`;
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(`${topic}: ${name}`)}&body=${encodeURIComponent(body)}`;
      setNotice("Your email app should open with your message ready to send.");
    } else {
      setNotice("Thank you. Online messages aren't switched on yet, so this wasn't sent. Please try again soon.");
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" error={errors.name} />
        <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
      </div>
      <Field label="What is it about?" name="topic" as="select" defaultValue="A question about a piece">
        <option>A question about a piece</option>
        <option>An order</option>
        <option>Sizing</option>
        <option>Something else</option>
      </Field>
      <Field label="Message" name="message" as="textarea" error={errors.message} />
      {notice ? <FormNotice>{notice}</FormNotice> : null}
      <button
        type="submit"
        className="label-caps inline-flex min-h-14 items-center justify-center rounded-button bg-ink px-10 font-medium text-white transition-colors duration-500 hover:bg-espresso"
      >
        Send message
      </button>
    </form>
  );
}
