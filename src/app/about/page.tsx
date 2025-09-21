"use client";
import React from "react";

const About: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-white text-center">
      <h1 className="text-4xl font-bold mb-4">About Us</h1>
      <p className="max-w-xl text-gray-700 text-lg">
        This is the About page. You can write details about your website or
        yourself here. Built with Next.js 15, TypeScript, and Tailwind CSS.
      </p>
    </main>
  );
};

export default About;
