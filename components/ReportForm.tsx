"use client";

import { FormEvent, useState } from "react";
import { office } from "@/lib/site";

export function ReportForm() {
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [noted, setNoted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = address.trim();
    if (!trimmed) {
      setNoted(false);
      setError("Property address is required.");
      document.getElementById("report-address")?.focus();
      return;
    }
    setError("");
    setNoted(true);
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <div className="field">
        <label htmlFor="report-address">Property address</label>
        <input
          id="report-address"
          name="address"
          autoComplete="street-address"
          value={address}
          aria-invalid={error ? true : undefined}
          onChange={(event) => {
            setAddress(event.target.value);
            setNoted(false);
          }}
        />
      </div>
      <button className="btn btn-primary" type="submit">
        Request report
      </button>
      <p className="report-note" role="status">
        {noted ? (
          <>
            This demo cannot prepare a report for {address.trim()}. The live report is not connected. Call{" "}
            <a href={office.phoneHref}>{office.phone}</a> if you need the team today.
          </>
        ) : (
          "The live report is not connected in this demo. This form does not send a request."
        )}
      </p>
    </form>
  );
}
