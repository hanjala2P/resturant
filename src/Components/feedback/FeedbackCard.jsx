export default function FeedbackCard({ feedback }) {
  const id =
    typeof feedback._id === "string"
      ? feedback._id
      : feedback._id?.$oid ?? String(feedback._id);

  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-4">
      <p className="text-base text-white">{feedback.message}</p>
      <p className="mt-1 text-xs text-neutral-400">{feedback.date}</p>
      <p className="mt-1 text-[11px] text-neutral-500">ID: {id}</p>

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          className="rounded bg-amber-500 px-3 py-1 text-sm font-medium text-black"
        >
          Update
        </button>
        <button
          type="button"
          className="rounded bg-red-600 px-3 py-1 text-sm font-medium text-white"
        >
          Delete
        </button>
      </div>
    </div>
  );
}