"use client";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Star } from "lucide-react";

import {
  createReview,
  getReviewsByProductId,
} from "@/redux/action/reviewAction";

export default function ReviewsPage({ productId }) {
  const dispatch = useDispatch();
  const { productReviews, loading } = useSelector((state) => state.reviews);

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  useEffect(() => {
    if (productId) {
      dispatch(getReviewsByProductId(productId));
    }
  }, [productId, dispatch]);

  const handleSubmitReview = () => {
  const storedUser = JSON.parse(localStorage.getItem("user")); 
  const userId = storedUser?.id;

  console.log("Stored User:", storedUser);
  console.log("User ID:", userId);

  if (!userId) {
    alert("User not logged in.");
    return;
  }

  if (!rating || !comment.trim()) {
    return alert("Please give a rating and write a comment.");
  }

  dispatch(
    createReview({
      productId,
      rating,
      comment,
      userId, // optional (if needed)
    })
  ).then((res) => {
    if (!res.error) {
      setRating(0);
      setComment("");
      dispatch(getReviewsByProductId(productId));
    }
  });
};


  return (
    <div className="bg-stone-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-semibold text-gray-800 mb-8">Reviews</h1>

        {/* Write Review */}
        <div className="mt-10 bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-3">Write a Review</h2>

          {/* Rating */}
          <div className="flex gap-2 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={28}
                onClick={() => setRating(star)}
                className={`cursor-pointer ${
                  rating >= star
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>

          {/* Comment */}
          <textarea
            className="w-full border rounded-lg p-3 text-sm"
            placeholder="Write your review..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <button
            onClick={handleSubmitReview}
            className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Submit Review
          </button>
        </div>

        {/* Review List */}
        <div className="mt-12 space-y-6">
          {loading && <p>Loading reviews...</p>}

          {productReviews?.length === 0 && (
            <p className="text-gray-600">No reviews yet.</p>
          )}

          {productReviews?.map((review) => (
            <div key={review.id} className="bg-white rounded-lg p-6 flex gap-6">
              <div className="w-20 h-20 bg-indigo-100 rounded-lg flex items-center justify-center">
                <span className="text-lg font-semibold text-indigo-600">
                  {review.user?.name?.charAt(0) || "U"}
                </span>
              </div>

              <div className="flex-1">
                <div className="flex justify-between mb-2">
                  <div className="font-medium text-gray-900">
                    {review.user?.name || "User"}
                  </div>
                  <div className="text-sm text-gray-500">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </div>
                </div>

                <div className="flex gap-1 mb-2">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <p className="text-gray-700 text-sm">{review.comment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
