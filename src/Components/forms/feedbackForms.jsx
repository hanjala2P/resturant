"use client"

import { useRouter } from "next/navigation";

const FeedbackForms = () => {
    const router =useRouter();
    const handleSubmit=async(e)=>{
        e.preventDefault()
        const message= e.target.message.value
        const res =await fetch("http://localhost:3000/api/feedback/",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({message}),

        })
        const data = await res.json()
        if(data.insertedId){
alert("success")
router.push("/feedback")
        }
    }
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
          id="feedback-message"
          rows={4}
          placeholder="Write your feedback here..."
          className="w-full resize-none rounded-lg border border-dashed border-neutral-700 bg-neutral-950 p-3.5 text-sm text-white placeholder:text-neutral-500 outline-none transition focus:border-orange-500"
        />

        <div className="flex items-center justify-end gap-3">
          <button
            type="submit"
            className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-medium text-neutral-950 transition duration-300 hover:bg-orange-400"
          >
            Submit Feedback
          </button>
        </div>
      </form>
    </div>
  );
};

export default FeedbackForms;