"use client";

import { FormEvent, useState } from "react";
import { interests, office } from "@/lib/site";

type Fields = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const empty: Fields = { name: "", email: "", phone: "", message: "" };

export function ContactForm({ about = "" }: { about?: string }) {
  const subject = about.trim();
  const [values, setValues] = useState<Fields>({
    ...empty,
    message: subject ? `I would like to ask about ${subject}.` : "",
  });
  const [selected, setSelected] = useState<string[]>([]);
  const [errors, setErrors] = useState<Partial<Record<"name" | "email" | "phone", string>>>({});
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [formError, setFormError] = useState("");

  function toggle(interest: string) {
    setSelected((current) =>
      current.includes(interest) ? current.filter((item) => item !== interest) : [...current, interest],
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const nextErrors: Partial<Record<"name" | "email" | "phone", string>> = {};
    if (!values.name.trim()) nextErrors.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Email must be a valid address.";
    }
    if (values.phone.trim() && values.phone.replace(/\D/g, "").length < 8) {
      nextErrors.phone = "Phone must be a valid number, or leave it blank.";
    }
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, interests: selected }),
      });
      if (!response.ok) {
        setFormError("The demo could not accept this form. Please call the office.");
        return;
      }
      setDone(true);
    } catch {
      setFormError("The demo could not accept this form. Please call the office.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="success" role="status">
        <h2>Thank you</h2>
        <p>
          We accepted this message on the demo only. It is not emailed yet. Call{" "}
          <a href={office.phoneHref}>{office.phone}</a> if you need the team today.
        </p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {Object.keys(errors).length > 0 ? (
        <p className="form-error" role="alert">
          Correct {Object.keys(errors).map((key) => (key === "name" ? "Name" : key === "email" ? "Email" : "Phone")).join(", ")}.
        </p>
      ) : null}
      {formError ? (
        <p className="form-error" role="alert">
          {formError}
        </p>
      ) : null}
      <div className="field">
        <label htmlFor="contact-name">Name (required)</label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          value={values.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
        />
        {errors.name ? (
          <p className="field-error" id="contact-name-error">
            {errors.name}
          </p>
        ) : null}
      </div>
      <div className="field">
        <label htmlFor="contact-email">Email (required)</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
        />
        {errors.email ? (
          <p className="field-error" id="contact-email-error">
            {errors.email}
          </p>
        ) : null}
      </div>
      <div className="field">
        <label htmlFor="contact-phone">Phone</label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          onChange={(event) => setValues((current) => ({ ...current, phone: event.target.value }))}
        />
        {errors.phone ? (
          <p className="field-error" id="contact-phone-error">
            {errors.phone}
          </p>
        ) : null}
      </div>
      <fieldset className="checks">
        <legend>I am interested in</legend>
        {interests.map((interest) => (
          <label className="check" key={interest}>
            <input
              type="checkbox"
              name="interests"
              value={interest}
              checked={selected.includes(interest)}
              onChange={() => toggle(interest)}
            />
            <span>{interest}</span>
          </label>
        ))}
      </fieldset>
      <div className="field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          value={values.message}
          onChange={(event) => setValues((current) => ({ ...current, message: event.target.value }))}
        />
      </div>
      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? "Sending" : "Send message"}
      </button>
    </form>
  );
}
