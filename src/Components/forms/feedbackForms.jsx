"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const FeedbackForms = () => {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const form = e.currentTarget;
    const message = form.message.value.trim();

    if (!message) {
      setError("Please write your feedback before submitting.");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const baseUrl = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");
      const endpoint = baseUrl ? `${baseUrl}/feedback` : "/api/feedback";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await res.json().catch(() => ({}));
      const createdId = data.insertedId ?? data.id ?? data._id;

      if (!res.ok || !createdId) {
        throw new Error(data.message || `Failed to submit feedback (${res.status})`);
      }

      form.reset();
      setSuccess("Feedback added!");
      router.refresh();
    } catch (err) {
      setError(err.message || "Something went wrong while submitting.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-xl rounded-xl border border-neutral-800 bg-neutral-900 p-6 shadow-lg mt-20">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-white">Share Your Feedback</h2>
        <p className="mt-1 text-sm text-neutral-400">
          Tell us about your food, service, or overall experience.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <textarea
          name="message"
          required
          disabled={submitting}
          id="feedback-message"
          rows={4}
          placeholder="Write your feedback here..."
          className="w-full resize-none rounded-lg border border-dashed border-neutral-700 bg-neutral-950 p-3.5 text-sm text-white placeholder:text-neutral-500 outline-none transition focus:border-orange-500 disabled:opacity-60"
        />

        {error && <p className="text-sm text-red-400">{error}</p>}
        {success && (
          <p className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-sm text-emerald-300">
            {success}
          </p>
        )}

        <div className="flex items-center justify-end gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-medium text-neutral-950 transition duration-300 hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Feedback"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FeedbackForms;