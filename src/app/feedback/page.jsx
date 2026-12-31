import FeedbackCard from "@/Components/feedback/FeedbackCard";
import Link from "next/link";
import React from "react";

export const metadata = {
  title: "feedbacks",
};

const getFeedBack = async () => {
  const res = await fetch("http://localhost:3000/api/feedback/", {
    cache: "force-cache",
    next:{revalidate:60}
  });
  return await res.json();
};

const Feedbacks = async () => {
  const feedback = await getFeedBack();

  return (
    <div className="p-6 flex flex-col gap-2 ">
      <h2 className="text-2xl font-bold">
        Total <span className="text-orange-500">{feedback.length}</span> feedback found
      </h2>
      <Link className="p-3 bg-orange-400 w-38 text-center rounded-sm hover:bg-orange-900 duration-300 mt-3" href={'/feedback/add'}> Add Feedback</Link>
      <div className="p-4 grid grid-cols-3 gap-8 my-3">
        {feedback.map((fb) => (
          <FeedbackCard key={fb._id} feedback={fb} />
        ))}
      </div>
    </div>
  );
};

export default Feedbacks;