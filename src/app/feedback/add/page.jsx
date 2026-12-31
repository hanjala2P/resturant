import FeedbackForms from "@/Components/forms/feedbackForms";
import Link from "next/link";
import React from "react";

const AddFeedback = () => {
  return (
    <section className="min-h-[calc(100vh-4rem)] bg-neutral-950 px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-orange-400 uppercase">
              Restora
            </p>
            <h1 className="mt-1 text-2xl font-bold text-white">Add Feedback</h1>
          </div>
          <Link
            href="/feedback"
            className="rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm text-neutral-300 transition hover:border-orange-500/60 hover:text-white"
          >
            Back to Feedbacks
          </Link>
        </div>

        <FeedbackForms />
      </div>
    </section>
  );
};

export default AddFeedback;