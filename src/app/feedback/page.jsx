import FeedbackCard from "@/Components/feedback/FeedbackCard";
import React from "react";

export const metadata = {
  title: "feedbacks",
};

const getFeedBack = async () => {
  const res = await fetch("http://localhost:3000/api/feedback/", {
    cache: "no-store",
  });
  return await res.json();
};

const Feedbacks = async () => {
  const feedback = await getFeedBack();

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">
        Total <span className="text-orange-500">{feedback.length}</span> feedback found
      </h2>
      <div className="p-4 grid grid-cols-3 gap-8 my-3 mt-12">
        {feedback.map((fb) => (
          <FeedbackCard key={fb._id} feedback={fb} />
        ))}
      </div>
    </div>
  );
};

export default Feedbacks;