"use client";
import React from "react";

const Contact: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center">
      <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
      <p className="text-lg text-gray-700 mb-6">
        Feel free to reach out through the form below:
      </p>
      <form className="flex flex-col gap-4 w-80">
        <input
          type="text"
          placeholder="Your Name"
          className="border p-2 rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border p-2 rounded-lg"
        />
        <textarea
          placeholder="Your Message"
          className="border p-2 rounded-lg"
          rows={4}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Send
        </button>
      </form>
    </main>
  );
};

export default Contact;
