"use client";
import React from "react";

export default function AccountPage() {
  const accountDetails = [
    {
      label: "Name",
      value: "Peter Griffin",
      action: "Edit",
    },
    {
      label: "Email address",
      value: "qwerty@123",
      action: "Edit",
    },
    {
      label: "Phone numbers",
      value: "123456557789",
      action: "Add",
    },
    {
      label: "Address 1",
      value: "duywueejujuecujecujejkwjqwejdiewjwejwejej",
      action: "Add",
    },
    {
      label: "Address 2",
      value: "Not provided",
      action: "Edit",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f6f2] flex flex-col items-center justify-center p-6">
      {/* Title */}
      <h1 className="text-4xl font-serif text-purple-800 mb-10">Your Account</h1>

      {/* Account Box */}
      <div className="w-full max-w-2xl bg-white shadow-md rounded-md border border-gray-200">
        {accountDetails.map((item, index) => (
          <div
            key={index}
            className={`flex justify-between items-start px-6 py-4 ${
              index !== accountDetails.length - 1 ? "border-b border-gray-200" : ""
            }`}
          >
            <div>
              <p className="text-sm font-medium text-gray-800">{item.label}</p>
              <p className="text-sm text-gray-600 mt-1">{item.value}</p>
            </div>
            <button className="text-sm font-semibold text-gray-800 hover:underline">
              {item.action}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
