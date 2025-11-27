'use client';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

export default function CustomerSay() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      id: 1,
      name: "James K.",
      role: "Traveler",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      review: "You won't regret it. I would like to personally thank you for your outstanding product. Absolutely wonderful!",
      rating: 5
    },
    {
      id: 2,
      name: "Sarah M.",
      role: "Designer",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      review: "Loved the best investment! I am so amazed about your quality",
      rating: 5
    },
    {
      id: 3,
      name: "Michael T.",
      role: "Founder",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      review: "Outstanding service and incredible attention to detail. Highly recommended!",
      rating: 5
    }
  ];

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

 const getNextIndex = (offset) => {
  const len = reviews.length;
  return (currentIndex + offset + len) % len; 
};

  return (
    <div className="w-full bg-gradient-to-b from-orange-50 to-white py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            What Our Customer are Saying
          </h2>
        </div>

        <div className="relative">
          <div className="flex gap-8 justify-center items-center px-8">
            {/* Left Card - Previous Review (Half Hidden) */}
            <div className="hidden lg:block w-64 opacity-50 transform scale-90">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="h-64 overflow-hidden">
                  <img
                    src={reviews[getNextIndex(-1)].image}
                    alt={reviews[getNextIndex(-1)].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {reviews[getNextIndex(-1)].review}
                  </p>
                  <h3 className="font-bold text-gray-900">
                    {reviews[getNextIndex(-1)].name}
                  </h3>
                  <p className="text-gray-500 text-xs">
                    {reviews[getNextIndex(-1)].role}
                  </p>
                </div>
              </div>
            </div>

            {/* Center Card - Current Review (Main) */}
            <div className="w-full max-w-md lg:max-w-lg">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                <div className="h-50 overflow-hidden">
                  <img
                    src={reviews[currentIndex].image}
                    alt={reviews[currentIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 md:p-10">
                  <div className="flex gap-1 mb-4">
                    {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed mb-6">
                    {reviews[currentIndex].review}
                  </p>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">
                    {reviews[currentIndex].name}
                  </h3>
                  <p className="text-gray-600">{reviews[currentIndex].role}</p>
                </div>
              </div>
            </div>

            {/* Right Card - Next Review (Half Hidden) */}
            <div className="hidden lg:block w-64 opacity-50 transform scale-90">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="h-64 overflow-hidden">
                  <img
                    src={reviews[getNextIndex(1)].image}
                    alt={reviews[getNextIndex(1)].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {reviews[getNextIndex(1)].review}
                  </p>
                  <h3 className="font-bold text-gray-900">
                    {reviews[getNextIndex(1)].name}
                  </h3>
                  <p className="text-gray-500 text-xs">
                    {reviews[getNextIndex(1)].role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center items-center gap-6 mt-12">
            <button
              onClick={prevReview}
              className="w-14 h-14 rounded-full bg-white border-2 border-gray-300 shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all hover:border-gray-400"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentIndex
                      ? 'bg-orange-500 w-8'
                      : 'bg-gray-300'
                  }`}
                  aria-label={`Go to review ${idx + 1}`}
                />
              ))}
            </div>
            <button
              onClick={nextReview}
              className="w-14 h-14 rounded-full bg-white border-2 border-gray-300 shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all hover:border-gray-400"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}