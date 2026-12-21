"use client";

import { useState } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Could not send message. Please email directly.");
        return;
      }
      setStatus("sent");
      setFeedback(data.message || "Message received. Thank you for reaching out.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try emailing directly.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="contact-name" className="block text-xs font-medium text-[#242420]">
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2.5 text-sm text-[#242420] focus:border-[#9B482C] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-xs font-medium text-[#242420]">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2.5 text-sm text-[#242420] focus:border-[#9B482C] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-medium text-[#242420]">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          minLength={10}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2.5 text-sm text-[#242420] focus:border-[#9B482C] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-xl bg-[#242420] px-5 py-2.5 text-sm font-medium text-[#FDFCF9] transition-colors hover:bg-[#9B482C] disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>

      {feedback && (
        <p
          role="status"
          className={`text-xs font-medium ${
            status === "error" ? "text-[#9B2C2C]" : "text-[#166534]"
          }`}
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
