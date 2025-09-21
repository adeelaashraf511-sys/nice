"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center">
      <img
        src="https://via.placeholder.com/400x250"
        alt="Front Image"
        className="rounded-2xl shadow-lg mb-6"
      />
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <p className="text-lg text-gray-600">
        This is a simple Next.js 15 + TypeScript + Tailwind CSS website.
      </p>
    </main>
  );
};

export default Home;
