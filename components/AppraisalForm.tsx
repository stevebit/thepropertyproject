"use client";

import { FormEvent, useState } from "react";
import { office } from "@/lib/site";

type Kind = "sale" | "lease";

type Fields = {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  address: string;
  message: string;
};

const empty: Fields = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  address: "",
  message: "",
};

function validate(values: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (!values.firstName.trim()) errors.firstName = "First name is required.";
  if (!values.lastName.trim()) errors.lastName = "Last name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Email must be a valid address.";
  }
  if (values.mobile.replace(/\D/g, "").length < 8) {
    errors.mobile = "Mobile is required.";
  }
  if (!values.address.trim()) errors.address = "Property address is required.";
  return errors;
}

export function AppraisalForm({ kind }: { kind: Kind }) {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [formError, setFormError] = useState("");

  function update(key: keyof Fields, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(`${kind}-${firstInvalid}`)?.focus();
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/appraisal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...values }),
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
        <p>We have your request. We will call you.</p>
        <p>
          <a className="phone-line" href={office.phoneHref}>
            {office.phone}
          </a>
        </p>
      </div>
    );
  }

  const fields: { key: keyof Fields; label: string; type: string; auto: string; required: boolean }[] = [
    { key: "firstName", label: "First name", type: "text", auto: "given-name", required: true },
    { key: "lastName", label: "Last name", type: "text", auto: "family-name", required: true },
    { key: "email", label: "Email", type: "email", auto: "email", required: true },
    { key: "mobile", label: "Mobile", type: "tel", auto: "tel", required: true },
    { key: "address", label: "Property address", type: "text", auto: "street-address", required: true },
  ];

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {Object.keys(errors).length > 0 ? (
        <p className="form-error" role="alert">
          Correct{" "}
          {Object.keys(errors)
            .map((key) => {
              if (key === "firstName") return "First name";
              if (key === "lastName") return "Last name";
              if (key === "email") return "Email";
              if (key === "mobile") return "Mobile";
              return "Property address";
            })
            .join(", ")}
          .
        </p>
      ) : null}
      {formError ? (
        <p className="form-error" role="alert">
          {formError}
        </p>
      ) : null}
      {fields.map((field) => {
        const error = errors[field.key];
        const id = `${kind}-${field.key}`;
        return (
          <div className="field" key={field.key}>
            <label htmlFor={id}>
              {field.label}
              {field.required ? " (required)" : ""}
            </label>
            <input
              id={id}
              name={field.key}
              type={field.type}
              autoComplete={field.auto}
              value={values[field.key]}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `${id}-error` : undefined}
              onChange={(event) => update(field.key, event.target.value)}
            />
            {error ? (
              <p className="field-error" id={`${id}-error`}>
                {error}
              </p>
            ) : null}
          </div>
        );
      })}
      <div className="field">
        <label htmlFor={`${kind}-message`}>Message</label>
        <textarea
          id={`${kind}-message`}
          name="message"
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
        />
      </div>
      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? "Sending" : "Request appraisal"}
      </button>
    </form>
  );
}
