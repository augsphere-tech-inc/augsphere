"use client";

import { FormEvent, useState } from "react";
import { contactInterests } from "@/lib/content";
import { site } from "@/lib/site";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ defaultInterest = "Not sure yet" }: { defaultInterest?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  function fail(message: string) {
    setStatus("error");
    setError(message);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const value = (key: string) => String(fields.get(key) || "").trim();

    const name = value("name");
    const email = value("email");
    const company = value("company");
    const subject = value("subject");
    const message = value("message");

    if (name.length < 2) return fail("Add your name.");
    if (!emailPattern.test(email)) return fail("Add a valid email.");
    if (message.length < 10) return fail("Tell us a little more in the message.");

    setStatus("sending");
    setError("");
    try {
      const response = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          subject,
          message,
          _subject: `Website inquiry: ${subject}`,
          _gotcha: value("_gotcha"),
        }),
      });
      if (!response.ok) {
        fail(`Something went wrong. Please email ${site.email}.`);
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      fail(`The form could not be sent. Please email ${site.email}.`);
    }
  }

  if (status === "sent") {
    return (
      <div className="success" role="status">
        <h2 style={{ fontSize: "1.6rem", marginBottom: 8 }}>We have your note.</h2>
        <p className="form-note">
          It is on its way to the team. If you do not hear back within two business days, write to{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="form" action={site.formEndpoint} method="POST" onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="field">
        <span>Name</span>
        <input name="name" required maxLength={120} autoComplete="name" />
      </label>
      <label className="field">
        <span>Work email</span>
        <input name="email" type="email" required maxLength={160} autoComplete="email" />
      </label>
      <label className="field">
        <span>Company</span>
        <input name="company" maxLength={160} autoComplete="organization" />
      </label>
      <label className="field">
        <span>What is this about?</span>
        <select name="subject" defaultValue={defaultInterest}>
          {contactInterests.map((interest) => (
            <option key={interest}>{interest}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>The decision you want to change</span>
        <textarea name="message" required minLength={10} maxLength={5000} />
      </label>
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send the note"}
      </button>
      <p className="form-note">
        Or email <a href={`mailto:${site.email}`}>{site.email}</a>. We use what you submit so we can reply.
      </p>
    </form>
  );
}
