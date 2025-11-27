'use client';
import { Phone, MessageSquare } from 'lucide-react';

export default function GetInTouchPage() {
  return (
    <div className="w-full min-h-screen bg-orange-50">
      {/* Header Section with image */}
      <div className="relative w-full h-96">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=500&fit=crop"
          alt="Header"
          className="w-full h-full object-cover"
        />
        {/* Overlay for dark effect */}
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Get In Touch</h1>
        </div>

        {/* Cards positioned absolutely on top of the image */}
        <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 translate-y-1/2 w-full max-w-5xl px-4">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Contact Support Card */}
            <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-blue-100 rounded-full">
                  <Phone className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Contact Customer Support
              </h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Reach out to our dedicated customer support team. We're here to help with any questions or issues.
              </p>
              <button className="px-6 py-2 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors text-sm">
                Customer Support
              </button>
            </div>

            {/* Message Support Card */}
            <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-purple-100 rounded-full">
                  <MessageSquare className="w-8 h-8 text-purple-600" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Message Customer Support
              </h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Send a message to our team. Share feedback, suggestions, or concerns, and we'll respond quickly.
              </p>
              <button className="px-6 py-2 border-2 border-purple-600 text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-colors text-sm">
                Customer Support
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
