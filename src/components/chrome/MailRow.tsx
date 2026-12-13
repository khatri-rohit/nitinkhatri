"use client";

import { useState } from "react";

/** The email, Copy email (a pill: round means press) and LinkedIn ↗ (the only link that leaves the site). */
export function MailRow({ email, linkedin }: { email: string; linkedin: string }) {
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus(email);
    }
  };

  return (
    <div className="mailrow">
      <a className="mail" href={`mailto:${email}`} data-agent="email">
        {email}
      </a>
      <button className="copy mono" type="button" onClick={copy} data-agent="copy">
        Copy email
      </button>
      <a className="ul" href={linkedin} target="_blank" rel="noreferrer" data-agent="linkedin">
        LinkedIn ↗
      </a>
      <span aria-live="polite" className="mono copied">
        {status}
      </span>
    </div>
  );
}
